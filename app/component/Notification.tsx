// // components/NotificationDropdown.tsx
// 'use client'

// import { useEffect, useRef, useState } from 'react'
// import { BellIcon } from 'lucide-react'
// import { format } from 'date-fns'

// type Notification = {
//   message: string
//   created_at: string
// }

// const NotificationDropdown = () => {
//   const [notifications, setNotifications] = useState<Notification[]>([])
//   const [open, setOpen] = useState(false)
//   const dropdownRef = useRef<HTMLDivElement>(null)
//   const wsRef = useRef<WebSocket | null>(null)

//   // Connect WebSocket once on mount
//   useEffect(() => {
//     const ws = new WebSocket('ws://localhost:8000/ws/notifications')
//     wsRef.current = ws

//     ws.onopen = () => {
//       console.log('✅ WebSocket connection opened')
//     }

//     ws.onmessage = (event) => {
//       const message = event.data
//       setNotifications(prev => [
//         { message, created_at: new Date().toISOString() },
//         ...prev,
//       ])
//     }

//     ws.onclose = () => {
//       console.warn('❌ WebSocket connection closed')
//     }

//     ws.onerror = (error) => {
//       console.error('WebSocket error:', error)
//     }

//     return () => {
//       ws.close()
//     }
//   }, [])

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
//         setOpen(false)
//       }
//     }

//     document.addEventListener('mousedown', handleClickOutside)
//     return () => document.removeEventListener('mousedown', handleClickOutside)
//   }, [])

//   return (
//     <div className="relative" ref={dropdownRef}>
//       <button
//         className="relative p-2 hover:bg-gray-100 rounded-full"
//         onClick={() => setOpen(prev => !prev)}
//       >
//         <BellIcon className="w-6 h-6" />
//         {notifications.length > 0 && (
//           <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
//         )}
//       </button>

//       {open && (
//         <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto bg-white shadow-lg rounded-lg z-50 border p-3">
//           <h4 className="text-md font-semibold mb-2 border-b pb-1">Notifications</h4>
//           {notifications.length === 0 ? (
//             <p className="text-sm text-gray-500">No notifications yet.</p>
//           ) : (
//             <ul className="space-y-2">
//               {notifications.map((n, idx) => (
//                 <li key={idx} className="text-sm px-2 py-1 rounded hover:bg-gray-100">
//                   <div>{n.message}</div>
//                   <div className="text-xs text-gray-400">{format(new Date(n.created_at), 'PPPpp')}</div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       )}
//     </div>
//   )
// }

// export default NotificationDropdown

'use client';
import { useContext, useEffect, useState } from 'react';
import { SocketContext } from '@/app/contexts/SocketContext';
import { BellIcon } from 'lucide-react'

const Notification = () => {
  const socket = useContext(SocketContext);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (socket) {
      socket.on('notification', (data: { message: string }) => {
        setNotifications(prev => [data.message, ...prev]);
      });
    }
    return () => {
      socket?.off('notification');
    };
  }, [socket]);

  return (
    <div className="relative">
      <button onClick={() => setShowDropdown(!showDropdown)} className=" flex px-4 py-2 text-black rounded">
        <BellIcon className="w-6 h-6" />({notifications.length})
      </button>
      {showDropdown && (
        <div className="absolute top-12 right-0 bg-white shadow-lg border w-80 max-h-60 overflow-y-auto rounded-md">
          <ul>
            {notifications.length > 0 ? notifications.map((note, idx) => (
              <li key={idx} className="px-4 py-2 hover:bg-gray-100 text-sm border-b">{note}</li>
            )) : (
              <li className="px-4 py-2 text-gray-500 text-sm">No notifications</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Notification;
