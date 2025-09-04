"use client";
import { Bell, ChevronDown, LogOut, Settings, History, Menu } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

function Header({ onMenuClick }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const profileRef = useRef(null);
  const notifRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target) &&
        notifRef.current &&
        !notifRef.current.contains(e.target)
      ) {
        setShowProfileMenu(false);
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-gray-900 text-white px-4 md:px-6 py-4 shadow-md">
      <div className="flex justify-between items-center">
        {/* Left: Menu + Greeting */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md hover:bg-gray-800 transition"
          >
            <Menu className="w-6 h-6 text-white" />
          </button>

          <h1 className="text-sm md:text-2xl font-semibold tracking-tight">
            Hello, <span className="text-[#A9DFD8] ">Piyush Patyal</span> 👋
          </h1>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-6">
          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileMenu(false);
              }}
              className="relative p-2 rounded-full hover:bg-gray-800 transition"
            >
              <Bell className="w-6 h-6 text-gray-300" />
              <span className="absolute -top-0 -right-0 bg-red-500 text-xs font-bold px-1.5 rounded-full">
                3
              </span>
            </button>

            {showNotifications && (
              <div className="absolute z-1000 hidden md:block right-0 mt-3 w-72 bg-gray-800 rounded-2xl shadow-xl overflow-hidden animate-fadeIn">
                <div className="p-4 border-b font-semibold ">
                  Notifications
                </div>
                <ul className="max-h-64 overflow-y-auto">
                  <li className="p-4 hover:bg-gray-50 cursor-pointer">
                    🔔 New login from Chrome
                  </li>
                  <li className="p-4 hover:bg-gray-50 cursor-pointer">
                    📑 Your report is ready
                  </li>
                  <li className="p-4 hover:bg-gray-50 cursor-pointer">
                    ⚡ Update available
                  </li>
                </ul>
                <div className="p-3 text-center text-sm text-indigo-600 hover:bg-gray-50 cursor-pointer font-medium">
                  View all
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-800 transition"
            >
              <img
                src="https://i.pravatar.cc/40"
                alt="Profile"
                className="w-9 h-9 rounded-full border border-gray-700"
              />
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {showProfileMenu && (
              <div className="absolute z-1000 right-0 mt-3 w-52 bg-gray-800 rounded-2xl shadow-xl overflow-hidden animate-fadeIn">
                <ul>
                  <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-500 cursor-pointer">
                    <Settings className="w-4 h-4 text-gray-600" />
                    Settings
                  </li>
                  <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-500 cursor-pointer">
                    <History className="w-4 h-4 text-gray-600" />
                    History
                  </li>
                  <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-500 cursor-pointer text-red-600">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(-5px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
          }
        `}
      </style>
    </div>
  );
}

export default Header;
