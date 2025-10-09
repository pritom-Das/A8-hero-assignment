import React from "react";
import { ArrowDownToLine, Star, ThumbsUp } from "lucide-react";

const InstallationCard = ({ application, handleUninstall }) => {
  console.log(application);
  const { image, downloads, size, ratingAvg, title, id } = application;
  return (
    <div className="mt-3.5 shadow-xl rounded-xl border border-gray-300">
      <div className="flex  justify-between items-center p-3">
        <div className="flex space-x-4.5 items-start ">
          <div>
            <img className="w-[90px] h-[90px] rounded-xl" src={image} alt="" />
          </div>
          <div>
            <h2 className="font-medium text-xl text-[#001931]">{title}</h2>
            <div className="flex space-x-3 mt-4">
              <p className="flex text-[#00D390] font-medium text-base">
                <ArrowDownToLine />
                <span className="">{downloads}</span>
              </p>
              <p className="flex text-[#FF8811] font-medium text-base">
                <Star /> <span>{ratingAvg}</span>
              </p>
              <p className="text-[#627382] text-base">{size}MB</p>
            </div>
          </div>
        </div>
        <div>
          <button
            className="btn btn-success text-white"
            onClick={() => handleUninstall(parseInt(id))}
          >
            Uninstall
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallationCard;
