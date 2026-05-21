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
  galeria?: string[]
  estado?: 'Disponible' | 'Alquilada' | 'A consultar'
  specs?: {
    motor?: string
    combustible?: string
    transmision?: string
    capacidad?: string
    traccion?: string
    potencia_cv?: number
    torque_nm?: number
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
    imagen: '/images/fleet/nissan-xtrail-profile.png',
    galeria: ['/images/fleet/nissan-xtrail-profile.png', '/vehicles/nissan-xtrail.jpg', '/vehicles/nissan-xtrail.png'],
    estado: 'Alquilada',
    specs: {
      motor: '2.0L',
      combustible: 'Diesel',
      transmision: 'Automática',
      capacidad: '7 pasajeros',
      traccion: '4x4',
      potencia_cv: 150,
      torque_nm: 320,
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
    imagen: '/images/fleet/subaru-forester-profile.png',
    galeria: ['/images/fleet/subaru-forester-profile.png', '/vehicles/subaru.jpg', '/vehicles/subaru.png'],
    estado: 'Disponible',
    specs: {
      motor: '2.0L',
      combustible: 'Nafta',
      transmision: 'Automática',
      capacidad: '5 pasajeros',
      traccion: 'AWD',
      potencia_cv: 156,
      torque_nm: 196,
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
    imagen: '/images/fleet/toyota-hilux-profile.png',
    galeria: ['/images/fleet/toyota-hilux-profile.png', '/vehicles/hilux.avif', '/vehicles/hilux.png'],
    specs: {
      motor: '2.8L',
      combustible: 'Diesel',
      transmision: 'Automática',
      capacidad: '2-5 pasajeros',
      traccion: '4x4',
      potencia_cv: 204,
      torque_nm: 500,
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
    imagen: '/images/fleet/toyota-corolla-profile.png',
    galeria: ['/images/fleet/corolla.png', '/vehicles/corolla.jpeg', '/vehicles/corolla.png'],
    specs: {
      motor: '1.8L',
      combustible: 'Nafta',
      transmision: 'Automática',
      capacidad: '5 pasajeros',
      traccion: 'Delantera',
      potencia_cv: 140,
      torque_nm: 172,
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
    imagen: '/images/fleet/peugeot-partner-profile.png',
    galeria: ['/images/fleet/peugeot-partner-profile.png', '/vehicles/partner.jpeg', '/vehicles/partner.png'],
    specs: {
      motor: '1.6L',
      combustible: 'Diesel',
      transmision: 'Manual',
      capacidad: 'Carga',
      traccion: 'Delantera',
      potencia_cv: 92,
      torque_nm: 215,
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
    imagen: '/images/fleet/citroen-berlingo-profile.png',
    galeria: ['/images/fleet/citroen-berlingo-profile.png', '/vehicles/berlingo.jpg', '/vehicles/berlingo.png'],
    specs: {
      motor: '1.6L',
      combustible: 'Diesel',
      transmision: 'Manual',
      capacidad: 'Carga',
      traccion: 'Delantera',
      potencia_cv: 92,
      torque_nm: 215,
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
    imagen: '/images/fleet/chevrolet-tracker-profile.png',
    galeria: ['/images/fleet/chevrolet-tracker-profile.png', '/vehicles/tracker.jpeg', '/vehicles/tracker.png'],
    estado: 'Alquilada',
    specs: {
      motor: '1.2T',
      combustible: 'Nafta',
      transmision: 'Automática',
      capacidad: '5 pasajeros',
      traccion: 'Delantera',
      potencia_cv: 132,
      torque_nm: 210,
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
    imagen: '/images/fleet/toyota-yaris-profile.png',
    galeria: ['/images/fleet/toyota-yaris-profile.png', '/vehicles/yaris.jpeg', '/vehicles/yaris.png'],
    specs: {
      motor: '1.5L',
      combustible: 'Nafta',
      transmision: 'Automática',
      capacidad: '5 pasajeros',
      traccion: 'Delantera',
      potencia_cv: 107,
      torque_nm: 140,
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
    imagen: '/images/fleet/nissan-frontier-profile.png',
    galeria: ['/images/fleet/nissan-frontier-profile.png', '/vehicles/frontier.jpeg', '/vehicles/frontier.png'],
    specs: {
      motor: '2.3L',
      combustible: 'Diesel',
      transmision: 'Automática',
      capacidad: '2-5 pasajeros',
      traccion: '4x4',
      potencia_cv: 163,
      torque_nm: 403,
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
