import React, { forwardRef, useState } from "react";

export const Input = forwardRef(
  (
    {
      label,
      icon,
      required = false,
      maxLength = 60,
      showCount = true,
      error,
      className = "",
      value,
      defaultValue = "",
      onChange,
      placeholder,
      disabled = false,
      type = "text",
      ...props
    },
    ref,
  ) => {
    const [charCount, setCharCount] = useState(
      (value !== undefined ? value : defaultValue).toString().length,
    );

    const handleInputChange = (e) => {
      setCharCount(e.target.value.length);
      if (onChange) onChange(e);
    };

    return (
      <div className={`w-full font-display ${className}`}>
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

        {/* Input Pill Box */}
        <div
          className={`
            relative flex items-center w-full bg-neutral-white
            rounded-2xl transition-all duration-200 ease-in-out border-[1.5px]
            ${
              error
                ? "border-status-error ring-2 ring-status-error-halo"
                : "border-neutral-light focus-within:border-primary-purple focus-within:ring-4 focus-within:ring-primary-halo"
            }
            ${disabled ? "bg-neutral-bg opacity-60 cursor-not-allowed" : ""}
          `}
        >
          <input
            ref={ref}
            type={type}
            value={value}
            defaultValue={defaultValue}
            onChange={handleInputChange}
            maxLength={maxLength}
            disabled={disabled}
            placeholder={placeholder}
            className={`
              w-full bg-transparent px-5 py-2 text-input-value font-normal text-neutral-dark
              placeholder:text-neutral-placeholder focus:outline-none focus:ring-0 border-none
              caret-primary-purple rounded-2xl
              ${maxLength && showCount ? "pr-16" : "pr-5"}
            `}
            {...props}
          />

          {/* Responsive Character Counter */}
          {maxLength && showCount && (
            <div className="absolute right-5 text-counter font-medium text-neutral-gray pointer-events-none select-none">
              {charCount}/{maxLength}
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
  },
);

Input.displayName = "Input";
export default Input;
