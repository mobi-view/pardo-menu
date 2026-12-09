import JobApplication from "../components/JobApplication";
import { getJobPositions } from "@/lib/menuData";

export default async function JoinPage() {
    const positions = await getJobPositions();

    return <JobApplication positions={positions} />;
}