import Image from "next/image"
import { getSession } from "@/app/configuration/auth"
import SelectVendor from "@/app/component/dashboard/slicer"



const Navbar =async () => {
  const  session = await getSession()
  
  return (
    <div className='flex items-center justify-between p-4'>
      {/* SEARCH BAR */}
      
        <div className='flex justify-center w-[80%]'>
        <h3 className="text-3xl font-semibold mb-4">Centralized CNG Data Management System</h3>
        {/* <input type="text" placeholder="Search..." className="w-[200px] p-2 bg-transparent outline-none"/> */}
      </div>
      {/* ICONS AND USER */}
      <div className='flex items-center gap-2 justify-end w-[20%]'>
        {/* <div className='bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer'>
          <Image src="/message.png" alt="" width={20} height={20}/>
        </div> */}
        {/* <div className='bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer relative'>
          <Image src="/announcement.png" alt="" width={20} height={20}/>
          <div className='absolute -top-3 -right-3 w-5 h-5 flex items-center justify-center bg-purple-500 text-white rounded-full text-xs'>1</div>
        </div> */}
        <div className='flex flex-col'>
          <span className="text-xs leading-3 font-medium">{session?.user?.name}</span>
          <span className="text-[10px] text-gray-500 text-right">{session?.user?.role}</span>
        </div>
        <Image src={`/profile/${session?.user?.img}`} alt="" width={36} height={36} className="rounded-full"/>
      </div>
    </div>
  )
}

export default Navbar