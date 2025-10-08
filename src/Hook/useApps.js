import axios from "axios";
import React, { useEffect, useState } from "react";

const useApps = () => {
  const [appsdata, setAppsdata] = useState([]);
  useEffect(() => {
    axios("../AppsData.json").then((data) => setAppsdata(data.data));
  }, []);
  return { appsdata };
};

export default useApps;
