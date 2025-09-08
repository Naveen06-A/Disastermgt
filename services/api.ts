import { faker } from '@faker-js/faker';

// Interfaces
export interface DisasterAlert {
  id: string;
  type: string;
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  time: string;
  affected: number;
}

export interface Stats {
  activeDisasters: number;
  volunteersDeployed: number;
  resourcesDistributed: number;
  communitiesHelped: number;
}

export interface Resource {
  id: string;
  type: string;
  name: string;
  quantity: number;
  unit: string;
  location: string;
  status: 'available' | 'distributed' | 'in-transit' | 'requested';
  priority: 'low' | 'medium' | 'high';
  contractAddress: string;
  distributedAt?: string;
}

export interface Distribution {
  id: string;
  resourceType: string;
  quantity: number;
  recipient: string;
  location: string;
  timestamp: string;
  txHash: string;
}

export interface Volunteer {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  skills: string[];
  location: string;
  availability: 'available' | 'busy' | 'offline';
  completedMissions: number;
  joinedDate: string;
  specialization: string;
}

export interface Mission {
  id: string;
  title: string;
  type: string;
  location: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  volunteersNeeded: number;
  volunteersJoined: number;
  estimatedDuration: string;
  description: string;
}

// --- MOCK DATA GENERATION ---

let alerts: DisasterAlert[] = [];
let stats: Stats = { activeDisasters: 0, volunteersDeployed: 0, resourcesDistributed: 0, communitiesHelped: 0 };
let resources: Resource[] = [];
let distributions: Distribution[] = [];
let volunteers: Volunteer[] = [];
let missions: Mission[] = [];

const generateAllData = () => {
    // Alerts
    const disasterTypes = ['Earthquake', 'Flood', 'Wildfire', 'Hurricane', 'Tornado', 'Landslide'];
    const severityLevels: Array<'low' | 'medium' | 'high' | 'critical'> = ['low', 'medium', 'high', 'critical'];
    alerts = Array.from({ length: 5 }, () => ({
      id: faker.string.uuid(),
      type: faker.helpers.arrayElement(disasterTypes),
      location: `${faker.location.city()}, ${faker.location.state()}`,
      severity: faker.helpers.arrayElement(severityLevels),
      time: faker.date.recent({ days: 2 }).toISOString(),
      affected: faker.number.int({ min: 50, max: 10000 }),
    }));

    // Stats
    stats = {
      activeDisasters: faker.number.int({ min: 8, max: 24 }),
      volunteersDeployed: faker.number.int({ min: 1200, max: 5000 }),
      resourcesDistributed: faker.number.int({ min: 50000, max: 200000 }),
      communitiesHelped: faker.number.int({ min: 150, max: 500 }),
    };

    // Resources & Distributions
    const resourceTypes = ['Food Supplies', 'Medical Kit', 'Water Bottles', 'Blankets', 'Generators', 'First Aid'];
    const statuses: Array<'available' | 'distributed' | 'in-transit' | 'requested'> = ['available', 'distributed', 'in-transit', 'requested'];
    const priorities: Array<'low' | 'medium' | 'high'> = ['low', 'medium', 'high'];
    resources = Array.from({ length: 12 }, () => ({
      id: faker.string.uuid(),
      type: faker.helpers.arrayElement(['Food', 'Medical', 'Shelter', 'Water', 'Equipment']),
      name: faker.helpers.arrayElement(resourceTypes),
      quantity: faker.number.int({ min: 10, max: 500 }),
      unit: faker.helpers.arrayElement(['boxes', 'kits', 'bottles', 'units', 'pieces']),
      location: `${faker.location.city()}, ${faker.location.state()}`,
      status: faker.helpers.arrayElement(statuses),
      priority: faker.helpers.arrayElement(priorities),
      contractAddress: `0x${faker.string.hexadecimal({ length: 40 }).toLowerCase()}`,
      distributedAt: faker.date.recent({ days: 5 }).toISOString(),
    }));
    distributions = Array.from({ length: 8 }, () => ({
      id: faker.string.uuid(),
      resourceType: faker.helpers.arrayElement(resourceTypes),
      quantity: faker.number.int({ min: 5, max: 100 }),
      recipient: faker.company.name(),
      location: `${faker.location.city()}, ${faker.location.state()}`,
      timestamp: faker.date.recent({ days: 3 }).toISOString(),
      txHash: `0x${faker.string.hexadecimal({ length: 64 }).toLowerCase()}`,
    }));

    // Volunteers
    const skills = ['Medical Aid', 'Search & Rescue', 'Communication', 'Logistics', 'Translation', 'Counseling'];
    const specializations = ['Emergency Medical', 'Disaster Response', 'Community Outreach', 'Technical Support'];
    const availabilityOptions: Array<'available' | 'busy' | 'offline'> = ['available', 'busy', 'offline'];
    volunteers = Array.from({ length: 12 }, () => ({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      avatar: `https://i.pravatar.cc/150?u=${faker.string.uuid()}`,
      rating: parseFloat((faker.number.float({ min: 3.5, max: 5.0 })).toFixed(1)),
      skills: faker.helpers.arrayElements(skills, faker.number.int({ min: 2, max: 4 })),
      location: `${faker.location.city()}, ${faker.location.state()}`,
      availability: faker.helpers.arrayElement(availabilityOptions),
      completedMissions: faker.number.int({ min: 5, max: 150 }),
      joinedDate: faker.date.past({ years: 3 }).toISOString(),
      specialization: faker.helpers.arrayElement(specializations),
    }));

    // Missions
    const missionTypes = ['Medical Assistance', 'Food Distribution', 'Evacuation Support', 'Damage Assessment'];
    const urgencyLevels: Array<'low' | 'medium' | 'high' | 'critical'> = ['low', 'medium', 'high', 'critical'];
    missions = Array.from({ length: 8 }, () => {
      const volunteersNeeded = faker.number.int({ min: 3, max: 20 });
      return {
        id: faker.string.uuid(),
        title: `${faker.helpers.arrayElement(missionTypes)} - ${faker.location.city()}`,
        type: faker.helpers.arrayElement(missionTypes),
        location: `${faker.location.city()}, ${faker.location.state()}`,
        urgency: faker.helpers.arrayElement(urgencyLevels),
        volunteersNeeded,
        volunteersJoined: faker.number.int({ min: 0, max: volunteersNeeded }),
        estimatedDuration: `${faker.number.int({ min: 2, max: 48 })} hours`,
        description: faker.lorem.sentence({ min: 10, max: 20 }),
      };
    });
};

// Initial data generation
generateAllData();

// --- API FUNCTIONS ---

const simulateDelay = (data: any) => new Promise(resolve => setTimeout(() => resolve(data), 500));

export const getDashboardData = async (): Promise<{ stats: Stats; alerts: DisasterAlert[] }> => {
    return simulateDelay({ stats, alerts });
};

export const getResourcesData = async (): Promise<{ resources: Resource[]; distributions: Distribution[] }> => {
    return simulateDelay({ resources, distributions });
};

export const getVolunteersData = async (): Promise<{ volunteers: Volunteer[]; missions: Mission[] }> => {
    return simulateDelay({ volunteers, missions });
};

export const refreshAllData = async () => {
    generateAllData();
    return simulateDelay(true);
};
