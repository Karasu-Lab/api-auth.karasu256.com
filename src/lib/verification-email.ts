import { sendVerificationEmail as sendVerificationEmailTemplate } from '@karasu-lab/utils/email';

interface VerificationEmail {
  email: string;
  url: string;
}

function resolveVerificationUrl(env: Env, url: string): string {
  const link = new URL(url);
  const callback = link.searchParams.get('callbackURL');
  if (!callback || callback === '/') {
    link.searchParams.set('callbackURL', `${env.AUTH_UI_URL}/email/verify/complete`);
  } else if (callback.startsWith('/')) {
    link.searchParams.set('callbackURL', `${env.AUTH_UI_URL}${callback}`);
  }
  return link.toString();
}

export async function sendVerificationEmail(env: Env, { email, url: rawUrl }: VerificationEmail): Promise<void> {
  if (env.APP_ENV === 'local') return;
  const url = resolveVerificationUrl(env, rawUrl);
  try {
    await sendVerificationEmailTemplate({ apiKey: env.RESEND_API_KEY, from: env.RESEND_FROM_EMAIL, to: email, verifyUrl: url });
  } catch (error) {
    console.error('Resend rejected the verification email', error);
    throw error;
  }
}
