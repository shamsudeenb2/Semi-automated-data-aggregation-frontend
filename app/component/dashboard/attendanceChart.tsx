"use client";
import Image from "next/image";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
// import { useSession } from "next-auth/react";

// const data = [
//   {
//     name: "Mon",
//     totalQty: 60,
    
//   },
//   {
//     name: "Tue",
//     totalQty: 70,
    
//   },
//   {
//     name: "Wed",
//     totalQty: 90,
    
//   },
//   {
//     name: "Thu",
//     totalQty: 90,
   
//   },
//   {
//     name: "Fri",
//     totalQty: 65,
    
//   },
// ];
type itemdata={
  data: []
  isLoading: boolean
  title: string
}

const AttendanceChart = ({data, isLoading,title}:itemdata) => {
  // const {data: session} = useSession()
  return (
    <div className="bg-white rounded-lg p-4 h-full">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold">{title}</h1>
        {isLoading&& <p>..Loading</p>}
        <Image src="/moreDark.png" alt="" width={20} height={20} />
      </div>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart width={500} height={300} data={data} barSize={20}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ddd" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tick={{ fill: "#d1d5db" }}
            tickLine={false}
          />
          <YAxis axisLine={false} tick={{ fill: "#d1d5db" }} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: "10px", borderColor: "lightgray" }}
          />
          <Legend
            align="left"
            verticalAlign="top"
            wrapperStyle={{ paddingTop: "20px", paddingBottom: "40px" }}
          />
          <Bar
            dataKey="totalQty"
            fill="#190379"
            legendType="circle"
            radius={[10, 10, 0, 0]}
          />
          {/* <Bar
            dataKey="totalCost"
            fill="#FAE27C"
            legendType="circle"
            radius={[10, 10, 0, 0]}
          /> */}
        </BarChart>
      </ResponsiveContainer>
          {/* ):(
            <>
                     <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold">Total Quantity Isssued for the last seven days</h1>
        <Image src="/moreDark.png" alt="" width={20} height={20} />
      </div>
      {isLoading&& <p>..Loading</p>}
      <ResponsiveContainer width="100%" height="90%">
        <BarChart width={500} height={300} data={data} barSize={20}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ddd" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tick={{ fill: "#d1d5db" }}
            tickLine={false}
          />
          <YAxis axisLine={false} tick={{ fill: "#d1d5db" }} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: "10px", borderColor: "lightgray" }}
          />
          <Legend
            align="left"
            verticalAlign="top"
            wrapperStyle={{ paddingTop: "20px", paddingBottom: "40px" }}
          />
          <Bar
            dataKey="totalQty"
            fill="#C3EBFA"
            legendType="circle"
            radius={[10, 10, 0, 0]}
          />
          {/* <Bar
            dataKey="absent"
            fill="#C3EBFA"
            legendType="circle"
            radius={[10, 10, 0, 0]}
          /> */}
        {/* </BarChart>
      </ResponsiveContainer>
            
            </> */}
            {/* )}  */}
    </div>
  );
};

export default AttendanceChart;