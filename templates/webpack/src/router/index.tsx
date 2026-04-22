import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from '@/App';
import { LoadingBlock } from '@/components/feedback/LoadingBlock';

// 路由级懒加载：每个页面按访问时再下载，减少首屏体积。
const AppFrame = lazy(() =>
  import('@/layouts/AppFrame').then((module) => ({ default: module.AppFrame })),
);
const DashboardPage = lazy(() =>
  import('@/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })),
);
const InsightsPage = lazy(() =>
  import('@/pages/InsightsPage').then((module) => ({ default: module.InsightsPage })),
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        // Suspense 提供路由 chunk 加载期间的统一占位反馈。
        element: (
          <Suspense fallback={<LoadingBlock title="正在加载布局..." />}>
            <AppFrame />
          </Suspense>
        ),
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingBlock title="正在加载仪表盘..." />}>
                <DashboardPage />
              </Suspense>
            ),
          },
          {
            path: 'insights',
            element: (
              <Suspense fallback={<LoadingBlock title="正在加载洞察页..." />}>
                <InsightsPage />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
]);
