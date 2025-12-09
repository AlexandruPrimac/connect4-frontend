import Column from "./Column";
import type {
    Player,
    Board as BoardType,
    LastMove,
    WinningPosition,
} from "../../types/game";

interface BoardProps {
    board: BoardType;
    lastMove: LastMove | null;
    currentPlayer: 1 | 2;
    winningPositions: WinningPosition[] | null;
    onColumnClick: (col: number) => void;
}

export default function Board({
                                  board,
                                  lastMove,
                                  currentPlayer,
                                  winningPositions,
                                  onColumnClick,
                              }: BoardProps) {
    return (
        <div className="grid grid-cols-7 bg-gradient-to-b from-blue-700 to-blue-800 gap-4 p-6 rounded-2xl shadow-2xl border-4 border-blue-900">
            {board[0].map((_, colIndex) => (
                <Column
                    key={colIndex}
                    column={board.map(row => row[colIndex]) as Player[]}
                    columnIndex={colIndex}
                    lastMove={lastMove}
                    winningPositions={winningPositions}
                    currentPlayer={currentPlayer}
                    onClick={() => onColumnClick(colIndex)}
                />
            ))}
        </div>
    );
}
