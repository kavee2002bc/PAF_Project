// Mock Bookings Data
const mockBookings = [
  {
    bookingId: '1',
    userId: '1',
    resourceId: '1',
    resourceName: 'Main Lecture Hall',
    bookingDate: '2026-04-01',
    startTime: '10:00',
    endTime: '12:00',
    purpose: 'IT3030 Lecture',
    expectedAttendees: 150,
    status: 'APPROVED',
    createdAt: '2026-03-24T10:00:00Z'
  },
  {
    bookingId: '2',
    userId: '1',
    resourceId: '2',
    resourceName: 'Advanced Robotics Lab',
    bookingDate: '2026-04-05',
    startTime: '14:00',
    endTime: '16:00',
    purpose: 'Robot Project Work',
    expectedAttendees: 10,
    status: 'PENDING',
    createdAt: '2026-03-24T12:00:00Z'
  }
];

export const getBookings = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...mockBookings];
};

export const getMyBookings = async (userId) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockBookings.filter(b => b.userId === userId);
};

export const createBooking = async (booking) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Basic conflict check (mock)
  const conflict = mockBookings.find(b => 
    b.resourceId === booking.resourceId && 
    b.bookingDate === booking.bookingDate &&
    ((booking.startTime >= b.startTime && booking.startTime < b.endTime) ||
     (booking.endTime > b.startTime && booking.endTime <= b.endTime))
  );

  if (conflict) {
    throw new Error('This resource is already booked for the selected time slot.');
  }

  const newBooking = {
    ...booking,
    bookingId: (mockBookings.length + 1).toString(),
    status: 'PENDING',
    createdAt: new Date().toISOString()
  };
  mockBookings.push(newBooking);
  return newBooking;
};

export const updateBookingStatus = async (id, status, reason = '') => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = mockBookings.findIndex(b => b.bookingId === id);
  if (index !== -1) {
    mockBookings[index] = { 
      ...mockBookings[index], 
      status, 
      rejectionReason: reason,
      updatedAt: new Date().toISOString() 
    };
    return mockBookings[index];
  }
  return null;
};
