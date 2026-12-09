import Link from "next/link";
import { FaCircleCheck } from "react-icons/fa6";

type JobSuccessProps = {
    title: string;
    text: string;
    backLabel: string;
};

export default function JobSuccess({ title, text, backLabel }: JobSuccessProps) {
    return (
        <section className="job-card job-success" role="status">
            <FaCircleCheck aria-hidden="true" />
            <h2 className="job-success-title">{title}</h2>
            <p className="job-success-text">{text}</p>
            <Link href="/" className="job-submit">
                {backLabel}
            </Link>
        </section>
    );
}