"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from 'react-toastify';
import FadeLoader from "react-spinners/FadeLoader";
import MyLocalImage from '../public/images/my-image.png'



const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const [loginLoader, setloginLoader] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setloginLoader(true)
    const res = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    if (res?.ok) {
      // router.push("/pages");
      window.location.href = '/pages';
      setloginLoader(false)
    } else {
      setError("Invalid credentials");
      toast('Invalid email or password');
      setloginLoader(false)
    }
  };

  return (
     
         <div className="w-full h-full bg-white p-6 rounded shadow-md w-80 flex flex-col items-center p-20 mr-2 lg:w-1/3">
          <div className=" w-full flex flex-col justify-center align-center items-center mb-5">
            <div className="w-[100%] md:w-[100%] lg:w-[100%] xl:w-[100%] rounded-md flex items-center justify-center  p-4">
              {/* <Image src={MyLocalImage} alt="logo" width={70} height={70} className="rounded-full"/> */}
            </div>
            
            <h3 className="text-3xl font-semibold mb-4">NIPOST</h3>
            <h1 className="text-xl text-[#060606] font-semibold text-center">welcome Back please enter your detail</h1>
            {/* <p className="text-sm mb-2">welcome Back please enter your detail</p> */}
          </div>
         <form  onSubmit={handleSubmit} className="w-full flex flex-col max-w-[550px]">

          <div className="w-full flex flex-col">
            <input
             type="text"
             id="email"
             placeholder="Username"
             className="w-full text-black py-2 my-2 bg-transparent border-b border-black outline-none focus-outline-none"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
             type="password"
             placeholder="Password"
             className="w-full text-black py-2 my-2 bg-transparent border-b border-black outline-none focus-outline-none"
             id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="w-full flex items-center justify-between">
            {/* <div className="w-full flex items-center">
              <input type="checkbox" className="w-4 h-4 mr-3" />
              <p className="text-sn">Remember me for 30 days</p>
            </div> */}

            <p className="text-sn font-medium whitespace-nowrap cursor-pointer underline underline-offset-2">Forgot Password</p>
          </div>

          <div className=" w-full flex flex-col my-4">
            <button type="submit" className="w-full text-white my-3 bg-[#060606] bg-blue-900 rounded-md p-4 text-center flex items-center justify-center">
            {loginLoader?(
            <FadeLoader
            color="#ffffff"
            loading={loginLoader}
            cssOverride={override}
            height={10}
            // size={1}
            aria-label="Loading Spinner"
            data-testid="loader"
             />):("Login")}
            </button>
          </div>
          {error?(<p>error</p>):<p></p>}
        </form>
        <ToastContainer/>

        {/* <div className="w-full flex flex-col">
          <p className="text-sm fornt-normal text-[#060606]">Don't have an account? <span className="font-semibold underline-offset-2">Signup for free</span> </p>
        </div> */}
      </div>
  );
}
