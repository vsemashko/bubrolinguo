import React from 'react';
import { StyleSheet } from 'react-native';
import type { Actor } from '../concert/schema';
import { web } from '../ui/motion';
import { c } from '../ui/paint';
import { Span } from '../ui/Text';

/** Who reads single words and phrases: a voice from the radio. */
export const READER: Actor = 'karolina';
/**
 * A page takes the keyboard when it opens, and needs no ring for that. This is not in a style sheet,
 * because there the ring of index.html would win.
 */
export const noRing = web({ outlineStyle: 'none' });

/** Polish text with one form in colour. The form stands between asterisks. */
export const Marked = ({ text }: { text: string }) => (
  <>
    {text.split('*').map((part, i) =>
      i % 2 ? (
        <Span key={i} style={ui.form}>
          {part}
        </Span>
      ) : (
        part
      )
    )}
  </>
);

const ui = StyleSheet.create({
  form: { color: c.fresh, fontWeight: '800' },
});
