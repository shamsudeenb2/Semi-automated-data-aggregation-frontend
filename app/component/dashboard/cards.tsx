'use client'
import {useState, useEffect, useCallback} from "react"
import Image from "next/image";
// import { useSession } from "next-auth/react";
import UserCard from "@/app/component/dashboard/card";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Slicers from "@/app/component/dashboard/slicer"
// import DownloadCSv from "@/app/component/dashboard/downloadCsv";
import DownloadCSV from "@/app/component/chart/DownloadCSV";
import MonthYearPicker from "@/app/component/chart/DatePicker"; 

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "#2120201a",
};

const AdminCard = () => {
    // const {data: session} = useSession()
    const searchParams = useSearchParams();
    const q = searchParams.get("q") || 1;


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


//fetch Months
//   useEffect(()=>{
//     const getMonth= async()=>{
//       setLoadingMonth(true)
//        fetch("http://localhost:8000/months")
//       .then(res => res.json())
//       .then(data => {
//         console.log("list of state", data.states)
//         setMonth(data.states)});
//         setLoadingMonth(false)
//     }
//     getMonth()
// },[])
// useEffect(()=>{
//   const filtered = trucks.filter((truck)=> truck.name===q)
//   setFelterVendo(...filtered)
// },[q])

  return (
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
        
  );
};

// const TestProtected = () => (
//   <ProtectedRoute allowedRoles={['manager']}>
//     <ManagerCard />
//   </ProtectedRoute>
// );
export default AdminCard;