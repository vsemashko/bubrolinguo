import React, { useRef, type ComponentProps } from 'react';
import { View } from 'react-native';
import { release } from '../../concert/keys';
import { Performer } from '../../mascots/Mascot';
import { useAway } from './scrolling';

/** A character on the road. It keeps still while nobody can see it, so that a phone keeps cool. */
export function Alive({ presenter, ...props }: Omit<ComponentProps<typeof Performer>, 'onPoke'>) {
  const place = useRef<View>(null);
  const away = useAway(place);
  return (
    <View ref={place}>
      <Performer
        {...props}
        presenter={away ? { ...presenter, reduced: true } : presenter}
        onPoke={release}
      />
    </View>
  );
}
