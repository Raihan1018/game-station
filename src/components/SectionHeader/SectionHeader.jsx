import React from "react";

const SectionHeader = ({ title, subTitle, className }) => {
  return (
    <div className="my-3 space-y-3">
      <h1
        className={`text-green-300 font-semibold text-xl md:text-2xl lg:text-4xl  mx-auto ${className}`}
      >
        {title}
      </h1>
      <p className="">{subTitle}</p>
    </div>
  );
};

export default SectionHeader;
