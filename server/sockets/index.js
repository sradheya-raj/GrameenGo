const { Server } = require('socket.io');

const socketHandler = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log(`Socket Connected: ${socket.id}`);

    // Join rooms
    socket.on('join_user', (userId) => {
      socket.join(`user_${userId}`);
    });

    socket.on('join_driver', (driverId) => {
      socket.join(`driver_${driverId}`);
    });

    socket.on('join_booking', (bookingId) => {
      socket.join(`booking_${bookingId}`);
    });

    socket.on('join_admin_live', () => {
      socket.join('admin_live');
    });

    // Driver Events
    socket.on('driver:updateLocation', (data) => {
      const { driverId, location, bookingId } = data;
      // Emit to user if in active booking
      if (bookingId) {
        io.to(`booking_${bookingId}`).emit('tracking:update', { driverLocation: location });
      }
      // Emit to admin live map
      io.to('admin_live').emit('admin:driver_location', { driverId, location });
    });

    // Booking Events
    socket.on('booking:statusChanged', (data) => {
      const { bookingId, status, driverId, userId } = data;
      io.to(`booking_${bookingId}`).emit('booking:statusChanged', data);
      io.to(`user_${userId}`).emit('notification:new', { message: `Booking status: ${status}` });
    });

    socket.on('disconnect', () => {
      console.log(`Socket Disconnected: ${socket.id}`);
    });
  });
};

module.exports = socketHandler;
