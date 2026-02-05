GAME DESIGN DOCUMENT: PROJECT "VECTOR TRADE"

Working Title: Vector Trade Systems
Genre: Persistent Browser-Based Game (PBBG) / Sci-Fi Logistics Sim / RPG
Platform: Web (Desktop First, Mobile Adaptive)
Tech Stack: Ruby on Rails 8, Inertia.js (React/Vue), PostgreSQL, TailwindCSS

Visual Style: "Tactical OS"
- Dark mode interface with high-contrast data
- Data tables, lists, and status panels
- SVG schematics for maps and ship diagrams
- Monospace fonts for "data readouts"
- NOTE: This is a modern browser game with terminal-inspired aesthetics, NOT a CLI/text-based game. Players interact via buttons, dropdowns, and standard web UI patterns styled to evoke a "ship operator console" feel.

---

1. VISION

High Concept: A space logistics simulator. The player acts as a remote ship operator, managing their vessel through a tactical interface rather than a cockpit view. Gameplay centers on route planning, cargo optimization, and market arbitrage.

Core Loop: Buy Cargo -> Set Destination -> Travel (with risks) -> Sell Cargo -> Upgrade Ship -> Repeat

MVP Goal: A satisfying loop of hauling cargo between stations, managing limited cargo space, and earning credits. No login friction, no complex account management.

---

2. GAMEPLAY MECHANICS

2.1. The Ship (The Protagonist)

MVP: The player controls one ship.

Future: The player can own multiple ships, each operating independently. This opens up strategic depth:
- Assign ships to different trade routes
- Specialize ships (hauler, combat escort, scout)
- Manage a small fleet from the dashboard
- Ships can operate in parallel (not "1 active at a time")

Design Note: Multi-ship gameplay leans into strategy/management. We'll evaluate this after MVP based on player feedback.

2.2. Travel System (World Structure)

The game world consists of:
- **Sectors**: Visual/thematic groupings (e.g., "Core Worlds", "Frontier", "Mining Belt")
- **Stations**: The actual nodes where gameplay happens (trade hubs, outposts, shipyards)
- **Hyperlanes**: Connections between stations (edges on the graph)

Each Station belongs to a Sector. Sectors provide:
- Visual grouping on the map (color-coded regions)
- Thematic flavor (industrial vs agricultural vs lawless)
- Security level baseline (affects encounter odds)

Movement Flow:
1. Player is docked at a Station
2. Player selects a destination from connected stations (dropdown)
3. Player clicks "Launch" → Ship undocks and begins travel
4. Travel timer ticks (ship is locked: no trading, no refitting)
5. On arrival: Encounter check (pirate attack, smooth sailing, discovery)
6. Ship auto-docks at destination station

The Map: An SVG visualization showing sectors as regions and stations as nodes with hyperlane connections. For MVP, the map is informational only—players use dropdowns to select destinations, not map clicks.

2.3. Economy (Loot & Logistics)

**Credits**: Universal currency.

**Commodities**: Bulk goods for trading (Water, Ore, Food, Electronics, Luxury Goods).
- Price varies by station type and supply/demand
- Core gameplay: Buy low at production stations, sell high at consumption stations

**Equipment** (Post-MVP):
- Functional items (Lasers, Engines, Shield Generators)
- Tier 1: Bought from NPC Markets
- Tier 2+: Looted from wrecks or crafted

2.4. Ship Upgrades (Simplified for MVP)

MVP Approach: Simple stat-based system instead of complex fitting.

Ship has the following stats:
- **max_cargo**: How much you can haul
- **hull / max_hull**: Current and maximum HP (survivability in encounters)

Note: Engine upgrades and scanner range deferred to post-MVP.

Upgrade Flow:
1. Dock at a location with shipyard services
2. View current ship stats and upgrade costs
3. Click "Upgrade" button next to desired stat
4. Pay credits → stat improves (increases max_cargo or max_hull)

This avoids the complexity of slot-based fitting for MVP while still providing progression.

