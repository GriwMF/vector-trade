class User < ApplicationRecord
  has_many :ships, dependent: :destroy

  # Serialize for frontend
  def as_frontend_json
    {
      id: id,
      name: name,
      credits: credits
    }
  end
end
