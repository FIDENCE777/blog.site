"use client";
import { useState } from "react";

export const CountWord = () => {
  const [text, SetText] = useState("");
  return (
    <div>
      <input
        maxLength={50}
        onChange={(word) => SetText(word.target.value)}
        className="w-30 h-10 rounded-sm bg-black"
        placeholder="Ym bicheerei"
        type="text"
      />
      <p className="text-black">
        {" "}
        Number:
        {text.length === 50 ? (
          <span className="text-red-600">{text.length}</span>
        ) : (
          text.length
        )}
      </p>
    </div>
  );
};
