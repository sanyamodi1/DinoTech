import React from 'react';

const CompStyle1 = ({ 
  title, 
  image, 
  techStack, 
  ButtonText, 
  imageHeight = '48vh', 
  imageWidth = '100%', 
  textWidth = '50%', 
  buttonWidth = 'auto',
  marginLeft = '20%',     // Default margin-left
  marginRight = '10%',     // Default margin-right
  margintop = '0%'
}) => {
  return (
    <div className="p1" style={{ marginLeft: marginLeft, marginRight: marginRight, marginTop: margintop}}>
      {/* Title */}
      <div className="title lexend text-[1.5vw] text-white">{title}</div>

      {/* Image with dynamic height and width */}
      <div
        className={`mt-[5vh] overflow-hidden`}
        style={{ height: imageHeight, width: imageWidth }}
      >
        <img className="object-cover w-full h-full" src={image} alt={title} />
      </div>

      {/* Subtext with flexbox and dynamic widths */}
      <div className="subtext lexend flex mt-[5%] justify-between w-full items-center">
        <div className={`lexend text-white text-[0.9vw]`} style={{ width: textWidth }}>
          {techStack}
        </div>
        <div className="text-white text-[0.9vw]" style={{ width: buttonWidth }}>
          {ButtonText}
        </div>
      </div>

      {/* Divider */}
      <div className={`mt-[3%] bg-white h-[2px]`} style={{ width: imageWidth }}></div>
    </div>
  );
};

export default CompStyle1;
