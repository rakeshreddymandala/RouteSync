/**
 * Socket Service
 * 
 * Manages WebSocket connection for real-time features.
 */

import { io, Socket } from 'socket.io-client';
import { APP_CONFIG, SOCKET_EVENTS } from '@/config/app.config';
import { logger } from '@/utils/logger';
import { store } from '@/state/store';
import { updateRideLocation } from '@/state/slices/rideSlice';
import { addMessage } from '@/state/slices/chatSlice';
import { addNotification } from '@/state/slices/notificationSlice';

class SocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  // Initialize socket connection
  connect(token: string) {
    if (this.socket?.connected) {
      logger.info('Socket already connected');
      return;
    }

    logger.info('Connecting to socket server...');

    this.socket = io(APP_CONFIG.SOCKET_URL, {
      auth: {
        token,
      },
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: this.maxReconnectAttempts,
    });

    this.setupEventListeners();
  }

  // Disconnect socket
  disconnect() {
    if (this.socket) {
      logger.info('Disconnecting from socket server');
      this.socket.disconnect();
      this.socket = null;
      this.reconnectAttempts = 0;
    }
  }

  // Setup event listeners
  private setupEventListeners() {
    if (!this.socket) return;

    // Connection events
    this.socket.on(SOCKET_EVENTS.CONNECT, () => {
      logger.info('Socket connected');
      this.reconnectAttempts = 0;
    });

    this.socket.on(SOCKET_EVENTS.DISCONNECT, (reason) => {
      logger.warn('Socket disconnected:', reason);
    });

    this.socket.on('connect_error', (error) => {
      logger.error('Socket connection error:', error);
      this.reconnectAttempts++;
      
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        logger.error('Max reconnection attempts reached');
        this.disconnect();
      }
    });

    // Ride location updates
    this.socket.on(SOCKET_EVENTS.RIDE_LOCATION_UPDATE, (data: any) => {
      logger.debug('Ride location update received:', data);
      store.dispatch(updateRideLocation({
        rideId: data.rideId,
        location: data.location,
      }));
    });

    // Ride status changes
    this.socket.on(SOCKET_EVENTS.RIDE_STATUS_CHANGE, (data: any) => {
      logger.debug('Ride status change received:', data);
      // Handle ride status change (update UI, show notification, etc.)
      store.dispatch(addNotification({
        id: Date.now().toString(),
        userId: data.userId,
        type: 'ride',
        title: 'Ride Status Updated',
        body: `Ride status changed to ${data.status}`,
        data: data,
        isRead: false,
        createdAt: new Date().toISOString(),
      }));
    });

    // New message received
    this.socket.on(SOCKET_EVENTS.NEW_MESSAGE, (data: any) => {
      logger.debug('New message received:', data);
      store.dispatch(addMessage({
        conversationId: data.conversationId,
        message: data.message,
      }));
    });

    // Booking received (for driver)
    this.socket.on(SOCKET_EVENTS.BOOKING_RECEIVED, (data: any) => {
      logger.debug('Booking received:', data);
      store.dispatch(addNotification({
        id: Date.now().toString(),
        userId: data.driverId,
        type: 'booking',
        title: 'New Booking Request',
        body: `${data.passenger.name} wants to book your ride`,
        data: data,
        isRead: false,
        createdAt: new Date().toISOString(),
      }));
    });

    // Booking cancelled
    this.socket.on(SOCKET_EVENTS.BOOKING_CANCELLED, (data: any) => {
      logger.debug('Booking cancelled:', data);
      store.dispatch(addNotification({
        id: Date.now().toString(),
        userId: data.userId,
        type: 'booking',
        title: 'Booking Cancelled',
        body: data.message,
        data: data,
        isRead: false,
        createdAt: new Date().toISOString(),
      }));
    });

    // Driver arrived
    this.socket.on(SOCKET_EVENTS.DRIVER_ARRIVED, (data: any) => {
      logger.debug('Driver arrived:', data);
      store.dispatch(addNotification({
        id: Date.now().toString(),
        userId: data.passengerId,
        type: 'ride',
        title: 'Driver Arrived',
        body: 'Your driver has arrived at the pickup location',
        data: data,
        isRead: false,
        createdAt: new Date().toISOString(),
      }));
    });
  }

  // Emit events
  emitRideLocationUpdate(rideId: string, location: { latitude: number; longitude: number }) {
    if (this.socket?.connected) {
      this.socket.emit(SOCKET_EVENTS.RIDE_LOCATION_UPDATE, { rideId, location });
    }
  }

  emitRideStatusChange(rideId: string, status: string) {
    if (this.socket?.connected) {
      this.socket.emit(SOCKET_EVENTS.RIDE_STATUS_CHANGE, { rideId, status });
    }
  }

  sendMessage(conversationId: string, message: any) {
    if (this.socket?.connected) {
      this.socket.emit(SOCKET_EVENTS.NEW_MESSAGE, { conversationId, message });
    }
  }

  // Join ride room (for tracking)
  joinRideRoom(rideId: string) {
    if (this.socket?.connected) {
      this.socket.emit('join:ride', { rideId });
      logger.info(`Joined ride room: ${rideId}`);
    }
  }

  // Leave ride room
  leaveRideRoom(rideId: string) {
    if (this.socket?.connected) {
      this.socket.emit('leave:ride', { rideId });
      logger.info(`Left ride room: ${rideId}`);
    }
  }

  // Join chat room
  joinChatRoom(conversationId: string) {
    if (this.socket?.connected) {
      this.socket.emit('join:chat', { conversationId });
      logger.info(`Joined chat room: ${conversationId}`);
    }
  }

  // Leave chat room
  leaveChatRoom(conversationId: string) {
    if (this.socket?.connected) {
      this.socket.emit('leave:chat', { conversationId });
      logger.info(`Left chat room: ${conversationId}`);
    }
  }

  // Check if socket is connected
  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

export const socketService = new SocketService();
