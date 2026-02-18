# Seed data for Vector Trade
# Item type enum indices: water=0, food=1, medicine=2, ore=3, electronics=4, gold=5, uranium=6
# Location type enum indices: trade_hub=0, mining_outpost=1, shipyard=2, agricultural=3, industrial=4, mining_site=5, outpost=6

SECTORS_DATA = [
  { name: "Central Hub", security: 0.9 },
  { name: "Industrial Belt", security: 0.6 },
  { name: "Outer Reach", security: 0.3 }
].freeze

# Locations grouped by sector
LOCATIONS_DATA = {
  "Central Hub" => [
    { name: "Nexus Prime", location_type: :trade_hub, x: 100, y: 100, description: "Main trading post, balanced prices", deposits: [] },
    { name: "Gateway Station", location_type: :trade_hub, x: 150, y: 80, description: "High traffic, good for electronics", deposits: [] },
    { name: "Port Authority", location_type: :shipyard, x: 80, y: 150, description: "Best upgrades, limited goods", deposits: [] },
    { name: "Relay Outpost", location_type: :outpost, x: 180, y: 130, description: "Small station, cheap supplies", deposits: [] }
  ],
  "Industrial Belt" => [
    { name: "Forge Station", location_type: :mining_outpost, x: 250, y: 200, description: "Buys ore at good prices", deposits: [] },
    { name: "Refinery Alpha", location_type: :industrial, x: 300, y: 180, description: "Industrial processing, buys ore", deposits: [] },
    { name: "Assembly Dock", location_type: :industrial, x: 280, y: 250, description: "Buys raw materials, sells electronics", deposits: [] },
    { name: "Scrap Yard", location_type: :outpost, x: 350, y: 220, description: "Random cheap goods", deposits: [] },
    { name: "Asteroid Field Alpha", location_type: :mining_site, x: 320, y: 280, description: "Mine ore here", deposits: [3, 3, 5] }
  ],
  "Outer Reach" => [
    { name: "Harvest Point", location_type: :agricultural, x: 450, y: 100, description: "Cheap food, cheap water", deposits: [] },
    { name: "Frontier Post", location_type: :outpost, x: 480, y: 180, description: "Buys everything at premium (risky!)", deposits: [] },
    { name: "Ice Rings", location_type: :mining_site, x: 500, y: 250, description: "Mine water here", deposits: [0, 0, 3] },
    { name: "Far Haven", location_type: :trade_hub, x: 520, y: 150, description: "Remote but excellent prices", deposits: [] }
  ]
}.freeze

