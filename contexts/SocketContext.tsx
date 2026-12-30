"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { API_URL } from '@/lib/api';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType>({ socket: null, isConnected: false });

// À monter uniquement dans le dashboard : le serveur exige une session.
export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  // Origine seule : un chemin comme "/api" serait interprété comme un namespace Socket.io
  const [socket] = useState<Socket>(() =>
    io(new URL(API_URL).origin, {
      autoConnect: false,
      withCredentials: true, // envoie le cookie httpOnly
      reconnectionAttempts: 5,
    })
  );
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.connect();

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.disconnect();
    };
  }, [socket]);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
