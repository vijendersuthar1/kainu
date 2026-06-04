/** @format */

import Header from "@/components/common/Header";
import Friends from "@/components/home/Friends";
import MultiplayerGame from "@/components/home/MultiplayerGame";
import Team from "@/components/home/Team";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />
      <Team/>
      <Friends/>
      {/* <MultiplayerGame/> */}
    </>
  );
}
