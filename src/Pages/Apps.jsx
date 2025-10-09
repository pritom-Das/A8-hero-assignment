import React, { useState } from "react";
import useApps from "../Hook/useApps";
import AppsCard from "../Components/AppsCard";

const Apps = () => {
  const { appsdata } = useApps();
  // console.log(appsdata);
  const [searchApp, SetsearchApp] = useState("");
  const term = searchApp.trim().toLocaleLowerCase();
  const app = term
    ? appsdata.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : appsdata;
  return (
    <div className="mt-10">
      <div className=" text-center">
        <h2 className="text-[#001931] font-bold text-4xl">
          Our All Application{" "}
        </h2>
        <p className="text-[#627382] mt-1.5 text-sm">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex items-center justify-between w-11/12 mx-auto mt-7">
        <p className="font-semibold text-xl">
          <span>({appsdata.length}) </span>Apps found
        </p>
        <div>
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              required
              placeholder="Search"
              value={searchApp}
              onChange={(e) => SetsearchApp(e.target.value)}
            />
          </label>
        </div>
      </div>
      {/* card div */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 mt-6 w-11/12 mx-auto">
        {app.map((apps) => (
          <AppsCard apps={apps} key={apps.id}></AppsCard>
        ))}
      </div>
    </div>
  );
};

export default Apps;
