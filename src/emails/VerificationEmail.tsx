import { Button, Section, Text } from '@react-email/components';
import { EmailLayout, emailStyles } from './EmailLayout';

interface VerificationEmailProps {
  verifyUrl: string;
}

export function VerificationEmail({ verifyUrl }: VerificationEmailProps) {
  return (
    <EmailLayout preview="メールアドレスの確認">
      <Text style={emailStyles.heading}>メールアドレスの確認</Text>
      <Text style={emailStyles.paragraph}>
        Karasu Lab へのご登録ありがとうございます。以下のボタンをクリックして、メールアドレスを確認してください。
      </Text>
      <Section>
        <Button href={verifyUrl} style={emailStyles.button}>
          メールアドレスを確認する
        </Button>
      </Section>
      <Text style={emailStyles.note}>心当たりがない場合は、このメールを破棄してください。</Text>
    </EmailLayout>
  );
}
