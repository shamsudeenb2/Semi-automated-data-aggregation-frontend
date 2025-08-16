'use client';

import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
// import { Progress } from '@/components/ui/progress';
import { Upload, FileIcon } from 'lucide-react';
import MonthYearPicker from "@/app/component/chart/DatePicker"; 
import ProtectedRoute from "@/app/ProtectectedRoute";

 const FileUploadPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [endMonth, setEndMonth] = useState<string >("");
   const [dataForm, setdataForm] = useState({
    state: "",
    month: "",
    });

    const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setdataForm({ ...dataForm, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select an Excel file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('state', dataForm.state);
    formData.append('month', endMonth);

    setUploading(true);
    setProgress(0);
    

    try {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `http://localhost:8000/upload-xlsx`, true);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          setProgress(percent);
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200) {
          toast.success('File uploaded successfully');
          setFile(null);
        } else {
          toast.error('Upload failed');
        }
        setUploading(false);
      };

      xhr.onerror = () => {
        toast.error('Something went wrong during upload');
        setUploading(false);
      };

      xhr.send(formData);
    } catch (error) {
      toast.error('Unexpected error occurred');
      setUploading(false);
    }
  };
  // ?state=${dataForm.state}&month=${dataForm.month}

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded-xl shadow space-y-6 border border-gray-200 dark:border-gray-700">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">📤 Upload Excel File</h1>
          <div>
            <input
              name="state"
              type="text"
              placeholder="State"
              value={dataForm.state}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
            />
            {/* {errors.username && (
              <p className="text-sm text-red-500 mt-1">{errors.username}</p>
            )} */}
          </div>

           <div className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white">
            <MonthYearPicker
              label="Select Month"
              value={endMonth}
              onChange={setEndMonth}
              />
            {/* <input
              name="month"
              type="text"
              placeholder="Month"
              value={dataForm.month}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
            /> */}
            {/* {errors.username && (
              <p className="text-sm text-red-500 mt-1">{errors.username}</p>
            )} */}
          </div>

      <div className="space-y-3">
        <input
          id="file"
          type="file"
          accept=".xlsx"
          disabled={uploading}
          onChange={handleFileChange}
        />

        {file && (
          <div className="flex items-center gap-3 mt-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded">
            <FileIcon className="w-5 h-5 text-blue-500" />
            <p className="text-sm truncate">{file.name}</p>
          </div>
        )}

        {/* {uploading && <Progress value={progress} className="h-2 rounded" />} */}
      </div>

      <button
        onClick={handleUpload}
        disabled={!file || uploading}
        className="w-full flex items-center justify-center gap-2"
      >
        <Upload className="w-5 h-5" />
        {uploading ? `Uploading (${progress}%)...` : 'Upload File'}
      </button>
    </div>
  );
}

// const TestProtected = () => (
//   <ProtectedRoute allowedRoles={['admin']}>
//     <FileUploadPage />
//   </ProtectedRoute>
// );


export default FileUploadPage;