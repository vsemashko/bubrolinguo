import React, { Fragment, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { c } from '../ui/paint';
import { Span } from '../ui/Text';
import { gap } from './aloud';

/** The place of a word that is missing. */
export const Blank = ({ size = 14 }: { size?: number }) => (
  <Span style={ui.gap}>{'\u00a0'.repeat(size)}</Span>
);

/** A line in which something is missing: a word, or all of it. */
export const withBlanks = (text: string, gloss: (part: string) => ReactNode) =>
  text.split(gap).map((part, i, { length }) => (
    <Fragment key={i}>
      {i ? <Blank size={length === 2 && text.length < 6 ? 28 : 14} /> : null}
      {gloss(part)}
    </Fragment>
  ));

const ui = StyleSheet.create({
  gap: {
    borderWidth: 2,
    // As high as the letters, so that it keeps clear of the line above.
    fontSize: 16,
    borderStyle: 'dashed',
    borderColor: c.sound,
    borderRadius: 9,
    backgroundColor: c.page,
  },
});
