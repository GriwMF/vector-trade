class CargoItem < ApplicationRecord
  belongs_to :owner, polymorphic: true

  validates :quantity, presence: true, numericality: { greater_than: 0 }

  enum :item_type, %i[water food medicine ore electronics gold uranium]

  ITEM_DATA = {
    water: { name: "Water", category: :commodity, base_price: 10, volume: 1, description: "Essential for life support" },
    food: { name: "Food", category: :commodity, base_price: 15, volume: 1, description: "Nutritional supplies" },
    medicine: { name: "Medicine", category: :commodity, base_price: 30, volume: 1, description: "Medical supplies and drugs" },
    ore: { name: "Ore", category: :commodity, base_price: 25, volume: 2, description: "Raw mining materials" },
    electronics: { name: "Electronics", category: :commodity, base_price: 80, volume: 1, description: "High-tech components" },
    gold: { name: "Gold", category: :rare, base_price: 150, volume: 1, description: "Precious metal, always in demand" },
    uranium: { name: "Uranium", category: :rare, base_price: 200, volume: 2, description: "Radioactive fuel, highly valuable" }
  }.freeze

  def item_data
    ITEM_DATA[item_type.to_sym]
  end

  # Serialize for frontend
  def as_frontend_json
    data = item_data
    {
      id: id,
      itemType: item_type,
      name: data[:name],
      quantity: quantity,
      volume: data[:volume],
      totalVolume: quantity * data[:volume],
      unitValue: data[:base_price],
      category: data[:category].to_s
    }
  end
end
