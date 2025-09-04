"use client";
import React from "react";
import { LayoutDashboard } from 'lucide-react';
import { BadgeIndianRupee } from 'lucide-react';
import { Landmark } from 'lucide-react';
import { Wrench } from 'lucide-react';
import { BookOpen } from 'lucide-react';
import { FileCheck } from 'lucide-react';
import { Link } from 'lucide-react';
import { Info } from 'lucide-react';
import { ShieldCheck } from 'lucide-react';
import { UserStar } from 'lucide-react';


function Sidebar({ isOpen, onClose, activePage, setActivePage }) {
  const navList = [
    { name: "Dashboard", icon: <LayoutDashboard/> },
    { name: "Earnings", icon: <BadgeIndianRupee/> },
    { name: "Tiers", icon: <Landmark/>},
    { name: "M-tools", icon: <Wrench/>},
    { name: "Trainings", icon: <BookOpen/> },
    { name: "KYC", icon: <FileCheck/> },
    { name: "LeadLink", icon: <Link/> },
    { name: "RefInfo", icon: <Info/> },
    { name: "Qualify", icon: <ShieldCheck/> },
    { name: "Rewards", icon: <UserStar/> },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        ></div>
      )}

      <aside
        className={`fixed lg:static z-50 top-0 left-0 h-full border-r w-64 bg-gray-900 text-white p-4 flex flex-col transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-start mb-8 p-4">
          <img src="/logo.png" alt="Logo" className="h-14 w-full mr-2" />
        </div>

        {/* Navigation List */}
        <ul className="space-y-2 flex-1">
          {navList.map((item, index) => (
            <li
              key={index}
              className={`p-3 rounded-md transition-all duration-200 cursor-pointer flex items-center ${
                activePage === item.name
                  ? "bg-[#A9DFD8] text-black shadow-lg"
                  : "hover:bg-gray-800 text-gray-300"
              }`}
              onClick={() => {
                setActivePage(item.name);
                onClose(); 
              }}
            >
              <span className="text-lg mr-3">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
