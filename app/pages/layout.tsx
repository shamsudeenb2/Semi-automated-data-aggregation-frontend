'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Bell, UserCircle, LogOut, UserPlus, Upload, LayoutDashboard,File } from 'lucide-react';
import Image from 'next/image';
import Notification from "@/app/component/Notification"

export default function Layout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();

     console.log("sessoin data",session)
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col p-4">
        {/* Logo */}
        <div className="mb-6 flex items-center justify-center">
          <Image src="/nipos.png" alt="NIPOST Logo" width={70} height={70} className="rounded-full" />
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-4">
          {session?.user.role==="admin"?(
            <>
              <Link href="/pages" className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-md">
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
              <Link href="/pages/signup" className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-md">
                <UserPlus className="w-5 h-5" />
                <span>Create Users</span>
              </Link>
              <Link href="/pages/upload-file" className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-md">
                <Upload className="w-5 h-5" />
                <span>Upload File</span>
              </Link>
              <Link href="/pages/submissions" className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-md">
                <File className="w-5 h-5" />
                <span>File Submissions</span>
              </Link>
            </>
        ):(<>
             <Link href="/pages" className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-md">
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
              <Link href="/pages/submissions" className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-md">
                <File className="w-5 h-5" />
                <span>File Submissions</span>
              </Link>
           </>)}
          
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center gap-3 hover:bg-blue-800 p-3 rounded-md w-full text-left"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </nav>

        {/* Footer */}
        <div className="mt-auto text-center text-sm text-blue-300">
          © {new Date().getFullYear()} NIPOST
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="h-16 bg-white dark:bg-gray-900 shadow-md flex items-center justify-between px-6">
          <h1 className="text-xl font-bold text-blue-800 dark:text-white w-2/3 truncate">
            CENTRALIZE, AUTOMATED DATA AGGREGATION SYSTEM
          </h1>

          <div className="flex items-center gap-6">
            <div className="flex justify-between items-center px-4 py-3 bg-white border-b">
            <div className="flex items-center space-x-4">
              {/* Other nav items... */}
              <Notification />
            </div>
          </div>
            {/* <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer" /> */}
            <div className="flex items-center gap-2">
              <UserCircle className="w-7 h-7 text-gray-700 dark:text-gray-200" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {session?.user?.name || 'User'}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 bg-gray-100 dark:bg-gray-800 flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
