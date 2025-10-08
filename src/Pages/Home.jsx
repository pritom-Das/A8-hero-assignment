import React from "react";
import Banner from "../Components/Banner";
import useApps from "../Hook/useApps";
import AppsCard from "../Components/AppsCard";
import { NavLink } from "react-router";

const Home = () => {
  const { appsdata } = useApps();
  // console.log(appsdata);
  const homepageApps = appsdata.slice(0, 8);
  return (
    <div>
      this is home
      <div>
        <Banner />
      </div>
      {/* card section */}
      <div>
        <div className=" text-center">
          <h2 className="text-[#001931] font-bold text-4xl">Trending Apps</h2>
          <p className="text-[#627382] mt-1.5 text-sm">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 mt-6">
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
