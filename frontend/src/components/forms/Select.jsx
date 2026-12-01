import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export const Select = ({
  label,
  icon,
  required = false,
  options = [],
  value,
  defaultValue = "",
  onChange,
  placeholder = "Choose category",
  error,
  disabled = false,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || defaultValue);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSelect = (option) => {
    if (disabled) return;
    setSelectedValue(option.value);
    setIsOpen(false);
    if (onChange) onChange(option.value);
  };

  const selectedOption = options.find((opt) => opt.value === selectedValue);

  return (
    <div className={`w-full font-display ${className}`} ref={dropdownRef}>
      {/* Label Header */}
      {label && (
        <div className="flex items-center gap-2 mb-2">
          {icon && (
            <span className="text-primary-purple flex items-center justify-center shrink-0">
              {icon}
            </span>
          )}
          <label className="text-input-label font-semibold text-neutral-dark select-none tracking-tight">
            {label}
            {required && (
              <span className="text-status-error ml-1 font-bold">*</span>
            )}
          </label>
        </div>
      )}

      {/* Select Box Trigger */}
      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`
            relative flex items-center justify-between w-full bg-neutral-white
            rounded-2xl px-5 py-2 text-left transition-all duration-200 ease-in-out
            outline-none select-none border-[1.5px]
            ${
              error
                ? "border-status-error ring-4 ring-status-error-halo"
                : isOpen
                  ? "border-primary-purple ring-4 ring-primary-halo"
                  : "border-neutral-light"
            }
            ${disabled ? "bg-neutral-bg opacity-60 cursor-not-allowed" : "cursor-pointer"}
          `}
        >
          <span
            className={`text-input-value truncate font-normal ${
              selectedOption ? "text-neutral-dark" : "text-neutral-placeholder"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          <ChevronDown
            className={`w-5 h-5 text-primary-purple shrink-0 transition-transform duration-200 ease-out ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Custom Popover Dropdown Menu */}
        {isOpen && (
          <div
            className="
              absolute left-0 right-0 z-50 mt-2 w-full
              bg-neutral-white rounded-popover border border-neutral-light
              shadow-popover p-2 overflow-hidden
            "
          >
            <div className="max-h-56 overflow-y-auto no-scrollbar space-y-1">
              {options.length === 0 ? (
                <div className="p-3 text-input-value text-neutral-gray text-center">
                  No options available
                </div>
              ) : (
                options.map((option) => {
                  const isSelected = option.value === selectedValue;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleSelect(option)}
                      className={`
                        flex items-center justify-between w-full px-4 py-2.5
                        rounded-popover-item text-input-value transition-colors duration-150 text-left
                        select-none
                        ${
                          isSelected
                            ? "bg-primary-soft text-primary-purple font-semibold"
                            : "text-neutral-dark font-normal hover:bg-primary-soft/60 hover:text-primary-purple"
                        }
                      `}
                    >
                      <span className="truncate">{option.label}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-primary-purple shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* Error Notification */}
      {error && (
        <p className="mt-1.5 text-error font-medium text-status-error ml-2">
          • {error}
        </p>
      )}
    </div>
  );
};

export default Select;
