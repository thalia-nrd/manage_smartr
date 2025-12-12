import * as fs from 'fs';
import * as path from 'path';

export type TemplateData = Record<string, string | number | undefined>;

export class TemplateService {
  private templatesDir: string;
  private baseTemplate: string | null = null;

  constructor() {
    this.templatesDir = path.join(__dirname, '../../templates');
  }

  private loadTemplate(templateName: string): string {
    const templatePath = path.join(this.templatesDir, `${templateName}.html`);
    if (!fs.existsSync(templatePath)) {
      throw new Error(`Template not found: ${templateName}`);
    }
    return fs.readFileSync(templatePath, 'utf-8');
  }

  private getBaseTemplate(): string {
    if (!this.baseTemplate) {
      this.baseTemplate = this.loadTemplate('base');
    }
    return this.baseTemplate;
  }

  private replaceVariables(template: string, data: TemplateData): string {
    return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      const value = data[key];
      return value !== undefined ? String(value) : match;
    });
  }

  render(templateName: string, data: TemplateData): string {
    const contentTemplate = this.loadTemplate(templateName);
    const content = this.replaceVariables(contentTemplate, data);

    const baseTemplate = this.getBaseTemplate();
    return this.replaceVariables(baseTemplate, { ...data, content });
  }

  renderWithoutBase(templateName: string, data: TemplateData): string {
    const template = this.loadTemplate(templateName);
    return this.replaceVariables(template, data);
  }
}

export const templateService = new TemplateService();
