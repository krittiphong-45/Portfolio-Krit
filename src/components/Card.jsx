import { useState } from "react";

function Card({ logo, title, name, photo }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="border border-slate-200 p-4 rounded-xl flex flex-col items-center text-center space-y-2 shadow-sm relative">
        {/* ส่วนโลโก้ */}
        <div className="w-40 h-15 bg-red-100 rounded-md flex items-center justify-center font-bold text-red-600 overflow-hidden">
          <img src={logo} alt="logo" className="w-full h-full object-cover" />
        </div>

        <p className="text-xs font-bold">{title}</p>
        <p className="text-[10px] text-slate-500">{name}</p>

        {/* ปุ่ม Verify */}
        <button
          onClick={() => setOpen(!open)} // แก้เป็น Arrow Function
          className="text-[10px] font-medium px-3 py-1 border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
        >
          {open ? "Close" : "Verify"}
        </button>

        {/* แสดงรูปภาพ */}
        {open && (
          <div className="absolute  top-full mt-2 left-0 z-50 w-full h-[135%] p-2 bg-white border-2 border-gray-400 rounded-lg shadow-2xl max-md:h-[120%]">
            <img
              src={photo}
              alt="Certificate"
              className="w-full h-full rounded-lg  object-cover shadow-sm" // ใช้ object-contain เพื่อให้เห็นรูปครบใบ
            />
            {/*ไอคอน*/}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-1 right-2 bg-black/50 text-white rounded-full w-5 h-5 text-[8px] max-md:right-3"
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Card;
