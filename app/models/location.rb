class Location < ApplicationRecord
  belongs_to :sector
  has_many :cargo_items, as: :owner, dependent: :destroy

  enum :location_type, %i[trade_hub mining_outpost shipyard agricultural industrial mining_site outpost]
end
