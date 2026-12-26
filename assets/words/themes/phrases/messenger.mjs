/** A small conversation, drawn in the same 144 × 220 screen space on every phone. */
export function messenger(
  s,
  x,
  y,
  content,
  { scale = 1, angle = 0, who = 'cat', online = true } = {}
) {
  return s.at(
    x,
    y,
    s.raised(s.pill(0, 0, 172, 278, 27), 'navy', 7) +
      s.box(0, 0, 146, 224, 14, 'paper') +
      s.line('M-16-124H13M-18 126H18', '#aec4de', 6) +
      s.path('M-73-67V-96Q-73-112-57-112H57Q73-112 73-96V-67Z', 'teal') +
      s.oval(-45, -90, 17, 17, 'cream') +
      s.portrait(who, 'smile', -45, -89, 28) +
      s.line('M-17-90H25', 'paper', 6, 0.84) +
      s.oval(50, -90, 9, 9, 'paper') +
      s.oval(50, -90, 6, 6, online ? 'leaf' : 'steel') +
      content,
    { scale, angle }
  );
}

/** Avatars belong to contacts, even when they are away from the screen. */
export function avatar(s, who, mood, x, y, size, tone = 'sky') {
  return s.at(
    x,
    y,
    s.oval(0, 3, 44, 44, 'navy', 0.18) +
      s.oval(0, 0, 44, 44, 'paper') +
      s.oval(0, 0, 39, 39, tone) +
      s.portrait(who, mood, 0, 0, 62),
    { scale: size / 88 }
  );
}
