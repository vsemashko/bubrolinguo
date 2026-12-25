import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { MascotId } from '../../mascots/assignment';
import { Performer } from '../../mascots/Mascot';
import { gentle, motion, web } from '../../ui/motion';
import { framed, isFlat, toFloor } from './call-frame';
import { onClick } from './call-parts';
import { leaves, type Call } from './call-steps';

/** The one who has called, as large as the picture. It leans back to listen, to think and to wave. */
export function Caller({
  id,
  call,
  box,
  talking,
  listens,
  covered,
  reduced,
  onPoke,
}: {
  id: MascotId;
  call: Call;
  box: { width: number; height: number };
  /** Its mouth moves. */
  talking: boolean;
  /** The learner is speaking. */
  listens: boolean;
  /** A sample stands in front of it. Further back its face would be hidden, so it stays close. */
  covered: boolean;
  reduced?: boolean;
  onPoke: () => void;
}) {
  const moving = reduced === false;
  const { step, cue } = call;
  // What was heard is still on its way when the nod is over.
  const thinks = step === 'thinking' || (step === 'sending' && !!cue);
  const reaches = (listens && !covered) || leaves(call) || (moving && cue?.act === 'welcome');
  const { size, left, top, shift, scale } = framed(
    box,
    step === 'thinking' ? 'thinks' : reaches ? 'reaches' : undefined
  );
  const down = call.last ? toFloor(box) : 0;
  return (
    <View
      style={[
        ui.figure,
        { left, top, transform: [{ translateX: shift }, { translateY: down }, { scale }] },
        !isFlat(box) && !call.last && ui.fades,
      ]}
    >
      <Pressable aria-hidden accessible={false} tabIndex={-1} onPress={onClick(onPoke)}>
        <View style={motion.stepOut}>
          <Performer
            presenter={{ id, reduced }}
            size={size}
            talking={talking}
            busy={listens ? 'hear' : thinks ? 'think' : undefined}
            // A still picture keeps to what lasts, and to the last wave.
            cue={moving || step === 'waving' || step === 'over' ? cue : undefined}
          />
        </View>
      </Pressable>
    </View>
  );
}

const ui = StyleSheet.create({
  figure: {
    position: 'absolute',
    transformOrigin: 'left bottom',
    ...web({ transition: `transform 400ms ${gentle}` }),
  },
  // The legs run out into the shadow, so nobody stands behind the keys. Both go before the goodbye.
  fades: web({ maskImage: 'linear-gradient(to bottom, black 70%, transparent 90%)' }),
});
