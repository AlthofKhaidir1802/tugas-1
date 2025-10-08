import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("0");
    } else if (value === "=") {
      try {
        setDisplay(eval(display).toString());
      } catch {
        setDisplay("Error");
      }
    } else {
      setDisplay(display === "0" ? value : display + value);
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+", "C"
  ];

  return (
    <div className="p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4 text-primary">Calculator</h1>

      {/* Kontainer kalkulator */}
      <div
        className="
          p-6 rounded-2xl shadow-2xl transition-all duration-300
          bg-gradient-to-b 
          from-[#d9d9d9] to-[#bfbfbf]
          dark:from-[#262626] dark:to-[#2e2d2d]
        "
      >
        {/* Layar hasil */}
        <div className="bg-neutral text-neutral-content text-right p-4 rounded mb-3 text-xl font-mono tracking-wider">
          {display}
        </div>

{/* Tombol */}
<div className="grid grid-cols-4 gap-2">
  {buttons.map((btn, index) => (
    <button
      key={index}
      onClick={() => handleClick(btn)}
      className={`btn transition-all duration-200 ${
        btn === "C"
          ? "btn-error text-white"
          : btn === "="
          ? "btn-success text-white"
          : "btn-outline border-black text-black hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
      }`}
    >
      {btn}
    </button>
  ))}
</div>

      </div>
    </div>
  );
}