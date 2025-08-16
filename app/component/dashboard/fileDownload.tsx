import Image from "next/image";
import styles from "@/app/css/dashboard/csv.module.css";
import { MdPlayCircleFilled, MdReadMore } from "react-icons/md";
import ClipLoader from "react-spinners/ClipLoader";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "#2120201a",
};

const FileDownload = ({date}) => {

  const date1 = new Date(date[0]);
  const date2 = new Date(date[1]);
  const formattedDate1 = `${date1.getFullYear()}-${date1.getMonth() + 1}-${date1.getDate()}`;
  const formattedDate2 = `${date2.getFullYear()}-${date2.getMonth() + 1}-${date2.getDate()}`;
  // console.log("start date",formattedDate1, " ", "end date",formattedDate2)
  const downloadFavicon = async () => {
    console.log("start date",formattedDate1, "-", "end date",formattedDate2)
    // const filename="PMG_letter.docx"
    try {
        const response = await fetch(`/api/download?startDate=${formattedDate1}&endDate=${formattedDate2}`, {
            responseType: "blob", // Important for binary data
        });

        if (response.status !== 200) {
            throw new Error('Sorry, I could not find that file.');
          }
          const data = await response.blob();
        console.log("server response", data.type )
        // Extract filename from content-disposition header
        // const contentDisposition = response.headers["content-disposition"];
        // const fileNameMatch = contentDisposition.match(/filename="(.+)"/);
        // const fileName = fileNameMatch ? fileNameMatch[1] : "downloadedFile";

        // Create a temporary anchor element to trigger the download
        const url = window.URL.createObjectURL(new Blob([data]));
        const link = document.createElement("a");
        link.href = url;
        // Setting filename received in response
        link.setAttribute("download", "downloaded.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    } catch (error) {
        console.error("Error downloading file:", error);
    }
};
  return (
    <div>
      <button className="bg-blue-400 text-white p-1 rounded-md mt-5" onClick={()=>downloadFavicon()}>Downlod CSV </button>
    </div>
  );
};

export default FileDownload;