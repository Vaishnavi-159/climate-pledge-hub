export interface Pledge {
  id: string;
  name: string;
  email: string;
  mobile: string;
  state: string;
  profileType: 'student' | 'professional' | 'other';
  commitments: string[];
  date: string;
  loveForPlanet: number;
}

export interface PledgeStats {
  total: number;
  students: number;
  professionals: number;
  others: number;
  target: number;
}

const STORAGE_KEY = 'climate_pledges';

// Initial mock data
const initialPledges: Pledge[] = [
  {
    id: 'PLG001',
    name: 'Arjun Sharma',
    email: 'arjun@example.com',
    mobile: '9876543210',
    state: 'Maharashtra',
    profileType: 'student',
    commitments: ['reduce-plastic', 'save-energy', 'plant-trees'],
    date: '2024-12-15',
    loveForPlanet: 3
  },
  {
    id: 'PLG002',
    name: 'Priya Patel',
    email: 'priya@example.com',
    mobile: '9876543211',
    state: 'Gujarat',
    profileType: 'professional',
    commitments: ['sustainable-transport', 'save-water', 'reduce-plastic', 'save-energy'],
    date: '2024-12-16',
    loveForPlanet: 4
  },
  {
    id: 'PLG003',
    name: 'Rahul Kumar',
    email: 'rahul@example.com',
    mobile: '9876543212',
    state: 'Delhi',
    profileType: 'student',
    commitments: ['plant-trees', 'eco-friendly-products'],
    date: '2024-12-17',
    loveForPlanet: 2
  },
  {
    id: 'PLG004',
    name: 'Ananya Singh',
    email: 'ananya@example.com',
    mobile: '9876543213',
    state: 'Karnataka',
    profileType: 'professional',
    commitments: ['reduce-plastic', 'sustainable-transport', 'save-energy', 'save-water', 'spread-awareness'],
    date: '2024-12-18',
    loveForPlanet: 5
  },
  {
    id: 'PLG005',
    name: 'Green Earth Workshop',
    email: 'workshop@example.com',
    mobile: '9876543214',
    state: 'Tamil Nadu',
    profileType: 'other',
    commitments: ['spread-awareness', 'plant-trees', 'eco-friendly-products'],
    date: '2024-12-18',
    loveForPlanet: 3
  }
];

export const getPledges = (): Pledge[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPledges));
    return initialPledges;
  }
  return JSON.parse(stored);
};

export const addPledge = (pledgeData: Omit<Pledge, 'id' | 'date' | 'loveForPlanet'>): Pledge => {
  const pledges = getPledges();
  const id = `PLG${String(pledges.length + 1).padStart(3, '0')}`;
  const loveForPlanet = Math.min(5, Math.max(1, pledgeData.commitments.length));
  
  const newPledge: Pledge = {
    ...pledgeData,
    id,
    date: new Date().toISOString().split('T')[0],
    loveForPlanet
  };
  
  pledges.unshift(newPledge);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pledges));
  
  return newPledge;
};

export const getStats = (): PledgeStats => {
  const pledges = getPledges();
  return {
    total: pledges.length,
    students: pledges.filter(p => p.profileType === 'student').length,
    professionals: pledges.filter(p => p.profileType === 'professional').length,
    others: pledges.filter(p => p.profileType === 'other').length,
    target: 1000000
  };
};

export const commitmentThemes = [
  { id: 'reduce-plastic', label: 'Reduce Plastic Usage', icon: '🚫' },
  { id: 'save-energy', label: 'Save Energy', icon: '💡' },
  { id: 'plant-trees', label: 'Plant Trees', icon: '🌳' },
  { id: 'sustainable-transport', label: 'Use Sustainable Transport', icon: '🚲' },
  { id: 'save-water', label: 'Conserve Water', icon: '💧' },
  { id: 'eco-friendly-products', label: 'Use Eco-Friendly Products', icon: '♻️' },
  { id: 'spread-awareness', label: 'Spread Climate Awareness', icon: '📢' },
  { id: 'reduce-waste', label: 'Reduce Food Waste', icon: '🍃' }
];

export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh'
];