Future (Post-MVP): Full fitting system with:
- Slot types: High (Weapons), Med (Shields/Scanners), Low (Cargo/Engines)
- Resource constraints: CPU and Powergrid limits
- Module drag-and-drop from cargo hold to slots
- Trade-off puzzles: Cargo Expander vs. Shield Booster

---

3. USER INTERFACE (UI/UX)

The UI is styled as a futuristic ship operator console—clean, data-dense, but using standard web interactions (buttons, dropdowns, tables).

3.1. Global Sidebar (Left Panel)

Persistent navigation:
- **Dashboard**: Overview (Credits, Ship Status, Current Location)
- **Ships**: Ship management (MVP: single ship view)
- **Contracts**: Mission log (Post-MVP)
- **Map**: Sector/system visualization
- **Settings**: Game options

3.2. Ship Panel

The ship card displays:
- Ship name and class
- Current location (system/station)
- Status (Docked / In Transit / In Combat)
- Key stats (Cargo used/max, Hull, Credits)

Quick Actions (shown directly on ship card):
- **[Destination ▼]**: Dropdown to select target system/station
- **[Launch]**: Begin travel to selected destination (when docked)
- **[View Details]**: Open full ship management view

3.3. Ship Detail View (Main Gameplay Screen)

Tabbed interface for detailed ship management:

**Overview Tab**:
- Ship status (Hull HP, current location)
- Travel progress bar (when in transit)
- "Dock" / "Undock" button

**Cargo Tab**:
- Inventory list with quantities
- Jettison option for items
- Cargo capacity meter

**Market Tab** (only when docked):
- Station's buy/sell prices in a table
- Quick buy/sell with quantity input
- Price comparison hints (if you know other station prices)

**Upgrades Tab** (only when docked at shipyard):
- Current stats with upgrade costs
- "Upgrade" buttons for each stat

**Navigation Tab**:
- List of reachable systems with travel times
- Alternative to dashboard destination dropdown
- SVG map preview (informational)

---

4. TECHNICAL ARCHITECTURE (Rails Schema)

Authentication: Bypassed for MVP. ApplicationController returns User.first as current_user.

Database Schema (PostgreSQL):

**1. User**
- name (String)
- credits (Integer, default: 0)
- Note: No password/email for MVP

**2. Sector**
- name (String, e.g., "Core Worlds", "Outer Rim")
- security (Float: 0.0 - 1.0, baseline for locations in sector)

**3. Location**
- sector_id (References Sector)
- name (String)
- location_type (Integer enum: trade_hub, mining_outpost, shipyard, agricultural, industrial, mining_site, outpost)
- x, y (Integer, for SVG map positioning)
- description (Text, flavor text for the location)
- deposits (Integer array, stores item_type enum values for minable resources)

**4. Hyperlane**
- location1_id (References Location)
- location2_id (References Location)
- Note: Bidirectional connection between locations

**5. Ship**
- user_id (References User)
- name (String)
- state (Integer enum: docked, traveling, mining, combat)
- origin (References Location; current/departure location)
- destination (References Location; target when traveling)
- arrival_time (DateTime, for travel timer)
- max_cargo (Integer)
- hull (Integer, current HP)
- max_hull (Integer, maximum HP)

**6. CargoItem**
- owner_type (String: "Ship" or "Location") — Polymorphic
- owner_id (Integer)
- item_type (Integer enum: water, food, medicine, ore, electronics, gold, uranium)
- quantity (Integer)

Item Properties (defined in CargoItem::ITEM_DATA hash):
| Item Type | Category | Base Price | Volume | Description |
|-----------|----------|------------|--------|-------------|
| water | commodity | 10 | 1 | Essential for life support |
| food | commodity | 15 | 1 | Nutritional supplies |
| medicine | commodity | 30 | 1 | Medical supplies and drugs |
| ore | commodity | 25 | 2 | Raw mining materials |
| electronics | commodity | 80 | 1 | High-tech components |
| gold | rare | 150 | 1 | Precious metal, always in demand |
| uranium | rare | 200 | 2 | Radioactive fuel, highly valuable |

**7. MarketOrder**
- location_id (References Location)
- item_type (Integer enum, matches CargoItem item_type)
- price_buy (Integer, location buys at this price)
- price_sell (Integer, location sells at this price)
- stock (Integer, available quantity)

