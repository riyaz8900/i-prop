import React, { useState } from 'react';
import { Bell, ChevronDown, Rocket } from 'lucide-react';
import Earning from './Earning';
import EarningsGraph from './EarningsGraph';

export default function Dashboard() {
  const [timeFilter, setTimeFilter] = useState('Weekly');

  const earningsData = [
    { icon: "/Icon.png", value: "₹ 51,060", label: "All Time", change: "+10% from yesterday", color: "text-orange-400" },
    { icon: "/Icon1.png", value: "₹ 21,340", label: "All time paid", change: "+8% from yesterday", color: "text-[#A9DFD8]" },
    { icon: "/Icon2.png", value: "₹ 10,162", label: "In last 30 Days", change: "+2% from yesterday", color: "text-pink-400" },
    { icon: "/Icon4.png", value: "₹ 3,890", label: "In last 7 Days", change: "+3% from yesterday", color: "text-blue-400" }
  ];


  const weeklyEarnings = [
    { day: 'M', value: 80 },
    { day: 'T', value: 100 },
    { day: 'W', value: 90 },
    { day: 'T', value: 70 },
    { day: 'F', value: 85 },
    { day: 'S', value: 95 },
    { day: 'S', value: 75 }
  ];

  const rankingData = [
    { name: "Taniya Patyal", rank: "#6986", avatar: "/user1.jpg" },
    { name: "Piyush Patyal", rank: "#6987", avatar: "/user2.jpg", isCurrentUser: true },
    { name: "Uttkarsh Singh", rank: "#6988", avatar: "/user3.jpg" }
  ];


  return (
    <div className="min-h-screen bg-gray-900  text-white p-4">
      {/* Header */}


      {/* Countdown Timer */}
      <div className='hidden md:block'>
        <div className="flex items-center justify-between bg-gray-800 rounded-xl p-2 px-4 mb-8">
          <div className="flex  items-center space-x-6">
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold">6</span>
              <span className="text-sm text-gray-400">Days</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold">11</span>
              <span className="text-sm text-gray-400">Hr</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold">59</span>
              <span className="text-sm text-gray-400">Min</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold">09</span>
              <span className="text-sm text-gray-400">Sec</span>
            </div>
          </div>
          <div>
            <p>Your next level is <span className='text-[#A9DFD8]'>just one click away...</span></p>
          </div>
         <div>
  <img
    src="/rocket.png"
    className="h-18 animate-bounce"
    alt="Rocket"
  />
</div>

          <div></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Earnings Insights */}
        <div className="lg:col-span-2 py-3 bg-gray-800 rounded-xl p-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="md:text-2xl text-sm font-semibold mb-1">Earnings Insights</h2>
              <p className="text-gray-400 text-sm">Performance Summary</p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 mt-3 gap-4">
            {earningsData.map((item, index) => (
              <div key={index} className="bg-gray-700 hover:translate-1.5 rounded-lg p-4">
                <div className="mb-2 ">
                  <img src={item.icon} alt={item.label} className="w-8 h-8 " />
                </div>
                <div className="text-xl font-bold mb-1">{item.value}</div>
                <div className="text-gray-300 text-sm mb-2">{item.label}</div>
                <div className={`text-xs font-semibold ${item.color}`}>
                  {item.change}
                </div>

              </div>
            ))}
          </div>


        </div>

        {/* Earning Level */}
        <EarningsGraph />

        {/* Your Rank */}
        <div className="bg-gray-800 rounded-xl p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-1">Your Rank</h2>
            <p className="text-gray-400 text-sm">Among other affiliates</p>
          </div>

          <div className="text-3xl font-bold text-[#A9DFD8] mb-6">#6987</div>

          <div className="space-y-4">
            {rankingData.map((user, index) => (
              <div
                key={index}
                className={`flex items-center justify-between py-2 px-3 rounded ${user.isCurrentUser ? "bg-gray-700" : ""
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm">{user.name}</span>
                </div>
                <span className="text-sm text-gray-400">{user.rank}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Total Earning Chart */}
        <div className="lg:col-span-2 bg-gray-800 rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Total Earning</h2>
            <div className="flex items-center p-2 rounded bg-gray-700 space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <span className="text-sm  text-gray-400">Revenue</span>
            </div>
          </div>

          <div className="relative h-64">
            <svg viewBox="0 0 800 200" className="w-full h-full">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#22d3ee', stopOpacity: 0.3 }} />
                  <stop offset="100%" style={{ stopColor: '#22d3ee', stopOpacity: 0 }} />
                </linearGradient>
              </defs>

              <path
                d="M 0 150 Q 50 140 100 120 T 200 100 T 300 80 Q 350 75 400 70 Q 450 65 500 60 T 600 80 Q 650 90 700 100 T 800 120"
                stroke="#22d3ee"
                strokeWidth="2"
                fill="none"
              />

              <path
                d="M 0 150 Q 50 140 100 120 T 200 100 T 300 80 Q 350 75 400 70 Q 450 65 500 60 T 600 80 Q 650 90 700 100 T 800 120 L 800 200 L 0 200 Z"
                fill="url(#gradient)"
              />
            </svg>

            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-4">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(month => (
                <span key={month}>{month}</span>
              ))}
            </div>

            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-400 py-4">
              {[500, 400, 300, 200, 100, 0].map(value => (
                <span key={value}>{value}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}