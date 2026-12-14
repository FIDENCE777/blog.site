"use client";
import { useState } from "react";

export const Switch = () => {
  const [Mode, SwitchMode] = useState(false);
  const ChangeColor = () => {
    SwitchMode(Mode ? false : true);
  };
  return (
    <div>
      <div className="w-100 h-100">{Mode}</div>
      {Mode === false ? (
        <div className="w-100 h-100 bg-white">
          <button
            className="bg-amber-950 w-20 h-20 rounded-2xl"
            onClick={ChangeColor}
          >
            Change
          </button>
        </div>
      ) : (
        <div className="w-100 h-100 bg-black">
          <button
            className="bg-amber-950 w-20 h-20 rounded-2xl"
            onClick={ChangeColor}
          >
            Change
          </button>
        </div>
      )}
      ;
    </div>
  );
};
