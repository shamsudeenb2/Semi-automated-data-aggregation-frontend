"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from "next/image";

import { signOut } from "next-auth/react";

const MenuLink = ({item}) => {

  const pathname = usePathname()
  console.log('path name',pathname)
  return (
    <Link
      href={item.href}
      key={item.label}
      className={`flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-2 md:px-2 rounded-md hover:bg-lamaSkyLight ${pathname === item.href && 'bg-[#F7F8FA]'}`}
    >
      <Image src={item.icon} alt="" width={20} height={20} />
      <span className="hidden lg:block">{item.label}</span>
    </Link>
  );
}

export default MenuLink