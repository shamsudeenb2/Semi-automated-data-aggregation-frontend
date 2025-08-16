'use client'
import styles from "@/app/css/users/user.module.css";
import {useState, useEffect, useCallback} from "react"
import Image from "next/image";
import Link from "next/link";
// import Table from "@/app/components/Table";
// import FormModal from "@/app/components/FormModal";
// import { useSession } from "next-auth/react";
import AttendanceChart from "@/app/component/dashboard/attendanceChart";
import ClipLoader from "react-spinners/ClipLoader";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "#2120201a",
};

const AdminBarChart = () => {
  const searchParams = useSearchParams();
    const q = searchParams.get("q") || 1;
    const p = searchParams.get("p") || 1;
    console.log("state and date",q,p)
    // const {data: session} = useSession()

    const [trucks, setTruck] = useState([])
  const [truckLoading, setLoadingTruck] = useState(false)
  const [truckError, setTruckError] = useState(null)

  useEffect(()=>{
    const gettrucks= async()=>{
      setLoadingTruck(true)
        setTruckError(null)
        fetch(`http://localhost:8000/files/months-summary?state=${q}`)
      .then(res => res.json())
      .then(data => {
        console.log("bar chart data", data)
        setTruck(data)
        setLoadingTruck(false)
      });
       }
        gettrucks()
    },[q])

    // useEffect(()=>{
    // const gettrucks= async()=>{
    //   setLoadingTruck(true)
    //     setTruckError(null)
    //     fetch(`http://localhost:8000/postoffices-by-state-month?state=Kano&month=January-2025`)
    //   .then(res => res.json())
    //   .then(data => {
        
    //     // setTruck(data)
    //     setLoadingTruck(false)
    //   });
        // const response = await fetch(`/api/truck/charts/bar`,{ next: { revalidate: 3600 } })
        // setLoadingTruck(false)
            
        // if(!response.ok){
        //     // return setTruckError(response.error)
        // }
        // const data = await response.json();
        // console.log('bar charts  data', data.data)
        // setTruck(data?.data)
//     }
//     gettrucks()
// },[])
  return (
    <>
       <div className="w-full lg:w-2/3 h-[300px]">
         <AttendanceChart data={trucks} isLoading={truckLoading} title={`Mail Delivered In ${q}`}/>
      </div>
      
    </>
     
  );
};

// const TestProtected = () => (
//   <ProtectedRoute allowedRoles={['manager']}>
//     <ManagerCard />
//   </ProtectedRoute>
// );
export default AdminBarChart;