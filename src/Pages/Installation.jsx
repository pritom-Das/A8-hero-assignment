import React, { useEffect } from "react";
import useApps from "../Hook/useApps";
import { getFromStore } from "../Localstorage/localstorage";

const Installation = () => {
  const { appsdata } = useApps();
  console.log(appsdata);
  useEffect(() => {
    const appsinLocalstorage = getFromStore();
    // const appslistsIds = appsinLocalstorage.map((appid) => parseInt(appid));
    const applist = appsdata.filter((app) =>
      appsinLocalstorage.includes(app.id)
    );
    // console.log(appslistsIds);
    console.log("applist  :", applist);
  }, [appsdata]);
  return <div></div>;
};

export default Installation;
