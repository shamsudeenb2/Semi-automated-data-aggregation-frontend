'use client';

import { ReactNode } from 'react';
import { cn } from '@/app/lib/utils';
import { BarChart, LineChart, PieChart } from '@/app/component/chart/charts';
import { useEffect, useState } from 'react';

type CardProps = {
//   children: ReactNode;
  className?: string;
//   title: string;
//   value: string | number;
//   icon?: ReactNode;
//   selectedState:string
};

export function ChartCard({  className,  }: CardProps) {
  const [states, setStates] = useState([]);
  const [months, setMonths] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [reportStats, setReportStats] = useState({ missing: [], submitted: [] });
  const [mailVolumeByState, setMailVolumeByState] = useState([]);
  const [mailVolumeByOffice, setMailVolumeByOffice] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [channelUsage, setChannelUsage] = useState([]);
  const [domVsForData, setDomVsForData] = useState([]);
  const [uploadStats, setUploadStats] = useState({ email: 0, upload: 0 });
  const [itemTotals, setItemTotals] = useState([]);
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  // const [startMonthYear, setStartMonthYear] = useState<Date>();
  // const [endMonthYear, setEndMonthYear] = useState<Date>();


   useEffect(()=>{
    const getMonth= async()=>{
      // setLoadingTruck(true)
       fetch("http://localhost:8000/foreign-domestic?month=January-2025")
      .then(res => res.json())
      .then(data => {
        console.log("list of foreign and domestic data", data.total)
        setDomVsForData(data.total)});
        // setLoadingTruck(false)
     }
      getMonth()
    },[])
    
  return (
    
    <div
      className={cn(
        'rounded-2xl shadow-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4',
        className
      )}
    >
        {/* <BarChart data={mailVolumeByState} title="Mail Volume by State" /> */}
        {/* {selectedState && <BarChart data={mailVolumeByOffice} title={`Mail Volume in ${selectedState}`} />}
        <LineChart data={trendData} title="Monthly Mail Trend" />
        <LineChart data={channelUsage} title="Delivery Channel Usage" /> */}
        <PieChart data={domVsForData} title="Domestic vs Foreign Mail" />
        {/* <BarChart data={itemTotals} title="Item Totals for Selected Month" /> */}
    </div>
  );
}

type CardContentProps = {
  title: string;
  value: string | number;
  icon?: ReactNode;
};

export function CardContent({ title, value, icon }: CardContentProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h4 className="text-sm text-gray-500 dark:text-gray-400">{title}</h4>
        <p className="text-xl font-semibold text-gray-900 dark:text-white">{value}</p>
      </div>
      {icon && <div className="text-3xl text-blue-500">{icon}</div>}
    </div>
  );
}
