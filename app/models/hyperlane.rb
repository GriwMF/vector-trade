class Hyperlane < ApplicationRecord
  belongs_to :location1, class_name: 'Location'
  belongs_to :location2, class_name: 'Location'

  # Serialize for frontend
  def as_frontend_json
    {
      id: id,
      location1Id: location1_id,
      location2Id: location2_id
    }
  end
end
