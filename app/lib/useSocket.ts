// hooks/useSocket.ts
// import { useEffect } from 'react';
// import { io } from 'socket.io-client';
// import { toast } from 'sonner';

// const socket = io('http://localhost:8000/ws');

// export const useSocket = () => {
//   useEffect(() => {
//     socket.on('connect', () => {
//       console.log('Connected to Socket.IO server');
//     });

//     socket.on('upload_notification', (data) => {
//       toast.success(data.message);
//     });

//     socket.on('disconnect', () => {
//       console.log('Disconnected from Socket.IO server');
//     });

//     return () => {
//       socket.disconnect();
//     };
//   }, []);
// };
