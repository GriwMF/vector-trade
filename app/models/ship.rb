class Ship < ApplicationRecord
  belongs_to :user
  belongs_to :destination, class_name: "Location", optional: true
  belongs_to :origin, class_name: "Location", optional: true
  has_many :cargo_items, as: :owner, dependent: :destroy
  has_many :activity_logs, as: :loggable, dependent: :destroy

  enum :state, %i[docked traveling mining combat]

  # --- Mining System (Idle/Catch-Up Pattern) ---
  MINING_CYCLE_SECONDS = 10

  # Start a mining session at the current location
  # Sets mining_started_at for idle catch-up calculation
  def start_mining!
    return { success: false, message: "Ship must be docked" } unless docked?
    return { success: false, message: "This location has no minable resources" } unless origin&.is_mineable?

    min_volume = origin.deposits.map { |d| CargoItem::ITEM_DATA[CargoItem.item_types.key(d).to_sym][:volume] }.min || 1
    return { success: false, message: "Cargo hold is full" } if cargo_used + min_volume > max_cargo

    update!(
      state: :mining,
      mining_started_at: Time.current,
      mining_cycles_collected: 0,
      arrival_time: Time.current + MINING_CYCLE_SECONDS.seconds
    )

    ActivityLog.create!(
      user: user,
      loggable: self,
      severity: :info,
      message: "Started mining at #{origin.name}"
    )

    { success: true, message: "Mining started" }
  end

  # Collect any pending mining cycles (batch catch-up)
  # This is the core idle mechanic — calculates how many cycles elapsed
  # since mining_started_at and collects uncollected ones.
  # Uses with_lock to prevent concurrent tab race conditions.
  def collect_pending_mining!
    return { success: false, message: "Ship is not mining" } unless mining?
    return { success: false, message: "No mining session active" } unless mining_started_at

    with_lock do
      reload # get fresh state inside lock
      return { success: true, message: "No longer mining", mined_summary: {} } unless mining?

      elapsed_cycles = ((Time.current - mining_started_at) / MINING_CYCLE_SECONDS).floor
      pending = elapsed_cycles - mining_cycles_collected
      return { success: true, message: "No pending cycles", mined_summary: {} } if pending <= 0

      mined_summary = Hash.new(0)
      cycles_actually_collected = 0

      pending.times do
        deposit_index = origin.deposits.sample
        item_type_key = CargoItem.item_types.key(deposit_index)
        next unless item_type_key

        item_data = CargoItem::ITEM_DATA[item_type_key.to_sym]
        volume = item_data[:volume]

        # Stop if cargo is full
        if cargo_used + volume > max_cargo
          update!(
            state: :docked,
            arrival_time: nil,
            mining_started_at: nil,
            mining_cycles_collected: 0
          )

          # Log what we collected before stopping
          log_mined_summary(mined_summary) if mined_summary.any?
          ActivityLog.create!(
            user: user,
            loggable: self,
            severity: :warning,
            message: "Mining stopped — cargo hold full"
          )

          return {
            success: true,
            message: "Cargo hold full — mining stopped",
            mined_summary: mined_summary,
            stopped: true
          }
        end

        # Add to cargo
        cargo_item = cargo_items.find_by(item_type: item_type_key)
        if cargo_item
          cargo_item.update!(quantity: cargo_item.quantity + 1)
        else
          cargo_items.create!(item_type: item_type_key, quantity: 1)
        end

        mined_summary[item_data[:name]] += 1
        cycles_actually_collected += 1
        reload # refresh cargo_items for next volume check
      end

      # Update tracking — mining continues
      next_arrival = mining_started_at + (elapsed_cycles + 1) * MINING_CYCLE_SECONDS.seconds
      # If next_arrival is already in the past, set it to now + cycle
      next_arrival = Time.current + MINING_CYCLE_SECONDS.seconds if next_arrival <= Time.current

      update!(
        mining_cycles_collected: mining_cycles_collected + cycles_actually_collected,
        arrival_time: next_arrival
      )

      log_mined_summary(mined_summary) if mined_summary.any?

      {
        success: true,
        message: mined_summary.any? ? format_mined_message(mined_summary) : "No pending cycles",
        mined_summary: mined_summary,
        stopped: false
      }
    end
  end

  # Called by frontend timer or page-load catch-up
  def complete_mining!
    collect_pending_mining!
  end

  # Stop mining — collect pending cycles first, then stop
  def stop_mining!
    return { success: false, message: "Ship is not mining" } unless mining?

    # Collect any pending cycles so player doesn't lose progress
    result = collect_pending_mining!
    mined_summary = result[:mined_summary] || {}

    # If collect already stopped us (cargo full), we're done
    return result if result[:stopped]

    # Now stop
    reload
    update!(
      state: :docked,
      arrival_time: nil,
      mining_started_at: nil,
      mining_cycles_collected: 0
    )

    ActivityLog.create!(
      user: user,
      loggable: self,
      severity: :info,
      message: "Stopped mining at #{origin.name}"
    )

    { success: true, message: "Mining stopped", mined_summary: mined_summary }
  end

  # How many cycles are pending collection
  def pending_mining_cycles
    return 0 unless mining? && mining_started_at
    elapsed = ((Time.current - mining_started_at) / MINING_CYCLE_SECONDS).floor
    [ elapsed - mining_cycles_collected, 0 ].max
  end

  # --- Upgrade System ---
  UPGRADE_CONFIG = {
    cargo: {
      name: "Expanded Hold",
      max_level: 5,
      level_column: :cargo_level,
      stat_column: :max_cargo,
      base_cost: 2000,
      cost_multiplier: 1.8,
      increment: 10
    },
    hull: {
      name: "Reinforced Plating",
      max_level: 5,
      level_column: :hull_level,
      stat_column: :max_hull,
      base_cost: 1500,
      cost_multiplier: 1.6,
      increment: 25
    }
  }.freeze

  # Cost to upgrade from a given level to the next
  def self.upgrade_cost(type, level)
    config = UPGRADE_CONFIG[type.to_sym]
    return nil unless config
    (config[:base_cost] * config[:cost_multiplier]**(level - 1)).round
  end

  # Perform an upgrade
  # Returns { success: bool, message: string }
  def upgrade!(type)
    config = UPGRADE_CONFIG[type.to_sym]
    return { success: false, message: "Unknown upgrade type" } unless config

    return { success: false, message: "Ship must be docked" } unless docked?
    return { success: false, message: "No shipyard at this location" } unless origin&.has_shipyard?

    current_level = send(config[:level_column])
    return { success: false, message: "#{config[:name]} is already at max level" } if current_level >= config[:max_level]

    cost = self.class.upgrade_cost(type, current_level)
    return { success: false, message: "Insufficient credits (need #{cost})" } if user.credits < cost

    new_level = current_level + 1
    new_stat_value = send(config[:stat_column]) + config[:increment]

    ActiveRecord::Base.transaction do
      user.update!(credits: user.credits - cost)
      update!(config[:level_column] => new_level, config[:stat_column] => new_stat_value)

      # If upgrading hull, also heal the new HP (optional: full heal on hull upgrade)
      if type.to_sym == :hull
        update!(hull: [ hull + config[:increment], new_stat_value ].min)
      end

      ActivityLog.create!(
        user: user,
        loggable: self,
        severity: :success,
        message: "Upgraded #{config[:name]} to level #{new_level} for #{cost} credits"
      )
    end

    { success: true, message: "#{config[:name]} upgraded to level #{new_level}" }
  end

  # Build upgrade info array for frontend serialization
  def upgrade_info
    UPGRADE_CONFIG.map do |type, config|
      current_level = send(config[:level_column])
      is_maxed = current_level >= config[:max_level]
      current_stat = send(config[:stat_column])

      {
        category: type.to_s,
        name: config[:name],
        currentLevel: current_level,
        maxLevel: config[:max_level],
        currentValue: current_stat,
        nextValue: is_maxed ? current_stat : current_stat + config[:increment],
        upgradeCost: is_maxed ? 0 : self.class.upgrade_cost(type, current_level),
        isMaxed: is_maxed
      }
    end
  end

  # Calculate total cargo volume used
  def cargo_used
    cargo_items.sum { |item| item.quantity * (item.item_data[:volume] || 1) }
  end

  # Navigation: Check if ship can launch to a destination
  def can_launch_to?(location)
    return { allowed: false, reason: "Ship is currently in transit" } if traveling?
    return { allowed: false, reason: "No current location" } unless origin
    return { allowed: false, reason: "Already at this location" } if origin_id == location.id

    # Check if destination is connected via hyperlane
    unless origin.connected_location_ids.include?(location.id)
      return { allowed: false, reason: "#{location.name} is not connected to #{origin.name}" }
    end

    { allowed: true, reason: nil }
  end

  # Navigation: Execute travel to destination (instant for now)
  # Returns { success: bool, message: string }
  #   Future extension for time-based travel:
  #   • Change launch_to! to set state: :traveling and arrival_time
  #   • Add background job or polling to check arrival and call arrive!
  #   • Frontend already has structure for showing travel progress
  def launch_to!(location)
    check = can_launch_to?(location)
    return { success: false, message: check[:reason] } unless check[:allowed]

    # Store the journey info
    previous_location = origin.name

    # Instant travel: update origin to destination, keep state as docked
    # Future: set state to traveling, set arrival_time, then call arrive! later
    update!(
      origin: location,
      destination: location, # For instant travel, destination = origin after arrival
      state: :docked,
      arrival_time: nil
    )

    # Log the arrival
    message = "Arrived at #{location.name} from #{previous_location}"
    ActivityLog.create!(
      user: user,
      loggable: self,
      severity: :success,
      message: message
    )

    { success: true, message: message }
  end

  # Navigation: Handle arrival (for future time-based travel)
  def arrive!
    return { success: false, message: "Ship is not traveling" } unless traveling?
    return { success: false, message: "No destination set" } unless destination

    update!(
      origin: destination,
      state: :docked,
      arrival_time: nil
    )

    { success: true, message: "Arrived at #{origin.name}" }
  end

  # Trading: Buy commodities from market
  # Returns { success: bool, message: string }
  def buy_from_market!(market_order, quantity)
    return { success: false, message: "Ship must be docked" } unless docked?
    return { success: false, message: "Ship not at market location" } unless origin_id == market_order.location_id
    return { success: false, message: "Invalid quantity" } if quantity <= 0
    return { success: false, message: "Insufficient stock" } if market_order.stock < quantity
    return { success: false, message: "No sell price available" } unless market_order.price_sell

    total_cost = market_order.price_sell * quantity
    return { success: false, message: "Insufficient credits" } if user.credits < total_cost

    item_data = CargoItem::ITEM_DATA[market_order.item_type.to_sym]
    total_volume = quantity * item_data[:volume]
    return { success: false, message: "Insufficient cargo space" } if cargo_used + total_volume > max_cargo

    ActiveRecord::Base.transaction do
      # Deduct credits
      user.update!(credits: user.credits - total_cost)

      # Add or update cargo
      cargo_item = cargo_items.find_by(item_type: market_order.item_type)
      if cargo_item
        cargo_item.update!(quantity: cargo_item.quantity + quantity)
      else
        cargo_items.create!(item_type: market_order.item_type, quantity: quantity)
      end

      # Decrease market stock
      market_order.update!(stock: market_order.stock - quantity)

      # Log the transaction
      ActivityLog.create!(
        user: user,
        loggable: self,
        severity: :success,
        message: "Purchased #{quantity}x #{item_data[:name]} for #{total_cost} credits"
      )
    end

    { success: true, message: "Purchased #{quantity}x #{item_data[:name]}" }
  end

  # Trading: Sell commodities to market
  # Returns { success: bool, message: string }
  def sell_to_market!(market_order, quantity)
    return { success: false, message: "Ship must be docked" } unless docked?
    return { success: false, message: "Ship not at market location" } unless origin_id == market_order.location_id
    return { success: false, message: "Invalid quantity" } if quantity <= 0
    return { success: false, message: "No buy price available" } unless market_order.price_buy

    cargo_item = cargo_items.find_by(item_type: market_order.item_type)
    return { success: false, message: "No cargo to sell" } unless cargo_item
    return { success: false, message: "Insufficient cargo quantity" } if cargo_item.quantity < quantity

    total_revenue = market_order.price_buy * quantity
    item_data = CargoItem::ITEM_DATA[market_order.item_type.to_sym]

    ActiveRecord::Base.transaction do
      # Add credits
      user.update!(credits: user.credits + total_revenue)

      # Remove or update cargo
      if cargo_item.quantity == quantity
        cargo_item.destroy!
      else
        cargo_item.update!(quantity: cargo_item.quantity - quantity)
      end

      # Increase market stock
      market_order.update!(stock: market_order.stock + quantity)

      # Log the transaction
      ActivityLog.create!(
        user: user,
        loggable: self,
        severity: :success,
        message: "Sold #{quantity}x #{item_data[:name]} for #{total_revenue} credits"
      )
    end

    { success: true, message: "Sold #{quantity}x #{item_data[:name]}" }
  end

  # Serialize for frontend
  def as_frontend_json
    {
      id: id,
      name: name,
      state: state,
      hull: hull,
      maxHull: max_hull,
      maxCargo: max_cargo,
      cargoUsed: cargo_used,
      arrivalTime: arrival_time&.iso8601,
      origin: origin ? { id: origin.id, name: origin.name } : nil,
      destination: destination ? { id: destination.id, name: destination.name } : nil,
      upgrades: upgrade_info,
      miningStartedAt: mining_started_at&.iso8601,
      miningCyclesCollected: mining_cycles_collected,
      pendingCycles: pending_mining_cycles,
      miningCycleDuration: MINING_CYCLE_SECONDS
    }
  end

  private

  def log_mined_summary(summary)
    return if summary.empty?
    ActivityLog.create!(
      user: user,
      loggable: self,
      severity: :success,
      message: "Mined #{format_mined_message(summary)} at #{origin.name}"
    )
  end

  def format_mined_message(summary)
    summary.map { |name, qty| "#{qty}x #{name}" }.join(", ")
  end
end
