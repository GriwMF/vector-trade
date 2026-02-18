# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_02_18_161734) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "activity_logs", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.bigint "loggable_id", null: false
    t.string "loggable_type", null: false
    t.string "message", null: false
    t.jsonb "metadata", default: {}
    t.integer "severity", default: 0, null: false
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["loggable_type", "loggable_id"], name: "index_activity_logs_on_loggable"
    t.index ["user_id", "created_at"], name: "index_activity_logs_on_user_id_and_created_at"
    t.index ["user_id"], name: "index_activity_logs_on_user_id"
  end

  create_table "cargo_items", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.integer "item_type"
    t.bigint "owner_id", null: false
    t.string "owner_type", null: false
    t.integer "quantity"
    t.datetime "updated_at", null: false
    t.index ["owner_type", "owner_id"], name: "index_cargo_items_on_owner"
  end

  create_table "hyperlanes", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.bigint "location1_id", null: false
    t.bigint "location2_id", null: false
    t.datetime "updated_at", null: false
    t.index ["location1_id"], name: "index_hyperlanes_on_location1_id"
    t.index ["location2_id"], name: "index_hyperlanes_on_location2_id"
  end

  create_table "locations", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.integer "deposits", default: [], array: true
    t.text "description"
    t.integer "location_type"
    t.string "name"
    t.bigint "sector_id", null: false
    t.datetime "updated_at", null: false
    t.integer "x"
    t.integer "y"
    t.index ["sector_id"], name: "index_locations_on_sector_id"
  end

  create_table "market_orders", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.integer "item_type"
    t.bigint "location_id", null: false
    t.integer "price_buy"
    t.integer "price_sell"
    t.integer "stock"
    t.datetime "updated_at", null: false
    t.index ["location_id"], name: "index_market_orders_on_location_id"
  end

  create_table "sectors", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "name"
    t.float "security"
    t.datetime "updated_at", null: false
  end

  create_table "ships", force: :cascade do |t|
    t.datetime "arrival_time"
    t.integer "cargo_level", default: 1, null: false
    t.datetime "created_at", null: false
    t.bigint "destination_id"
    t.integer "hull"
    t.integer "hull_level", default: 1, null: false
    t.integer "max_cargo"
    t.integer "max_hull"
    t.integer "mining_cycles_collected", default: 0, null: false
    t.datetime "mining_started_at"
    t.string "name"
    t.bigint "origin_id"
    t.integer "state"
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["destination_id"], name: "index_ships_on_destination_id"
    t.index ["origin_id"], name: "index_ships_on_origin_id"
    t.index ["user_id"], name: "index_ships_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.integer "credits", default: 0
    t.string "name"
    t.datetime "updated_at", null: false
  end

  add_foreign_key "activity_logs", "users"
  add_foreign_key "hyperlanes", "locations", column: "location1_id"
  add_foreign_key "hyperlanes", "locations", column: "location2_id"
  add_foreign_key "locations", "sectors"
  add_foreign_key "market_orders", "locations"
  add_foreign_key "ships", "locations", column: "destination_id"
  add_foreign_key "ships", "locations", column: "origin_id"
  add_foreign_key "ships", "users"
end
