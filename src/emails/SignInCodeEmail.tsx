import { Text } from '@react-email/components';
import { EmailCode } from './EmailCode';
import { EmailLayout, emailStyles } from './EmailLayout';

interface SignInCodeEmailProps {
  code: string;
  minutes: number;
}

export function SignInCodeEmail({ code, minutes }: SignInCodeEmailProps) {
  return (
    <EmailLayout preview="サインインコード">
      <Text style={emailStyles.heading}>サインインコード</Text>
      <Text style={emailStyles.paragraph}>Karasu Lab のサインインコードです。サインイン画面に入力してください。</Text>
      <EmailCode code={code} />
      <Text style={emailStyles.note}>このコードは {minutes} 分間有効です。心当たりがない場合は、このメールを破棄してください。</Text>
    </EmailLayout>
  );
}
