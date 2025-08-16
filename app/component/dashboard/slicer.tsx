"use client";
import {useState, useEffect, useCallback} from "react"
import { MdSearch } from "react-icons/md";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

type CardProps = {
  data:[];
  loading: Boolean;
  placeholder: string;
}

const Slicers = ( {data, loading, placeholder}:CardProps) => {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();
  const [stationError, setStationError] = useState(null)
  const [updateState, setUpdateState] = useState ([]) 
 

  const handleSearch = useDebouncedCallback((e) => {
    const params = new URLSearchParams(searchParams);
    console.log("lets see",e.target.value)
    params.set("q", "");

    if (e.target.value) {
      e.target.value.length > 0 && params.set("q", e.target.value);
    } else {
      params.delete("q");
    }
    replace(`${pathname}?${params}`);
  }, 300);

  return (
    <div >
      {/* <MdSearch />
      <div className="flex flex-col gap-2 w-full md:w-1/4"> */}
          {!loading && (
             <select
               className="w-[200%]  p-2 bg-transparent outline-none"
                // className="ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full"
                // {...register("stationId")}
                onChange={handleSearch}
                >
                <option value="">{placeholder}</option>
                {data?.map((course) => {
                return (
                <option key={course} value={course}>{course}</option>
                );
                })}
            </select>
          )}
         
          {/* {errors.userId?.message && (
            <p className="text-xs text-red-400">
              {errors.userId.message.toString()}
            </p>
          )} */}
        </div>
    //   <input
    //     type="text"
    //     placeholder={placeholder}
    //     className={styles.input}
    //     onChange={handleSearch}
    //   />
  
  );
};

export default Slicers;