'use client'
import DownloadCsv from "@/app/component/dashboard/downloadCsv";
// import ProtectedRoute from "../ProtectedRoute";
import AdminCard from "@/app/component/dashboard/cards";
import { Card, CardContent } from '@/app/component/chart/card';
import { useEffect, useState } from 'react';
import MissedCard from "@/app/component/chart/MissedSubmissionCard";
import { BarChart, LineChart, PieChart } from '@/app/component/chart/charts';
import UserCard from "@/app/component/dashboard/card";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Slicers from "@/app/component/dashboard/slicer"
// import DownloadCSv from "@/app/component/dashboard/downloadCsv";
import DownloadCSV from "@/app/component/chart/DownloadCSV";
import MonthYearPicker from "@/app/component/chart/DatePicker"; 


const AdminPage = () => {
  const [reportStats, setReportStats] = useState([]);
  const [Loading, setLoading] = useState(false)
  const [trucks, setTruck] = useState([])
  const [truckLoading, setLoadingTruck] = useState(false)
  const [truckError, setTruckError] = useState(null)
  const [felterVendo, setFelterVendo] = useState()
  const [station, setStation] = useState([])
  const [stationLoading, setLoadingStation] = useState(false)
  const [month, setMonth] = useState([])
  const [monthLoading, setLoadingMonth] = useState(false)
  const [endMonth, setEndMonth] = useState<string | null>(null);
  const [domVsForData, setDomVsForData] = useState([]);


    useEffect(()=>{
    const getMonth= async()=>{
      setLoading(true)
       fetch("http://localhost:8000/submission-track?page=1&page_size=5&sort_by=missing_month&order=desc&filter_state=Kano")
      .then(res => res.json())
      .then(data => {
        console.log("list of submission data", data.not_submitted_this_month)
        setReportStats(data)});
        setLoading(false)
    }
    getMonth()
},[])
  useEffect(()=>{
    const gettrucks= async()=>{
      setLoadingTruck(true)
        setTruckError(null)
        fetch("http://localhost:8000/files/count-by-type")
        .then(res => res.json())
        .then(data => {
        console.log("list of uploaded count", data.upload_count)
        setTruck(data)});
        setLoadingStation(false)
        setLoadingTruck(false)
            
        // if(!response.ok){
        //   console.log('list of card data', "error") 
        // }
        // console.log("response count", response.upload_count)
        // setTruck(response.upload_count)
        
    }
    gettrucks()
},[])

  // useEffect(()=>{
  //   const getMonth= async()=>{
  //     // setLoadingTruck(true)
  //      fetch("http://localhost:8000/foreign-domestic?month=January-2025")
  //     .then(res => res.json())
  //     .then(data => {
  //       console.log("list of foreign and domestic data", data.total)
  //       setDomVsForData(data.total)});
  //       // setLoadingTruck(false)
  //    }
  //     getMonth()
  //   },[])

//fetch States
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
        {/* USER CARDS */}
        <div className="flex gap-4 flex-col lg:flex-row w-full">
            <div className='flex flex-col justify-between w-full'>
              <div className='flex justify-between flex-wrap'>
                <div>
                <p className="m-2 rounded-2xl p-1">Total Number of State Submitted :</p>
                <div className="flex justify-between flex-wrap ">
                <UserCard type="Via Emails" value={trucks.email_count} isLoading={truckLoading}/>
                <UserCard type="Via Uploads" value={trucks.upload_count} isLoading={truckLoading}/>
                <UserCard type="This Year" value={trucks.total_this_year} isLoading={truckLoading}/>
                <UserCard type="This Month" value={trucks.total_this_month} isLoading={truckLoading}/>
                </div>
                </div>
                <div className="hidden lg:flex mt-[5px] flex flex-col items-end justify-end">
                <DownloadCSV />
                </div>

            </div>
            </div>
        </div>
         <div className="grid md:grid-cols-2 gap-4">
          <Card title="States Missing This Month" value={reportStats.not_submitted_this_month} />
          <Card title="States Submitted This Month" value={reportStats.submitted_this_month}/>
          <MissedCard  />
          <div className="w-[90%] h-[90%] mr-20">
             <PieChart data={trucks} title=" Upload vs Email" />
          </div>
       </div>
       {/* <div className="grid gap-4">
        <ChartCard className=""/>
       </div> */}
        {/* MIDDLE CHARTS */}
      </div>
      {/* RIGHT */}
      <div className="w-full lg:hidden flex flex-col gap-8">
        <DownloadCsv />
      </div>
    </div>
  );
};

// const TestProtected = () => (
//   <ProtectedRoute allowedRoles={['admin']}>
//     <AdminPage />
//   </ProtectedRoute>
// );

export default AdminPage;