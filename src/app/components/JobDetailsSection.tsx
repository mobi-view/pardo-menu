"use client";

import { FaBriefcase, FaShekelSign } from "react-icons/fa6";
import { useLanguage } from "../lib/LanguageContext";
import type { JobDetailsValues, JobPosition } from "@/type/job";
import JobFormSection from "./JobFormSection";
import JobPositionPicker from "./JobPositionPicker";
import JobTextField from "./JobTextField";
import JobRadioGroup from "./JobRadioGroup";

const maxPositions = 2;

type JobDetailsSectionProps = {
    positions: JobPosition[];
    values: JobDetailsValues;
    onChange: <Key extends keyof JobDetailsValues>(
        key: Key,
        value: JobDetailsValues[Key]
    ) => void;
};

export default function JobDetailsSection({ positions, values, onChange }: JobDetailsSectionProps) {
    const { lang, t } = useLanguage();

    const togglePosition = (positionId: string) => {
        onChange(
            "position_ids",
            values.position_ids.includes(positionId)
                ? values.position_ids.filter((currentId) => currentId !== positionId)
                : [...values.position_ids, positionId]
        );
    };

    return (
        <JobFormSection title={t.job.jobDetails} icon={<FaBriefcase aria-hidden="true" />}>
            <JobPositionPicker
                label={t.job.choosePosition}
               
                positions={positions}
                selectedIds={values.position_ids}
                maxSelected={maxPositions}
                onToggle={togglePosition}
                getName={(position) =>
                    lang === "en" ? position.name_en || position.name_ar : position.name_ar
                }
            />

            <JobTextField
                label={t.job.expectedSalary}
                placeholder={t.job.expectedSalaryPlaceholder}
                type="number"
                inputMode="decimal"
                min="1"
                max="100000"
                step="any"
                adornment={<FaShekelSign aria-hidden="true" />}
                value={values.expected_salary}
                onChange={(value) => onChange("expected_salary", value)}
                isRequired
            />

            <JobTextField
                label={t.job.experience}
                placeholder={t.job.experiencePlaceholder}
                maxLength={50}
                value={values.experience}
                onChange={(value) => onChange("experience", value)}
                isRequired
            />

            <JobTextField
                label={t.job.currentWorkplace}
                placeholder={t.job.currentWorkplacePlaceholder}
                maxLength={150}
                value={values.current_workplace}
                onChange={(value) => onChange("current_workplace", value)}
            />

            <JobRadioGroup
                label={t.job.preferredShift}
                layout="pills"
                value={values.preferred_shift}
                options={[
                    { value: "morning", label: t.job.morning },
                    { value: "evening", label: t.job.evening },
                ]}
                onChange={(value) => onChange("preferred_shift", value)}
                isRequired
            />

            <JobRadioGroup
                label={t.job.availability}
                layout="pills"
                value={values.availability}
                options={[
                    { value: "available", label: t.job.available },
                    { value: "unavailable", label: t.job.unavailable },
                    { value: "university_student", label: t.job.universityStudent },
                ]}
                onChange={(value) => onChange("availability", value)}
                isRequired
            />
        </JobFormSection>
    );
}