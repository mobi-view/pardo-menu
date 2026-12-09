"use client";

import { FaGraduationCap } from "react-icons/fa6";
import { useLanguage } from "../lib/LanguageContext";
import type { EducationValues } from "@/type/job";
import JobFormSection from "./JobFormSection";
import JobTextField from "./JobTextField";
import JobRadioGroup from "./JobRadioGroup";

type EducationSectionProps = {
    values: EducationValues;
    onChange: <Key extends keyof EducationValues>(
        key: Key,
        value: EducationValues[Key]
    ) => void;
};

export default function EducationSection({ values, onChange }: EducationSectionProps) {
    const { t } = useLanguage();

    return (
        <JobFormSection
            title={t.job.educationSkills}
            icon={<FaGraduationCap aria-hidden="true" />}
        >
            <JobTextField
                label={t.job.academicLevel}
                placeholder={t.job.academicLevelPlaceholder}
                maxLength={100}
                value={values.academic_level}
                onChange={(value) => onChange("academic_level", value)}
                isRequired
            />

            <JobTextField
                label={t.job.major}
                placeholder={t.job.majorPlaceholder}
                maxLength={150}
                value={values.major}
                onChange={(value) => onChange("major", value)}
            />

            <JobRadioGroup
                label={t.job.knowsEnglish}
                layout="pills"
                value={values.knows_english}
                options={[
                    { value: "yes", label: t.job.yes },
                    { value: "no", label: t.job.no },
                ]}
                onChange={(value) => onChange("knows_english", value)}
                isRequired
            />
        </JobFormSection>
    );
}