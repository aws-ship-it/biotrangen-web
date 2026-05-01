// Fleet data for Biotrangen
// In production, this would be imported from a CMS or database

export interface Vehicle {
  id: string
  dominio: string
  marca: string
  modelo: string
  tipo: string
  fabricacion_anio: string
  categoria: 'alta' | 'media' | 'baja' | 'utilitario'
  precio_mes?: number
  imagen?: string
  estado?: 'Disponible' | 'Alquilada' | 'A consultar'
  specs?: {
    motor?: string
    combustible?: string
    transmision?: string
    capacidad?: string
  }
}

// Sample vehicles for demo - in production this comes from biotrangen_flota.json
export const SAMPLE_VEHICLES: Vehicle[] = [
  {
    id: '1',
    dominio: 'AD062VI',
    marca: 'Nissan',
    modelo: 'X-Trail 2.0',
    tipo: 'SUV',
    fabricacion_anio: '2023',
    categoria: 'alta',
    imagen: '/vehicles/nissan-xtrail.png',
    estado: 'Alquilada',
    specs: {
      motor: '2.0L',
      combustible: 'Diesel',
      transmision: 'Automática',
      capacidad: '7 pasajeros',
    },
  },
  {
    id: '2',
    dominio: 'AE159QT',
    marca: 'Subaru',
    modelo: 'Forester',
    tipo: 'SUV',
    fabricacion_anio: '2023',
    categoria: 'alta',
    imagen: '/vehicles/subaru.png',
    estado: 'Disponible',
    specs: {
      motor: '2.0L',
      combustible: 'Nafta',
      transmision: 'Automática',
      capacidad: '5 pasajeros',
    },
  },
  {
    id: '3',
    dominio: 'AE159QP',
    marca: 'Toyota',
    modelo: 'Hilux 4x4',
    tipo: 'Pickup',
    fabricacion_anio: '2023',
    categoria: 'alta',
    imagen: '/vehicles/hilux.png',
    specs: {
      motor: '2.8L',
      combustible: 'Diesel',
      transmision: 'Automática',
      capacidad: '2-5 pasajeros',
    },
  },
  {
    id: '4',
    dominio: 'AE351AX',
    marca: 'Toyota',
    modelo: 'Corolla',
    tipo: 'Sedán',
    fabricacion_anio: '2023',
    categoria: 'media',
    imagen: '/vehicles/corolla.png',
    specs: {
      motor: '1.8L',
      combustible: 'Nafta',
      transmision: 'Automática',
      capacidad: '5 pasajeros',
    },
  },
  {
    id: '5',
    dominio: 'AD771HO',
    marca: 'Peugeot',
    modelo: 'Partner Furgón',
    tipo: 'Furgón',
    fabricacion_anio: '2023',
    categoria: 'utilitario',
    imagen: '/vehicles/partner.png',
    specs: {
      motor: '1.6L',
      combustible: 'Diesel',
      transmision: 'Manual',
      capacidad: 'Carga',
    },
  },
  {
    id: '6',
    dominio: 'AE392OC',
    marca: 'Citroën',
    modelo: 'Berlingo Furgón',
    tipo: 'Furgón',
    fabricacion_anio: '2023',
    categoria: 'utilitario',
    imagen: '/vehicles/berlingo.png',
    specs: {
      motor: '1.6L',
      combustible: 'Diesel',
      transmision: 'Manual',
      capacidad: 'Carga',
    },
  },
  {
    id: '7',
    dominio: 'AE451KL',
    marca: 'Chevrolet',
    modelo: 'Tracker',
    tipo: 'SUV',
    fabricacion_anio: '2023',
    categoria: 'media',
    imagen: '/vehicles/tracker.png',
    estado: 'Alquilada',
    specs: {
      motor: '1.2T',
      combustible: 'Nafta',
      transmision: 'Automática',
      capacidad: '5 pasajeros',
    },
  },
  {
    id: '8',
    dominio: 'AE652WX',
    marca: 'Toyota',
    modelo: 'Yaris',
    tipo: 'Sedán',
    fabricacion_anio: '2023',
    categoria: 'baja',
    imagen: '/vehicles/yaris.png',
    specs: {
      motor: '1.5L',
      combustible: 'Nafta',
      transmision: 'Automática',
      capacidad: '5 pasajeros',
    },
  },
  {
    id: '9',
    dominio: 'AE753YZ',
    marca: 'Nissan',
    modelo: 'Frontier',
    tipo: 'Pickup',
    fabricacion_anio: '2023',
    categoria: 'media',
    imagen: '/vehicles/frontier.png',
    specs: {
      motor: '2.3L',
      combustible: 'Diesel',
      transmision: 'Automática',
      capacidad: '2-5 pasajeros',
    },
  },
]

export const VEHICLE_CATEGORIES = {
  alta: 'Alta Gama',
  media: 'Gama Media',
  baja: 'Gama Baja',
  utilitario: 'Utilitarios',
}

export const RENTAL_PLANS = [
  {
    duration: 1,
    name: '1 Año',
    type: 'Plan Full o a medida',
    features: [
      'Mantenimiento preventivo',
      'Seguro completo con franquicia',
      'Patente',
      'Telemetría (opcional)',
    ]
  },
  {
    duration: 2,
    name: '2 Años',
    type: 'Plan Full o a medida',
    features: [
      'Mantenimiento preventivo',
      'Seguro completo con franquicia',
      'Patente',
      'Telemetría (opcional)',
    ]
  },
  {
    duration: 3,
    name: '3 Años',
    type: 'Plan Full o a medida',
    features: [
      'Mantenimiento preventivo',
      'Seguro completo con franquicia',
      'Patente',
      'Telemetría (opcional)',
    ]
  },
]
