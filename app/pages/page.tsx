'use client'
import DownloadCsv from "@/app/component/dashboard/downloadCsv";
import ProtectedRoute from "@/app/ProtectectedRoute";
import AdminCard from "../component/dashboard/cards";
import AdminRadialChart from "../component/dashboard/radialChart";
import AdminBarChart from "../component/dashboard/barchart";
import AdminLineChart from "../component/dashboard/lineChart";
import UserBarChart from "../component/dashboard/UserBarChar";
import { Card, CardContent } from '@/app/component/chart/card';
import { useEffect, useState } from 'react';
import MonthYearPicker from "@/app/component/dashboard/slicerDate"; 
import Image from "next/image";
// import { useSession } from "next-auth/react";
import UserCard from "@/app/component/dashboard/card";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Slicers from "@/app/component/dashboard/slicer"
import { useDebouncedCallback } from "use-debounce";
// import { useSocket } from '@/app/lib/useSocket';


const AdminPage = () => {
  //  useSocket(); // Start listening
  const [trucks, setTruck] = useState([])
  const [truckLoading, setLoadingTruck] = useState(false)
  const [truckError, setTruckError] = useState(null)
  const [felterVendo, setFelterVendo] = useState()
  const [station, setStation] = useState([])
  const [stationLoading, setLoadingStation] = useState(false)
  const [month, setMonth] = useState([])
  const [monthLoading, setLoadingMonth] = useState(false)
  const [endMonth, setEndMonth] = useState<string | null>(null);



    useEffect(()=>{
    const gettrucks= async()=>{
      setLoadingTruck(true)
        setTruckError(null)
        fetch("http://localhost:8000/mail-summary")
        .then(res => res.json())
        .then(data => {
        console.log("list of total mail count", data)
        setTruck(data)});
        setLoadingStation(false)
        setLoadingTruck(false)
        
    }
    gettrucks()
},[])
    

  useEffect(()=>{
     const getstations= async()=>{
      setLoadingStation(true)
       fetch("http://localhost:8000/states")
      .then(res => res.json())
      .then(data => {
        console.log("list of state", data.states)
        setStation(data.states)});
        setLoadingStation(false)
    }
    getstations()
},[])

 
  return (
    <div className="p-4 flex gap-4 flex-col lg:flex-row">
      {/* LEFT */}
      <div className="w-full lg:w-2/1 flex flex-col gap-8">
        <div className="flex gap-4 flex-col lg:flex-row w-full">
            <div className='flex flex-col justify-between w-full'>
              <div className='flex justify-between w-2/5'>
                <div className='flex text-xs mb-2 w-[100%] rounded-full ring-[1.5px] ring-gray-300  pr-[1.5rem]'>
                  <Image src="/search.png" alt="" width={14} height={14}/>
                    <Slicers data={station} loading={stationLoading} placeholder="States"/>
                </div>
                <div className='flex items-center gap-2 text-xs mb-2 w-[100%] ml-2 rounded-full ring-[1.5px] ring-gray-300 pr-[1.5rem]'>
                  <Image src="/search.png" alt="" width={14} height={14}/>
                    <MonthYearPicker
                      label="Select Month"
                      value={endMonth}
                      onChange={setEndMonth}
                    />
                </div>
              </div>
              <div className='flex justify-between flex-wrap'>
                <div>
                 <p className="m-3 rounded-2xl p-1">Total Number of State Submitted :</p>
                <div className="flex justify-between flex-wrap ">
                <UserCard type="Via Emails" value={trucks.total_via_email} isLoading={truckLoading}/>
                <UserCard type="Via Uploads" value={trucks.total_via_upload} isLoading={truckLoading}/>
                <UserCard type="This Year" value={trucks.total_this_year} isLoading={truckLoading}/>
                <UserCard type="This Month" value={trucks.total_this_month} isLoading={truckLoading}/>
              </div>
                </div>
               </div>
              </div>
            </div>
        {/* MIDDLE CHARTS */}
        <div className="flex gap-4 flex-col lg:flex-row">
          {/* COUNT CHART */}
          <AdminRadialChart/>
          {/* ATTENDANCE CHART */}
          <AdminBarChart />
        </div>
        <div className="flex gap-4 flex-col lg:flex-row">
           <UserBarChart />
        </div>
        {/* BOTTOM CHART */}
        <div className="flex gap-4 flex-col lg:flex-row">
          <AdminLineChart/>
        </div>
        
      </div>
      {/* RIGHT */}
      {/* <div className="w-full lg:hidden flex flex-col gap-8">
        <DownloadCsv />
      </div> */}
    </div>
 
  );
};

// const TestProtected = () => (
//   <ProtectedRoute allowedRoles={['admin','staff']}>
//     <AdminPage />
//   </ProtectedRoute>
// );


export default AdminPage;

