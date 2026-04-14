import { listAvailableTemplates } from '../template-manager/index.js';
import { logger } from '../utils/logger.js';

export async function listCommand() {
  const templates = await listAvailableTemplates();

  logger.info('当前可用模板如下：');

  for (const template of templates) {
    const statusText = template.available ? 'available' : 'missing';
    console.log(`- ${template.key} | ${template.label} | ${statusText}`);
    console.log(`  ${template.description}`);
    console.log(`  tags: ${template.tags.join(', ')}`);
  }
}
