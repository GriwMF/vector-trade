class Ship < ApplicationRecord
  belongs_to :user
  belongs_to :destination, class_name: 'Location', optional: true
  belongs_to :origin, class_name: 'Location', optional: true
  has_many :cargo_items, as: :owner, dependent: :destroy

  enum :state, %i[docked traveling mining combat]

  # Calculate total cargo volume used
  def cargo_used
    cargo_items.sum { |item| item.quantity * (item.item_data[:volume] || 1) }
  end

  # Serialize for frontend
  def as_frontend_json
    {
      id: id,
      name: name,
      state: state,
      hull: hull,
      maxHull: max_hull,
      maxCargo: max_cargo,
      cargoUsed: cargo_used,
      arrivalTime: arrival_time&.iso8601,
      origin: origin ? { id: origin.id, name: origin.name } : nil,
      destination: destination ? { id: destination.id, name: destination.name } : nil
    }
  end
end
