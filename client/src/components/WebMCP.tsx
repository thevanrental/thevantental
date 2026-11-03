import { useEffect } from 'react'

type WebMcpRegistry = {
  registerTool(
    tool: {
      name: string
      description: string
      inputSchema: object
      annotations?: { readOnlyHint?: boolean }
      execute(input: unknown): unknown | Promise<unknown>
    },
    options?: { signal?: AbortSignal },
  ): void | Promise<void>
}

const VEHICLES = {
  'gle-2025': {
    name: '2025 Mercedes-Benz GLE 350 4MATIC', category: 'premium SUV', seats: 5,
    details: 'https://thevanrental.com/mercedes-gle-2025',
    booking: 'https://turo.com/us/en/suv-rental/united-states/brea-ca/mercedes-benz/gle-class/3934466', platform: 'Turo',
  },
  'gle-white': {
    name: 'White Mercedes-Benz GLE 350', category: 'premium SUV', seats: 5,
    details: 'https://thevanrental.com/mercedes-gle-white',
    booking: 'https://turo.com/us/en/suv-rental/united-states/brea-ca/mercedes-benz/gle-class/3925053', platform: 'Turo',
  },
  'gle-2022': {
    name: '2022 Mercedes-Benz GLE 350', category: 'premium SUV', seats: 5,
    details: 'https://thevanrental.com/mercedes-gle',
    booking: 'https://turo.com/us/en/suv-rental/united-states/brea-ca/mercedes-benz/gle-class/3907726', platform: 'Turo',
  },
  glb: {
    name: '2023 Mercedes-Benz GLB 250', category: 'compact premium SUV', seats: 4,
    details: 'https://thevanrental.com/suvs', booking: 'https://www.upcar.ai/car/104504?deeplink=car', platform: 'UpCar',
  },
  highlander: {
    name: 'Toyota Grand Highlander Hybrid', category: 'seven-seat hybrid SUV', seats: 7,
    details: 'https://thevanrental.com/hybrid', booking: 'https://thevanrental.com/hybrid', platform: 'See the current listing on the vehicle page',
  },
  sprinter: {
    name: 'Mercedes-Benz Sprinter passenger van', category: 'passenger van', seats: 9,
    details: 'https://thevanrental.com/sprinter',
    booking: 'https://turo.com/us/en/van-rental/united-states/brea-ca/mercedes-benz/sprinter-crew/3043514', platform: 'Turo',
  },
  'crew-van': {
    name: 'Mercedes-Benz Sprinter Crew van', category: 'crew and equipment van', seats: 5,
    details: 'https://thevanrental.com/vans',
    booking: 'https://turo.com/us/en/van-rental/united-states/brea-ca/mercedes-benz/sprinter-crew/3398630', platform: 'Turo',
  },
  'cargo-van': {
    name: 'Mercedes-Benz Sprinter Cargo van', category: 'cargo van', seats: 2,
    details: 'https://thevanrental.com/vans',
    booking: 'https://turo.com/us/en/van-rental/united-states/brea-ca/mercedes-benz/sprinter-cargo/2546625', platform: 'Turo',
  },
  silverado: {
    name: '2022 Chevrolet Silverado 1500 LTZ', category: 'pickup truck', seats: 5,
    details: 'https://thevanrental.com/trucks', booking: 'https://thevanrental.com/trucks', platform: 'See the current listing on the vehicle page',
  },
} as const

type VehicleKey = keyof typeof VEHICLES

function validVehicleKey(input: unknown): VehicleKey {
  if (!input || typeof input !== 'object') throw new Error('Input must be an object.')
  const key = (input as { vehicle?: unknown }).vehicle
  if (typeof key !== 'string' || !(key in VEHICLES)) throw new Error('Choose a listed vehicle key.')
  return key as VehicleKey
}

export function WebMCP() {
  useEffect(() => {
    const registry = (document as Document & { readonly modelContext?: WebMcpRegistry }).modelContext
    if (typeof registry?.registerTool !== 'function') return

    const lifecycle = new AbortController()
    const register = (tool: Parameters<WebMcpRegistry['registerTool']>[0]) => {
      try {
        void Promise.resolve(registry.registerTool(tool, { signal: lifecycle.signal })).catch(() => undefined)
      } catch {
        // WebMCP is optional; normal browsing must continue if registration is unavailable.
      }
    }

    register({
      name: 'get_vehicle_booking_option',
      description: 'Return the official The Van Rental detail page and current booking platform link for a specific fleet vehicle.',
      inputSchema: {
        type: 'object',
        properties: { vehicle: { type: 'string', enum: Object.keys(VEHICLES) } },
        required: ['vehicle'], additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute(input: unknown) {
        const vehicle = validVehicleKey(input)
        return { vehicle, ...VEHICLES[vehicle], availabilityNote: 'Confirm current price and availability on the linked booking platform.' }
      },
    })

    register({
      name: 'get_airport_delivery_options',
      description: 'Return The Van Rental airport delivery pages and the Brea, Orange County service base.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute(input: unknown) {
        if (!input || typeof input !== 'object' || Array.isArray(input) || Object.keys(input).length > 0) {
          throw new Error('This tool does not accept parameters.')
        }
        return {
          base: 'Brea, Orange County, California', deliveryGuide: 'https://thevanrental.com/delivery',
          airports: [
            { code: 'SNA', name: 'John Wayne Airport', url: 'https://thevanrental.com/airport-sna' },
            { code: 'LAX', name: 'Los Angeles International Airport', url: 'https://thevanrental.com/airport-lax' },
            { code: 'LGB', name: 'Long Beach Airport', url: 'https://thevanrental.com/airport-lgb' },
            { code: 'ONT', name: 'Ontario International Airport', url: 'https://thevanrental.com/airport-ont' },
          ],
        }
      },
    })

    return () => lifecycle.abort()
  }, [])

  return null
}
