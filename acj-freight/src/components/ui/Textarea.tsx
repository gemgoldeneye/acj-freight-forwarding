import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-charcoal">
          {label}
          {props.required && <span className="text-gold ml-0.5">*</span>}
        </label>
        <textarea
          ref={ref}
          rows={4}
          className={`w-full px-4 py-3 text-base bg-white border rounded-md transition-all duration-200 placeholder:text-medium/50 resize-y ${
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

Textarea.displayName = "Textarea";
export default Textarea;
