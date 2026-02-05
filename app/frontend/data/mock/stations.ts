import type { Station, Sector } from '@/types';

export const mockStations: Station[] = [
  // Central Hub (Green)
  {
    id: 'sta-001',
    name: 'Nexus Prime',
    systemId: 'sys-alpha',
    type: 'trade_hub',
    security: 'high',
    hasShipyard: true,
    isMinable: false,
    position: { x: 150, y: 200 },
    connectedTo: ['sta-002', 'sta-003'],
    description: 'Main trading post, balanced prices.'
  },
  {
    id: 'sta-002',
    name: 'Gateway Station',
    systemId: 'sys-alpha',
    type: 'trade_hub',
    security: 'high',
    hasShipyard: false,
    isMinable: false,
    position: { x: 100, y: 150 },
    connectedTo: ['sta-001', 'sta-004'],
    description: 'High traffic, good for electronics.'
  },
  {
    id: 'sta-003',
    name: 'Port Authority',
    systemId: 'sys-alpha',
    type: 'shipyard',
    security: 'high',
    hasShipyard: true,
    isMinable: false,
    position: { x: 200, y: 220 },
    connectedTo: ['sta-001', 'sta-004'],
    description: 'Best upgrades, limited goods.'
  },
  {
    id: 'sta-004',
    name: 'Relay Outpost',
    systemId: 'sys-alpha',
    type: 'outpost',
    security: 'high',
    hasShipyard: false,
    isMinable: false,
    position: { x: 180, y: 120 },
    connectedTo: ['sta-002', 'sta-003', 'sta-005'], // connects to Industrial Belt
    description: 'Small, cheap fuel.'
  },

  // Industrial Belt (Yellow)
  {
    id: 'sta-005',
    name: 'Forge Station',
    systemId: 'sys-beta',
    type: 'mining_outpost',
    security: 'medium',
    hasShipyard: false,
    isMinable: false,
    position: { x: 350, y: 150 },
    connectedTo: ['sta-004', 'sta-006', 'sta-009'],
    description: 'Buys ore at good prices.'
  },
  {
    id: 'sta-006',
    name: 'Refinery Alpha',
    systemId: 'sys-beta',
    type: 'industrial',
    security: 'medium',
    hasShipyard: false,
    isMinable: false,
    position: { x: 400, y: 180 },
    connectedTo: ['sta-005', 'sta-007'],
    description: 'Cheap fuel, buys ore.'
  },
  {
    id: 'sta-007',
    name: 'Assembly Dock',
    systemId: 'sys-beta',
    type: 'industrial',
    security: 'medium',
    hasShipyard: true,
    isMinable: false,
    position: { x: 380, y: 250 },
    connectedTo: ['sta-006', 'sta-008', 'sta-013'], // connects to Outer Reach
    description: 'Buys raw materials, sells electronics.'
  },
  {
    id: 'sta-008',
    name: 'Scrap Yard',
    systemId: 'sys-beta',
    type: 'outpost',
    security: 'medium',
    hasShipyard: false,
    isMinable: false,
    position: { x: 320, y: 280 },
    connectedTo: ['sta-007', 'sta-009', 'sta-012'], // connects to Outer Reach
    description: 'Random cheap goods.'
  },
  {
    id: 'sta-009',
    name: 'Asteroid Field Alpha',
    systemId: 'sys-beta',
    type: 'mining_site',
    security: 'medium',
    hasShipyard: false,
    isMinable: true,
    position: { x: 300, y: 200 },
    connectedTo: ['sta-005', 'sta-008'],
    description: 'Mine ore here.'
  },

  // Outer Reach (Red)
  {
    id: 'sta-010',
    name: 'Harvest Point',
    systemId: 'sys-gamma',
    type: 'agricultural',
    security: 'low',
    hasShipyard: false,
    isMinable: false,
    position: { x: 550, y: 100 },
    connectedTo: ['sta-011', 'sta-002'], // connects to Central Hub (long route)
    description: 'Cheap food, cheap water.'
  },
  {
    id: 'sta-011',
    name: 'Frontier Post',
    systemId: 'sys-gamma',
    type: 'outpost',
    security: 'low',
    hasShipyard: false,
    isMinable: false,
    position: { x: 600, y: 200 },
    connectedTo: ['sta-010', 'sta-012'],
    description: 'Buys everything at premium (risky!).'
  },
  {
    id: 'sta-012',
    name: 'Ice Rings',
    systemId: 'sys-gamma',
    type: 'mining_site',
    security: 'low',
    hasShipyard: false,
    isMinable: true,
    position: { x: 500, y: 300 },
    connectedTo: ['sta-011', 'sta-013', 'sta-008'],
    description: 'Mine water here.'
  },
  {
    id: 'sta-013',
    name: 'Far Haven',
    systemId: 'sys-gamma',
    type: 'trade_hub',
    security: 'low',
    hasShipyard: true,
    isMinable: false,
    position: { x: 550, y: 400 },
    connectedTo: ['sta-012', 'sta-010', 'sta-007'],
    description: 'Remote but excellent prices.'
  }
];

export const mockSectors: Sector[] = [
  {
    id: 'sec-core',
    name: 'Central Hub',
    security: 'high',
    stations: ['sta-001', 'sta-002', 'sta-003', 'sta-004'],
    bounds: { x: 50, y: 50, width: 200, height: 250 },
  },
  {
    id: 'sec-industrial',
    name: 'Industrial Belt',
    security: 'medium',
    stations: ['sta-005', 'sta-006', 'sta-007', 'sta-008', 'sta-009'],
    bounds: { x: 280, y: 100, width: 160, height: 250 },
  },
  {
    id: 'sec-outer',
    name: 'Outer Reach',
    security: 'low',
    stations: ['sta-010', 'sta-011', 'sta-012', 'sta-013'],
    bounds: { x: 480, y: 50, width: 180, height: 400 },
  },
];
