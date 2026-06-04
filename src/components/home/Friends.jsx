import React from 'react'
import { players } from '../common/Helper';
import Image from 'next/image';

const Friends = () => {
  return (
    <div className="max-w-245 w-full max-auto px-10 ">
      <div>
        <h2 className="text-white font-bold text-[32px] pt-20 pb-12 font-[Bebas_Neue]">
          My <span className="text-[#D136F6]">Friends</span>
        </h2>

        <div className="grid grid-cols-3  max-md:grid-cols-2  max-sm:grid-cols-1 gap-5  ">
          {players.map((player) => (
            <div
              key={player.id}
              className="max-w-75 w-full  rounded-lg bg-[#15131D]  transition-all duration-300 ease-out
            hover:-translate-y-2 hover:scale-105 hover:shadow-[0_14px_35px_rgba(147,51,234,0.25)]  max-sm:mx-auto  text-white shadow-[0_0_40px_rgba(139,92,246,0.15)]"
            >
              {/* Image */}
              <div className=" gap-3 pt-5 flex justify-center overflow-hidden items-center">
                <Image
                  src={player.images.profile}
                  alt="profile"
                  width={124}
                  height={164}
                  className="rounded-lg object-cover"
                />
                <Image
                  src={player.images.game}
                  alt="game"
                  width={124}
                  height={164}
                  className="rounded-lg object-cover"
                />
              </div>

              {/* Name */}
              <h2 className="pt-1 px-5 my-6 text-2xl font-bold font-[Bebas_Neue]">
                {player.name}
              </h2>
              <div className="mx-4 pb-6  rounded  border-[0.5px] border-solid [border-image:linear-gradient(180deg,#6C5DD3_0%,rgba(108,93,211,0)_100%)_1]">
                {/* Clan */}
                <div className="  max-w-67 w-full flex justify-center gap-1 items-center py-3.25 font-bold font-[Bebas_Neue] text-base border-[#E4E4E41A]  border-b-[0.5px] ">
                  <span className="font-semibold">{player.clan}</span>
                  <span className="text-gray-400 font-normal text-sm font-[Satoshi]">
                    ({player.members} Members)
                  </span>
                </div>

                {/* Stats */}

                <div className=" max-w-67 w-full px-3 py-3.25 ">
                  {player.stats.map((item, index) => (
                    <div
                      key={index}
                      className=" text-sm leading-4.5 text-[#9D99AD] flex gap-3 items-center  font-medium max-w-67 w-full px-3 py-3.25 font-[Satoshi] border-[#E4E4E41A]  border-b-[0.5px] "
                    >
                      <span className="text-center font-regular text-base  font-[Bebas_Neue]">
                        {item.value}
                      </span>
                      <span className="w-full">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Friends