"use client";

import "../style/Menu.css";
import "../style/Job.css";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { FaArrowLeft, FaPaperPlane, FaPeopleGroup } from "react-icons/fa6";
import { useLanguage } from "../lib/LanguageContext";
import {
    submitJobApplication,
    validateJobApplication,
    type JobErrorKey,
} from "../lib/jobApplication";
import type {
    ContactDetailsValues,
    EducationValues,
    JobDetailsValues,
    JobPosition,
    PersonalDetailsValues,
} from "@/type/job";
import Header from "./Header";
import PersonalDetailsSection from "./PersonalDetailsSection";
import ContactDetailsSection from "./ContactDetailsSection";
import JobDetailsSection from "./JobDetailsSection";
import EducationSection from "./EducationSection";
import JobSuccess from "./JobSuccess";
import PatternFooter from "./PatternFooter";

const emptyPersonalDetails: PersonalDetailsValues = {
    full_name: "",
    gender: "",
    marital_status: "",
    address: "",
    birth_date: "",
    document_type: "",
    family_town: "",
};

const emptyContactDetails: ContactDetailsValues = {
    phone: "",
    email: "",
    relative_name: "",
    relative_phone: "",
};

const emptyJobDetails: JobDetailsValues = {
    position_ids: [],
    expected_salary: "",
    experience: "",
    current_workplace: "",
    preferred_shift: "",
    availability: "",
};

const emptyEducation: EducationValues = {
    academic_level: "",
    major: "",
    knows_english: "",
};

type JobApplicationProps = {
    positions: JobPosition[];
};

export default function JobApplication({ positions }: JobApplicationProps) {
    const { lang, t } = useLanguage();
    const [personalDetails, setPersonalDetails] =
        useState<PersonalDetailsValues>(emptyPersonalDetails);
    const [contactDetails, setContactDetails] =
        useState<ContactDetailsValues>(emptyContactDetails);
    const [jobDetails, setJobDetails] = useState<JobDetailsValues>(emptyJobDetails);
    const [education, setEducation] = useState<EducationValues>(emptyEducation);
    const [errorKey, setErrorKey] = useState<JobErrorKey | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const updatePersonalDetail = <Key extends keyof PersonalDetailsValues>(
        key: Key,
        value: PersonalDetailsValues[Key]
    ) => {
        setPersonalDetails((previous) => ({ ...previous, [key]: value }));
    };

    const updateContactDetail = <Key extends keyof ContactDetailsValues>(
        key: Key,
        value: ContactDetailsValues[Key]
    ) => {
        setContactDetails((previous) => ({ ...previous, [key]: value }));
    };

    const updateJobDetail = <Key extends keyof JobDetailsValues>(
        key: Key,
        value: JobDetailsValues[Key]
    ) => {
        setJobDetails((previous) => ({ ...previous, [key]: value }));
    };

    const updateEducation = <Key extends keyof EducationValues>(
        key: Key,
        value: EducationValues[Key]
    ) => {
        setEducation((previous) => ({ ...previous, [key]: value }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isSubmitting) return;

        setErrorKey(null);

        const values = {
            personal: personalDetails,
            contact: contactDetails,
            job: jobDetails,
            education,
        };

        const validationError = validateJobApplication(values);

        if (validationError) {
            setErrorKey(validationError);
            return;
        }

        setIsSubmitting(true);
        const submitError = await submitJobApplication(values);
        setIsSubmitting(false);

        if (submitError) {
            setErrorKey(submitError);
            return;
        }

        setIsSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="page" lang={lang} dir={"rtl"}>
            <Header />

            <main className="job-main">
                <Link href="/" className="job-back">
                    <FaArrowLeft aria-hidden="true" />
                    <span>{t.job.backHome}</span>
                </Link>

                <div className="job-title-row">
                    <h1 className="job-title">{t.job.title}</h1>
                </div>

                {isSubmitted ? (
                    <JobSuccess
                        title={t.job.successTitle}
                        text={t.job.successText}
                        backLabel={t.job.backHome}
                    />
                ) : (
                    <form className="job-form" onSubmit={handleSubmit}>
                        <PersonalDetailsSection
                            values={personalDetails}
                            onChange={updatePersonalDetail}
                        />

                        <ContactDetailsSection
                            values={contactDetails}
                            onChange={updateContactDetail}
                        />

                        <JobDetailsSection
                            positions={positions}
                            values={jobDetails}
                            onChange={updateJobDetail}
                        />

                        <EducationSection values={education} onChange={updateEducation} />

                        {errorKey && (
                            <p className="job-error" role="alert">
                                {t.job.errors[errorKey]}
                            </p>
                        )}

                        <button type="submit" className="job-submit" disabled={isSubmitting}>
                            <span>{isSubmitting ? t.job.submitting : t.job.submit}</span>
                            <FaPaperPlane aria-hidden="true" />
                        </button>
                    </form>
                )}
            </main>

            <PatternFooter />
        </div>
    );
}