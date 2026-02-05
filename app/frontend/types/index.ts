export type FlashData = {
  notice?: string
  alert?: string
}

export type SharedProps = {}

export type ShipStatus = 'docked' | 'in_transit' | 'in_combat' | 'mining';
export type SecurityLevel = 'high' | 'medium' | 'low';
export type StationType = 'trade_hub' | 'mining_outpost' | 'shipyard' | 'agricultural' | 'industrial' | 'mining_site' | 'outpost';

export interface Ship {
  id: string;
  name: string;
  class: string;
  status: ShipStatus;
  location: {
    systemId: string;
    systemName: string;
    stationId?: string;
    stationName?: string;
  };
  stats: {
    hull: { current: number; max: number };
    cargo: { used: number; max: number };
    fuel: { current: number; max: number };
    speed: number;
  };
  credits: number;
  transitProgress?: number; // 0-100 if in transit
  transitDestination?: string;
  transitEta?: string;
}

export interface Station {
  id: string;
  name: string;
  systemId: string;
  type: StationType;
  security: SecurityLevel;
  hasShipyard: boolean;
  isMinable: boolean;
  position: { x: number; y: number }; // For SVG map
  connectedTo: string[]; // Station IDs for hyperlanes
  description?: string;
}

export interface Sector {
  id: string;
  name: string;
  security: SecurityLevel;
  stations: string[]; // Station IDs
  bounds: { x: number; y: number; width: number; height: number };
}

export interface CargoItem {
  id: string;
  name: string;
  quantity: number;
  unitValue: number;
  category: 'ore' | 'water' | 'food' | 'fuel' | 'electronics' | 'goods' | 'equipment';
}

export interface MarketListing {
  itemId: string;
  itemName: string;
  buyPrice: number;
  sellPrice: number;
  supply: 'abundant' | 'moderate' | 'scarce';
  demand: 'high' | 'medium' | 'low';
}

export interface Upgrade {
  id: string;
  name: string;
  category: 'hull' | 'cargo' | 'engine' | 'weapons';
  currentLevel: number;
  maxLevel: number;
  currentValue: number;
  nextValue: number;
  upgradeCost: number;
}
