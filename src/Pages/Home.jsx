import React from "react";
import Banner from "../Components/Banner";
import useApps from "../Hook/useApps";
import AppsCard from "../Components/AppsCard";
import { NavLink } from "react-router";
import playstore from "../assets/playstore.png";
import appstore from "../assets/appstore.png";

const Home = () => {
  const { appsdata } = useApps();
  // console.log(appsdata);
  const homepageApps = appsdata.slice(0, 8);
  return (
    // Home div
    <div>
      <div className=" text-center mt-14 lg:mt-20  flex flex-col items-center ">
        <h2 className="text-[#001931] font-bold text-5xl lg:text-7xl">
          We Build <br />
          <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            Productive
          </span>{" "}
          Apps{" "}
        </h2>
        <p className="text-[#627382] mt-3.5 text-sm">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.
          <br /> Our goal is to turn your ideas into digital experiences that
          truly make an impact.
        </p>

        <div className="flex gap-7 mt-10 lg:mt-14">
          <div>
            <a href="https://play.google.com/store/games?hl=en">
              <button className="flex border border-gray-300 shadow-sm px-5 py-2 gap-2.5">
                {" "}
                <img src={playstore} alt="" className="w-[26px] h-[30px]" />
                <span className="text-[#001931] font-semibold text-xl">
                  {" "}
                  play Store
                </span>
              </button>
            </a>
          </div>
          <div>
            <a href="https://play.google.com/store/games?hl=en">
              <button className="flex border border-gray-300 shadow-sm px-5 py-2 gap-2.5">
                {" "}
                <img src={appstore} alt="" className="w-[26px] h-[30px]" />
                <span className="text-[#001931] font-semibold text-xl">
                  {" "}
                  App Store
                </span>
              </button>
            </a>
          </div>
        </div>
      </div>
      <div>
        <Banner />
      </div>
      {/* card section */}
      <div className="mt-15">
        <div className=" text-center">
          <h2 className="text-[#001931] font-bold text-4xl">Trending Apps</h2>
          <p className="text-[#627382] mt-1.5 text-sm">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 mt-6 w-11/12 mx-auto">
          {homepageApps.map((apps) => (
            <AppsCard apps={apps} key={apps.id}></AppsCard>
          ))}
        </div>
      </div>
      <div className="text-center mt-14">
        <NavLink
          to="/apps"
          className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  px-4 py-2  rounded-xl text-white"
        >
          {" "}
          Show all
        </NavLink>
      </div>
    </div>
  );
};

export default Home;
