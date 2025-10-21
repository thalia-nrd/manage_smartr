// nodemailer.adapter.ts
import nodemailer, { Transporter } from 'nodemailer';
import { EmailOptions, IEmailService } from '../../modules/email/email.service';

export class NodemailerAdapter implements IEmailService {
  private transporter: Transporter;
  private defaultFrom: string;

  constructor() {
    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.SMTP_FROM
    ) {
      throw new Error('SMTP configuration is incomplete');
    }

    this.defaultFrom = process.env.SMTP_FROM;

    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }

  async sendMail({
    to,
    subject,
    html,
    text,
    from,
  }: EmailOptions): Promise<void> {
    if (!to || !subject) {
      throw new Error("Email 'to' and 'subject' are required");
    }

    try {
      await this.transporter.sendMail({
        from: from || this.defaultFrom,
        to,
        subject,
        html,
        text,
      });
    } catch (err) {
      console.error('Failed to send email:', err);
      throw new Error('Email sending failed');
    }
  }
}
