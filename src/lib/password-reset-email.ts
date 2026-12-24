import { createElement } from 'react';
import { Resend } from 'resend';
import { PasswordResetEmail } from '../emails/PasswordResetEmail';

interface PasswordResetEmailInput {
  email: string;
  url: string;
}

export async function sendPasswordResetEmail(env: Env, { email, url }: PasswordResetEmailInput): Promise<void> {
  const { error } = await new Resend(env.RESEND_API_KEY).emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: email,
    subject: 'パスワードリセット',
    react: createElement(PasswordResetEmail, { resetUrl: url }),
  });
  if (error) {
    console.error('Resend rejected the password reset email', error);
    throw new Error(error.message);
  }
}
