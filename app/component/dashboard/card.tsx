import Image from "next/image";
// import moment from "moment";
type itemdata={
  type:string;
  value: string
  isLoading: boolean
}

const UserCard = ({ type, value, isLoading }:itemdata) => {
  return (
    <div className="rounded-2xl bg-white items-center even:bg-lamaYellow p-2 flex-1 min-w-[110px] mr-5">
      {isLoading&& <p>..Loading</p>}
      <div className="flex justify-between items-center">
        <span className="text-[5px] bg-white px-2 py-1 rounded-full text-green-600">
          {/* {moment(new Date()).calendar()} */}
        </span>
        {/* <Image src="/more.png" alt="" width={20} height={20} /> */}
      </div>
      <h1 className="text-xl item-center font-semibold ">{value}</h1>
      <h2 className="capitalize text-sm font-medium text-gray-500">{type}</h2>
    </div>
  );
};

export default UserCard;