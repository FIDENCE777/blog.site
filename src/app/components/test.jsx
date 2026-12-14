"use client";
import { useState } from "react";

export const Count = () => {
  const [Number, CountNumber] = useState(0);
  return (
    <div className="w200 bg-black">
      <p className="bg-red-500">{Number}</p>
      <button onClick={() => CountNumber(Number + 1)}>Count</button>
      <button onClick={() => CountNumber(Number === 0 ? Number : Number - 1)}>
        Count
      </button>
      <button onClick={() => CountNumber(Number === 0 ? 0 : 0)}>Restart</button>
    </div>
  );
};
