import Image from "next/image";
import LoginPage from "./component/login/login";
import { Bell, UserCircle, LogOut, UserPlus, Upload, LayoutDashboard,File } from 'lucide-react';

export default function Home() {
  return (
    <>
     <header className="h-16 bg-white dark:bg-gray-900 shadow-md flex items-center justify-between px-6">
          <h1 className="text-xl font-bold text-blue-800 dark:text-white text-center truncate">
            AutoCollate System
          </h1>

          <div className="flex items-center gap-6">
            <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer" />
            <div className="flex items-center gap-2">
              <UserCircle className="w-7 h-7 text-gray-700 dark:text-gray-200" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {/* {session?.user?.name || 'User'} */}
              </span>
            </div>
          </div>
        </header>
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <LoginPage/>
    </div>
    </>
  );
}
