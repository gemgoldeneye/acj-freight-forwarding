import { InputHTMLAttributes, forwardRef, useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    return (
      <div className="space-y-1.5">
        <label htmlFor={inputId} className="block text-sm font-medium text-charcoal">
          {label}
          {props.required && <span className="text-gold ml-0.5">*</span>}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={`w-full px-4 py-3 text-base bg-white border rounded-md transition-all duration-200 placeholder:text-medium/50 ${
            error
              ? "border-error focus:border-error focus:shadow-[0_0_0_3px_rgba(196,74,74,0.15)]"
              : "border-light focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,168,76,0.15)]"
          } ${className}`}
          {...props}
        />
        {error && <p className="text-sm text-error">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
