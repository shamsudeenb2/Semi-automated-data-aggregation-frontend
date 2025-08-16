'use client'
import styles from "@/app/css/users/user.module.css";
import {useState, useEffect, useCallback} from "react"
import Image from "next/image";
import Link from "next/link";
// import Table from "@/app/components/Table";
// import FormModal from "@/app/components/FormModal";
import { useSession } from "next-auth/react";
import CountChart from "@/app/component/dashboard/countChart";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ClipLoader from "react-spinners/ClipLoader";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "#2120201a",
};

const AdminRadialChart = () => {
  const searchParams = useSearchParams();
    const q = searchParams.get("q") || 1;
    const p = searchParams.get("p") || 1;

    
    const [felterVendo, setFelterVendo] = useState()
    const [trucks, setTruck] = useState([])
    const [truckLoading, setLoadingTruck] = useState(false)
    const [truckError, setTruckError] = useState(null)

  
     useEffect(()=>{
    const getMonth= async()=>{
      setLoadingTruck(true)
       fetch(`http://localhost:8000/foreign-domestic?month=${p}`)
      .then(res => res.json())
      .then(data => {
        console.log("list of foreign and domestic data", data.total)
        setTruck(data.total)});
        setLoadingTruck(false)
     }
      getMonth()
    },[p])

//   useEffect(()=>{
//     const gettrucks= async()=>{
//       setLoadingTruck(true)
//         setTruckError(null)
//         const response = await fetch(`/foreign-domestic"`)
//         setLoadingTruck(false)
            
//         if(!response.ok){
//             console.error("error occur")
//         }
//         const data = await response.json();
//         if(data?.data?.length!=0){
//           const data1 = data?.data
//           if(data1?.length===1){
//             const second = data1[0].name==='empty'?{"status":"loaded","totalQty":0,"count":0}:{"status":"empty","totalQty":0,"count":0}
//             data1[0].count = 0 
//             data1.push(second)
//             console.log("data type checking",data1)
//           }
//           data1[0].fill = '#C3EBFA'
//           data1[1].fill = '#FAE27C'
//           const total = {"name":"total", "count":100, fill:'white' }
//           data1.push(total)
//           console.log('list radial data 1', data1)
//           setTruck(data1)
//         }else{
//           console.log('list radial empty data', data?.data)
//           setTruck([])
//         }
//         // console.log('list radial data 1', data)
//         // data1[0].fill = '#C3EBFA'
//         // data1[1].fill = '#FAE27C'
//         // const counTotal = (Number(data1[0]?.count) + Number(data1[1]?.count))
//         // const total = {"name":"total", "count":100, fill:'white' }
//         // data1.push(total)
//         // setTruck(data1)
//     }
//     gettrucks()
// },[])

// useEffect(()=>{
//   const filtered = trucks.filter((truck)=> truck.name===q)
//   setFelterVendo(...filtered)
// },[q])

console.log("q and p value",q, p)
  return (
        <div className="w-full lg:w-1/3 h-[300px]">
          <CountChart data={trucks} isLoading={truckLoading} title={p}/>
       </div>
  );
};

// const TestProtected = () => (
//   <ProtectedRoute allowedRoles={['manager']}>
//     <ManagerRadialChart />
//   </ProtectedRoute>
// );
export default AdminRadialChart;