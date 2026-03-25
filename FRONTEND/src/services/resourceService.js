// Mock Resources Data
const mockResources = [
  {
    resourceId: '1',
    resourceName: 'Main Lecture Hall',
    resourceCode: 'LH-01',
    type: 'LECTURE_HALL',
    description: 'Large lecture hall with audio-visual equipment.',
    capacity: 250,
    location: 'Engineering Building',
    floor: '1',
    status: 'ACTIVE',
    availabilityStart: '08:00',
    availabilityEnd: '20:00'
  },
  {
    resourceId: '2',
    resourceName: 'Advanced Robotics Lab',
    resourceCode: 'LAB-05',
    type: 'LAB',
    description: 'Equipped with robotic arms and 3D printers.',
    capacity: 30,
    location: 'Science Block',
    floor: '2',
    status: 'ACTIVE',
    availabilityStart: '09:00',
    availabilityEnd: '18:00'
  },
  {
    resourceId: '3',
    resourceName: 'Meeting Room A',
    resourceCode: 'MR-A',
    type: 'MEETING_ROOM',
    description: 'Small meeting room for collaborative work.',
    capacity: 8,
    location: 'Main Library',
    floor: 'G',
    status: 'OUT_OF_SERVICE',
    availabilityStart: '08:00',
    availabilityEnd: '22:00'
  },
  {
    resourceId: '4',
    resourceName: 'Projector - Pro 500',
    resourceCode: 'EQ-42',
    type: 'EQUIPMENT',
    description: 'High-definition 4K projector.',
    capacity: 0,
    location: 'Resource Center',
    floor: '2',
    status: 'ACTIVE',
    availabilityStart: '07:00',
    availabilityEnd: '21:00'
  }
];

export const getResources = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...mockResources];
};

export const getResourceById = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockResources.find(r => r.resourceId === id);
};

export const createResource = async (resource) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  const newResource = {
    ...resource,
    resourceId: (mockResources.length + 1).toString(),
    createdAt: new Date().toISOString()
  };
  mockResources.push(newResource);
  return newResource;
};

export const updateResource = async (id, resource) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  const index = mockResources.findIndex(r => r.resourceId === id);
  if (index !== -1) {
    mockResources[index] = { ...mockResources[index], ...resource, updatedAt: new Date().toISOString() };
    return mockResources[index];
  }
  return null;
};

export const deleteResource = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = mockResources.findIndex(r => r.resourceId === id);
  if (index !== -1) {
    mockResources.splice(index, 1);
    return true;
  }
  return false;
};
