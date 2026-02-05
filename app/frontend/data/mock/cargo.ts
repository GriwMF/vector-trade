import type { CargoItem } from '@/types';

export const mockCargoItems: CargoItem[] = [
  { id: 'cargo-001', name: 'Titanium Ore', quantity: 25, unitValue: 45, category: 'ore' },
  { id: 'cargo-002', name: 'Medical Supplies', quantity: 10, unitValue: 120, category: 'goods' },
  { id: 'cargo-003', name: 'Luxury Textiles', quantity: 5, unitValue: 350, category: 'goods' },
  { id: 'cargo-004', name: 'Salvaged Parts', quantity: 40, unitValue: 15, category: 'equipment' },
  { id: 'cargo-005', name: 'Water', quantity: 100, unitValue: 10, category: 'water' },
  { id: 'cargo-006', name: 'Fuel Cells', quantity: 50, unitValue: 20, category: 'fuel' },
];
