class MarketOrder < ApplicationRecord
  belongs_to :location

  enum :item_type, %i[water food medicine ore electronics gold uranium]

  # Get item data from CargoItem
  def item_data
    CargoItem::ITEM_DATA[item_type.to_sym]
  end

  # Serialize for frontend
  def as_frontend_json
    data = item_data
    {
      id: id,
      itemType: item_type,
      itemName: data[:name],
      priceBuy: price_buy,
      priceSell: price_sell,
      stock: stock,
      locationId: location_id,
      volume: data[:volume]
    }
  end
end
