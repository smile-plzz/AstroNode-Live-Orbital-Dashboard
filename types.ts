
export enum StationStatus {
  OPERATIONAL = 'OPERATIONAL',
  MAINTENANCE = 'MAINTENANCE',
  DOCKING = 'DOCKING_IN_PROGRESS',
}

export interface SpaceStation {
  id: string;
  name: string;
  type: 'Government' | 'Commercial';
  owner: string;
  altitude: number; // km
  velocity: number; // km/s
  crewCount: number;
  status: StationStatus;
  launched: string;
  modules: string[];
  description: string;
}

export interface LaunchEvent {
  id: string;
  mission: string;
  provider: string;
  vehicle: string;
  date: string;
  pad: string;
  status: 'Scheduled' | 'Delayed' | 'Live';
}

export interface AerospaceVehicle {
  id: string;
  name: string;
  designation: string;
  status: 'TESTING' | 'INTEGRATION' | 'READY' | 'FLIGHT';
  site: string;
  progress: number;
}

export interface GroundStation {
  id: string;
  location: string;
  dishes: number;
  activeLink: string;
  load: number;
}
