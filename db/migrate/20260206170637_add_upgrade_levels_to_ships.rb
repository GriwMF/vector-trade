class AddUpgradeLevelsToShips < ActiveRecord::Migration[8.1]
  def change
    add_column :ships, :cargo_level, :integer, default: 1, null: false
    add_column :ships, :hull_level, :integer, default: 1, null: false
  end
end
