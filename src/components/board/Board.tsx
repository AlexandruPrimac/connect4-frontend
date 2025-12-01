import Column from "./Column";
import type {Player} from "../../types/game";

export default function Board({
                                  board,
                                  onColumnClick
                              }: {
    board: Player[][];
    onColumnClick: (col: number) => void;
}) {
    return (
        <div className="grid grid-cols-7 bg-gradient-to-b from-blue-700 to-blue-800 gap-4 p-6 rounded-2xl shadow-2xl border-4 border-blue-900">
            {board[0].map((_, colIndex) => (
                <Column
                    key={colIndex}
                    column={board.map(row => row[colIndex])}
                    onClick={() => onColumnClick(colIndex)}
                />
            ))}
        </div>
    );
}
