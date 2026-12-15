import { type Locator, type Page } from '@playwright/test';

export type TextBoxData = {
  fullName: string;
  email: string;
  currentAddress: string;
  permanentAddress: string;
};

/**
 * Tela Text Box do DemoQA. Exemplo da etapa 2 (prompts/02-gerar-com-regras.md):
 * código escrito por IA seguindo o CLAUDE.md e revisado antes do merge.
 *
 * Achado de acessibilidade: os rótulos da tela não estão associados aos campos,
 * então getByLabel não funciona. Três campos têm placeholder; o "Permanent Address"
 * não tem nome acessível nem placeholder, e por isso usa o id.
 */
export class TextBoxPage {
  readonly fullName: Locator;
  readonly email: Locator;
  readonly currentAddress: Locator;
  readonly permanentAddress: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.fullName = page.getByPlaceholder('Full Name');
    this.email = page.getByPlaceholder('name@example.com');
    this.currentAddress = page.getByPlaceholder('Current Address');
    this.permanentAddress = page.locator('#permanentAddress');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
  }

  async visit() {
    await this.page.goto('/text-box');
  }

  async submit(data: Partial<TextBoxData>) {
    if (data.fullName !== undefined) await this.fullName.fill(data.fullName);
    if (data.email !== undefined) await this.email.fill(data.email);
    if (data.currentAddress !== undefined) await this.currentAddress.fill(data.currentAddress);
    if (data.permanentAddress !== undefined) await this.permanentAddress.fill(data.permanentAddress);
    await this.submitButton.click();
  }

  /** Linha do resumo exibido depois do envio, como "Name:Ana Souza". */
  outputLine(label: 'Name' | 'Email', value: string): Locator {
    return this.page.getByText(new RegExp(`^${label} ?:\\s*${escapeRegExp(value)}$`));
  }
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
