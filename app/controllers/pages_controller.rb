class PagesController < ApplicationController
  before_action :set_current_user

  def dashboard
    render inertia: 'Dashboard/Index', props: {
      user: @current_user&.as_frontend_json,
      ships: user_ships_json,
      activityLogs: user_activity_logs_json
    }
  end

  def ships_index
    render inertia: 'Ships/Index', props: {
      ships: user_ships_json,
      locations: Location.includes(:sector).map(&:as_frontend_json)
    }
  end

  def ships_show
    ship = Ship.includes(:origin, :destination, :cargo_items).find_by(id: params[:id])
    location = ship&.origin

    render inertia: 'Ships/Show', props: {
      user: @current_user&.as_frontend_json,
      ship: ship&.as_frontend_json,
      cargoItems: ship&.cargo_items&.map(&:as_frontend_json) || [],
      marketOrders: location&.market_orders&.map(&:as_frontend_json) || [],
      locations: Location.includes(:sector).map(&:as_frontend_json)
    }
  end

  def map
    render inertia: 'Map/Index', props: {
      locations: Location.includes(:sector, :hyperlanes_as_location1, :hyperlanes_as_location2).map(&:as_frontend_json),
      sectors: Sector.all.map(&:as_frontend_json),
      hyperlanes: Hyperlane.all.map(&:as_frontend_json),
      ships: user_ships_json,
      marketOrders: MarketOrder.all.map(&:as_frontend_json)
    }
  end

  def contracts
    render inertia: 'Contracts/Index'
  end

  def settings
    render inertia: 'Settings/Index'
  end

  private

  def set_current_user
    # For now, use the first user. In a real app, this would come from authentication.
    @current_user = User.first
  end

  def user_ships_json
    return [] unless @current_user
    @current_user.ships.includes(:origin, :destination, :cargo_items).map(&:as_frontend_json)
  end

  def user_activity_logs_json
    return [] unless @current_user
    @current_user.activity_logs.includes(:loggable).order(created_at: :desc).limit(10).map(&:as_frontend_json)
  end
end
