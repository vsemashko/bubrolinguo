import React from 'react';
import { MainKey } from './ui/Key';

/** The main button, or a quieter one beside it. */
export function Button({
  children,
  onPress,
  disabled = false,
  secondary = false,
}: {
  children: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
}) {
  return (
    <MainKey tone={secondary ? 'plain' : 'main'} disabled={disabled} onPress={onPress}>
      {children}
    </MainKey>
  );
}
