import type { Switch } from '../types/index';

export const mockSwitches: Switch[] = [
  {
    id: '1',
    brand: 'Tecsee',
    name: 'Starlight Linear',
    amount: 110,
    action: 'Linear',
    actuationStyle: 'Mechanical',
    mount: 'MX',
    pinCount: 5,
    isLubed: true,
    isFilmed: false
  },
  {
    id: '2',
    brand: 'Kinetic Labs',
    name: 'Salmon',
    amount: 110,
    action: 'Tactile',
    actuationStyle: 'Mechanical',
    mount: 'MX',
    pinCount: 5,
    isLubed: true,
    isFilmed: true
  },
  {
    id: '3',
    brand: 'Gateron',
    name: 'Red Ink V2',
    amount: 40, // Specifically for your "Training Wheels 40"
    action: 'Linear',
    actuationStyle: 'Mechanical',
    mount: 'MX',
    pinCount: 5,
    isLubed: true,
    isFilmed: false
  },
  {
    id: '4',
    brand: 'TTC',
    name: 'Bluish White',
    amount: 110,
    action: 'Tactile',
    actuationStyle: 'Mechanical',
    mount: 'MX',
    pinCount: 3,
    isLubed: false,
    isFilmed: false
  },
  {
    id: '5',
    brand: 'Durock',
    name: 'Blue Macaw Silent Tactile',
    amount: 72,
    action: 'Tactile',
    actuationStyle: 'Mechanical',
    mount: 'MX',
    pinCount: 5,
    isLubed: false,
    isFilmed: false,
    springWeight: 67
  },
  {
    id: '6',
    brand: 'Wuque Studio',
    name: 'Aurora Series Clear',
    amount: 72,
    action: 'Linear',
    actuationStyle: 'Mechanical',
    mount: 'MX',
    pinCount: 5,
    isLubed: false,
    isFilmed: false
  },
  {
    id: '7',
    brand: 'Durock',
    name: 'Cherry Blossom',
    amount: 72,
    action: 'Linear',
    actuationStyle: 'Mechanical',
    mount: 'MX',
    pinCount: 5,
    isLubed: false,
    isFilmed: false,
    springWeight: 67
  },
  {
    id: '8',
    brand: 'Tecsee',
    name: 'Sunny Side Up',
    amount: 36,
    action: 'Linear',
    actuationStyle: 'Mechanical',
    mount: 'MX',
    pinCount: 5,
    isLubed: false,
    isFilmed: false,
    springWeight: 63.5
  }
];