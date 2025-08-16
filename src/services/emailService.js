import { transporter } from "../config/emailConfig.js";

export class EmailService {
  sendEmail(from, to, subject, body) {
    transporter.sendMail({
      from: from,
      to: to,
      subject: subject,
      html: body,
    });
  }
}
