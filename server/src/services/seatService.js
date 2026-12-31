export const calculateSeatStats = (bookedSeats, totalSeats) => {
  const availableSeats = totalSeats - bookedSeats;
  const fillPercentage = Math.round((bookedSeats / totalSeats) * 100);
  let status = 'active';
  if (availableSeats === 0) status = 'full';
  return { bookedSeats, availableSeats, fillPercentage, status };
};

export const isSeatAvailable = (ride) => {
  return ride.available_seats > 0;
};