class CreateActivityLogs < ActiveRecord::Migration[8.1]
  def change
    create_table :activity_logs do |t|
      t.references :user, null: false, foreign_key: true
      t.references :loggable, polymorphic: true, null: false
      t.integer :severity, null: false, default: 0
      t.string :message, null: false
      t.jsonb :metadata, default: {}

      t.timestamps
    end

    add_index :activity_logs, [:user_id, :created_at]
  end
end
