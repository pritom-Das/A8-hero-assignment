import React from "react";
import useApps from "../Hook/useApps";

const Apps = () => {
  const { appsdata } = useApps();
  console.log(appsdata);
  return <div>THis is apps page</div>;
};

export default Apps;
