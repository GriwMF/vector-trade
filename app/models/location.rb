class Location < ApplicationRecord
  belongs_to :sector
  has_many :cargo_items, as: :owner, dependent: :destroy
  has_many :market_orders, dependent: :destroy

  # Hyperlane connections (both directions)
  has_many :hyperlanes_as_location1, class_name: 'Hyperlane', foreign_key: :location1_id, dependent: :destroy
  has_many :hyperlanes_as_location2, class_name: 'Hyperlane', foreign_key: :location2_id, dependent: :destroy

  enum :location_type, %i[trade_hub mining_outpost shipyard agricultural industrial mining_site outpost]

  # Get all connected location IDs
  def connected_location_ids
    ids_from_1 = hyperlanes_as_location1.pluck(:location2_id)
    ids_from_2 = hyperlanes_as_location2.pluck(:location1_id)
    (ids_from_1 + ids_from_2).uniq
  end

  # Check if this location has a shipyard
  def has_shipyard?
    location_type == 'shipyard'
  end

  # Check if this location is mineable
  def is_mineable?
    deposits.present? && deposits.any?
  end

  # Map deposit indices to readable resource info
  def deposit_resources
    return [] unless is_mineable?

    # Get unique deposit types with their info
    deposits.uniq.map do |deposit_index|
      item_type_key = CargoItem.item_types.key(deposit_index)
      next unless item_type_key

      item_data = CargoItem::ITEM_DATA[item_type_key.to_sym]
      {
        itemType: item_type_key,
        name: item_data[:name]
      }
    end.compact
  end

  # Serialize for frontend
  def as_frontend_json
    {
      id: id,
      name: name,
      locationType: location_type,
      x: x,
      y: y,
      description: description,
      deposits: deposits,
      sectorId: sector_id,
      securityLevel: sector.security_level,
      hasShipyard: has_shipyard?,
      isMineable: is_mineable?,
      depositResources: deposit_resources,
      connectedTo: connected_location_ids
    }
  end
end