# Market orders define what each location buys/sells
# price_buy = what the station pays when buying FROM player (nil = doesn't buy)
# price_sell = what the station charges when selling TO player (nil = doesn't sell)
MARKET_ORDERS_DATA = {
  # Central Hub - balanced trade hub prices
  "Nexus Prime" => [
    { item_type: :water, price_buy: 9, price_sell: 11, stock: 100 },
    { item_type: :food, price_buy: 14, price_sell: 16, stock: 100 },
    { item_type: :medicine, price_buy: 28, price_sell: 32, stock: 50 },
    { item_type: :ore, price_buy: 23, price_sell: 27, stock: 80 },
    { item_type: :electronics, price_buy: 75, price_sell: 85, stock: 30 }
  ],
  "Gateway Station" => [
    { item_type: :electronics, price_buy: 70, price_sell: 75, stock: 50 },
    { item_type: :medicine, price_buy: 27, price_sell: 33, stock: 40 }
  ],
  "Port Authority" => [
    { item_type: :medicine, price_buy: 25, price_sell: 28, stock: 80 },
    { item_type: :electronics, price_buy: 78, price_sell: 90, stock: 20 }
  ],
  "Relay Outpost" => [
    { item_type: :water, price_buy: 8, price_sell: 10, stock: 50 },
    { item_type: :food, price_buy: 13, price_sell: 15, stock: 50 }
  ],

  # Industrial Belt - buys raw materials, sells processed goods
  "Forge Station" => [
    { item_type: :ore, price_buy: 32, price_sell: nil, stock: 0 },
    { item_type: :water, price_buy: 12, price_sell: nil, stock: 0 }
  ],
  "Refinery Alpha" => [
    { item_type: :ore, price_buy: 30, price_sell: nil, stock: 0 },
    { item_type: :water, price_buy: nil, price_sell: 8, stock: 100 }
  ],
  "Assembly Dock" => [
    { item_type: :ore, price_buy: 28, price_sell: nil, stock: 0 },
    { item_type: :electronics, price_buy: nil, price_sell: 64, stock: 60 }
  ],
  "Scrap Yard" => [
    { item_type: :ore, price_buy: 20, price_sell: 22, stock: 30 },
    { item_type: :electronics, price_buy: 60, price_sell: 70, stock: 10 }
  ],
  "Asteroid Field Alpha" => [], # Mining site - no market

  # Outer Reach - high risk, high reward
  "Harvest Point" => [
    { item_type: :water, price_buy: nil, price_sell: 6, stock: 200 },
    { item_type: :food, price_buy: nil, price_sell: 10, stock: 200 },
    { item_type: :medicine, price_buy: 40, price_sell: nil, stock: 0 }
  ],
  "Frontier Post" => [
    { item_type: :water, price_buy: 15, price_sell: nil, stock: 0 },
    { item_type: :food, price_buy: 22, price_sell: nil, stock: 0 },
    { item_type: :medicine, price_buy: 45, price_sell: nil, stock: 0 },
    { item_type: :ore, price_buy: 35, price_sell: nil, stock: 0 },
    { item_type: :electronics, price_buy: 120, price_sell: nil, stock: 0 },
    { item_type: :gold, price_buy: 200, price_sell: nil, stock: 0 },
    { item_type: :uranium, price_buy: 280, price_sell: nil, stock: 0 }
  ],
  "Ice Rings" => [], # Mining site - no market
  "Far Haven" => [
    { item_type: :water, price_buy: 12, price_sell: 14, stock: 60 },
    { item_type: :food, price_buy: 18, price_sell: 20, stock: 60 },
    { item_type: :electronics, price_buy: 100, price_sell: 110, stock: 25 },
    { item_type: :gold, price_buy: 140, price_sell: 160, stock: 10 },
    { item_type: :uranium, price_buy: 180, price_sell: 220, stock: 5 }
  ]
}.freeze

# Hyperlane connections (bidirectional)
HYPERLANES_DATA = [
  # Central Hub (Green) internal
  ["Nexus Prime", "Gateway Station"],
  ["Nexus Prime", "Port Authority"],
  ["Gateway Station", "Relay Outpost"],
  ["Port Authority", "Relay Outpost"],

  # Cross-sector (Green -> Yellow)
  ["Relay Outpost", "Forge Station"],
  ["Gateway Station", "Assembly Dock"],

  # Industrial Belt (Yellow) internal
  ["Forge Station", "Refinery Alpha"],
  ["Refinery Alpha", "Assembly Dock"],
  ["Assembly Dock", "Scrap Yard"],
  ["Scrap Yard", "Asteroid Field Alpha"],
  ["Asteroid Field Alpha", "Forge Station"],

  # Cross-sector (Yellow -> Red)
  ["Assembly Dock", "Far Haven"],
  ["Scrap Yard", "Ice Rings"],

  # Outer Reach (Red) internal
  ["Harvest Point", "Frontier Post"],
  ["Frontier Post", "Ice Rings"],
  ["Ice Rings", "Far Haven"],
  ["Far Haven", "Harvest Point"],

  # Cross-sector (Green -> Red) - Long dangerous route
  ["Gateway Station", "Harvest Point"]
].freeze

# Starting user and ship
USER_DATA = {
  name: "Commander",
  credits: 1000
}.freeze

SHIP_DATA = {
  name: "Starter Hauler",
  state: :docked,
  max_cargo: 20,
  hull: 100,
  max_hull: 100,
  origin_name: "Nexus Prime",
  destination_name: "Nexus Prime"
}.freeze
