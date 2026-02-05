class CreateCargoItems < ActiveRecord::Migration[8.1]
  def change
    create_table :cargo_items do |t|
      t.references :owner, polymorphic: true, null: false
      t.integer :item_type
      t.integer :quantity

      t.timestamps
    end
  end
end
