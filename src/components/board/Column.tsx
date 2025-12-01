import Cell from "./Cell";
import type {Player} from "../../types/game";

export default function Column({
                                   column,
                                   onClick
                               }: {
    column: Player[];
    onClick: () => void;
}) {
    return (
        <div
            className="flex flex-col gap-2 cursor-pointer active:scale-95"
            onClick={onClick}
        >
            {column.map((player, i) => (
                <Cell key={i} value={player} />
            ))}
        </div>
    );
}
