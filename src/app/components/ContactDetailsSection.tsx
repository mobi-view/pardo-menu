"use client";

import { FaPhone } from "react-icons/fa6";
import { useLanguage } from "../lib/LanguageContext";
import type { ContactDetailsValues } from "@/type/job";
import JobFormSection from "./JobFormSection";
import JobTextField from "./JobTextField";

type ContactDetailsSectionProps = {
    values: ContactDetailsValues;
    onChange: <Key extends keyof ContactDetailsValues>(
        key: Key,
        value: ContactDetailsValues[Key]
    ) => void;
};

export default function ContactDetailsSection({ values, onChange }: ContactDetailsSectionProps) {
    const { t } = useLanguage();

    return (
        <JobFormSection title={t.job.contactDetails} icon={<FaPhone aria-hidden="true"  />}>
            <JobTextField
                label={t.job.phone}
                placeholder={t.job.phonePlaceholder}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                isLtr
                value={values.phone}
                onChange={(value) => onChange("phone", value)}
                isRequired
            />

            <JobTextField
                label={t.job.email}
                placeholder={t.job.emailPlaceholder}
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={254}
                isLtr
                value={values.email}
                onChange={(value) => onChange("email", value)}
            />

            <JobTextField
                label={t.job.relativeName}
                placeholder={t.job.relativeNamePlaceholder}
                maxLength={120}
                value={values.relative_name}
                onChange={(value) => onChange("relative_name", value)}
                isRequired
            />

            <JobTextField
                label={t.job.relativePhone}
                placeholder={t.job.relativePhonePlaceholder}
                type="tel"
                inputMode="tel"
                maxLength={20}
                isLtr
                value={values.relative_phone}
                onChange={(value) => onChange("relative_phone", value)}
                isRequired
            />
        </JobFormSection>
    );
}