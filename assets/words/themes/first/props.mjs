import { food } from './food.mjs';
import { room } from './room.mjs';
import { trip } from './trip.mjs';
import { daily } from './daily.mjs';
import { things } from './things.mjs';
import { signs } from './signs.mjs';

export const props = { ...food, ...room, ...trip, ...daily, ...things, ...signs };
