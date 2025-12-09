import { useEffect, useRef, useState } from "react";
import type { Player } from "../../types/game";

interface CellProps {
    value: Player;
    isLastMove?: boolean;
    isWinningCell?: boolean;
    previewValue?: Player | null;
}

export default function Cell({
                                 value,
                                 isLastMove,
                                 isWinningCell,
                                 previewValue,
                             }: CellProps) {
    const [isDropping, setIsDropping] = useState(false);
    const previousValue = useRef(value);

    useEffect(() => {
        if (previousValue.current === 0 && value !== 0) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsDropping(true);
            const timeout = setTimeout(() => setIsDropping(false), 300);
            previousValue.current = value;
            return () => clearTimeout(timeout);
        }

        previousValue.current = value;
    }, [value]);

    // @ts-ignore
    const isPreview = value === 0 && previewValue && previewValue !== 0;

    let colorClasses: string;

    if (value === 1) {
        colorClasses =
            "bg-gradient-to-br from-red-400 to-red-600 shadow-lg shadow-red-500/50";
    } else if (value === 2) {
        colorClasses =
            "bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-lg shadow-yellow-500/50";
    } else if (isPreview && previewValue === 1) {
        colorClasses =
            "bg-gradient-to-br from-red-400 to-red-600 opacity-40 shadow-lg shadow-red-500/30";
    } else if (isPreview && previewValue === 2) {
        colorClasses =
            "bg-gradient-to-br from-yellow-300 to-yellow-500 opacity-40 shadow-lg shadow-yellow-500/30";
    } else {
        colorClasses = "bg-gray-700 shadow-inner";
    }

    let ringClasses = "";
    if (isWinningCell) {
        ringClasses = "ring-4 ring-emerald-400 animate-pulse";
    } else if (isLastMove) {
        ringClasses = "ring-4 ring-white/80";
    }

    return (
        <div
            className={`w-16 h-16 rounded-full transition-all duration-300
                ${colorClasses}
                ${isDropping ? "coin-drop" : ""}
                ${ringClasses}
            `}
        />
    );
}
