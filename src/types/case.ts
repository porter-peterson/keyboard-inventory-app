export interface Case {
  id: string;
  brand: string;
  color: string;
  hasWeight: boolean;
  layout: string;
  material: string;
  model: string;
  pcpType: 'Solder' | 'Hotswap';
  plate: string;
  software?: 'ZMK' | 'QMK' | 'Other';
  switchCount: number;
  weightColor?: string;
  weightMaterial?: string;
}
