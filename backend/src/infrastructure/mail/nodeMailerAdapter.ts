import nodemailer from 'nodemailer';
import { EmailOptions, IEmailService } from '../../modules/email/email.service';

export class NodemailerAdapter implements IEmailService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  async sendMail({ to, subject, html, text }: EmailOptions) {
    await this.transporter.sendMail({ from: process.env.SMTP_FROM, to, subject, html, text });
  }
}
