"use client";

import Image from "next/image";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useSession } from "next-auth/react";

// const data = [
//   {
//     name: "Jan",
//     totalCost: 4000,
//     totalQty: 2400,
//   },
//   {
//     name: "Feb",
//     totalCost: 3000,
//     totalQty: 1398,
//   },
//   {
//     name: "Mar",
//     totalCost: 2000,
//     totalQty: 9800,
//   },
//   {
//     name: "Apr",
//     totalCost: 2780,
//     totalQty: 3908,
//   },
//   {
//     name: "May",
//     totalCost: 1890,
//     totalQty: 4800,
//   },
//   {
//     name: "Jun",
//     totalCost: 2390,
//     totalQty: 3800,
//   },
//   {
//     name: "Jul",
//     totalCost: 3490,
//     totalQty: 4300,
//   },
//   {
//     name: "Aug",
//     totalCost: 3490,
//     totalQty: 4300,
//   },
//   {
//     name: "Sep",
//     totalCost: 3490,
//     totalQty: 4300,
//   },
//   {
//     name: "Oct",
//     totalCost: 3490,
//     totalQty: 4300,
//   },
//   {
//     name: "Nov",
//     totalCost: 3490,
//     totalQty: 4300,
//   },
//   {
//     name: "Dec",
//     totalCost: 3490,
//     totalQty: 4300,
//   },
// ];

const FinanceChart = ({data, isLoading, title,dataKey }) => {
  console.log("finance component data",data)
  return (
    <div className="bg-white rounded-xl w-full h-full p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold">{title}</h1>
        <Image src="/moreDark.png" alt="" width={20} height={20} />
      </div>
      {isLoading&& <p>..Loading</p>}
      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          width={500}
          height={300}
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tick={{ fill: "#d1d5db" }}
            tickLine={false}
            tickMargin={10}
          />
          <YAxis axisLine={false} tick={{ fill: "#d1d5db" }} tickLine={false}  tickMargin={20}/>
          <Tooltip />
          <Legend
            align="center"
            verticalAlign="top"
            wrapperStyle={{ paddingTop: "10px", paddingBottom: "30px" }}
          />
           <Line
            type="monotone"
            dataKey={dataKey}
            stroke="#C3EBFA"
            strokeWidth={5}
          />
          <Line type="monotone" dataKey={dataKey} stroke="#CFCEFF" strokeWidth={5}/>
          <Line type="monotone" dataKey="month" stroke="#8884d8" />
          <Line type="monotone" dataKey="total" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FinanceChart;