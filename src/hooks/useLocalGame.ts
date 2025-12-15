import { useState, useCallback } from "react";
import type { GameState, Board, Player } from "../types/game";
import { createEmptyBoard } from "../utils/createEmptyBoard";
import { useTimer } from "./useTimer";

export function useLocalGame() {
    const [board, setBoard] = useState<Board>(createEmptyBoard());
    const [currentPlayer, setCurrentPlayer] = useState<1 | 2>(1);
    const [winner, setWinner] = useState<1 | 2 | null>(null);
    const [isDraw, setIsDraw] = useState(false);
    const { elapsedSeconds, stopTimer, resetTimer } = useTimer(true, 'demo-game');

    const checkWinner = useCallback((board: Board, row: number, col: number, player: Player): boolean => {
        const directions = [
            [1, 0],  // horizontal
            [0, 1],  // vertical
            [1, 1],  // diagonal down-right
            [1, -1]  // diagonal down-left
        ];

        for (const [dr, dc] of directions) {
            let count = 1;

            // Check in positive direction
            for (let i = 1; i < 4; i++) {
                const nr = row + dr * i;
                const nc = col + dc * i;
                if (nr < 0 || nr >= 6 || nc < 0 || nc >= 7) break;
                if (board[nr][nc] === player) count++;
                else break;
            }

            // Check in negative direction
            for (let i = 1; i < 4; i++) {
                const nr = row - dr * i;
                const nc = col - dc * i;
                if (nr < 0 || nr >= 6 || nc < 0 || nc >= 7) break;
                if (board[nr][nc] === player) count++;
                else break;
            }

            if (count >= 4) return true;
        }

        return false;
    }, []);

    const checkDraw = useCallback((board: Board): boolean => {
        return board[0].every(cell => cell !== 0);
    }, []);

    const makeMove = useCallback((column: number) => {
        if (winner || isDraw) return;

        const newBoard = board.map(row => [...row]);

        // Find the lowest empty row in the column
        for (let row = 5; row >= 0; row--) {
            if (newBoard[row][column] === 0) {
                newBoard[row][column] = currentPlayer;
                setBoard(newBoard);

                // Check for winner
                if (checkWinner(newBoard, row, column, currentPlayer)) {
                    setWinner(currentPlayer);
                    stopTimer();
                    return;
                }

                // Check for draw
                if (checkDraw(newBoard)) {
                    setIsDraw(true);
                    stopTimer();
                    return;
                }

                // Switch player
                setCurrentPlayer(curr => (curr === 1 ? 2 : 1));
                return;
            }
        }
    }, [board, currentPlayer, winner, isDraw, checkWinner, checkDraw, stopTimer]);

    const reset = useCallback(() => {
        setBoard(createEmptyBoard());
        setWinner(null);
        setIsDraw(false);
        setCurrentPlayer(1);
        resetTimer();
    }, [resetTimer]);

    const getStatusText = useCallback(() => {
        if (winner) {
            return `Player ${winner} (${winner === 1 ? 'Red' : 'Yellow'}) Wins!`;
        }
        if (isDraw) {
            return "It's a Draw!";
        }
        return `Player ${currentPlayer}'s Turn (${currentPlayer === 1 ? 'Red' : 'Yellow'})`;
    }, [winner, isDraw, currentPlayer]);

    const getValidMoves = useCallback(() => {
        return board[0].map((cell, index) => cell === 0 ? index : -1).filter(i => i !== -1);
    }, [board]);

    // Create a GameState-like object for compatibility
    const gameState: GameState = {
        game_id: 'demo-game',
        board,
        current_player: currentPlayer,
        winner,
        is_draw: isDraw,
        status: getStatusText(),
        player_1: { id: 'demo-player-1', name: 'Player 1', discriminator: '0001', pfpUrl: '' },
        player_2: { id: 'demo-player-2', name: 'Player 2', discriminator: '0002', pfpUrl: '' },
        valid_moves: getValidMoves()
    };

    return {
        gameState,
        makeMove,
        reset,
        isGameOver: winner !== null || isDraw,
        elapsedSeconds
    };
}
