# README

This README would normally document whatever steps are necessary to get the
application up and running.

Things you may want to cover:

* Ruby version

* System dependencies

* Configuration

* Database creation

* Database initialization

* How to run the test suite

* Services (job queues, cache servers, search engines, etc.)

* Deployment instructions

* ...

Based on the GDD, here's what's missing for MVP:

  Core Mechanics

  1. Ship Upgrades
    • Upgrades Tab UI exists but is non-functional
    • Need: Backend logic to upgrade max_cargo and max_hull
    • Need: Credit costs that scale with level
    • Need: Shipyard check (only upgrade at locations with shipyard)
  2. Mining System
    • Locations have deposits array but mining isn't implemented
    • Need: "Mine" button in Cargo tab at mining_site locations
    • Need: Mining timer similar to travel
    • Need: Resource extraction into cargo hold
  3. Encounter System
    • No random events on arrival
    • GDD specifies: pirate attacks, smooth sailing, discoveries
    • Tied to sector security level


  UI/Polish

  4. Travel Timer System
    • Currently travel is instant
    • GDD specifies: travel time calculation, countdown timer, ship locked during transit
    • Need: TravelService to calculate time, frontend countdown, arrival handling
  5. Travel Progress UI
    • Overview Tab mentions "travel progress bar" - not implemented
    • Frontend countdown when ship is traveling
  6. Price Comparison Hints
    • Market Tab should show hints if player knows other station prices
    • Currently no price memory/comparison
  7. Mobile Responsive
    • Not verified/tested


  Lower Priority for MVP

  8. Sound Effects - Nice to have
  9. Dynamic Price Variance - Prices are static in seed data, GDD describes formulas (0.6x-1.5x based on
      location type)


  ────────────────────────────────────────

  Recommended MVP priority order:
  1. Travel timer (gives travel meaning)
  2. Ship upgrades (progression loop)
  3. Mining (alternative to buying)
  4. Encounters (risk/reward for low-security zones)
