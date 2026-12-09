"use client";

import { FaRegUser } from "react-icons/fa6";
import { useLanguage } from "../lib/LanguageContext";
import type { PersonalDetailsValues } from "@/type/job";
import JobFormSection from "./JobFormSection";
import JobTextField from "./JobTextField";
import JobRadioGroup from "./JobRadioGroup";

type PersonalDetailsSectionProps = {
    values: PersonalDetailsValues;
    onChange: <Key extends keyof PersonalDetailsValues>(
        key: Key,
        value: PersonalDetailsValues[Key]
    ) => void;
};

export default function PersonalDetailsSection({ values, onChange }: PersonalDetailsSectionProps) {
    const { t } = useLanguage();

    return (
        <JobFormSection
            title={t.job.personalDetails}
            icon={<FaRegUser aria-hidden="true" />}
        >
            <JobTextField
                label={t.job.fullName}
                placeholder={t.job.fullNamePlaceholder}
                value={values.full_name}
                onChange={(value) => onChange("full_name", value)}
                maxLength={120}
                autoComplete="name"
                isRequired
            />

            <div className="job-field-row">
                <JobRadioGroup
                    label={t.job.gender}
                    value={values.gender}
                    options={[
                        { value: "male", label: t.job.male },
                        { value: "female", label: t.job.female },
                    ]}
                    onChange={(value) => onChange("gender", value)}
                    isRequired
                />

                <JobRadioGroup
                    label={t.job.maritalStatus}
                    value={values.marital_status}
                    options={[
                        { value: "single", label: t.job.single },
                        { value: "married", label: t.job.married },
                    ]}
                    onChange={(value) => onChange("marital_status", value)}
                    isRequired
                />
            </div>

            <JobTextField
                label={t.job.address}
                placeholder={t.job.addressPlaceholder}
                value={values.address}
                onChange={(value) => onChange("address", value)}
                maxLength={300}
                autoComplete="street-address"
                isRequired
            />

            <JobTextField
                label={t.job.birthDate}
                type="date"
                value={values.birth_date}
                onChange={(value) => onChange("birth_date", value)}
                min="1930-01-01"
                autoComplete="bday"
                isRequired
            />

            <JobRadioGroup
                label={t.job.documentType}
                layout="pills"
                value={values.document_type}
                options={[
                    { value: "palestinian_id", label: t.job.palestinianId },
                    { value: "blue_id", label: t.job.blueId },
                ]}
                onChange={(value) => onChange("document_type", value)}
                isRequired
            />

            <JobTextField
                label={t.job.familyTown}
                placeholder={t.job.familyTownPlaceholder}
                value={values.family_town}
                onChange={(value) => onChange("family_town", value)}
                maxLength={100}
                isRequired
            />
        </JobFormSection>
    );
}