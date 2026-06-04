import React from 'react'

const MultiplayerGame = () => {
  return (
    <div>
      <div className="max-w-235 w-full  ">
        <div className="max-w-235 w-full">
          <div className="flex justify-between items-center">
            <h2 className="text-[40px] text-white font-[Bebas_Neue]">
              Recently <span className="text-[#D136F6]">Played</span>
            </h2>
            <div
              className="inline-block h-[1px] rounded-[20px] bg-gradient-to-r  from-[rgba(209,54,246,1)] to-[rgba(108,93,211,1)]
             transition-all duration-300"
            ></div>
            <button className="w-28 h-10 font-[Satoshi] font-medium leading-[156%] rounded-[20px] duration-300 cursor-pointer text-white border-[rgba(228,228,228,0.1)] bg-linear-to-r from-[rgba(209,54,246,0)] to-[rgba(108,93,211,0)] hover:from-[rgba(209,54,246,1)] hover:to-[rgba(108,93,211,1)]">
              Show More
            </button>
          </div>
        </div>


        <div className='max-w-59.35 w-full h-81 '>

        </div>
      </div>
    </div>
  );
}

export default MultiplayerGame