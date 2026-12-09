import type { ReactNode } from "react";

type JobFormSectionProps = {
    title: string;
    icon: ReactNode;
    children: ReactNode;
};

export default function JobFormSection({ title, icon, children }: JobFormSectionProps) {
    return (
        <section className="job-card">
            <h2 className="job-card-title">
                {icon}
                <span>{title}</span>
            </h2>
            {children}
        </section>
    );
}