class CreateShips < ActiveRecord::Migration[8.1]
  def change
    create_table :ships do |t|
      t.references :user, null: false, foreign_key: true
      t.string :name
      t.integer :state
      t.references :destination, foreign_key: { to_table: :locations }
      t.references :origin, foreign_key: { to_table: :locations }
      t.datetime :arrival_time
      t.integer :max_cargo
      t.integer :hull
      t.integer :max_hull

      t.timestamps
    end
  end
end
