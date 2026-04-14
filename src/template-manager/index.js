import fs from 'fs-extra';
import { TEMPLATE_CATALOG, TEMPLATE_REGISTRY } from '../constants/templates.js';

export async function resolveTemplateMeta(templateType) {
  const templateMeta = TEMPLATE_CATALOG[templateType];

  if (!templateMeta) {
    throw new Error(`未找到模板类型：${templateType}`);
  }

  if (!(await fs.pathExists(templateMeta.sourceDirectory))) {
    throw new Error(`模板目录不存在：${templateMeta.sourceDirectory}`);
  }

  return templateMeta;
}

export async function listAvailableTemplates() {
  const result = [];

  for (const template of TEMPLATE_REGISTRY) {
    result.push({
      ...template,
      available: await fs.pathExists(template.sourceDirectory),
    });
  }

  return result;
}
