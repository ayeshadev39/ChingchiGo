export const calculateETA = (distanceKm, avgSpeedKmh = 20) => {
  const timeInHours = distanceKm / avgSpeedKmh;
  const timeInMinutes = Math.round(timeInHours * 60);
  return Math.max(1, timeInMinutes);
};

export const predictDeparture = (bookedSeats, totalSeats) => {
  const seatsRemaining = totalSeats - bookedSeats;
  if (seatsRemaining <= 0) return 'Departing now';
  const estimatedMinutes = seatsRemaining * 2;
  return `~${estimatedMinutes} mins`;
};