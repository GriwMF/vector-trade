import type { Ship } from '@/types';

export const mockShips: Ship[] = [
  {
    id: 'ship-001',
    name: 'Stellar Wanderer',
    class: 'Corvette',
    status: 'docked',
    location: {
      systemId: 'sys-alpha',
      systemName: 'Alpha Centauri',
      stationId: 'sta-001',
      stationName: 'Nexus Prime',
    },
    stats: {
      hull: { current: 85, max: 100 },
      cargo: { used: 45, max: 120 },
      fuel: { current: 80, max: 100 },
      speed: 12,
    },
    credits: 24850,
  },
  {
    id: 'ship-002',
    name: 'Iron Merchant',
    class: 'Freighter',
    status: 'in_transit',
    location: {
      systemId: 'sys-beta',
      systemName: 'Beta Hydri',
    },
    stats: {
      hull: { current: 100, max: 100 },
      cargo: { used: 380, max: 500 },
      fuel: { current: 45, max: 100 },
      speed: 6,
    },
    credits: 156200,
    transitProgress: 67,
    transitDestination: 'Refinery Alpha',
    transitEta: '2h 34m',
  },
  {
    id: 'ship-003',
    name: 'Night Serpent',
    class: 'Interceptor',
    status: 'in_combat',
    location: {
      systemId: 'sys-gamma',
      systemName: 'Gamma Draconis',
    },
    stats: {
      hull: { current: 23, max: 60 },
      cargo: { used: 5, max: 30 },
      fuel: { current: 55, max: 80 },
      speed: 24,
    },
    credits: 8400,
  },
];
