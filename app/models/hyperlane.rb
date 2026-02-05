class Hyperlane < ApplicationRecord
  belongs_to :location1, class_name: 'Location'
  belongs_to :location2, class_name: 'Location'
end
