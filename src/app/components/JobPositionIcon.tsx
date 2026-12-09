import type { IconType } from "react-icons";
import {
    FaBellConcierge,
    FaBriefcase,
    FaBroom,
    FaCalculator,
    FaCashRegister,
    FaChair,
    FaKitchenSet,
    FaMartiniGlassCitrus,
    FaUserTie,
} from "react-icons/fa6";

const ShishaIcon: IconType = (props) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="1em"
        height="1em"
        {...props}
    >
        <path d="M10 3h4M12 3v3M9 6h6l-1 3h-4zM12 9v5M8 14h8l1 5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM15 11c3 0 5 1 5 4" />
    </svg>
);

const iconByCode: Record<string, IconType> = {
    bar: FaMartiniGlassCitrus,
    service: FaBellConcierge,
    shisha: ShishaIcon,
    dining: FaChair,
    cashier: FaCashRegister,
    kitchen: FaKitchenSet,
    accounting: FaCalculator,
    cleaning: FaBroom,
    reception: FaUserTie,
};

type JobPositionIconProps = {
    code: string;
};

export default function JobPositionIcon({ code }: JobPositionIconProps) {
    const Icon = iconByCode[code] ?? FaBriefcase;

    return <Icon aria-hidden="true" />;
}