interface GameTimerProps {
    elapsedSeconds: number;
    isGameOver?: boolean;
}

export default function GameTimer({ elapsedSeconds, isGameOver = false }: GameTimerProps) {
    const formatTime = (seconds: number): string => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        if (hrs > 0) {
            return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="text-center mb-6">
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg ${
                isGameOver
                    ? 'bg-gray-700 border border-gray-600'
                    : 'bg-gray-800 border border-gray-700'
            }`}>
                <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
                <span className="text-xl font-mono font-semibold text-white">
                    {formatTime(elapsedSeconds)}
                </span>
                {isGameOver && (
                    <span className="text-sm text-gray-400 ml-2">
                        (Final Time)
                    </span>
                )}
            </div>
        </div>
    );
}
