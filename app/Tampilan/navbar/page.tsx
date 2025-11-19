import Link from 'next/link'
import React from 'react'

export default function page() {
  return (
    <div className="bg-slate-800 p-10 text-white">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">whitrill</h1> 
        <div className="flex gap-5">
          <a href="/Tampilan/Page1" className="hover:text-blue-200">Page 1</a>
          <a href="/Tampilan/Page2" className="hover:text-blue-200">Page 2</a>
          <a href="/Tampilan/Page3" className="hover:text-blue-200">Page 3</a>
          <a href="/Tampilan/Page4" className="hover:text-blue-200">Page 4</a>
          <a href="/Tampilan/Page5" className="hover:text-blue-200">Page 5</a>
        </div>

      </div>
    </div>
  )
}
