export type FlashData = {
  notice?: string
  alert?: string
}

export type SharedProps = {
  user?: User;
}

// Enums matching backend
export type ShipState = 'docked' | 'traveling' | 'mining' | 'combat';
export type SecurityLevel = 'high' | 'medium' | 'low';
export type LocationType = 'trade_hub' | 'mining_outpost' | 'shipyard' | 'agricultural' | 'industrial' | 'mining_site' | 'outpost';
export type ItemType = 'water' | 'food' | 'medicine' | 'ore' | 'electronics' | 'gold' | 'uranium';
export type ItemCategory = 'commodity' | 'rare';

// User from backend
export interface User {
  id: number;
  name: string;
  credits: number;
}

// Ship from backend
export interface Ship {
  id: number;
  name: string;
  state: ShipState;
  hull: number;
  maxHull: number;
  maxCargo: number;
  cargoUsed: number;
  arrivalTime: string | null;
  origin: { id: number; name: string } | null;
  destination: { id: number; name: string } | null;
}

// Location (was Station) from backend
export interface Location {
  id: number;
  name: string;
  locationType: LocationType;
  x: number;
  y: number;
  description: string | null;
  deposits: number[];
  sectorId: number;
  securityLevel: SecurityLevel;
  hasShipyard: boolean;
  isMineable: boolean;
  connectedTo: number[]; // Location IDs
}

// Sector from backend
export interface Sector {
  id: number;
  name: string;
  security: number;
  securityLevel: SecurityLevel;
}

// Hyperlane from backend
export interface Hyperlane {
  id: number;
  location1Id: number;
  location2Id: number;
}

// CargoItem from backend
export interface CargoItem {
  id: number;
  itemType: ItemType;
  name: string;
  quantity: number;
  volume: number;
  totalVolume: number;
  unitValue: number;
  category: string;
}

// MarketOrder from backend
export interface MarketOrder {
  id: number;
  itemType: ItemType;
  itemName: string;
  priceBuy: number | null;
  priceSell: number | null;
  stock: number;
  locationId: number;
}

// Upgrade - for future implementation
export interface Upgrade {
  id: number;
  name: string;
  category: 'hull' | 'cargo' | 'engine' | 'weapons';
  currentLevel: number;
  maxLevel: number;
  currentValue: number;
  nextValue: number;
  upgradeCost: number;
}
