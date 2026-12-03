// Global motion for Arimis: runs once on the client before the first page initializes.
import { startRide } from './ride';
import { startUI } from './ui';
import { terrainTransition } from './transition';

export function setupMotion() {
  terrainTransition();
  startRide();
  startUI();
}
