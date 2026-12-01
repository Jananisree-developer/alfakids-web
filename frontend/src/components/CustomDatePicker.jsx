import React, { useState, useRef, useEffect } from "react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAYS_HEADER = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export default function CustomDatePicker({
  value,
  onChange,
  placeholder = "Select Date of Birth",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMonthOpen, setIsMonthOpen] = useState(false);
  const [isYearOpen, setIsYearOpen] = useState(false);

  const containerRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);

  // Initial parsed date
  const initialDate = value ? new Date(value) : new Date(2010, 0, 1);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth()); // 0 - 11

  // Handle outside clicks
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsMonthOpen(false);
        setIsYearOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync state if value prop changes
  useEffect(() => {
    if (value) {
      const parts = value.split("-");
      if (parts.length === 3) {
        setViewYear(parseInt(parts[0], 10));
        setViewMonth(parseInt(parts[1], 10) - 1);
      }
    }
  }, [value]);

  const handlePrevMonth = () => {
    setIsMonthOpen(false);
    setIsYearOpen(false);
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    setIsMonthOpen(false);
    setIsYearOpen(false);
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const handleSelectDate = (year, month, day) => {
    const formattedMonth = String(month + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    onChange(`${year}-${formattedMonth}-${formattedDay}`);
    setIsOpen(false);
    setIsMonthOpen(false);
    setIsYearOpen(false);
  };

  // Build calendar matrix (Monday to Sunday)
  const generateCalendarDays = () => {
    const firstDayIndex = new Date(viewYear, viewMonth, 1).getDay();
    const startOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

    const daysInCurrentMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

    const calendarGrid = [];

    // 1. Previous month trailing days
    for (let i = startOffset - 1; i >= 0; i--) {
      calendarGrid.push({
        day: daysInPrevMonth - i,
        month: viewMonth === 0 ? 11 : viewMonth - 1,
        year: viewMonth === 0 ? viewYear - 1 : viewYear,
        isCurrentMonth: false,
      });
    }

    // 2. Current month days
    for (let i = 1; i <= daysInCurrentMonth; i++) {
      calendarGrid.push({
        day: i,
        month: viewMonth,
        year: viewYear,
        isCurrentMonth: true,
      });
    }

    // 3. Next month trailing days
    const remainingCells = 42 - calendarGrid.length;
    for (
      let i = 1;
      i <= (remainingCells >= 7 ? remainingCells - 7 : remainingCells);
      i++
    ) {
      calendarGrid.push({
        day: i,
        month: viewMonth === 11 ? 0 : viewMonth + 1,
        year: viewMonth === 11 ? viewYear + 1 : viewYear,
        isCurrentMonth: false,
      });
    }

    return calendarGrid;
  };

  // Year choices
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from(
    { length: currentYear - 1970 + 1 },
    (_, i) => currentYear - i
  );

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* TRIGGER INPUT BAR */}
      <button
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          setIsMonthOpen(false);
          setIsYearOpen(false);
        }}
        className="w-full flex items-center justify-between bg-[#F7F7FB] border border-[#E8E8F0] rounded-[12px] py-3 px-4 text-xs font-semibold text-left focus:outline-none focus:ring-2 focus:ring-[#6C3CFF] transition-all cursor-pointer"
      >
        <span className={value ? "text-[#14142B]" : "text-[#5B5B75] font-normal"}>
          {value || placeholder}
        </span>
        <svg
          className="w-4 h-4 text-[#5B5B75]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </button>

      {/* CALENDAR POPUP */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-2 z-50 w-full max-w-[320px] bg-white rounded-[24px] shadow-2xl border border-slate-100 p-4">
          {/* CALENDAR HEADER */}
          <div className="flex items-center justify-between mb-4 relative z-20">
            {/* Prev Button */}
            <button
              type="button"
              onClick={handlePrevMonth}
              className="w-8 h-8 rounded-full bg-[#F7F7FB] hover:bg-[#E8E8F0] flex items-center justify-center text-sm font-black text-[#14142B] transition-colors cursor-pointer"
            >
              ‹
            </button>

            {/* MONTH & YEAR CUSTOM SELECTORS */}
            <div className="flex items-center gap-2">
              {/* CUSTOM MONTH DROPDOWN */}
              <div className="relative" ref={monthRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsMonthOpen(!isMonthOpen);
                    setIsYearOpen(false);
                  }}
                  className="bg-white border border-[#E8E8F0] rounded-xl px-3 py-1.5 text-xs font-bold text-[#14142B] shadow-xs flex items-center gap-1.5 hover:border-[#6C3CFF] transition-colors cursor-pointer"
                >
                  <span>{MONTHS[viewMonth]}</span>
                  <span className="text-[9px] text-[#6C3CFF]">▲</span>
                </button>

                {isMonthOpen && (
                  <div
                    className="absolute left-0 top-full mt-1 w-32 max-h-48 overflow-y-auto bg-white rounded-xl shadow-xl border border-[#E8E8F0] py-1 z-50"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {MONTHS.map((monthName, idx) => (
                      <button
                        key={monthName}
                        type="button"
                        onClick={() => {
                          setViewMonth(idx);
                          setIsMonthOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          viewMonth === idx
                            ? "bg-[#6C3CFF] text-white"
                            : "text-[#14142B] hover:bg-[#F3EAFE] hover:text-[#6C3CFF]"
                        }`}
                      >
                        {monthName}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* CUSTOM YEAR DROPDOWN */}
              <div className="relative" ref={yearRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsYearOpen(!isYearOpen);
                    setIsMonthOpen(false);
                  }}
                  className="bg-white border border-[#E8E8F0] rounded-xl px-3 py-1.5 text-xs font-bold text-[#14142B] shadow-xs flex items-center gap-1.5 hover:border-[#6C3CFF] transition-colors cursor-pointer"
                >
                  <span>{viewYear}</span>
                  <span className="text-[9px] text-[#6C3CFF]">▲</span>
                </button>

                {isYearOpen && (
                  <div
                    className="absolute right-0 top-full mt-1 w-24 max-h-48 overflow-y-auto bg-white rounded-xl shadow-xl border border-[#E8E8F0] py-1 z-50"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {yearOptions.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => {
                          setViewYear(yr);
                          setIsYearOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          viewYear === yr
                            ? "bg-[#6C3CFF] text-white"
                            : "text-[#14142B] hover:bg-[#F3EAFE] hover:text-[#6C3CFF]"
                        }`}
                      >
                        {yr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNextMonth}
              className="w-8 h-8 rounded-full bg-[#F7F7FB] hover:bg-[#E8E8F0] flex items-center justify-center text-sm font-black text-[#14142B] transition-colors cursor-pointer"
            >
              ›
            </button>
          </div>

          {/* WEEK DAYS HEADER */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {DAYS_HEADER.map((d) => (
              <span
                key={d}
                className="text-[11px] font-semibold text-[#5B5B75] py-1"
              >
                {d}
              </span>
            ))}
          </div>

          {/* DATES GRID */}
          <div className="grid grid-cols-7 gap-1">
            {generateCalendarDays().map((cell, idx) => {
              const formattedMonth = String(cell.month + 1).padStart(2, "0");
              const formattedDay = String(cell.day).padStart(2, "0");
              const cellDateString = `${cell.year}-${formattedMonth}-${formattedDay}`;
              const isSelected = value === cellDateString;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    handleSelectDate(cell.year, cell.month, cell.day)
                  }
                  className={`h-8 w-8 mx-auto rounded-xl text-xs font-semibold flex items-center justify-center transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#6C3CFF] text-white shadow-md font-bold"
                      : cell.isCurrentMonth
                      ? "text-[#14142B] hover:bg-[#F3EAFE] hover:text-[#6C3CFF]"
                      : "text-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}