---

5. DEVELOPMENT ROADMAP

**PHASE 1: The Prototype** (Sprint 1)
Goal: A working prototype where User.first can travel and see database updates.

Tasks:
- Rails 8 setup with Inertia.js (React)
- Database migrations for core models
- Seed data: 1 User, 3 Sectors, ~12 Stations, hyperlane connections, 1 Ship
- Bypass auth (current_user = User.first)
- Basic UI shell: Sidebar + Ship Panel
- TravelService: Calculate travel time, update ship state
- Travel timer: Frontend countdown with arrival handling
- Destination dropdown + Launch button

**PHASE 2: Trade & Cargo** (Sprint 2)
Goal: Give purpose to travel.

Tasks:
- Inventory system: InventoryStack CRUD operations
- Cargo UI: List items in hold, show capacity
- Market UI: Buy/Sell tables with price and quantity
- Economy seed: Stations with varied commodity prices
- Basic profit loop: Buy low → fly → sell high

**PHASE 3: Upgrades & Progression** (Sprint 3)
Goal: Meaningful progression.

Tasks:
- Ship upgrade system (cargo, engine, hull)
- Shipyard station type with upgrade UI
- Upgrade costs scaling with level
- Travel time affected by engine level
- Encounter system (random events on arrival)

**PHASE 4: Polish & Content** (Sprint 4)
Goal: Playable vertical slice.

Tasks:
- SVG map visualization (sectors, systems, hyperlanes)
- More commodities and price variance logic
- Encounter variety (pirates, discoveries, traders)
- Basic sound effects and visual feedback
- Mobile-responsive layout adjustments

**FUTURE CONSIDERATIONS** (Post-MVP):
- Multi-ship fleet management
- Full fitting system with modules
- Contracts/missions system
- Player-to-player trading
- Combat mechanics
- Crafting system

---

6. WORLD CONTENT (MVP)

6.1 Sectors (3 total)

| Sector | Theme | Security | Color (by security) |
|--------|-------|----------|---------------------|
| Central Hub | Trade/Administration | 0.9 (High) | Green |
| Industrial Belt | Mining/Manufacturing | 0.6 (Medium) | Yellow |
| Outer Reach | Frontier/Lawless | 0.3 (Low) | Red |

Security Color Scale:
- 0.7 - 1.0 = Green (safe, patrols, low pirate chance)
- 0.4 - 0.6 = Yellow (moderate risk)
- 0.0 - 0.3 = Red (dangerous, high pirate chance, best prices)

6.2 Stations (13 total)

**Central Hub - Green Zone (4 stations)**

| Station | Type | Has Shipyard | Minable | Notes |
|---------|------|--------------|---------|-------|
| Nexus Prime | trade_hub | Yes | No | Main trading post, balanced prices |
| Gateway Station | trade_hub | No | No | High traffic, good for electronics |
| Port Authority | shipyard | Yes | No | Best upgrades, limited goods |
| Relay Outpost | outpost | No | No | Small, cheap fuel |

**Industrial Belt - Yellow Zone (5 stations)**

| Station | Type | Has Shipyard | Minable | Notes |
|---------|------|--------------|---------|-------|
| Forge Station | mining_outpost | No | No | Buys ore at good prices |
| Refinery Alpha | industrial | No | No | Cheap fuel, buys ore |
| Assembly Dock | industrial | Yes | No | Buys raw materials, sells electronics |
| Scrap Yard | outpost | No | No | Random cheap goods |
| Asteroid Field Alpha | mining_site | No | Yes | Mine ore here |

**Outer Reach - Red Zone (4 stations)**

| Station | Type | Has Shipyard | Minable | Notes |
|---------|------|--------------|---------|-------|
| Harvest Point | agricultural | No | No | Cheap food, cheap water |
| Frontier Post | outpost | No | No | Buys everything at premium (risky!) |
| Ice Rings | mining_site | No | Yes | Mine water here |
| Far Haven | trade_hub | Yes | No | Remote but excellent prices |

6.3 Mining Mechanic

