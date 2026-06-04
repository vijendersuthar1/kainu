"use client"
import Image from 'next/image';
import React from 'react'
import { people, teamData, teamPlayers } from '../common/Helper';

const Team = () => {
  return (
    <div>
      <div
        style={{ backgroundImage: "url(/images/team-bg.png)" }}
        className="  bg-center bg-cover bg-no-repeat w-235  h-99.75 px-10 "
      >
        <div className="max-w-235 w-full mx-auto ">
          <div className=" flex justify-between items-center gap-2 ">
            <div>
              <Image
                src="/images/sword-logo.png"
                height={148}
                width={148}
                alt="sword"
              />
            </div>
            <div
              style={{ backgroundImage: "url(/images/sbscribsers-bg.png)" }}
              className="bg-center relative bg-cover bg-no-repeat max-w-67.5 w-full mr-8 h-62.25 "
            >
              <div className="flex flex-col gap-2 absolute right-8 bottom-13">
                <p className="font-medium text-xs text-white leading-4 font-[Satoshi]">
                  already Subscribed
                </p>
                <h2 className="font-bold leading-10 tracking-[0.25px] text-[32px] font-[Bebas_Neue] text-white">
                  1,82,700
                </h2>
                <button className="relative h-7.75 w-22.5 text-white text-xs font-[Satoshi] font-medium rounded-md bg-linear-to-r from-[#D136F6] to-[#6C5DD3] cursor-pointer mt-1 border-white  hover:scale-[1.02] hover:text-md transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full">
          <div className="grid grid-cols-2 ">
            {teamData.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center px-4 py-0.5 border-b border-[rgba(228,228,228,0.1)]"
              >
                {/* Left text */}
                <p className="text-gray-300 uppercase text-sm w-50">
                  {item.title}
                </p>

                {/* Right box */}
                <div className="bg-[rgba(108,93,211,0.24)] w-full  px-4 py-1 text-white text-sm">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Management & Organization */}
      <div className="max-w-235 pt-20 pb-12 w-full  px-10">
        <h2 className=" font-bold text-white text-[32px]">
          Management & <span className=" text-[#D136F6]"> Organization</span>
        </h2>
        <div className="flex gap-6 justify-between ">
          {people.map((person, index) => (
            <div
              key={index}
              className="max-w-75 transition-all duration-300 ease-out
            hover:-translate-y-2 hover:scale-105 hover:shadow-[0_14px_35px_rgba(147,51,234,0.25)] w-full px-4 pt-6  bg-[radial-gradient(50%_1199.24%_at_50%_48.72%,rgba(209,54,246,0.04)_0%,rgba(108,93,211,0.04)_100%)]"
            >
              {/* Top section */}
              <div className="flex items-center gap-4">
                <div className=" flex items-center justify-center">
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={80}
                    height={80}
                    className="rounded-full "
                  />
                </div>
                {/* Name */}
                <h3 className="text-white font-semibold uppercase text-lg">
                  {person.name}
                </h3>
              </div>

              {/* Info (same for all cards) */}
              <div className="mt-4 max-w-67 w-full  flex flex-col  mb-5 text-xs text-[#9D99AD]">
                <div className="flex border-b-[0.2px] py-3 px-4 border-white/10">
                  <span className="w-29.5">AGE</span>
                  <span>31 years</span>
                </div>
                <div className="flex border-b-[0.2px] py-3 px-4 border-white/10">
                  <span className="w-29.5">CITY</span>
                  <span>Kolkwitz</span>
                </div>
                <div className="flex border-b-[0.2px] py-3 px-4 border-white/10 ">
                  <span className="w-29.5">COUNTRY</span>
                  <span>England</span>
                </div>
                <div className="flex border-b-[0.2px] py-3 px-4 border-white/10">
                  <span className="w-29.5">MEMBER SINCE</span>
                  <span>04-Jun-21</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* team players */}
      <div className="max-w-235 w-full px-10 pt-20 pb-12">
        <h2 className=" font-bold text-white text-[32px]">
          Team <span className=" text-[#D136F6]"> Players</span>
        </h2>
        <div className="gap-6 grid grid-cols-3 ">
          {teamPlayers.map((person, index) => (
            <div
              key={index}
              className="max-w-75 w-full  transition-all duration-300 ease-out
            hover:-translate-y-2 hover:scale-105 hover:shadow-[0_14px_35px_rgba(147,51,234,0.25)] px-4 pt-6  bg-[radial-gradient(50%_1199.24%_at_50%_48.72%,rgba(209,54,246,0.04)_0%,rgba(108,93,211,0.04)_100%)]"
            >
              {/* Top section */}
              <div className="flex items-center gap-4">
                <div className=" flex items-center justify-center">
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={80}
                    height={80}
                    className="rounded-full "
                  />
                </div>
                {/* Name */}
                <h3 className="text-white font-semibold uppercase text-lg">
                  {person.name}
                </h3>
              </div>

              {/* Info (same for all cards) */}
              <div className="mt-4 max-w-67 w-full  flex flex-col  mb-5 text-xs text-[#9D99AD]">
                <div className="flex border-b-[0.2px] py-3 px-4 border-white/10">
                  <span className="w-29.5">AGE</span>
                  <span>31 years</span>
                </div>
                <div className="flex border-b-[0.2px] py-3 px-4 border-white/10">
                  <span className="w-29.5">CITY</span>
                  <span>Kolkwitz</span>
                </div>
                <div className="flex border-b-[0.2px] py-3 px-4 border-white/10 ">
                  <span className="w-29.5">COUNTRY</span>
                  <span>England</span>
                </div>
                <div className="flex border-b-[0.2px] py-3 px-4 border-white/10">
                  <span className="w-29.5">MEMBER SINCE</span>
                  <span>04-Jun-21</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Team