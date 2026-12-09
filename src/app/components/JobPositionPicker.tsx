"use client";

import type { JobPosition } from "@/type/job";
import JobField from "./JobField";
import JobPositionIcon from "./JobPositionIcon";

type JobPositionPickerProps = {
    label: string;
    hint?: string;
    positions: JobPosition[];
    selectedIds: string[];
    maxSelected: number;
    onToggle: (positionId: string) => void;
    getName: (position: JobPosition) => string;
};

export default function JobPositionPicker({
    label,
    hint,
    positions,
    selectedIds,
    maxSelected,
    onToggle,
    getName,
}: JobPositionPickerProps) {
    return (
        <JobField label={label} isRequired>
            {hint && <span className="job-hint">{hint}</span>}

            <div className="job-positions">
                {positions.map((position) => {
                    const isSelected = selectedIds.includes(position.id);
                    const isDisabled = !isSelected && selectedIds.length >= maxSelected;

                    return (
                        <button
                            type="button"
                            key={position.id}
                            className={
                                isSelected ? "job-position job-position-selected" : "job-position"
                            }
                            aria-pressed={isSelected}
                            disabled={isDisabled}
                            onClick={() => onToggle(position.id)}
                        >
                           
                            <span>{getName(position)}</span>
                        </button>
                    );
                })}
            </div>
        </JobField>
    );
}