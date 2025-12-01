export default function Cell({ value }: { value: number }) {
    const color =
        value === 1 ? "bg-red-500"
            : value === 2 ? "bg-yellow-400"
                : "bg-gray-300";

    return (
        <div className={`w-14 h-14 rounded-full ${color} shadow-md`} />
    );
}