**Mining Sites**: Special locations where player can extract resources instead of buying them. Minable resources are defined in the location's `deposits` array (stores item_type enum indices).

Mining Flow:
1. Dock at a mining_site location
2. Click "Mine" button (available in Cargo tab)
3. Mining takes time (similar to travel timer)
4. On completion: Gain resources from the location's deposits directly into cargo hold
5. Risk: Mining in low-security zones may trigger pirate encounters

Example deposits configuration:
- Asteroid Field Alpha: deposits = [3] (ore)
- Ice Rings: deposits = [0] (water)
- Rich asteroid fields might include rare deposits: [3, 5] (ore + gold)
- Dangerous sites: [6] (uranium) - high reward but red zone

Mining is free but time-consuming. Trade-off: Mine for free goods vs. buy and move faster.

6.4 Commodities (7 types)

**Standard Commodities** (common trade goods):
| Commodity | Base Price | Volume | Source | Best Sell Locations |
|-----------|------------|--------|--------|---------------------|
| Water | 10 | 1 | Ice Rings (mine), Harvest Point | Industrial stations, Frontier Post |
| Food | 15 | 1 | Harvest Point | All non-agricultural stations |
| Medicine | 30 | 1 | Port Authority, trade hubs | Frontier stations, outposts |
| Ore | 25 | 2 | Asteroid Field Alpha (mine) | Forge Station, Refinery Alpha |
| Electronics | 80 | 1 | Assembly Dock | Frontier Post (+50%), Far Haven |

**Rare Goods** (high risk/reward):
| Commodity | Base Price | Volume | Source | Notes |
|-----------|------------|--------|--------|-------|
| Gold | 150 | 1 | Rare asteroid deposits | Always in demand, luxury trade |
| Uranium | 200 | 2 | Dangerous mining sites | High value, risky to transport |

6.5 Price Variance Rules

Locations modify base_price based on role:
- **Produces/Mines**: Sells at 0.6x - 0.8x base price
- **Consumes/Needs**: Buys at 1.2x - 1.5x base price
- **Danger Premium**: Low-security locations pay +20-50% more (risk/reward)
- **Neutral**: Sells at 1.0x, buys at 0.9x

Example Trade Route (Safe):
- Mine Ore at Asteroid Field Alpha (free)
- Sell at Forge Station (25 × 1.3 = 32.5 credits per ore)

Example Trade Route (Risky):
- Buy Electronics at Assembly Dock (80 × 0.8 = 64 credits)
- Sell at Frontier Post (80 × 1.5 = 120 credits) — but red zone!

Example Trade Route (High Risk/High Reward):
- Mine Uranium at dangerous mining site (free but risky)
- Sell at Far Haven (200 × 1.3 = 260 credits)

6.6 Hyperlane Network (Graph)

```
Central Hub (Green):
  Nexus Prime <-> Gateway Station
  Nexus Prime <-> Port Authority
  Gateway Station <-> Relay Outpost
  Port Authority <-> Relay Outpost

Cross-sector (Green -> Yellow):
  Relay Outpost <-> Forge Station
  Gateway Station <-> Assembly Dock

Industrial Belt (Yellow):
  Forge Station <-> Refinery Alpha
  Refinery Alpha <-> Assembly Dock
  Assembly Dock <-> Scrap Yard
  Scrap Yard <-> Asteroid Field Alpha
  Asteroid Field Alpha <-> Forge Station

Cross-sector (Yellow -> Red):
  Assembly Dock <-> Far Haven
  Scrap Yard <-> Ice Rings

Outer Reach (Red):
  Harvest Point <-> Frontier Post
  Frontier Post <-> Ice Rings
  Ice Rings <-> Far Haven
  Far Haven <-> Harvest Point

Cross-sector (Green -> Red) - Long dangerous route:
  Gateway Station <-> Harvest Point
```

6.7 Starting Conditions

- Player starts docked at **Nexus Prime** (safe green zone)
- Starting credits: 1000
- Starting ship: "Starter Hauler"
  - max_cargo: 20
  - max_hull: 100
  - hull: 100
  - state: docked
  - origin: Nexus Prime
  - destination: Nexus Prime (same as origin when docked)
