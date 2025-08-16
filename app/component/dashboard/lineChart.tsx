'use client'
import styles from "@/app/css/users/user.module.css";
import {useState, useEffect, useCallback} from "react"
import Image from "next/image";
import Link from "next/link";
// import Table from "@/app/components/Table";
// import FormModal from "@/app/components/FormModal";
// import { useSession } from "next-auth/react";
import FinanceChart from "@/app/component/dashboard/financeChart";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ClipLoader from "react-spinners/ClipLoader";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "#2120201a",
};

const AdminLineChart = () => {
    // const {data: session} = useSession()
    const searchParams = useSearchParams();
    const q = searchParams.get("q") || 1;

    const [trucks, setTruck] = useState([])
  const [truckLoading, setLoadingTruck] = useState(false)
  const [sheets, setSheets] = useState([])
  const [felterVendo, setFelterVendo] = useState([])

//
useEffect(()=>{
    const getMonth= async()=>{
      setLoadingTruck(true)
      
      fetch(`http://localhost:8000/sheet-usage-trend?state=${q}`)
      .then(res => res.json())
      .then(data => {
        console.log("list of trend of sheet_name data", data.month)
        setFelterVendo(data.month)
        setSheets(data.sheet_name)
        setLoadingTruck(false)
      })
    }
    getMonth()
},[q])
// useEffect(()=>{
//   const filtered = trucks.filter((truck)=> truck.name===q)
//   setFelterVendo(filtered)
// },[q])

  
  return (
    <>
      <div className="w-full lg:w-1/2 h-[300px]">
        <FinanceChart data={felterVendo} isLoading={truckLoading} title={`Monthly Trend of delivered mails for ${q}`} dataKey="totalForMonth"/>
      </div>
      <div className="w-full lg:w-1/2 h-[300px]">
        <FinanceChart data={sheets} isLoading={truckLoading} title={`Trend mail by delivery channels for ${q}`} dataKey="totalForSheet"/>
      </div>
    </>
  );
};

// const TestProtected = () => (
//   <ProtectedRoute allowedRoles={['manager']}>
//     <ManagerCard />
//   </ProtectedRoute>
// );
export default AdminLineChart;