import type { CSSProperties } from 'react';
import { Text } from '@react-email/components';

interface EmailCodeProps {
  code: string;
}

export function EmailCode({ code }: EmailCodeProps) {
  return <Text style={codeStyle}>{code}</Text>;
}

const codeStyle: CSSProperties = {
  color: '#0e7490',
  fontFamily: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
  fontSize: '32px',
  fontWeight: 'bold',
  letterSpacing: '0.2em',
  textAlign: 'center',
  margin: '24px 0',
};
