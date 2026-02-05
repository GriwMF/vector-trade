class CreateHyperlanes < ActiveRecord::Migration[8.1]
  def change
    create_table :hyperlanes do |t|
      t.references :location1, null: false, foreign_key: { to_table: :locations }
      t.references :location2, null: false, foreign_key: { to_table: :locations }

      t.timestamps
    end
  end
end
