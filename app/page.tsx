"use client"

import { MoreVertical, Flag } from "lucide-react"

export default function ActivityPage() {
  return (
    <div className="min-h-screen bg-[#1A1F2C] text-white">

      {/* CONTAINER */}
      <div className="max-w-[1200px] ml-[120px] pt-[120px] relative">
      
        {/* KOTAK ABU-ABU */}
        <div className="w-65 h-12 bg-[#1F2635] rounded-lg absolute top-6 right-0 transform -translate-x-1/2 -translate-y-1/2"></div>
        {/* Buleet */}
        <div className="w-10 h-10 rounded-full bg-gray-300 top-0 right-0 absolute"></div>

        {/*GARIS VERTICAL*/}
        <div className="h-8 w-px bg-gray-500 absolute top-2 right-22"></div>
        {/*GARIS HORIZONTAL*/}
        <hr className="absolute top-16 border-t border-gray-600 w-screen -ml-[120px]" />
        {/* TITLE */}
        <h1 className="text-4xl font-bold mb-10">Activity</h1>

        {/* CARDS */}
        <div className="flex gap-8 mb-14">

          {/* CARD 1 */}
          <div className="relative bg-[#20283A] rounded-2xl w-[320px] p-6">

            {/* Bullet */}
            <div className="absolute top-5 right-5 w-3 h-3 bg-yellow-400 rounded-full"></div>

            {/* Icon */}
            <div className="bg-yellow-500/20 w-fit p-2 rounded-lg mb-4">
              <Flag size={16} className="text-yellow-400" />
            </div>

            <p className="text-sm text-gray-400">Aset di pinjam</p>
            <h2 className="text-4xl font-semibold mt-2">25</h2>
          </div>

          {/* CARD 2 */}
          <div className="relative bg-[#20283A] rounded-2xl w-[360px] p-6 flex items-center justify-between">

            {/* Bullet */}
            <div className="absolute top-5 right-5 w-3 h-3 bg-yellow-400 rounded-full"></div>

            {/* SVG Progress */}
            <div className="relative w-20 h-20">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="#2F3A52"
                  strokeWidth="6"
                  fill="none"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="#FACC15"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray="201"
                  strokeDashoffset="70"
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
                65%
              </div>
            </div>

            <div className="text-sm space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-gray-300">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#2F3A52] rounded-full"></div>
                <span className="text-gray-400">Borrowed</span>
              </div>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-[#20283A] rounded-2xl overflow-hidden w-[1049px]">

          {/* HEADER */}
          <div className="grid grid-cols-5 bg-[#2A3246] px-8 py-5 text-sm text-gray-300 font-semibold">
            <div>ASSET</div>
            <div>USER</div>
            <div>DATE</div>
            <div>STATUS</div>
            <div>ACTION</div>
          </div>

          {/* ROWS */}
          {[
            { status: "Approved", style: "bg-green-500/20 text-green-400" },
            { status: "Pending", style: "bg-yellow-500/20 text-yellow-400" },
            { status: "Decline", style: "bg-red-500/20 text-red-400" },
            { status: "Approved", style: "bg-green-500/20 text-green-400" },
          ].map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-5 px-8 py-6 border-t border-[#2A3246] items-center"
            >
              <div>
                <p>Barang yang di pinjam</p>
                <p className="text-xs text-gray-500 mt-1">SN-1232143</p>
              </div>

              <div>
                <p>Nama peminjam</p>
                <p className="text-xs text-gray-500 mt-1">
                  Keterangan peminjam
                </p>
              </div>

              <div className="text-gray-300">12/09/2028</div>

              <div>
                <span className={`px-3 py-1 rounded-full text-xs ${item.style}`}>
                  {item.status}
                </span>
              </div>

              <div>
                <MoreVertical size={18} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}