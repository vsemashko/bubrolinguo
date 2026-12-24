import React, { useCallback, useState } from 'react';
import { Image } from 'react-native';
import { nativeArt } from '../../../../assets/mascots/pocket-pals/studio/learner/cast/native';
import { durations, grids } from './cast';
import { type ArtworkProps, usePlayback } from './motion';

/** Load just the selected sheet. The parent clips it to a single square cell. */
export function Artwork({ id, reaction, take, reduced, size }: ArtworkProps) {
  const member = nativeArt[id];
  const { still, atlases } = member[reaction];
  const first = reaction === 'signature' ? member.intro : member.rest;
  const grid = grids[reaction];
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [frame, setFrame] = useState(0);
  const draw = useCallback(
    (t: number) => {
      setFrame(Math.min(grid * grid - 1, Math.floor(t * grid * grid)));
    },
    [grid]
  );
  const ready = reduced === false && loaded && !failed;
  usePlayback(durations[reaction], ready, draw);

  return (
    <>
      {!ready && (
        <Image
          source={reduced || failed ? still : first}
          style={{ width: size, height: size }}
          accessible={false}
          fadeDuration={0}
        />
      )}
      {reduced === false && !failed && (
        <Image
          accessible={false}
          fadeDuration={0}
          source={atlases[take % atlases.length]}
          resizeMode="stretch"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            opacity: loaded ? 1 : 0,
            width: size * grid,
            height: size * grid,
            transform: [
              { translateX: -(frame % grid) * size },
              { translateY: -Math.floor(frame / grid) * size },
            ],
          }}
        />
      )}
    </>
  );
}
