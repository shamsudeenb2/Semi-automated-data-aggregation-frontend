import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../chart/popover";
import { Calendar } from "../chart/calender";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";


export default function MonthYearPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | null;
  onChange: (v: string) => void;
}) {

  const searchParams = useSearchParams();
  const [date, setDate] = useState<Date | undefined>();
  const { replace } = useRouter();
  const pathname = usePathname();

  const handleSelect = useDebouncedCallback((selected: Date | undefined) => {
    const params = new URLSearchParams(searchParams);
    params.set("p", "");
    setDate(selected);
    if (selected) {
      const formatted = format(selected, "MMMM-yyyy"); // e.g. "January-2024"
      params.set("p", formatted);
      onChange(formatted);
    }else {
      params.delete("p");
    }
    replace(`${pathname}?${params}`);
  },300);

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

