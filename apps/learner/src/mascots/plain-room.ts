/** Mixes two colours written as #rrggbb. */
export function blend(a: string, b: string, t: number) {
  const part = (color: string, i: number) => parseInt(color.slice(i, i + 2), 16);
  const mixed = [1, 3, 5].map((i) => Math.round(part(a, i) * (1 - t) + part(b, i) * t));
  return '#' + mixed.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** The colours of a room in which nothing has been drawn yet: a warm wall, light and a floor. */
export function roomColors(color: string, night = false) {
  const wall = blend(color, '#ffc98a', 0.3);
  const colors = {
    wall: [wall, blend(color, '#cf8a58', 0.42)],
    light: '#fff6e4',
    skirting: blend(wall, '#ffffff', 0.45),
    floor: [blend(color, '#a96b41', 0.8), blend(color, '#7c4627', 0.86)],
  };
  if (!night) return colors;
  const dark = (part: string) => blend(part, '#15263a', 0.72);
  return {
    wall: colors.wall.map(dark),
    light: '#d89a5b',
    skirting: dark(colors.skirting),
    floor: colors.floor.map(dark),
  };
}

/** Stands in for a character without a place of its own. Nothing in it moves. */
export const plainRoom = (color: string) => ({
  ms: 0,
  draw(_t: number, scope: string, { night = false }: { night?: boolean } = {}) {
    const { wall, light, skirting, floor } = roomColors(color, night);
    const down = (id: string, [from, to]: string[]) =>
      `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${from}"/>` +
      `<stop offset="1" stop-color="${to}"/></linearGradient>`;
    return (
      `<defs>${down(scope + '-wall', wall)}${down(scope + '-floor', floor)}` +
      `<radialGradient id="${scope}-light"><stop stop-color="${light}" stop-opacity=".9"/>` +
      `<stop offset=".55" stop-color="${light}" stop-opacity=".5"/>` +
      `<stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient></defs>` +
      `<rect width="900" height="900" fill="url(#${scope}-wall)"/>` +
      `<circle cx="450" cy="300" r="430" fill="url(#${scope}-light)"/>` +
      `<rect y="738" width="900" height="22" fill="${skirting}"/>` +
      `<rect y="760" width="900" height="140" fill="url(#${scope}-floor)"/>`
    );
  },
});
