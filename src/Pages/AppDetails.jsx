import React, { useEffect, useState } from "react";
import useApps from "../Hook/useApps";
import { NavLink, useParams } from "react-router";
import { ArrowDownToLine, Star, ThumbsUp } from "lucide-react";
import RatingChart from "../Components/RatingChart";
import { addTOstore, getFromStore } from "../Localstorage/localstorage";

const AppDetails = () => {
  const { appsdata } = useApps();
  const { id } = useParams();
  const IntId = parseInt(id);
  const [installed, setInstalled] = useState(false);
  const app = appsdata.find((app) => app.id === IntId) || {};
  // console.log(app);
  const {
    title,
    companyName,
    description,
    size,
    reviews,
    ratingAvg,
    downloads,
    image,
    ratings,
  } = app;
  // console.log(ratings);

  const handleInstallation = (id) => {
    addTOstore(id);
  };
  useEffect(() => {
    const appsInstore = getFromStore();
    if (appsInstore.includes(IntId)) {
      setInstalled(true);
    }
  }, [IntId]);
  return (
    <div>
      {/* app div */}
      <div className="flex gap-6">
        <div>
          <img src={image} alt="" className="shadow-sm" />
        </div>
        <div className="flex flex-col justify-between flex-1">
          <div className="">
            <h2 className="text-[#001931] font-bold text-3xl">{title}</h2>
            <p>
              {" "}
              <span className="text-[#627382] text-sm">
                Developed By :
              </span>{" "}
              <span className="font-semibold text-base bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                {companyName}
              </span>
            </p>
          </div>
          <div className="border-t-2 border-gray-300 w-full my-2"></div>
          <div className=" flex gap-11">
            <div>
              <ArrowDownToLine className="text-[#00D390]" />
              <p className="text-[#001931] text-base">Downloads</p>
              <h2 className="text-[#001931] text-3xl font-bold">{downloads}</h2>
            </div>

            <div>
              <Star className="text-[#FF8811]" />
              <p className="text-[#001931] text-base">Average rating</p>
              <h2 className="text-[#001931] text-3xl font-bold">{ratingAvg}</h2>
            </div>
            <div>
              <ThumbsUp />
              <p className="text-[#001931] text-base">Total Review</p>
              <h2 className="text-[#001931] text-3xl font-bold">{reviews}</h2>
            </div>
          </div>
          <div className="my-4">
            {!installed ? (
              <NavLink
                onClick={() => handleInstallation(IntId)}
                className="bg-[#00D390] px-5 py-3 rounded-sm"
              >
                Install Now <span>({size}MB)</span>
              </NavLink>
            ) : (
              <NavLink className="bg-[#00D390] px-5 py-3 rounded-sm">
                Disable
              </NavLink>
            )}
          </div>
        </div>
      </div>
      {/* line */}

      <div className="border-t-2 border-gray-300 w-full mt-5"></div>
      {/* chart div */}
      <div>
        <RatingChart ratings={ratings}></RatingChart>
      </div>
      {/* line */}

      <div className="border-t-2 border-gray-300 w-full mt-5"></div>
      <div>
        <h2 className="text-[#001931] font-medium text-xl">Description</h2>
        <p className=" text-[#627382] text-base">{description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
