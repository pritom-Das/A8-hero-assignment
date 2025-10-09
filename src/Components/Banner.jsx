import React from "react";
import hero from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="mt-16">
      <div className="w-full flex justify-center">
        <div>
          <img src={hero} alt="" />
        </div>
      </div>
      <div className="border w-screen bg-gradient-to-br from-[#632EE3] to-[#9F62F2] flex flex-col justify-center items-center py-20 ">
        <div>
          <h2 className="text-5xl font-bold text-white">
            Trusted by Millions, Built for You
          </h2>
        </div>
        <div className=" flex  gap-20 mt-6">
          <div className="text-center">
            <h1 className="text-white text-sm opacity-80 ">Total Downloads</h1>
            <p className="font-extrabold text-5xl text-white mt-2.5">29.6M</p>
            <h1 className="text-white text-sm opacity-80  mt-2.5">
              21% More than Last Month
            </h1>
          </div>
          <div>
            <h1 className="text-white text-sm opacity-80 ">Total Reviews</h1>
            <p className="font-extrabold text-5xl text-white mt-2.5">906K</p>
            <h1 className="text-white text-sm opacity-80 mt-2.5 ">
              {" "}
              46% More than Last Month
            </h1>
          </div>
          <div>
            <h1 className="text-white text-sm opacity-80 ">Active Apps</h1>
            <p className="font-extrabold text-5xl text-white mt-2.5">132+</p>
            <h1 className="text-white text-sm opacity-80 mt-2.5 ">
              31 More will lunch
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
