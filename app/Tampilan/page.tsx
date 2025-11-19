import React from "react";"react";
import Navbar from "./navbar/page";
import Page1 from "./Page1/page";
import Page2 from "./Page2/page";
import Page3 from "./Page3/page";
import Page4 from "./Page4/page";
import Page5 from "./Page5/page";
import Login from '../login/page'
import Link from "next/link";

export default function page() {
  return (
    <div className="bg-white min-h-screen text-white">
      <Login/>
      <Navbar />
      <div className="text-center m-50 text-4xl font-extrabold text-slate-800 tracking-wider">
        <h1>INI TAMPILAN UTAMA</h1>
      </div>

      <div className="flex gap-10 justify-center">
        <a href="/Tampilan/Page1">
        <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl items-center justify-center font-bold hover:scale-110 transition">
         <h1>TEKAN UNTUK PAGE PERTAMA</h1>
        </div></a>

         <a href="/Tampilan/Page2">
        <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl items-center justify-center font-bold hover:scale-110 transition">
         <h1>TEKAN UNTUK KE PAGE 2</h1>
        </div></a>

        <a href="/Tampilan/Page3">
        <div className="text-center bg-slate-700  h-35 w-80 pt-15 rounded-2xl items-center justify-center font-bold hover:scale-110 transition">
          <h1>TEKAN UNUTK KE PAGE 3</h1>
        </div></a>


      </div>

      <div className="flex gap-10 justify-center pt-10 pb-20">
        <a href="/Tampilan/Page4">
        <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl items-center justify-center font-bold hover:scale-110 transition">
          <h1>TEKAN UNTUK KE PAGE 4</h1>
        </div></a>

        <a href="/Tampilan/Page5">
        <div className="text-center bg-slate-700 h-35 w-80 pt-15 rounded-2xl items-center justify-center font-bold hover:scale-110 transition">
          <h1>TEKAN UNTUK KE PAGE 5</h1>
        </div></a>
      </div>
    </div>
  );
}
