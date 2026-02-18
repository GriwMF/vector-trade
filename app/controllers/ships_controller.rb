class ShipsController < ApplicationController
  before_action :set_ship

  def launch
    destination = Location.find_by(id: params[:destination_id])

    unless destination
      redirect_back fallback_location: ships_path, alert: "Destination not found."
      return
    end

    result = @ship.launch_to!(destination)

    if result[:success]
      redirect_back fallback_location: ship_path(@ship), notice: result[:message]
    else
      redirect_back fallback_location: ship_path(@ship), alert: result[:message]
    end
  end

  def buy
    market_order = MarketOrder.find_by(id: params[:market_order_id])
    quantity = params[:quantity].to_i

    unless market_order
      redirect_back fallback_location: ship_path(@ship), alert: "Market order not found."
      return
    end

    result = @ship.buy_from_market!(market_order, quantity)

    if result[:success]
      redirect_back fallback_location: ship_path(@ship), notice: result[:message]
    else
      redirect_back fallback_location: ship_path(@ship), alert: result[:message]
    end
  end

  def sell
    market_order = MarketOrder.find_by(id: params[:market_order_id])
    quantity = params[:quantity].to_i

    unless market_order
      redirect_back fallback_location: ship_path(@ship), alert: "Market order not found."
      return
    end

    result = @ship.sell_to_market!(market_order, quantity)

    if result[:success]
      redirect_back fallback_location: ship_path(@ship), notice: result[:message]
    else
      redirect_back fallback_location: ship_path(@ship), alert: result[:message]
    end
  end

  def jettison
    cargo_item = @ship.cargo_items.find_by(id: params[:cargo_item_id])

    unless cargo_item
      redirect_back fallback_location: ship_path(@ship), alert: "Cargo item not found."
      return
    end

    name = cargo_item.item_data[:name]
    qty = cargo_item.quantity
    cargo_item.destroy!

    ActivityLog.create!(
      user: @ship.user,
      loggable: @ship,
      severity: :warning,
      message: "Jettisoned #{qty}x #{name}"
    )

    redirect_back fallback_location: ship_path(@ship), notice: "Jettisoned #{qty}x #{name}"
  end

  def mine
    result = @ship.start_mining!

    if result[:success]
      redirect_back fallback_location: ship_path(@ship), notice: result[:message]
    else
      redirect_back fallback_location: ship_path(@ship), alert: result[:message]
    end
  end

  def complete_mining
    result = @ship.complete_mining!

    if result[:success]
      redirect_back fallback_location: ship_path(@ship), notice: result[:message]
    else
      redirect_back fallback_location: ship_path(@ship), alert: result[:message]
    end
  end

  def stop_mining
    result = @ship.stop_mining!

    if result[:success]
      redirect_back fallback_location: ship_path(@ship), notice: result[:message]
    else
      redirect_back fallback_location: ship_path(@ship), alert: result[:message]
    end
  end

  def upgrade
    upgrade_type = params[:upgrade_type]

    unless upgrade_type.present?
      redirect_back fallback_location: ship_path(@ship), alert: "No upgrade type specified."
      return
    end

    result = @ship.upgrade!(upgrade_type)

    if result[:success]
      redirect_back fallback_location: ship_path(@ship), notice: result[:message]
    else
      redirect_back fallback_location: ship_path(@ship), alert: result[:message]
    end
  end

  def jettison_all
    count = @ship.cargo_items.count

    if count == 0
      redirect_back fallback_location: ship_path(@ship), alert: "Cargo hold is already empty."
      return
    end

    @ship.cargo_items.destroy_all

    ActivityLog.create!(
      user: @ship.user,
      loggable: @ship,
      severity: :warning,
      message: "Jettisoned all cargo (#{count} item types)"
    )

    redirect_back fallback_location: ship_path(@ship), notice: "Jettisoned all cargo."
  end

  private

  def set_ship
    @ship = Ship.find(params[:id])
    # TODO: Add authorization check when user auth is implemented
    # redirect_to root_path, alert: "Not authorized" unless @ship.user == current_user
  end

  def ship_path(ship)
    "/ships/#{ship.id}"
  end

  def ships_path
    "/ships"
  end
end
