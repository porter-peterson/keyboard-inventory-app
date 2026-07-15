export interface Switch {
  id: string;
  action: 'Linear' | 'Tactile' | 'Clicky';
  actuationStyle: 'Mechanical' | 'Hall-Effect' | 'Optical' | 'Electro-Capacitive';
  actuationForce?: number;
  amount: number;
  brand: string;
  isFilmed?: boolean;
  isLubed?: boolean;
  mount: 'MX' | 'Alps' | 'Low-Profile';
  name: string;
  pinCount?: 3 | 5
  springWeight?: number;
}