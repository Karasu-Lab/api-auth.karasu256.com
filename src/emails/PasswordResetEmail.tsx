import { Button, Section, Text } from '@react-email/components';
import { EmailLayout, emailStyles } from './EmailLayout';

interface PasswordResetEmailProps {
  resetUrl: string;
}

export function PasswordResetEmail({ resetUrl }: PasswordResetEmailProps) {
  return (
    <EmailLayout preview="パスワードリセットのリクエスト">
      <Text style={emailStyles.heading}>パスワードリセット</Text>
      <Text style={emailStyles.paragraph}>
        パスワードリセットのリクエストを受け付けました。以下のボタンをクリックして新しいパスワードを設定してください。
      </Text>
      <Section>
        <Button href={resetUrl} style={emailStyles.button}>
          パスワードをリセット
        </Button>
      </Section>
      <Text style={emailStyles.note}>このリンクは15分間有効です。リクエストに心当たりがない場合は、このメールを無視してください。</Text>
    </EmailLayout>
  );
}
