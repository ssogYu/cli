import path from 'node:path';
import fs from 'fs-extra';

export async function ensureEmptyDirectory(directory, shouldOverwrite) {
  if (shouldOverwrite) {
    await fs.emptyDir(directory);
    return;
  }

  await fs.ensureDir(directory);
}

export async function walkFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(fullPath)));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

export async function renameExtensions(directory, extensionMap) {
  if (!(await fs.pathExists(directory))) {
    return;
  }

  const files = await walkFiles(directory);
  const sortedFiles = files.sort((left, right) => right.length - left.length);

  for (const filePath of sortedFiles) {
    const currentExtension = path.extname(filePath);
    const nextExtension = extensionMap[currentExtension];
    if (!nextExtension) {
      continue;
    }

    const nextPath = filePath.slice(0, -currentExtension.length) + nextExtension;
    await fs.move(filePath, nextPath, { overwrite: true });
  }
}
