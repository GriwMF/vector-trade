class CreateSectors < ActiveRecord::Migration[8.1]
  def change
    create_table :sectors do |t|
      t.string :name
      t.float :security

      t.timestamps
    end
  end
end
