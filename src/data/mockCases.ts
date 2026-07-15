// src/data/mockInventory.ts
import type { Case } from '../types/index'; // Adjust path if necessary

export const mockCases: Case[] = [
  {
    id: '1',
    brand: 'Keebio',
    model: 'Quefrency Rev 4',
    layout: '65% Split', // Split layout
    material: '3D Printed Plastic',
    color: 'Clear Top, White Bottom',
    plate: 'FR4',
    pcbType: 'Hotswap',
    switchCount: 65,
    hasWeight: false,
    software: 'QMK'
  },
  {
    id: '2',
    brand: 'Nico and Steph Studios',
    model: 'Arisu',
    layout: '65% Alice/Ergo',
    material: 'Acrylic',
    color: 'Frosted Clear',
    plate: 'Acrylic',
    pcbType: 'Hotswap',
    switchCount: 68,
    hasWeight: false,
    software: 'QMK'
  },
  {
    id: '3',
    brand: 'LazyDesigners',
    model: 'Training Wheels 40',
    layout: '40% Ortholinear',
    material: '3D Printed Plastic',
    color: 'Red',
    plate: 'Integrated',
    pcbType: 'Solder',
    switchCount: 48,
    hasWeight: false,
    software: 'QMK'
  },
  {
    id: '4',
    brand: 'CannonKeys',
    model: 'Bakeneko 65',
    layout: '65%',
    material: 'Aluminum',
    color: 'Green',
    plate: 'FR4',
    pcbType: 'Hotswap',
    switchCount: 67,
    hasWeight: true,
    weightMaterial: 'Zinc',
    weightColor: 'Silver Finished',
    software: 'QMK'
  },
  {
    id: '5',
    brand: 'Daring Run',
    model: 'DR-70F',
    layout: '70% / F-Rowless',
    material: 'Aluminum',
    color: 'Off White',
    plate: 'Aluminum',
    pcbType: 'Hotswap',
    switchCount: 71,
    hasWeight: true,
    weightMaterial: 'Aluminum',
    weightColor: 'Match / Contrast Accent',
    software: 'QMK'
  },
  {
    id: '6',
    brand: 'OLKB x Drop',
    model: 'Planck Rev 7',
    layout: '40% Ortholinear',
    material: 'Aluminum',
    color: 'Black',
    plate: 'Steel',
    pcbType: 'Hotswap',
    switchCount: 47,
    hasWeight: false,
    software: 'QMK'
  }
];