export interface EmailOptions {
  to: string;
  subject: string;
  html?: string;
  text?: string;
  from?: string;
}

export interface IEmailService {
  sendMail(_options: EmailOptions): Promise<void>;
}
