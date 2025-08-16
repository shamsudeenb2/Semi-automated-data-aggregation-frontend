'use client';
import { createContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { toast } from 'sonner'

export const SocketContext = createContext<Socket | null>(null);

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const socketIo = io('http://localhost:8000');

    socketIo.on('connect', () => {
      console.log('✅ Connected to socket:', socketIo.id)
      toast.success('Connected to server 🎉')
    })
    socketIo.on("notification", (msg) => {
      console.log("Message from server:", msg)
    })

    socketIo.on('disconnect', () => {
      console.warn('⚠️ Disconnected from socket')
      toast.error('Disconnected from server 🔌')
    })

    setSocket(socketIo);

    return () => {
      socketIo.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};
