'use client';

import { useState } from "react";
// import { Button } from "./ui/button";
import MonthYearPicker from "./DatePicker"; // assumes this is your reusable picker
import { saveAs } from "file-saver";

export default function DownloadCSV() {
  const [startMonth, setStartMonth] = useState<string | null>(null);
  const [endMonth, setEndMonth] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!startMonth || !endMonth) {
      alert("Please select both start and end month.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:8000/api/download-report?start_month=${startMonth}&end_month=${endMonth}`
      );

      if (!response.ok) throw new Error("Failed to download");

      const blob = await response.blob();
      const filename = `report_${startMonth}_to_${endMonth}.csv`;

      saveAs(blob, filename);
    } catch (err) {
      console.error("Download failed:", err);
      alert("Failed to download CSV.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-4 p-4 border rounded-xl shadow-md bg-white dark:bg-gray-900">
      <h2 className="text-lg font-semibold">Download CSV File</h2>
      <div className="grid grid-cols-2">
        <div className="grid md:grid-cols-2 gap-4 ">
          <MonthYearPicker
            label="Start Month"
            value={startMonth}
            onChange={setStartMonth}
          />
          <MonthYearPicker
            label="End Month"
            value={endMonth}
            onChange={setEndMonth}
          />
        </div>

        <button
          onClick={handleDownload}
          className="mt-0 bg-blue-900 text-white rounded-xl shadow-md  "
          disabled={loading}
        >
          {loading ? "Downloading..." : "Download"}
        </button>
      </div>
    </div>
  );
}
