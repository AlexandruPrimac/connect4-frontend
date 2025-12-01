export default function Cell({ value }: { value: number }) {
    const colorClasses =
        value === 1
            ? "bg-gradient-to-br from-red-400 to-red-600 shadow-lg shadow-red-500/50"
            : value === 2
            ? "bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-lg shadow-yellow-500/50"
            : "bg-gray-700 shadow-inner";

    return (
        <div className={`w-16 h-16 rounded-full ${colorClasses} transition-all duration-300`} />
    );
}
