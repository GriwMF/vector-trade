class Ship < ApplicationRecord
  belongs_to :user
  belongs_to :destination, class_name: 'Location', optional: true
  belongs_to :origin, class_name: 'Location', optional: true
  has_many :cargo_items, as: :owner, dependent: :destroy

  enum :state, %i[docked traveling mining combat]
end
