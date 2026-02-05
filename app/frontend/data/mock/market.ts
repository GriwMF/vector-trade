import type { MarketListing } from '@/types';

export const mockMarketListings: MarketListing[] = [
  { itemId: 'item-001', itemName: 'Titanium Ore', buyPrice: 52, sellPrice: 45, supply: 'abundant', demand: 'medium' },
  { itemId: 'item-002', itemName: 'Medical Supplies', buyPrice: 135, sellPrice: 120, supply: 'scarce', demand: 'high' },
  { itemId: 'item-003', itemName: 'Fuel Cells', buyPrice: 80, sellPrice: 72, supply: 'moderate', demand: 'high' },
  { itemId: 'item-004', itemName: 'Weapons Cache', buyPrice: 500, sellPrice: 420, supply: 'scarce', demand: 'low' },
  { itemId: 'item-005', itemName: 'Spice', buyPrice: 1200, sellPrice: 950, supply: 'scarce', demand: 'high' },
  { itemId: 'item-006', itemName: 'Water', buyPrice: 15, sellPrice: 8, supply: 'abundant', demand: 'low' },
  { itemId: 'item-007', itemName: 'Food Rations', buyPrice: 25, sellPrice: 18, supply: 'moderate', demand: 'medium' },
];
