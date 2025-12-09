import { useState } from "react";
import Cell from "./Cell";
import type { Player, LastMove } from "../../types/game";

interface ColumnProps {
    column: Player[];
    columnIndex: number;
    lastMove: LastMove | null;
    currentPlayer: 1 | 2;
    onClick: () => void;
}

export default function Column({
                                   column,
                                   columnIndex,
                                   lastMove,
                                   currentPlayer,
                                   onClick,
                               }: ColumnProps) {
    const [hoverRowIndex, setHoverRowIndex] = useState<number | null>(null);
    const numRows = column.length;

    const handleMouseEnter = () => {
        // find lowest empty cell from bottom
        for (let i = numRows - 1; i >= 0; i--) {
            if (column[i] === 0) {
                setHoverRowIndex(i);
                return;
            }
        }
        setHoverRowIndex(null); // column full
    };

    const handleMouseLeave = () => {
        setHoverRowIndex(null);
    };

    return (
        <div
            className="flex flex-col gap-3 cursor-pointer hover:bg-blue-600/30 rounded-lg p-1 transition-all duration-200 active:scale-95"
            onClick={onClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {column.map((player, rowIndexFromTop) => {
                const uiRowForLastMove =
                    lastMove && (numRows - 1 - lastMove.row);

                const isLastMove =
                    lastMove !== null &&
                    lastMove.col === columnIndex &&
                    uiRowForLastMove === rowIndexFromTop;

                const previewValue: Player | null =
                    hoverRowIndex === rowIndexFromTop && player === 0
                        ? currentPlayer
                        : null;

                return (
                    <Cell
                        key={rowIndexFromTop}
                        value={player}
                        isLastMove={isLastMove}
                        previewValue={previewValue}
                    />
                );
            })}
        </div>
    );
}
