import React from "react";
import error from "../assets/App-Error.png";

const Errorpage = () => {
  return (
    <div className="h-screen w-screen border border-amber-400 flex justify-center items-center bg-black">
      <img src={error} alt="There are some error" className="h-1/2" />
    </div>
  );
};

export default Errorpage;
