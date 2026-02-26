export const properties = [
  {
    id: 1,
    name: 'The Meridian Tower',
    address: '450 Park Avenue, New York, NY',
    type: 'Commercial',
    status: 'active',
    totalUnits: 48,
    occupiedUnits: 44,
    monthlyRevenue: 285000,
    yearlyRevenue: 3420000,
    sqft: 125000,
    built: 2019,
    image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accentColor: '#6366f1',
    building: { floors: 12, width: 4, depth: 3 },
    floorPlan: {
      name: 'Floor 8 - Executive Suite',
      width: 600,
      height: 400,
      rooms: [
        { id: 'r1', name: 'Executive Office A', type: 'office', x: 20, y: 20, w: 170, h: 160, sqft: 450, status: 'occupied', tenant: 'Apex Corp', rent: 6500 },
        { id: 'r2', name: 'Executive Office B', type: 'office', x: 210, y: 20, w: 170, h: 160, sqft: 420, status: 'occupied', tenant: 'Vertex LLC', rent: 6200 },
        { id: 'r3', name: 'Conference Room', type: 'conference', x: 400, y: 20, w: 180, h: 120, sqft: 380, status: 'common', tenant: null, rent: 0 },
        { id: 'r4', name: 'Open Workspace', type: 'workspace', x: 20, y: 200, w: 280, h: 180, sqft: 850, status: 'occupied', tenant: 'NovaTech', rent: 12000 },
        { id: 'r5', name: 'Kitchen & Lounge', type: 'amenity', x: 320, y: 160, w: 260, h: 100, sqft: 320, status: 'common', tenant: null, rent: 0 },
        { id: 'r6', name: 'Server Room', type: 'utility', x: 400, y: 280, w: 100, h: 100, sqft: 180, status: 'common', tenant: null, rent: 0 },
        { id: 'r7', name: 'Meeting Pod 1', type: 'office', x: 320, y: 280, w: 60, h: 100, sqft: 120, status: 'available', tenant: null, rent: 2200 },
        { id: 'r8', name: 'Reception', type: 'amenity', x: 520, y: 280, w: 60, h: 100, sqft: 150, status: 'common', tenant: null, rent: 0 },
      ]
    },
    revenueHistory: [
      { month: 'Jul', revenue: 265000 },
      { month: 'Aug', revenue: 270000 },
      { month: 'Sep', revenue: 272000 },
      { month: 'Oct', revenue: 278000 },
      { month: 'Nov', revenue: 280000 },
      { month: 'Dec', revenue: 285000 },
    ]
  },
  {
    id: 2,
    name: 'Azure Heights',
    address: '1200 Ocean Drive, Miami, FL',
    type: 'Residential',
    status: 'active',
    totalUnits: 64,
    occupiedUnits: 58,
    monthlyRevenue: 192000,
    yearlyRevenue: 2304000,
    sqft: 98000,
    built: 2021,
    image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    accentColor: '#ec4899',
    building: { floors: 16, width: 3.5, depth: 3.5 },
    floorPlan: {
      name: 'Floor 10 - Luxury Apartments',
      width: 600,
      height: 400,
      rooms: [
        { id: 'r1', name: 'Unit 10A - 2BR', type: 'residential', x: 20, y: 20, w: 200, h: 170, sqft: 1100, status: 'occupied', tenant: 'J. Martinez', rent: 3800 },
        { id: 'r2', name: 'Unit 10B - 1BR', type: 'residential', x: 240, y: 20, w: 150, h: 170, sqft: 750, status: 'occupied', tenant: 'S. Chen', rent: 2600 },
        { id: 'r3', name: 'Unit 10C - Studio', type: 'residential', x: 410, y: 20, w: 170, h: 120, sqft: 520, status: 'available', tenant: null, rent: 1800 },
        { id: 'r4', name: 'Unit 10D - 2BR', type: 'residential', x: 20, y: 210, w: 200, h: 170, sqft: 1050, status: 'occupied', tenant: 'R. Williams', rent: 3600 },
        { id: 'r5', name: 'Hallway & Elevator', type: 'amenity', x: 240, y: 210, w: 150, h: 170, sqft: 400, status: 'common', tenant: null, rent: 0 },
        { id: 'r6', name: 'Unit 10E - 1BR', type: 'residential', x: 410, y: 160, w: 170, h: 220, sqft: 800, status: 'occupied', tenant: 'A. Patel', rent: 2800 },
      ]
    },
    revenueHistory: [
      { month: 'Jul', revenue: 178000 },
      { month: 'Aug', revenue: 182000 },
      { month: 'Sep', revenue: 185000 },
      { month: 'Oct', revenue: 188000 },
      { month: 'Nov', revenue: 190000 },
      { month: 'Dec', revenue: 192000 },
    ]
  },
  {
    id: 3,
    name: 'The Obsidian',
    address: '88 Market Street, San Francisco, CA',
    type: 'Mixed Use',
    status: 'active',
    totalUnits: 36,
    occupiedUnits: 32,
    monthlyRevenue: 340000,
    yearlyRevenue: 4080000,
    sqft: 156000,
    built: 2022,
    image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    accentColor: '#06b6d4',
    building: { floors: 18, width: 5, depth: 3 },
    floorPlan: {
      name: 'Floor 5 - Retail & Office',
      width: 600,
      height: 400,
      rooms: [
        { id: 'r1', name: 'Retail Space A', type: 'retail', x: 20, y: 20, w: 250, h: 150, sqft: 1800, status: 'occupied', tenant: 'LuxBrand', rent: 15000 },
        { id: 'r2', name: 'Retail Space B', type: 'retail', x: 290, y: 20, w: 290, h: 150, sqft: 2100, status: 'occupied', tenant: 'TechHub Store', rent: 18000 },
        { id: 'r3', name: 'Office Suite C', type: 'office', x: 20, y: 190, w: 180, h: 190, sqft: 950, status: 'occupied', tenant: 'Stellar Design', rent: 8500 },
        { id: 'r4', name: 'Storage', type: 'utility', x: 220, y: 190, w: 80, h: 90, sqft: 200, status: 'common', tenant: null, rent: 0 },
        { id: 'r5', name: 'Office Suite D', type: 'office', x: 320, y: 190, w: 260, h: 190, sqft: 1200, status: 'available', tenant: null, rent: 10000 },
        { id: 'r6', name: 'Restrooms', type: 'amenity', x: 220, y: 300, w: 80, h: 80, sqft: 160, status: 'common', tenant: null, rent: 0 },
      ]
    },
    revenueHistory: [
      { month: 'Jul', revenue: 310000 },
      { month: 'Aug', revenue: 318000 },
      { month: 'Sep', revenue: 322000 },
      { month: 'Oct', revenue: 330000 },
      { month: 'Nov', revenue: 335000 },
      { month: 'Dec', revenue: 340000 },
    ]
  },
  {
    id: 4,
    name: 'Solaris Plaza',
    address: '2500 Sunset Blvd, Los Angeles, CA',
    type: 'Commercial',
    status: 'active',
    totalUnits: 28,
    occupiedUnits: 24,
    monthlyRevenue: 215000,
    yearlyRevenue: 2580000,
    sqft: 82000,
    built: 2020,
    image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    accentColor: '#f59e0b',
    building: { floors: 8, width: 6, depth: 3 },
    floorPlan: {
      name: 'Floor 3 - Creative Studios',
      width: 600,
      height: 400,
      rooms: [
        { id: 'r1', name: 'Studio A', type: 'office', x: 20, y: 20, w: 180, h: 170, sqft: 680, status: 'occupied', tenant: 'Pixel Creative', rent: 5200 },
        { id: 'r2', name: 'Studio B', type: 'office', x: 220, y: 20, w: 160, h: 170, sqft: 600, status: 'occupied', tenant: 'SoundWave', rent: 4800 },
        { id: 'r3', name: 'Gallery Space', type: 'retail', x: 400, y: 20, w: 180, h: 170, sqft: 750, status: 'occupied', tenant: 'Artisan Co', rent: 5500 },
        { id: 'r4', name: 'Workshop', type: 'workspace', x: 20, y: 210, w: 260, h: 170, sqft: 900, status: 'available', tenant: null, rent: 7000 },
        { id: 'r5', name: 'Break Room', type: 'amenity', x: 300, y: 210, w: 130, h: 170, sqft: 350, status: 'common', tenant: null, rent: 0 },
        { id: 'r6', name: 'Recording Studio', type: 'office', x: 450, y: 210, w: 130, h: 170, sqft: 480, status: 'occupied', tenant: 'BeatLab', rent: 4200 },
      ]
    },
    revenueHistory: [
      { month: 'Jul', revenue: 198000 },
      { month: 'Aug', revenue: 202000 },
      { month: 'Sep', revenue: 205000 },
      { month: 'Oct', revenue: 210000 },
      { month: 'Nov', revenue: 212000 },
      { month: 'Dec', revenue: 215000 },
    ]
  },
  {
    id: 5,
    name: 'Pinnacle Residences',
    address: '700 Lakeshore Drive, Chicago, IL',
    type: 'Residential',
    status: 'active',
    totalUnits: 72,
    occupiedUnits: 65,
    monthlyRevenue: 168000,
    yearlyRevenue: 2016000,
    sqft: 110000,
    built: 2018,
    image: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    accentColor: '#8b5cf6',
    building: { floors: 20, width: 3, depth: 3 },
    floorPlan: {
      name: 'Floor 15 - Penthouse Level',
      width: 600,
      height: 400,
      rooms: [
        { id: 'r1', name: 'Penthouse A - Master', type: 'residential', x: 20, y: 20, w: 260, h: 170, sqft: 1500, status: 'occupied', tenant: 'M. Thompson', rent: 5200 },
        { id: 'r2', name: 'Penthouse A - Living', type: 'residential', x: 20, y: 210, w: 260, h: 170, sqft: 1200, status: 'occupied', tenant: 'M. Thompson', rent: 0 },
        { id: 'r3', name: 'Penthouse B', type: 'residential', x: 300, y: 20, w: 280, h: 240, sqft: 1800, status: 'occupied', tenant: 'K. Nakamura', rent: 6800 },
        { id: 'r4', name: 'Rooftop Access', type: 'amenity', x: 300, y: 280, w: 140, h: 100, sqft: 300, status: 'common', tenant: null, rent: 0 },
        { id: 'r5', name: 'Utility Room', type: 'utility', x: 460, y: 280, w: 120, h: 100, sqft: 200, status: 'common', tenant: null, rent: 0 },
      ]
    },
    revenueHistory: [
      { month: 'Jul', revenue: 155000 },
      { month: 'Aug', revenue: 158000 },
      { month: 'Sep', revenue: 160000 },
      { month: 'Oct', revenue: 163000 },
      { month: 'Nov', revenue: 165000 },
      { month: 'Dec', revenue: 168000 },
    ]
  },
  {
    id: 6,
    name: 'Quantum Office Park',
    address: '1800 Innovation Way, Austin, TX',
    type: 'Commercial',
    status: 'active',
    totalUnits: 42,
    occupiedUnits: 38,
    monthlyRevenue: 256000,
    yearlyRevenue: 3072000,
    sqft: 135000,
    built: 2023,
    image: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    accentColor: '#10b981',
    building: { floors: 10, width: 5, depth: 4 },
    floorPlan: {
      name: 'Floor 6 - Tech Hub',
      width: 600,
      height: 400,
      rooms: [
        { id: 'r1', name: 'Open Plan Office', type: 'workspace', x: 20, y: 20, w: 300, h: 180, sqft: 2200, status: 'occupied', tenant: 'QuantumByte', rent: 18000 },
        { id: 'r2', name: 'Private Office A', type: 'office', x: 340, y: 20, w: 120, h: 120, sqft: 350, status: 'occupied', tenant: 'DataFlow', rent: 3500 },
        { id: 'r3', name: 'Private Office B', type: 'office', x: 480, y: 20, w: 100, h: 120, sqft: 280, status: 'available', tenant: null, rent: 3000 },
        { id: 'r4', name: 'Lab Space', type: 'workspace', x: 20, y: 220, w: 220, h: 160, sqft: 1100, status: 'occupied', tenant: 'BioGen', rent: 9500 },
        { id: 'r5', name: 'Meeting Room', type: 'conference', x: 260, y: 220, w: 160, h: 160, sqft: 500, status: 'common', tenant: null, rent: 0 },
        { id: 'r6', name: 'Cafeteria', type: 'amenity', x: 340, y: 160, w: 240, h: 100, sqft: 600, status: 'common', tenant: null, rent: 0 },
        { id: 'r7', name: 'Phone Booth', type: 'office', x: 440, y: 280, w: 60, h: 100, sqft: 80, status: 'occupied', tenant: 'Freelancer', rent: 800 },
        { id: 'r8', name: 'IT Room', type: 'utility', x: 520, y: 280, w: 60, h: 100, sqft: 120, status: 'common', tenant: null, rent: 0 },
      ]
    },
    revenueHistory: [
      { month: 'Jul', revenue: 235000 },
      { month: 'Aug', revenue: 240000 },
      { month: 'Sep', revenue: 244000 },
      { month: 'Oct', revenue: 248000 },
      { month: 'Nov', revenue: 252000 },
      { month: 'Dec', revenue: 256000 },
    ]
  },
];

export const propertyTypes = ['All', 'Commercial', 'Residential', 'Mixed Use'];

export const getPropertyById = (id) => properties.find(p => p.id === parseInt(id));

export const getTotalStats = () => ({
  totalProperties: properties.length,
  totalUnits: properties.reduce((sum, p) => sum + p.totalUnits, 0),
  occupiedUnits: properties.reduce((sum, p) => sum + p.occupiedUnits, 0),
  totalRevenue: properties.reduce((sum, p) => sum + p.monthlyRevenue, 0),
  occupancyRate: Math.round(
    (properties.reduce((sum, p) => sum + p.occupiedUnits, 0) /
      properties.reduce((sum, p) => sum + p.totalUnits, 0)) * 100
  ),
});
