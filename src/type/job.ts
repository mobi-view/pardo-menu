export type Gender = "male" | "female";

export type MaritalStatus = "single" | "married";

export type DocumentType = "palestinian_id" | "blue_id";

export type Shift = "morning" | "evening";

export type Availability = "available" | "unavailable" | "university_student";

export type PersonalDetailsValues = {
    full_name: string;
    gender: Gender | "";
    marital_status: MaritalStatus | "";
    address: string;
    birth_date: string;
    document_type: DocumentType | "";
    family_town: string;
};

export type ContactDetailsValues = {
    phone: string;
    email: string;
    relative_name: string;
    relative_phone: string;
};

export type JobDetailsValues = {
    position_ids: string[];
    expected_salary: string;
    experience: string;
    current_workplace: string;
    preferred_shift: Shift | "";
    availability: Availability | "";
};

export type EducationValues = {
    academic_level: string;
    major: string;
    knows_english: "yes" | "no" | "";
};

export type JobPosition = {
    id: string;
    code: string;
    name_ar: string;
    name_en: string | null;
    sort_order: number;
};