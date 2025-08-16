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

const UserBarChart = () => {
    // const {data: session} = useSession()
     const searchParams = useSearchParams();
    const q = searchParams.get("q") || 1;
    const p = searchParams.get("p") || 1;
    console.log("state and noe",q,p)

    const [state, setState] = useState([])
    const [postoffice, setPostoffice] = useState([])
  const [truckLoading, setLoadingTruck] = useState(false)
  const [truckError, setStateError] = useState(null)

  useEffect(()=>{
    const getstate= async()=>{
      setLoadingTruck(true)
        setStateError(null)
        fetch(`http://localhost:8000/files/states-by-month?month=${p}`)
      .then(res => res.json())
      .then(data => {
        console.log("bar chart data for state", data)
        setState(data)
        setLoadingTruck(false)
      });
    }
        getstate()
      },[p])

    useEffect(()=>{
    const getstate= async()=>{
      setLoadingTruck(true)
        setStateError(null)
        fetch(`http://localhost:8000/postoffices-by-state-month?state=${q}&month=${p}`)
      .then(res => res.json())
      .then(data => {
        console.log("bar chart postoffice", data)
        setPostoffice(data)
        setLoadingTruck(false)
      });
        // const response = await fetch(`/api/truck/charts/bar`,{ next: { revalidate: 3600 } })
        // setLoadingTruck(false)
            
        // if(!response.ok){
        //     // return setStateError(response.error)
        // }
        // const data = await response.json();
        // console.log('bar charts  data', data.data)
        // setState(data?.data)
    }
    getstate()
},[p,q])
  return (
    <>
       <div className="w-full lg:w-1/2 h-[300px]">
         <AttendanceChart data={state} isLoading={truckLoading} title={`Mail Delivered by states for ${p}`}/>
      </div>
      <div className="w-full lg:w-1/2 h-[300px]">
         <AttendanceChart data={postoffice} isLoading={truckLoading} title={`Mail Delivered In ${q} postoffices for ${p}`}/>
      </div>
    </>
     
  );
};

// const TestProtected = () => (
//   <ProtectedRoute allowedRoles={['manager']}>
//     <ManagerCard />
//   </ProtectedRoute>
// );
export default UserBarChart;