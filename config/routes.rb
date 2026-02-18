Rails.application.routes.draw do
  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end

  # Health check
  get "up" => "rails/health#show", as: :rails_health_check

  # Mock UI Routes
  root 'pages#dashboard'

  get 'dashboard', to: 'pages#dashboard'
  get 'ships', to: 'pages#ships_index'
  get 'ships/:id', to: 'pages#ships_show'

  # Ship actions
  resources :ships, only: [] do
    member do
      post :launch
      post :buy
      post :sell
      post :jettison
      post :jettison_all
      post :upgrade
      post :mine
      post :complete_mining
      post :stop_mining
    end
  end
  get 'map', to: 'pages#map'
  get 'contracts', to: 'pages#contracts'
  get 'settings', to: 'pages#settings'

  # Keep example for reference if needed, or remove
  get 'inertia-example', to: 'inertia_example#index'
end
