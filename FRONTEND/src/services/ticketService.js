// Mock Tickets Data
const mockTickets = [
  {
    ticketId: '1',
    createdBy: '1',
    resourceId: '4',
    resourceName: 'Projector - Pro 500',
    category: 'HARDWARE',
    description: 'Projector displays a "bulb life ended" warning and shuts down.',
    priority: 'HIGH',
    status: 'OPEN',
    preferredContact: 'john@university.edu',
    attachments: [],
    comments: [
      { id: 'c1', userId: 'admin', text: 'Technician will check this by tomorrow.', createdAt: '2026-03-24T12:00:00Z' }
    ],
    createdAt: '2026-03-24T09:00:00Z'
  }
];

export const getTickets = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...mockTickets];
};

export const getMyTickets = async (userId) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockTickets.filter(t => t.createdBy === userId);
};

export const getTicketById = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockTickets.find(t => t.ticketId === id);
};

export const createTicket = async (ticketData) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newTicket = {
    ...ticketData,
    ticketId: (mockTickets.length + 1).toString(),
    status: 'OPEN',
    comments: [],
    createdAt: new Date().toISOString()
  };
  mockTickets.push(newTicket);
  return newTicket;
};

export const updateTicketStatus = async (id, status, notes = '') => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = mockTickets.findIndex(t => t.ticketId === id);
  if (index !== -1) {
    mockTickets[index] = { 
      ...mockTickets[index], 
      status, 
      resolutionNotes: notes,
      updatedAt: new Date().toISOString() 
    };
    return mockTickets[index];
  }
  return null;
};

export const addComment = async (ticketId, comment) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const ticket = mockTickets.find(t => t.ticketId === ticketId);
  if (ticket) {
    const newComment = {
      ...comment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    ticket.comments.push(newComment);
    return newComment;
  }
  return null;
};
