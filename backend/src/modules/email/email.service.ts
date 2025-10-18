export interface EmailOptions {
  to: string;
  subject: string;
  html?: string;
  text?: string;
}
export interface IEmailService {
  sendMail(options: EmailOptions): Promise<void>;
}
