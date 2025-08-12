import nodemailer from 'nodemailer';
import { serverConfig } from './serverConfig.js';

export const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: serverConfig.email,
      pass: serverConfig.appPassword,
    },
  
});

