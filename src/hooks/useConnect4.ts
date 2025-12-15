import { useState, useEffect, useCallback } from "react";
import type { GameState } from "../types/game";
import { gameService, type CreateGameRequest } from "../services/gameService";
import { usePolling } from "./usePolling";
import { parseSessionFromUrl, getPlayerColor } from "../utils/sessionConfig";
import { useTimer } from "./useTimer";

export function useConnect4() {
    const [gameState, setGameState] = useState<GameState | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [sessionConfig] = useState(() => parseSessionFromUrl());
    const { elapsedSeconds, startTimer, stopTimer } = useTimer(false, sessionConfig.gameId ?? undefined);


    // Check if game is over
    const isGameOver = useCallback(() => {
        if (!gameState) return false;
        return Boolean(gameState.winner) || Boolean(gameState.is_draw) || gameState.valid_moves.length === 0;
    }, [gameState]);

    // Check if it's my turn
    const isMyTurn = useCallback(() => {
        if (!gameState || !sessionConfig.myPlayerNumber) return false;
        return parseInt(sessionConfig.myPlayerNumber) === gameState.current_player;
    }, [gameState, sessionConfig.myPlayerNumber]);

    // Get status text
    const getStatusText = useCallback(() => {
        if (!gameState) return '';

        const { status, winner, is_draw, current_player, player_1, player_2 } = gameState;

        if (winner || is_draw) {
            return status;
        }

        if (sessionConfig.myPlayerNumber) {
            if (isMyTurn()) {
                return `YOUR TURN! (${getPlayerColor(sessionConfig.myPlayerNumber)})`;
            } else {
                const currentPlayerName = current_player === 1 ? player_1.name : player_2.name;
                return `Waiting for opponent... (${currentPlayerName}'s turn)`;
            }
        }

        return status;
    }, [gameState, sessionConfig.myPlayerNumber, isMyTurn]);

    // Fetch game state
    const fetchGameState = useCallback(async () => {
        if (!sessionConfig.gameId) return;

        try {
            const state = await gameService.fetchGameState(sessionConfig.gameId);
            setGameState(prevState => {
                // Only update if state has changed
                if (prevState && JSON.stringify(prevState.board) === JSON.stringify(state.board)) {
                    return prevState;
                }
                return state;
            });
            setError(null);
        } catch (err) {
            console.error('Failed to fetch game state:', err);
            // Don't set error on polling failures to avoid UI flicker
        }
    }, [sessionConfig.gameId]);

    // Make a move
    const makeMove = useCallback(async (column: number) => {
        if (!sessionConfig.gameId) {
            setError('No game ID');
            return;
        }

        if (!isMyTurn()) {
            setError("It's not your turn!");
            return;
        }

        try {
            const state = await gameService.makeMove(sessionConfig.gameId, column);
            setGameState(state);
            setError(null);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to make move';
            setError(errorMessage);
            throw err;
        }
    }, [sessionConfig.gameId, isMyTurn]);

    // Create a new game
    const createGame = useCallback(async (player1Name: string) => {
        try {
            const request: CreateGameRequest = {
                players: [
                    {
                        playerId: `player-${Date.now()}-1`,
                        playerUrl: window.location.origin + `/game/`,
                        playerName: player1Name || 'Player 1',
                        discriminator: '0001',
                        pfpUrl: ''
                    }
                ]
            };

            const state = await gameService.createGame(request);
            setGameState(state);
            setError(null);

            // Redirect to the game with player 1 assignment
            window.location.href = `/game/${state.game_id}/1`;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to create game';
            setError(errorMessage);
            throw err;
        }
    }, []);


    // Initialize game on mount
    useEffect(() => {
        const initializeGame = async () => {
            if (!sessionConfig.gameId) {
                setLoading(false);
                return;
            }

            try {
                await fetchGameState();
                startTimer();
                setLoading(false);
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (err) {
                setError('Game not found');
                setLoading(false);
            }
        };

        initializeGame();
    }, [sessionConfig.gameId, fetchGameState, startTimer]);

    // Setup polling for game updates
    const { stopPolling } = usePolling(fetchGameState, {
        enabled: !loading && !!sessionConfig.gameId && !isGameOver(),
        interval: 2000
    });

    // Stop polling when game is over
    useEffect(() => {
        if (isGameOver()) {
            stopPolling();
            stopTimer();
        }
    }, [isGameOver, stopPolling, stopTimer]);

    return {
        gameState,
        error,
        loading,
        sessionConfig,
        isMyTurn: isMyTurn(),
        isGameOver: isGameOver(),
        statusText: getStatusText(),
        makeMove,
        createGame,
        elapsedSeconds
    };
}
