import { ArrowDownToLine, Star } from "lucide-react";
import React from "react";
import { NavLink } from "react-router";

const AppsCard = ({ apps }) => {
  const { title, image, downloads, ratingAvg, id } = apps;
  return (
    <NavLink
      to={`/app/${id}`}
      className="shadow-lg  p-2 rounded-2xl transform transition duration-300 hover:scale-102  border border-gray-200"
    >
      <div className=" flex flex-col items-center ">
        <img src={image} alt="" className="w-full rounded-xl" />
      </div>
      <div>
        <div>
          <h2 className="font-semibold text-xl">{title}</h2>
        </div>
        <div className="flex justify-between mt-1.5">
          <div className="bg-[#e8edeb] flex  items-center px-1.5 rounded-3xl gap-1.5 ">
            <span>
              <ArrowDownToLine className="text-[#00D390]" />
            </span>
            <span className="text-[#00D390]"> {downloads}</span>
          </div>
          <div className="bg-[#f9c48f] flex px-1.5 py-1 rounded-3xl gap-1.5">
            {" "}
            <span>
              <Star className="text-[#FF8811]" />
            </span>
            <span className="text-[#FF8811]"> {ratingAvg}</span>
          </div>
        </div>
      </div>
    </NavLink>
  );
};

export default AppsCard;
