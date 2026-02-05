class CreateLocations < ActiveRecord::Migration[8.1]
  def change
    create_table :locations do |t|
      t.string :name
      t.references :sector, null: false, foreign_key: true
      t.integer :location_type
      t.integer :x
      t.integer :y
      t.text :description
      t.integer :deposits, array: true, default: []

      t.timestamps
    end
  end
end
