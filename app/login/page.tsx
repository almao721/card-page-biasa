"use client"

import React, { useState } from "react";
import Login from '../login/page'
import Navbar from "../Tampilan/navbar/page";
import Page1 from "../Tampilan/Page1/page";
import Page2 from "../Tampilan/Page2/page";
import Page3 from "../Tampilan/Page3/page";
import Page4 from "../Tampilan/Page4/page";
import Page5 from "../Tampilan/Page5/page";


export default function Page() {
  const [showLogin, setShowLogin] = useState(true); // popup muncul otomatis

  return (
    <div className="bg-white min-h-screen text-white relative">

      {/* ===== POPUP LOGIN ===== */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
          <div className="scale-100 animate-popup">
            <Login />
          </div>
        </div>
      )}

      {/* ===== HALAMAN UTAMA ===== */}
      <Navbar />
      <div className="text-center m-50 text-4xl font-extrabold text-slate-800 tracking-wider">
        <h1>INI TAMPILAN UTAMA</h1>
      </div>

      <div className="flex gap-10 justify-center">
        <a href="/Tampilan/Page1">
          <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl font-bold hover:scale-110 transition">
            <h1>TEKAN UNTUK PAGE PERTAMA</h1>
          </div>
        </a>

        <a href="/Tampilan/Page2">
          <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl font-bold hover:scale-110 transition">
            <h1>TEKAN UNTUK KE PAGE 2</h1>
          </div>
        </a>

        <a href="/Tampilan/Page3">
          <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl font-bold hover:scale-110 transition">
            <h1>TEKAN UNUTK KE PAGE 3</h1>
          </div>
        </a>
      </div>

      <div className="flex gap-10 justify-center pt-10 pb-20">
        <a href="/Tampilan/Page4">
          <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl font-bold hover:scale-110 transition">
            <h1>TEKAN UNTUK KE PAGE 4</h1>
          </div>
        </a>

        <a href="/Tampilan/Page5">
          <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl font-bold hover:scale-110 transition">
            <h1>TEKAN UNTUK KE PAGE 5</h1>
          </div>
        </a>
      </div>
    </div>
  );
}
