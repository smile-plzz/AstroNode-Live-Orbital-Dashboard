
import { SpaceStation, StationStatus, LaunchEvent, AerospaceVehicle, GroundStation } from './types';

export const SPACE_STATIONS: SpaceStation[] = [
  {
    id: 'iss',
    name: 'International Space Station',
    type: 'Government',
    owner: 'NASA/Roscosmos/ESA/JAXA/CSA',
    altitude: 418.52,
    velocity: 7.6621,
    crewCount: 7,
    status: StationStatus.OPERATIONAL,
    launched: '1998-11-20',
    modules: ['Zvezda', 'Destiny', 'Harmony', 'Kibo', 'Columbus', 'Cupola'],
    description: 'The largest modular space station currently in low Earth orbit.'
  },
  {
    id: 'tiangong',
    name: 'Tiangong Station',
    type: 'Government',
    owner: 'CNSA',
    altitude: 389.24,
    velocity: 7.6845,
    crewCount: 3,
    status: StationStatus.OPERATIONAL,
    launched: '2021-04-29',
    modules: ['Tianhe', 'Wentian', 'Mengtian'],
    description: 'A multi-module space station built by China in low Earth orbit.'
  },
  {
    id: 'haven-1',
    name: 'Vast Haven-1',
    type: 'Commercial',
    owner: 'Vast Space',
    altitude: 405.00,
    velocity: 7.6712,
    crewCount: 4,
    status: StationStatus.DOCKING,
    launched: '2025-08-12',
    modules: ['Main Habitat'],
    description: 'World\'s first commercial free-flying space station.'
  }
];

export const VEHICLE_FLEET: AerospaceVehicle[] = [
  { id: 'v1', name: 'Starship', designation: 'S31', status: 'INTEGRATION', site: 'Boca Chica', progress: 88 },
  { id: 'v2', name: 'New Glenn', designation: 'NG-4', status: 'TESTING', site: 'LC-36', progress: 62 },
  { id: 'v3', name: 'SLS', designation: 'Core-3', status: 'READY', site: 'VAB-KSC', progress: 100 },
  { id: 'v4', name: 'Dream Chaser', designation: 'Tenacity', status: 'FLIGHT', site: 'LEO_ORBIT', progress: 100 }
];

export const GROUND_STATIONS: GroundStation[] = [
  { id: 'g1', location: 'Goldstone, CA', dishes: 7, activeLink: 'Voyager-1', load: 82 },
  { id: 'g2', location: 'Madrid, ES', dishes: 6, activeLink: 'Mars Odyssey', load: 45 },
  { id: 'g3', location: 'Canberra, AU', dishes: 5, activeLink: 'JWST', load: 12 }
];

export const UPCOMING_LAUNCHES: LaunchEvent[] = [
  {
    id: 'l1',
    mission: 'Starlink Group 9-4',
    provider: 'SpaceX',
    vehicle: 'Falcon 9',
    date: '2026-05-24T14:30:00Z',
    pad: 'LC-39A, KSC',
    status: 'Scheduled'
  },
  {
    id: 'l2',
    mission: 'Artemis IV Crew',
    provider: 'NASA',
    vehicle: 'SLS Block 1B',
    date: '2026-06-12T09:00:00Z',
    pad: 'LC-39B, KSC',
    status: 'Scheduled'
  }
];
