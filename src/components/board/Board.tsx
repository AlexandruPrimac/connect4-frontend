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
        <div className="grid grid-cols-7 bg-blue-600 gap-3 p-4 rounded-xl shadow-lg">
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
