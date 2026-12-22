import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const controlClasses =
  "min-h-12.5 w-full rounded-[10px] border border-[#cfcdc6] bg-white px-3.5 py-3 font-sans text-base text-ink outline-none transition-colors placeholder:text-text-secondary/50 focus:border-ink";

type FieldWrapperProps = {
  label: string;
  htmlFor: string;
  className?: string;
  children: ReactNode;
};

const FieldWrapper = ({ label, htmlFor, className, children }: FieldWrapperProps) => (
  <div className={cn("flex flex-col gap-1", className)}>
    <label htmlFor={htmlFor} className="font-sans text-sm font-semibold text-ink">
      {label}
    </label>
    {children}
  </div>
);

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; name: string };

export const TextField = ({ label, name, id, className, ...props }: TextFieldProps) => (
  <FieldWrapper label={label} htmlFor={id ?? name} className={className}>
    <input id={id ?? name} name={name} className={controlClasses} {...props} />
  </FieldWrapper>
);

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & { label: string; name: string; options: string[] };

export const SelectField = ({ label, name, id, options, className, ...props }: SelectFieldProps) => (
  <FieldWrapper label={label} htmlFor={id ?? name} className={className}>
    <select id={id ?? name} name={name} className={cn(controlClasses, "cursor-pointer")} {...props}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </FieldWrapper>
);

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; name: string };

export const TextareaField = ({ label, name, id, rows = 4, className, ...props }: TextareaFieldProps) => (
  <FieldWrapper label={label} htmlFor={id ?? name} className={className}>
    <textarea id={id ?? name} name={name} rows={rows} className={cn(controlClasses, "resize-y")} {...props} />
  </FieldWrapper>
);
