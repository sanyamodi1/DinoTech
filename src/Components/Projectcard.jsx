import React from 'react'

const Projectcard = ({title , icons}) => {
  return (
        <>
        <div className="bg-transparent card-container p-6  h-[55vh] w-[22vw] text-white">
          <div className="bg-transparent icons-grid h-[72%] w-[100%] grid grid-cols-2 rounded-lg border-2 border-[#cacbcc]">
            {icons.map((icon, index) => (
              <div
                key={index}
                className="bg-transparent rounded-lg flex justify-center items-center"
              >
                <img src={icon} alt="" className="h-3/4 w-3/4 bg-transparent" />
              </div>
            ))}
          </div>
          <div className=" bg-transparent icon-wrapper lekton mt-5 flex justify-center items-center text-white">
            <div className="bg-transparent text-[3.2vh] font-bold">{title}</div>
          </div>
        </div>
        </>
  )
}

export default Projectcard