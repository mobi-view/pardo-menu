import { supabase } from "../../lib/supabase";
import type {
    ContactDetailsValues,
    EducationValues,
    JobDetailsValues,
    PersonalDetailsValues,
} from "@/type/job";

export type JobErrorKey =
    | "selectPosition"
    | "fullNameWords"
    | "invalidPhone"
    | "invalidRelativePhone"
    | "invalidSalary"
    | "invalidBirthDate"
    | "duplicate"
    | "tooMany"
    | "generic";

export type JobApplicationValues = {
    personal: PersonalDetailsValues;
    contact: ContactDetailsValues;
    job: JobDetailsValues;
    education: EducationValues;
};

const minimumAge = 16;
const phonePattern = /^\+?[0-9]{9,15}$/;

const normalizePhone = (phone: string) => phone.replace(/[\s\-()]/g, "");

export function validateJobApplication(values: JobApplicationValues): JobErrorKey | null {
    const nameParts = values.personal.full_name.trim().split(/\s+/).filter(Boolean);
    if (nameParts.length < 3) return "fullNameWords";

    const latestBirthDate = new Date();
    latestBirthDate.setFullYear(latestBirthDate.getFullYear() - minimumAge);
    const birthDate = new Date(values.personal.birth_date);

    if (
        Number.isNaN(birthDate.getTime()) ||
        birthDate > latestBirthDate ||
        birthDate < new Date("1930-01-01")
    ) {
        return "invalidBirthDate";
    }

    if (!phonePattern.test(normalizePhone(values.contact.phone))) return "invalidPhone";

    if (!phonePattern.test(normalizePhone(values.contact.relative_phone))) {
        return "invalidRelativePhone";
    }

    const salary = Number(values.job.expected_salary);
    if (!Number.isFinite(salary) || salary <= 0 || salary > 100000) return "invalidSalary";

    if (values.job.position_ids.length < 1) return "selectPosition";

    return null;
}

export async function submitJobApplication(
    values: JobApplicationValues
): Promise<JobErrorKey | null> {
    const payload = {
        ...values.personal,
        ...values.contact,
        phone: normalizePhone(values.contact.phone),
        relative_phone: normalizePhone(values.contact.relative_phone),
        position_ids: values.job.position_ids,
        expected_salary: Number(values.job.expected_salary),
        experience: values.job.experience,
        current_workplace: values.job.current_workplace,
        preferred_shift: values.job.preferred_shift,
        availability: values.job.availability,
        academic_level: values.education.academic_level,
        major: values.education.major,
        knows_english: values.education.knows_english === "yes",
    };

    const { error } = await supabase.rpc("submit_job_application", { payload });

    if (!error) return null;
    console.error("submit_job_application failed:", error);
    if (error.message.includes("duplicate_application")) return "duplicate";
    if (error.message.includes("too_many_requests")) return "tooMany";
    if (error.message.includes("invalid_birth_date")) return "invalidBirthDate";
    if (error.message.includes("invalid_positions")) return "selectPosition";

    return "generic";
}