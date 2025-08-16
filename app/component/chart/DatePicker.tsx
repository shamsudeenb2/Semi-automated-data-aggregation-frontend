// 'use client';

// import * as React from 'react';
// import { format } from 'date-fns';
// import { CalendarIcon } from 'lucide-react';
// import { Popover, PopoverContent, PopoverTrigger } from '@/app/component/chart/popover';
// import { Calendar } from '@/app/component/chart/calender'; // using DayPicker
// import { cn } from '@/lib/utils';

// interface DatePickerProps {
//   date: Date | undefined;
//   setDate: (date: Date | undefined) => void;
//   placeholder?: string;
//   className?: string;
// }

// export function DatePicker({ date, setDate, placeholder = 'Pick a date', className }: DatePickerProps) {
//   return (
//     <Popover>
//       <PopoverTrigger asChild>
//         <button
//           className={cn(
//             'flex w-full justify-between items-center rounded-md border border-input bg-background px-4 py-2 text-sm text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-ring',
//             !date && 'text-muted-foreground',
//             className
//           )}
//         >
//           {date ? format(date, 'PPP') : <span>{placeholder}</span>}
//           <CalendarIcon className="ml-2 h-4 w-4 text-muted-foreground" />
//         </button>
//       </PopoverTrigger>
//       <PopoverContent className="w-auto p-0" align="start">
//         <Calendar
//           mode="single"
//           selected={date}
//           onSelect={setDate}
//           initialFocus
//         />
//       </PopoverContent>
//     </Popover>
//   );
// }

// // 'use client';

// // import * as React from 'react';
// // import { format } from 'date-fns';
// // import { CalendarIcon } from 'lucide-react';
// // import { Popover, PopoverTrigger, PopoverContent } from '@/app/component/chart/popover';
// // import { cn } from '@/lib/utils';
// // import { DayPicker } from 'react-day-picker';
// // import 'react-day-picker/dist/style.css';

// // interface MonthYearPickerProps {
// //   date: Date | undefined;
// //   setDate: (date: Date | undefined) => void; 
// //   placeholder?: string;
// //   className?: string;
// // }

// // export function DatePicker({
// //   date,
// //   setDate,
// //   placeholder = 'Pick month and year',
// //   className,
// // }: MonthYearPickerProps) {
// //   const [open, setOpen] = React.useState(false);

// //   return (
// //     <Popover open={open} onOpenChange={setOpen}>
// //       <PopoverTrigger asChild>
// //         <button
// //           className={cn(
// //             'flex w-full justify-between items-center rounded-md border border-input bg-background px-4 py-2 text-sm text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-ring',
// //             !date && 'text-muted-foreground',
// //             className
// //           )}
// //         >
// //           {date ? format(date, 'MMMM yyyy') : <span>{placeholder}</span>}
// //           <CalendarIcon className="ml-2 h-4 w-4 text-muted-foreground" />
// //         </button>
// //       </PopoverTrigger>
// //       <PopoverContent className="w-auto p-0" align="start">
// //         <DayPicker
// //           mode="single"
// //           selected={date}
// //           onSelect={(selected) => {
// //             setDate(selected);
// //             setOpen(false);
// //           }}
// //           captionLayout="dropdown"
// //           fromYear={2020}
// //           toYear={new Date().getFullYear()}
// //           modifiersClassNames={{
// //             selected: 'bg-primary text-white',
// //           }}
// //           classNames={{
// //             months: 'hidden', // Hide days grid
// //           }}
// //           components={{
// //             // Override default calendar grid to only show month dropdown
// //             Caption: (props) => (
// //               <div className="p-3 flex items-center justify-between gap-2">
// //                 <select
// //                   value={props.displayMonth.getFullYear()}
// //                   onChange={(e) => {
// //                     const newDate = new Date(props.displayMonth);
// //                     newDate.setFullYear(parseInt(e.target.value));
// //                     props.onMonthChange(newDate);
// //                   }}
// //                   className="border rounded px-2 py-1"
// //                 >
// //                   {Array.from({ length: 10 }, (_, i) => {
// //                     const year = new Date().getFullYear() - i;
// //                     return <option key={year}>{year}</option>;
// //                   })}
// //                 </select>
// //                 <select
// //                   value={props.displayMonth.getMonth()}
// //                   onChange={(e) => {
// //                     const newDate = new Date(props.displayMonth);
// //                     newDate.setMonth(parseInt(e.target.value));
// //                     props.onMonthChange(newDate);
// //                   }}
// //                   className="border rounded px-2 py-1"
// //                 >
// //                   {Array.from({ length: 12 }, (_, i) => (
// //                     <option key={i} value={i}>
// //                       {format(new Date(2020, i), 'MMMM')}
// //                     </option>
// //                   ))}
// //                 </select>
// //               </div>
// //             ),
// //           }}
// //         />
// //       </PopoverContent>
// //     </Popover>
// //   );
// // }


import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar } from "./calender";


export default function MonthYearPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | null;
  onChange: (v: string) => void;
}) {
  const [date, setDate] = useState<Date | undefined>();

  const handleSelect = (selected: Date | undefined) => {
    setDate(selected);
    if (selected) {
      const formatted = format(selected, "MMMM-yyyy"); // e.g. "January-2024"
      onChange(formatted);
    }
  };

  return (
    <div className="space-y-2">
      {/* <label>{label}</label> */}
      <Popover>
        <PopoverTrigger asChild>
          <button  className="w-full justify-start text-left ">
            {value ? value : <span>{label}</span>}
            {/* <CalendarIcon className="ml-auto h-4 w-4 opacity-50" /> */}
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="p-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleSelect}
            captionLayout="dropdown-months"
            startMonth={new Date(2023, 0)}
            endMonth={new Date(2025, 12)}
             autoFocus
            modifiers={{ monthsOnly: true }}
            fixedWeeks
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

