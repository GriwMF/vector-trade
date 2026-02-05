class PagesController < ApplicationController
  def dashboard
    render inertia: 'Dashboard/Index'
  end

  def ships_index
    render inertia: 'Ships/Index'
  end

  def ships_show
    # In a real app, we'd fetch the ship here.
    # For now, we just pass the ID to the frontend to look up in mock data.
    render inertia: 'Ships/Show', props: { shipId: params[:id] }
  end

  def map
    render inertia: 'Map/Index'
  end

  def contracts
    render inertia: 'Contracts/Index'
  end

  def settings
    render inertia: 'Settings/Index'
  end
end
