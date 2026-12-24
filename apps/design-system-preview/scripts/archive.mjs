import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

/** Original cast, films and other heavy sources. Kept beside the checkout, outside git. */
export const archive = resolve(import.meta.dirname, '../../../archive');
export const hasArchive = existsSync(resolve(archive, 'assets/mascots/characters'));
