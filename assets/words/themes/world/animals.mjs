import { birds } from './birds.mjs';
import { woodland, moreAnimals } from './mammals.mjs';
import { insects } from './insects.mjs';
import { pets } from './pets.mjs';
import { plants } from './plants.mjs';
export const pictures = { ...birds, ...woodland, ...moreAnimals, ...insects, ...pets, ...plants };
