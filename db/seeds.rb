# Load seed data
require_relative "seeds_data"

puts "Clearing existing data..."
MarketOrder.destroy_all
CargoItem.destroy_all
Ship.destroy_all
Hyperlane.destroy_all
Location.destroy_all
Sector.destroy_all
User.destroy_all

puts "Creating sectors..."
sectors = {}
SECTORS_DATA.each do |sector_data|
  sectors[sector_data[:name]] = Sector.create!(sector_data)
end
puts "  Created #{Sector.count} sectors"

puts "Creating locations..."
locations = {}
LOCATIONS_DATA.each do |sector_name, location_list|
  sector = sectors[sector_name]
  location_list.each do |location_data|
    location = Location.create!(location_data.merge(sector: sector))
    locations[location.name] = location
  end
end
puts "  Created #{Location.count} locations"

puts "Creating market orders..."
MARKET_ORDERS_DATA.each do |location_name, orders|
  location = locations[location_name]
  orders.each do |order_data|
    MarketOrder.create!(order_data.merge(location: location))
  end
end
puts "  Created #{MarketOrder.count} market orders"

puts "Creating hyperlanes..."
HYPERLANES_DATA.each do |loc1_name, loc2_name|
  Hyperlane.create!(
    location1: locations[loc1_name],
    location2: locations[loc2_name]
  )
end
puts "  Created #{Hyperlane.count} hyperlanes"

puts "Creating user..."
user = User.create!(USER_DATA)
puts "  Created user: #{user.name} with #{user.credits} credits"

puts "Creating starter ship..."
origin = locations[SHIP_DATA[:origin_name]]
destination = locations[SHIP_DATA[:destination_name]]
ship = Ship.create!(
  name: SHIP_DATA[:name],
  state: SHIP_DATA[:state],
  max_cargo: SHIP_DATA[:max_cargo],
  hull: SHIP_DATA[:hull],
  max_hull: SHIP_DATA[:max_hull],
  user: user,
  origin: origin,
  destination: destination
)
puts "  Created ship: #{ship.name} docked at #{origin.name}"

puts "\nSeeding complete!"
puts "  Sectors: #{Sector.count}"
puts "  Locations: #{Location.count}"
puts "  Hyperlanes: #{Hyperlane.count}"
puts "  Market Orders: #{MarketOrder.count}"
puts "  Users: #{User.count}"
puts "  Ships: #{Ship.count}"
