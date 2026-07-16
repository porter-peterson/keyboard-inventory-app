// src/data/mockBuilds.ts
import type { Build } from '../types/build';
import { mockCases } from './mockCases';
import { mockSwitches } from './mockSwitches';
import { mockKeycaps } from './mockKeycaps';

export const mockBuilds: Build[] = [
  {
    id: '1',
    case: mockCases.find(c => c.model === 'Quefrency Rev 4') || mockCases[0],
    switches: mockSwitches.find(s => s.name === 'Salmon') || mockSwitches[1],
    keycaps: mockKeycaps.find(k => k.name === 'PBT Burgundy and Gray') || mockKeycaps[8],
  },
  {
    id: '2',
    case: mockCases.find(c => c.model === 'Bakeneko 65') || mockCases[3],
    switches: mockSwitches.find(s => s.name === 'Aurora Series Clear') || mockSwitches[5],
    keycaps: mockKeycaps.find(k => k.name === 'Black on White') || mockKeycaps[4],
  },
  {
    id: '3',
    case: mockCases.find(c => c.model === 'Training Wheels 40') || mockCases[2],
    switches: mockSwitches.find(s => s.name === 'Red Ink V2') || mockSwitches[2],
    keycaps: mockKeycaps.find(k => k.name === 'Whale') || mockKeycaps[1],
  },
  {
    id: '4',
    case: mockCases.find(c => c.model === 'Planck Rev 7') || mockCases[5],
    switches: mockSwitches.find(s => s.name === 'Sunny Side Up') || mockSwitches[7],
    keycaps: mockKeycaps.find(k => k.name === 'LOTR Black Speech') || mockKeycaps[7],
  },
  {
    id: '5',
    case: mockCases.find(c => c.model === 'Arisu') || mockCases[1],
    switches: mockSwitches.find(s => s.name === 'Blue Macaw Silent Tactile') || mockSwitches[4],
    keycaps: mockKeycaps.find(k => k.name === 'Random Red + White') || mockKeycaps[2], // Set to your available light accent set
  },
  {
    id: '6',
    case: mockCases.find(c => c.model === 'DR-70F') || mockCases[4],
    switches: mockSwitches.find(s => s.name === 'Bluish White') || mockSwitches[3],
    keycaps: mockKeycaps.find(k => k.name === 'Enchanted Forest') || mockKeycaps[6],
  }
];