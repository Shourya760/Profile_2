import React, { useState } from "react";

function ToggleSwitch() {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div
        onClick={() => setEnabled(!enabled)}
        className={`relative w-28 h-14 rounded-full cursor-pointer transition-colors duration-500 ${
          enabled ? "bg-green-700" : "bg-gray-800"
        }`}
      >
        {/* Teeth effect */}
        <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 flex justify-between">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-3 bg-gray-300 rounded-sm"
            ></div>
          ))}
        </div>

        {/* Knob */}
        <div
          className={`absolute top-1 left-1 w-12 h-12 bg-gray-700 rounded-full shadow-md border-2 border-gray-500 flex items-center justify-center transform transition-transform duration-500 ${
            enabled ? "translate-x-14" : "translate-x-0"
          }`}
        >
          <span className="text-white text-xs font-bold select-none">
            {enabled ? "ON" : "OFF"}
          </span>
        </div>

        {/* Status lights */}
        <div className="absolute -top-5 left-2 text-red-500 text-sm font-semibold flex items-center gap-1">
          <span
            className={`w-3 h-3 rounded-full ${
              enabled ? "bg-red-900" : "bg-red-500"
            }`}
          ></span>
          off
        </div>
        <div className="absolute -top-5 right-2 text-green-500 text-sm font-semibold flex items-center gap-1">
          on
          <span
            className={`w-3 h-3 rounded-full ${
              enabled ? "bg-green-500" : "bg-green-900"
            }`}
          ></span>
        </div>
      </div>
    </div>
  );
}

export default ToggleSwitch;
