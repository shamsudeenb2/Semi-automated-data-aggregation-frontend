// import { role } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { signOut } from "next-auth/react";
import SignOut from "../SignOut";
import { getSession } from "@/app/configuration/auth"
import MenuLink from "./MenuLink";


let role = "admin";
const menuItems = [
  {
    title: "MENU",
    items: [
      {
        icon: "/home.png",
        label: "Home",
        href: "/admin_page",
        visible: ["admin"],
      },
      {
        icon: "/home.svg",
        label: "Home",
        href: "/manager",
        visible: ["manager"],
      },
      {
        icon: "/vendora.svg",
        label: "Vendor",
        href: "/admin_page/vendor",
        visible: ["admin"],
      },
      {
        icon: "/pump.svg",
        label: "Stations",
        href: "/admin_page/vendor/stations",
        visible: ["admin"],
      },
      {
        icon: "/group.svg",
        label: "Users",
        href: "/admin_page/users",
        visible: ["admin"],
      },
      {
        icon: "/truck.svg",
        label: "Trucks",
        href: "/admin_page/truck",
        visible: ["admin"],
      },
      {
        icon: "/truck.svg",
        label: "Trucks",
        href: "/manager/trucks",
        visible: ["manager"],
      },
      // {
      //   icon: "/class.png",
      //   label: "Classes",
      //   href: "/list/classes",
      //   visible: ["admin", "teacher"],
      // },
      // {
      //   icon: "/lesson.png",
      //   label: "Lessons",
      //   href: "/list/lessons",
      //   visible: ["admin", "teacher"],
      // },
      // {
      //   icon: "/exam.png",
      //   label: "Exams",
      //   href: "/list/exams",
      //   visible: ["admin", "teacher", "student", "parent"],
      // },
      // {
      //   icon: "/assignment.png",
      //   label: "Assignments",
      //   href: "/list/assignments",
      //   visible: ["admin", "teacher", "student", "parent"],
      // },
      // {
      //   icon: "/result.png",
      //   label: "Results",
      //   href: "/list/results",
      //   visible: ["admin", "teacher", "student", "parent"],
      // },
      // {
      //   icon: "/attendance.png",
      //   label: "Attendance",
      //   href: "/list/attendance",
      //   visible: ["admin", "teacher", "student", "parent"],
      // },
      // {
      //   icon: "/calendar.png",
      //   label: "Events",
      //   href: "/list/events",
      //   visible: ["admin", "teacher", "student", "parent"],
      // },
      // {
      //   icon: "/message.png",
      //   label: "Messages",
      //   href: "/list/messages",
      //   visible: ["admin", "teacher", "student", "parent"],
      // },
      // {
      //   icon: "/announcement.png",
      //   label: "Announcements",
      //   href: "/list/announcements",
      //   visible: ["admin", "teacher", "student", "parent"],
      // },
    ],
  },
  {
    title: "OTHER",
    items: [
      {
        icon: "/profile.png",
        label: "Profile",
        href: "/profile",
        visible: ["admin", "manager"],
      },
      {
        icon: "/setting.png",
        label: "Settings",
        href: "/settings",
        visible: ["admin", "manager"],
      },
      // {
      //   icon: "/logout.png",
      //   label: "Logout",
      //   href: "/logout",
      //   visible: ["admin", "teacher", "student", "parent"],
      // },
    ],
  },
];

const Menu = async() => {
  const  session = await getSession()
  return (
    <div className="mt-4 text-sm">
      {menuItems.map((i) => (
        <div className="flex flex-col gap-2" key={i.title}>
          <span className="hidden lg:block text-gray-400 font-light my-4">
            {i.title}
          </span>
          {i.items.map((item) => {
            if (item.visible.includes(session?.user?.role)) {
              return (
                <MenuLink item={item} key={item.label} />
                // <Link
                //   href={item.href}
                //   key={item.label}
                //   className="flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-2 md:px-2 rounded-md hover:bg-lamaSkyLight"
                // >
                //   <Image src={item.icon} alt="" width={20} height={20} />
                //   <span className="hidden lg:block">{item.label}</span>
                // </Link>
              );
            }
          })}
        </div>
      ))}
      <SignOut/>
    </div>
  );
};

export default Menu;