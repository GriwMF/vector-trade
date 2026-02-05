class CreateMarketOrders < ActiveRecord::Migration[8.1]
  def change
    create_table :market_orders do |t|
      t.references :location, null: false, foreign_key: true
      t.integer :item_type
      t.integer :price_buy
      t.integer :price_sell
      t.integer :stock

      t.timestamps
    end
  end
end
