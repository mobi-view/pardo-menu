"use client";

import { useId, type CSSProperties } from "react";
import JobField from "./JobField";

type JobRadioOption<Value extends string> = {
    value: Value;
    label: string;
};

type JobRadioGroupProps<Value extends string> = {
    label: string;
    options: JobRadioOption<Value>[];
    value: Value | "";
    onChange: (value: Value) => void;
    layout?: "stacked" | "pills";
    isRequired?: boolean;
};

export default function JobRadioGroup<Value extends string>({
    label,
    options,
    value,
    onChange,
    layout = "stacked",
    isRequired,
}: JobRadioGroupProps<Value>) {
    const groupName = useId();

    return (
        <JobField label={label} isRequired={isRequired}>
            <div
                className={layout === "pills" ? "job-radio-pills" : "job-radio-box"}
                style={
                    layout === "pills"
                        ? ({ "--columns": options.length } as CSSProperties)
                        : undefined
                }
                role="radiogroup"
                aria-label={label}
            >
                {options.map((option) => (
                    <label className="job-radio-option" key={option.value}>
                        <input
                            type="radio"
                            className="job-radio"
                            name={groupName}
                            value={option.value}
                            checked={value === option.value}
                            required={isRequired}
                            onChange={() => onChange(option.value)}
                        />
                        <span>{option.label}</span>
                    </label>
                ))}
            </div>
        </JobField>
    );
}