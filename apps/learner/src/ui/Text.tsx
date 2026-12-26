import React from 'react';
import { Text as NativeText, TextInput as NativeInput, type TextProps } from 'react-native';
import { web } from './motion';
import { c, face } from './paint';
import { polishIn, tied } from './type';

const base = { ...face, color: c.ink };
/** The typeface says how lines end, and that would let it begin a second one. */
const oneLine = web({ textWrap: 'nowrap' });

/**
 * Text in the typeface and the ink of the app. Its lines end where a reader would take a
 * breath. `loose`: anywhere between two words, for there is hardly any room.
 */
export const Text = ({ style, children, loose, ...props }: TextProps & { loose?: boolean }) => (
  <NativeText {...props} style={[base, style, props.numberOfLines === 1 && oneLine]}>
    {typeof children === 'string' && !loose ? tied(children) : children}
  </NativeText>
);
/** Words inside a text keep the look of the text around them. */
export { NativeText as Span };
/** An explanation in Russian, in which the Polish words stand out. */
export const Mixed = ({
  children,
  ...props
}: Omit<TextProps, 'children'> & { children: string }) => (
  <Text {...props}>
    {polishIn(tied(children)).map(([text, polish], i) => (
      <NativeText key={i} style={polish && { fontWeight: '700' }}>
        {text}
      </NativeText>
    ))}
  </Text>
);
export const TextInput = ({ style, ...props }: React.ComponentPropsWithRef<typeof NativeInput>) => (
  <NativeInput placeholderTextColor={c.muted} {...props} style={[base, style]} />
);
