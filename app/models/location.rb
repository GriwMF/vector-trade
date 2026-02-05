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
      connectedTo: connected_location_ids
    }
  end
end
