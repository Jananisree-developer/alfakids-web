import React, { forwardRef, useState } from "react";

export const Textarea = forwardRef(
  (
    {
      label,
      icon,
      required = false,
      maxLength = 300,
      showCount = true,
      rows = 4,
      error,
      className = "",
      value,
      defaultValue = "",
      onChange,
      placeholder,
      disabled = false,
      ...props
    },
    ref,
  ) => {
    const [charCount, setCharCount] = useState(
      (value !== undefined ? value : defaultValue).toString().length,
    );

    const handleTextareaChange = (e) => {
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

        {/* Textarea Pill Box */}
        <div
          className={`
            relative w-full bg-neutral-white rounded-input-pill p-5
            transition-all duration-200 ease-in-out border-[1.5px]
            ${
              error
                ? "border-status-error ring-4 ring-status-error-halo"
                : "border-neutral-light focus-within:border-primary-purple focus-within:ring-4 focus-within:ring-primary-halo"
            }
            ${disabled ? "bg-neutral-bg opacity-60 cursor-not-allowed" : ""}
          `}
        >
          <textarea
            ref={ref}
            rows={rows}
            value={value}
            defaultValue={defaultValue}
            onChange={handleTextareaChange}
            maxLength={maxLength}
            disabled={disabled}
            placeholder={placeholder}
            className="w-full bg-transparent text-input-value font-normal text-neutral-dark placeholder:text-neutral-placeholder focus:outline-none focus:ring-0 border-none resize-none pb-5 caret-primary-purple"
            {...props}
          />

          {/* Bottom-Right Counter */}
          {maxLength && showCount && (
            <div className="absolute bottom-4 right-5 text-counter font-medium text-neutral-gray pointer-events-none select-none bg-neutral-white/80 px-1 rounded">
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

Textarea.displayName = "Textarea";
export default Textarea;
