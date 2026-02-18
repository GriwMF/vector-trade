class AddMiningTrackingToShips < ActiveRecord::Migration[8.1]
  def change
    add_column :ships, :mining_started_at, :datetime
    add_column :ships, :mining_cycles_collected, :integer, default: 0, null: false
  end
end
