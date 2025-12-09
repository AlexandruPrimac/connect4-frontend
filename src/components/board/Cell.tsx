import { useEffect, useRef, useState } from "react";

export default function Cell({
                                 value,
                                 isLastMove
                             }: {
    value: number;
    isLastMove?: boolean;
}) {
    const [isDropping, setIsDropping] = useState(false);
    const previousValue = useRef(value);

    useEffect(() => {
        // Trigger falling animation when a new piece appears (0 → 1 or 2)
        if (previousValue.current === 0 && value !== 0) {
            setIsDropping(true);

            const timeout = setTimeout(() => {
                setIsDropping(false);
            }, 300); // match CSS animation duration

            previousValue.current = value;
            return () => clearTimeout(timeout);
        }

        previousValue.current = value;
    }, [value]);

    const colorClasses =
        value === 1
            ? "bg-gradient-to-br from-red-400 to-red-600 shadow-lg shadow-red-500/50"
            : value === 2
                ? "bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-lg shadow-yellow-500/50"
                : "bg-gray-700 shadow-inner";

    return (
        <div
            className={`w-16 h-16 rounded-full ${colorClasses} transition-all duration-300
                ${isDropping ? "coin-drop" : ""}
                ${isLastMove ? "ring-4 ring-white/80" : ""}
            `}
        />
    );
}
