'use client';

import { useEffect, useState } from 'react';
import { Button } from './Button';
import { cn } from '@/app/lib/utils';

interface MissedReport {
  state: string;
  missing_month: string;
}

export default function MissedCard() {
  const [reports, setReports] = useState<MissedReport[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filterState, setFilterState] = useState('');
  const [filterMonth, setFilterMonth] = useState('');

  const pageSize = 10;

  // const fetchData = async () => {
  //   const params = new URLSearchParams({
  //     page: page.toString(),
  //     page_size: pageSize.toString(),
  //     filter_state: "Kano",
  //     filter_month: "January",
  //     sort_by:"missed_month",
  //     order:"desc"
  //     // filterState filterMonth
    
  //   });
  //   const res = await fetch(`http://localhost:8000/missed-state?${params}`);
  //   const data = await res.json();
  //   console.log("list of submission data", data)
  //   setReports(data.missed_previous_months);
  //   setTotal(data.total_missed);
  // };

   useEffect(()=>{
    const params = new URLSearchParams({
      page: page.toString(),
      page_size: pageSize.toString(),
      sort_by:"missing_month",
      order:"desc",
      // filter_state: "Kano",
      // filter_month: "January",
      
      
      // filterState filterMonth
 
    });
    const getMonth= async()=>{
      // setLoading(true)
       fetch(`http://localhost:8000/missed-state?${params}`)
      .then(res => res.json())
      .then(data => {
        console.log("list of missed data", data.missed_previous_months)
        setReports(data.missed_previous_months);
        setTotal(data.total_missed)});
        // setLoading(false)
    }
    getMonth()
},[page])

  // useEffect(() => {
  //   fetchData();
  // }, [page, filterState, filterMonth]);

  return (
    <div  className={cn(
            'rounded-2xl shadow-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4',
            
          )}>
      <div className="flex flex-col items-center justify-between">
        <div className="overflow-auto max-w-md h-[150px] w-full">
          <table className="w-full text-left ">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 ">State</th>
                <th className="p-2 ">Missing Month</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r, index) => (
                <tr key={index}>
                  <td className="p-2 ">{r.state}</td>
                  <td className="p-2 ">{r.missing_month}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <Button
            disabled={page === 1}
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          >
            Previous
          </Button>
          <span>
            Page {page} of {Math.ceil(total / pageSize)}
          </span>
          <Button
            disabled={page * pageSize >= total}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
