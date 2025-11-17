// src/pages/Appointments/Calendar.jsx
import React, { useState } from "react";
import Card from "../../components/common/Card";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Calendar = () => {
  const [current, setCurrent] = useState(new Date());

  const year = current.getFullYear();
  const month = current.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const today = new Date();

  const nextMonth = () => {
    setCurrent(new Date(year, month + 1, 1));
  };

  const prevMonth = () => {
    setCurrent(new Date(year, month - 1, 1));
  };

  const cells = [];

  // Empty cells before the first day
  for (let i = 0; i < firstDay; i++) cells.push(null);

  // Actual days
  for (let d = 1; d <= totalDays; d++) cells.push(d);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={prevMonth}
          className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300"
        >
          ←
        </button>

        <h1 className="text-3xl font-bold text-gray-800">
          {current.toLocaleString("default", { month: "long" })} {year}
        </h1>

        <button
          onClick={nextMonth}
          className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300"
        >
          →
        </button>
      </div>

      {/* Calendar */}
      <Card padding="p-6">
        {/* Weekday labels */}
        <div className="grid grid-cols-7 text-center text-gray-600 font-medium mb-3">
          {days.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-7 gap-2 text-center">
          {cells.map((cell, idx) => {
            const isToday =
              cell &&
              today.getDate() === cell &&
              today.getMonth() === month &&
              today.getFullYear() === year;

            return (
              <div
                key={idx}
                className={`
                  h-14 flex items-center justify-center rounded-lg border text-gray-800 
                  ${cell ? "bg-white" : "bg-gray-100 border-gray-200"}
                  ${isToday ? "bg-blue-600 text-white font-semibold shadow" : ""}
                  ${cell ? "hover:bg-blue-50 cursor-pointer transition" : ""}
                `}
              >
                {cell || ""}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default Calendar;
