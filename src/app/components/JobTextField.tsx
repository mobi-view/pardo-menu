"use client";

import { useId, type HTMLInputTypeAttribute, type ReactNode } from "react";
import JobField from "./JobField";

type JobTextFieldProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: HTMLInputTypeAttribute;
    isRequired?: boolean;
    isLtr?: boolean;
    min?: string;
    max?: string;
    step?: string;
    maxLength?: number;
    autoComplete?: string;
    inputMode?: "text" | "tel" | "email" | "numeric" | "decimal";
    adornment?: ReactNode;
};

export default function JobTextField({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
    isRequired,
    isLtr,
    min,
    max,
    step,
    maxLength,
    autoComplete,
    inputMode,
    adornment,
}: JobTextFieldProps) {
    const inputId = useId();

    return (
        <JobField label={label} isRequired={isRequired} htmlFor={inputId}>
            <div className="job-input-wrap">
                <input
                    id={inputId}
                    className={adornment ? "job-input job-input-with-adornment" : "job-input"}
                    type={type}
                    dir={isLtr && value ? "ltr" : undefined}
                    value={value}
                    placeholder={placeholder}
                    required={isRequired}
                    min={min}
                    max={max}
                    step={step}
                    maxLength={maxLength}
                    autoComplete={autoComplete}
                    inputMode={inputMode}
                    onChange={(event) => onChange(event.target.value)}
                />
                {adornment && <span className="job-input-adornment">{adornment}</span>}
            </div>
        </JobField>
    );
}