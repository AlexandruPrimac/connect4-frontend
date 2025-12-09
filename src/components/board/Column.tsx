import Cell from "./Cell";
import type { Player } from "../../types/game";

type LastMove = { row: number; col: number } | null;

export default function Column({
                                   column,
                                   columnIndex,
                                   lastMove,
                                   onClick
                               }: {
    column: Player[];
    columnIndex: number;
    lastMove?: LastMove;
    onClick: () => void;
}) {
    const numRows = column.length;

    return (
        <div
            className="flex flex-col gap-3 cursor-pointer hover:bg-blue-600/30 rounded-lg p-1 transition-all duration-200 active:scale-95"
            onClick={onClick}
        >
            {column.map((player, rowIndexFromTop) => {
                const backendRowIndex = numRows - 1 - rowIndexFromTop;

                const isLastMove =
                    lastMove != null &&
                    lastMove.col === columnIndex &&
                    lastMove.row === backendRowIndex;

                return (
                    <Cell
                        key={rowIndexFromTop}
                        value={player}
                        isLastMove={isLastMove}
                    />
                );
            })}
        </div>
    );
}
