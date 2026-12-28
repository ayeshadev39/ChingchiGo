import { Server } from 'socket.io';

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: 'http://localhost:5173', // Frontend URL
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('🟢 New client connected:', socket.id);

    // Join a ride room (for live seat updates)
    socket.on('joinRide', (rideId) => {
      socket.join(`ride_${rideId}`);
      console.log(`User ${socket.id} joined ride_${rideId}`);
    });

    // Leave ride room
    socket.on('leaveRide', (rideId) => {
      socket.leave(`ride_${rideId}`);
    });

    // Driver location update (broadcast to passengers in ride room)
    socket.on('driverLocationUpdate', (data) => {
      const { rideId, lat, lng } = data;
      io.to(`ride_${rideId}`).emit('locationUpdated', { lat, lng });
    });

    // SOS Alert
    socket.on('sosAlert', (data) => {
      console.log('🚨 SOS Alert:', data);
      io.emit('sosReceived', data);
    });

    socket.on('disconnect', () => {
      console.log('🔴 Client disconnected:', socket.id);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};