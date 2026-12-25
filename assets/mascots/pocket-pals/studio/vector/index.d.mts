interface Performer {
  id: string;
}

export const castMembers: Performer[];
export function stillPhase(actor: Performer, event: string): number;
export function pose(
  actor: Performer,
  event: string,
  phase: number,
  options?: {
    scope?: string;
    shadow?: boolean;
    take?: number;
    gaze?: { x: number; y: number };
    on?: number;
  }
): string;
