import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { visualizer } from 'rollup-plugin-visualizer';
import { gzipSync } from 'node:zlib';

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));

// 自定义 gzip 插件（构建阶段）：
// 1) 生成 .gz 预压缩文件，便于 Nginx/CDN 直接回源 gzip 版本；
// 2) 保留原始资源文件，兼容不支持 gzip 或未开启 gzip_static 的场景；
// 3) 策略尽量向 webpack 版本靠齐，降低迁移后的行为差异。
function createGzipCompressionPlugin() {
  type BuildOutput =
    | { type: 'asset'; source: string | Uint8Array }
    | { type: 'chunk'; code: string };

  // 与 webpack 配置保持一致：仅压缩大于 10KB 且压缩收益足够明显的文件。
  // compressionRatioThreshold = 0.8 表示：压缩后体积必须 <= 原体积的 80% 才会产出 .gz。
  // 这样可避免“压了但收益很小”的文件额外占用构建时间与存储空间。
  const threshold = 10 * 1024;
  const compressionRatioThreshold = 0.8;
  const includeFilePattern = /\.(js|css|html)$/i;

  return {
    name: 'gzip-compression',
    apply: 'build' as const,
    generateBundle(_outputOptions: unknown, bundle: Record<string, BuildOutput>) {
      // generateBundle 阶段可以拿到最终输出内容，适合按文件做二次产物生成。
      for (const [fileName, output] of Object.entries(bundle)) {
        if (!includeFilePattern.test(fileName)) continue;

        // asset/chunk 在 Rollup 中结构不同，这里统一转为 Buffer 再做压缩。
        const sourceBuffer =
          output.type === 'asset'
            ? Buffer.isBuffer(output.source)
              ? output.source
              : Buffer.from(output.source)
            : Buffer.from(output.code);

        if (sourceBuffer.byteLength < threshold) continue;

        const gzipContent = gzipSync(sourceBuffer);
        const compressionRatio = gzipContent.byteLength / sourceBuffer.byteLength;
        if (compressionRatio > compressionRatioThreshold) continue;

        // emitFile 只新增 .gz 文件，不会覆盖原文件（等价于 webpack deleteOriginalAssets: false）。
        this.emitFile({
          type: 'asset',
          fileName: `${fileName}.gz`,
          source: gzipContent,
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  // analyze 模式同样走生产构建链路，确保分析报表与线上构建参数一致。
  const isAnalyze = mode === 'analyze';
  const isProductionLike = mode === 'production' || isAnalyze;

  // 第三个参数传空字符串表示“不过滤前缀”，可以直接读取 APP_ENV / APP_TITLE 等自定义变量。
  const env = loadEnv(mode, rootDirectory, '');
  const appEnv = env.APP_ENV ?? mode;
  const appTitle = env.APP_TITLE ?? 'Unifiying Vite';
  const apiBaseUrl = env.API_BASE_URL ?? '/api';

  return {
    plugins: [
      react(),
      {
        name: 'html-title-by-env',
        transformIndexHtml(html) {
          // 基于环境变量动态注入页面标题，避免多环境手动改 index.html。
          // 注意：这是简单 replace，前提是模板中存在单一 <title> 标签。
          return html.replace(/<title>.*<\/title>/, `<title>${appTitle}</title>`);
        },
      },
      // 仅生产链路启用 gzip 产物，避免开发模式构建开销与噪音文件。
      ...(isProductionLike ? [createGzipCompressionPlugin()] : []),
    ],
    define: {
      // 向业务代码暴露与 webpack 模板一致的 process.env.* 访问方式。
      // 这里是“编译期常量替换”，不是运行时读系统环境变量。
      'process.env.APP_ENV': JSON.stringify(appEnv),
      'process.env.APP_TITLE': JSON.stringify(appTitle),
      'process.env.API_BASE_URL': JSON.stringify(apiBaseUrl),
    },
    resolve: {
      alias: {
        '@': path.resolve(rootDirectory, 'src'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
    },
    preview: {
      host: '0.0.0.0',
      port: 4173,
    },
    css: {
      modules: {
        // 与 webpack 模板的 CSS Modules hash 规则对齐。
        // 统一样式类名策略可减少跨构建工具迁移后的样式差异。
        generateScopedName: '[hash:base64:6]',
      },
    },
    build: {
      // 保留 source map 便于线上排查问题。
      sourcemap: true,
      // 与 webpack 的 asset base64 阈值保持一致（8KB）。
      assetsInlineLimit: 8 * 1024,
      // 使用 terser 是为了支持 drop_console/drop_debugger（与 webpack TerserPlugin 对齐）。
      minify: 'terser',
      terserOptions: {
        compress: {
          // 仅生产链路删除调试语句，开发模式保留调试体验。
          drop_console: isProductionLike,
          drop_debugger: isProductionLike,
        },
      },
      rollupOptions: {
        // 仅分析模式输出包体报告，正常 build 不生成额外分析文件。
        plugins: isAnalyze
          ? [
              visualizer({
                filename: 'dist/stats.html',
                gzipSize: true,
                brotliSize: true,
                open: true,
              }),
            ]
          : [],
        output: {
          // 统一输出目录结构与命名，提升缓存稳定性与可读性。
          entryFileNames: 'js/[name].[hash:8].js',
          chunkFileNames: 'js/[name].[hash:8].chunk.js',
          assetFileNames: (assetInfo) => {
            // Vite 8 中 name 已弃用，优先使用 names[0] 判断资源扩展名。
            const firstName = assetInfo.names?.[0] ?? '';
            const extension = path.extname(firstName).slice(1);
            if (extension === 'css') return 'css/[name].[hash:8][extname]';
            return 'assets/[name].[hash:8][extname]';
          },
          manualChunks(id) {
            // Windows 路径分隔符归一化，避免正则和 includes 在不同平台行为不一致。
            const normalizedId = id.replace(/\\/g, '/');
            // 业务公共组件单独拆包，避免重复打入多个入口。
            if (normalizedId.includes('/src/components/common/')) return 'components-common';
            // React 生态核心依赖优先拆为高复用稳定包。
            if (
              /\/node_modules\/(react|react-dom|react-router|react-router-dom)\//.test(normalizedId)
            ) {
              return 'react-vendor';
            }
            // UI 库独立分组，便于按需引入时观察体积变化。
            if (/\/node_modules\/(antd|@mui|element-plus)\//.test(normalizedId)) {
              return 'ui-vendor';
            }
            // 其余三方依赖归并到 vendors，提升长期缓存命中率。
            // 若后续出现体积过大的 vendors，可继续按库名细分更多 vendor 包。
            if (normalizedId.includes('/node_modules/')) {
              return 'vendors';
            }
            return undefined;
          },
        },
      },
    },
  };
});
