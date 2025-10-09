import React, { useEffect, useState } from "react";
import useApps from "../Hook/useApps";
import { getFromStore, removeFromstore } from "../Localstorage/localstorage";
// import { getFromStore } from "../Localstorage/localstorage";
import InstallationCard from "../Components/InstallationCard";

const Installation = () => {
  const { appsdata } = useApps();
  const [applist, setApplist] = useState([]);
  const [sort, setSort] = useState("");

  // console.log(appsdata);
  useEffect(() => {
    const appsinLocalstorage = getFromStore();
    // const appslistsIds = appsinLocalstorage.map((appid) => parseInt(appid));
    const filteredApplist = appsdata.filter((app) =>
      appsinLocalstorage.includes(app.id)
    );
    setApplist(filteredApplist);
    // console.log(appslistsIds);
    // console.log("applist  :", filteredApplist);
  }, [appsdata]);

  // Sorting functionality
  const downloadNumber = (downloads) => {
    const num = parseInt(downloads.replace("M", ""));
    // console.log("num :", num);
    return num;
  };

  const handleSorting = (sortType) => {
    setSort(sortType);
    if (sortType === "htl") {
      const hightTolow = [...applist].sort(
        (a, b) => downloadNumber(b.downloads) - downloadNumber(a.downloads)
      );
      setApplist(hightTolow);
    }
    if (sortType === "lth") {
      const lowtohigh = [...applist].sort(
        (a, b) => downloadNumber(a.downloads) - downloadNumber(b.downloads)
      );
      setApplist(lowtohigh);
    }
  };

  // const remove from sotre

  const handleUninstall = (id) => {
    removeFromstore(id);
    //i need to update the UI here
    setApplist((prev) => prev.filter((app) => app.id !== id));
  };
  // console.log(applist);
  return (
    <div>
      <div className=" text-center mt-7">
        <h2 className="text-[#001931] font-bold text-4xl">Trending Apps</h2>
        <p className="text-[#627382] mt-1.5 text-sm">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex items-center justify-between mt-7">
        <p className="font-semibold text-xl">
          <span>({applist.length}) </span>Apps found
        </p>
        <div>
          <div className="dropdown dropdown-bottom dropdown-center">
            <div tabIndex={0} role="button" className="btn m-1">
              Sort By Download
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <a onClick={() => handleSorting("htl")}>Low to High</a>
              </li>
              <li>
                <a onClick={() => handleSorting("lth")}>High to Low</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div>
        {applist.map((application) => (
          <InstallationCard
            application={application}
            handleUninstall={handleUninstall}
          ></InstallationCard>
        ))}
      </div>
    </div>
  );
};

export default Installation;
