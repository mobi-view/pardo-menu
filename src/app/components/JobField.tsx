import type { ReactNode } from "react";

type JobFieldProps = {
    label: string;
    isRequired?: boolean;
    htmlFor?: string;
    children: ReactNode;
};

export default function JobField({ label, isRequired, htmlFor, children }: JobFieldProps) {
    const labelContent = (
        <>
            {label}
            {isRequired && <span className="job-required"> *</span>}
        </>
    );

    return (
        <div className="job-field">
            {htmlFor ? (
                <label className="job-label" htmlFor={htmlFor}>
                    {labelContent}
                </label>
            ) : (
                <span className="job-label">{labelContent}</span>
            )}
            {children}
        </div>
    );
}