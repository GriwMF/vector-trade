class ActivityLog < ApplicationRecord
  belongs_to :user
  belongs_to :loggable, polymorphic: true

  enum :severity, %i[info success warning danger]

  validates :message, presence: true

  def as_frontend_json
    {
      id: id,
      time: created_at.strftime('%H:%M'),
      source: loggable&.name || 'System',
      message: message,
      severity: severity,
      createdAt: created_at.iso8601
    }
  end
end
