/** @format */
"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import {
  GamesCoinIcon,
  InboxIcon,
  NotificationsIcons,
  SearchIcon,
} from "./Icons";
import { GameAwards } from "./Helper";

const Header = () => {
  const [inboxItems, setInboxItems] = useState([
    { title: "Welcome to Kainu!", time: "2h ago" },
  ]);
  const [notifications, setNotifications] = useState([
    { message: "New reward unlocked", time: "1h ago" },
  ]);
  const [showInbox, setShowInbox] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const inboxRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        inboxRef.current &&
        !inboxRef.current.contains(e.target) &&
        showInbox
      ) {
        setShowInbox(false);
      }
      if (
        notifRef.current &&
        !notifRef.current.contains(e.target) &&
        showNotifications
      ) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showInbox, showNotifications]);

  return (
    <header className="border-b border-[#E4E4E414] bg-[#0E0C15] p-[20px_32px]">
      <nav className="max-w-347 w-full mx-auto flex justify-between items-center px-4">
        <Link href="/">
          <Image
            src="/images/kainu-logo.png"
            alt="kainu-logo"
            height={56}
            width={112}
          ></Image>
         
        </Link>
        <div className="flex gap-2 items-center">
          {GameAwards.map((items, i) => (
            <div
              key={i}
              className="bg-linear-to-r from-[rgba(209,54,246,0.24)] to-[rgba(108,93,211,0.24)] flex text-white items-center gap-2 px-3 py-1 rounded-[20px] cursor-pointer"
            >
              <Image
                src={items.gamecoins}
                alt="coins"
                height={32}
                width={32}
              ></Image>
              <p className="">{items.gamecoinsdata}</p>
            </div>
          ))}
        </div>
        <div className="bg-[#252134] text-white rounded-[40px] flex gap-[11.5px] items-center p-[10px_18px] max-w-87 w-full">
          <SearchIcon />
          <input
            type="search"
            name="search"
            id="search"
            placeholder="Search"
            className="outline-none items-center w-full"
          />
        </div>
        <div className="flex gap-4 items-center relative">
          <div className="relative">
            <InboxIcon
              onClick={() => setShowInbox((s) => !s)}
              badgeCount={inboxItems.length}
            />
            {showInbox && (
              <div
                ref={inboxRef}
                className="absolute right-0 mt-2 w-72 bg-[#0E0C15] border border-[#2b2733] rounded-lg shadow-lg text-white p-3 z-50"
              >
                <p className="font-medium mb-2">Inbox</p>
                {inboxItems.length === 0 ? (
                  <p className="text-sm text-gray-300">No messages</p>
                ) : (
                  <ul className="max-h-48 overflow-auto">
                    {inboxItems.map((it, idx) => (
                      <li
                        key={idx}
                        className="py-2 border-b border-[#2b2733] last:border-b-0"
                      >
                        <p className="text-sm">{it.title}</p>
                        <p className="text-xs text-gray-300">{it.time}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
          <div className="relative">
            <NotificationsIcons
              onClick={() => setShowNotifications((s) => !s)}
              badgeCount={notifications.length}
            />
            {showNotifications && (
              <div
                ref={notifRef}
                className="absolute right-0 mt-2 w-80 bg-[#0E0C15] border border-[#2b2733] rounded-lg shadow-lg text-white p-3 z-50"
              >
                <p className="font-medium mb-2">Notifications</p>
                {notifications.length === 0 ? (
                  <p className="text-sm text-gray-300">No notifications</p>
                ) : (
                  <ul className="max-h-48 overflow-auto">
                    {notifications.map((n, i) => (
                      <li
                        key={i}
                        className="py-2 border-b border-[#2b2733] last:border-b-0"
                      >
                        <p className="text-sm">{n.message}</p>
                        <p className="text-xs text-gray-300">{n.time}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
          <button
            className="
  rounded-3xl 
  text-white 
  bg-[linear-gradient(90deg,#D136F6,#6C5DD3,#D136F6)]
  bg-size-[200%_100%]
  bg-left
  hover:bg-right
  py-3
  px-8 
  text-center 
  font-medium 
  leading-[156%] 
  cursor-pointer 
  transition-all 
  duration-500
"
          >
            Connect Wallet
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
