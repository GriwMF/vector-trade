class Sector < ApplicationRecord
  has_many :locations, dependent: :destroy

  # Map security float to level string
  def security_level
    if security >= 0.7
      'high'
    elsif security >= 0.4
      'medium'
    else
      'low'
    end
  end

  # Serialize for frontend
  def as_frontend_json
    {
      id: id,
      name: name,
      security: security,
      securityLevel: security_level
    }
  end
end
