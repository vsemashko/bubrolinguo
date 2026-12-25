import React from 'react';
import {
  Text as NativeText,
  TextInput as NativeInput,
  type TextInputProps,
  type TextProps,
} from 'react-native';
import { c, face } from './paint';

const base = { ...face, color: c.ink };

/** Text in the typeface and the ink of the app. */
export const Text = ({ style, ...props }: TextProps) => (
  <NativeText {...props} style={[base, style]} />
);
/** Words inside a text keep the look of the text around them. */
export { NativeText as Span };
export const TextInput = ({ style, ...props }: TextInputProps) => (
  <NativeInput placeholderTextColor={c.muted} {...props} style={[base, style]} />
);
