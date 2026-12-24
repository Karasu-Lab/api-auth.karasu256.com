import { sendSignInCodeEmail } from '@karasu-lab/utils/email';

interface ChallengeEmail {
  email: string;
  otp: string;
  expiresAt: Date;
}

/**
 * Sends the sign-in code through Resend. The plugin treats a throw as a
 * failed send and discards the challenge it just created.
 *
 * @throws {Error} When the Resend API call fails.
 */
export async function sendChallengeEmail(env: Env, { email, otp, expiresAt }: ChallengeEmail): Promise<void> {
  const minutes = Math.max(1, Math.round((expiresAt.getTime() - Date.now()) / 60_000));
  try {
    await sendSignInCodeEmail({ apiKey: env.RESEND_API_KEY, from: env.RESEND_FROM_EMAIL, to: email, code: otp, minutes });
  } catch (error) {
    console.error('Resend rejected the sign-in code email', error);
    throw error;
  }
}
