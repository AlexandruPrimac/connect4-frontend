import { apiGet, apiPost } from "./api";
import type { GameState } from "../types/game";

export interface PlayerData {
    playerId: string;
    playerUrl: string;
    playerName: string;
    discriminator: string;
    pfpUrl: string;
}

export interface CreateGameRequest {
    players: PlayerData[];
}

interface ApiPlayer {
    playerId: string;
    playerName: string;
    side: string;
    playerType: string;
    discriminator: string;
    pfpUrl: string;
    wins: number;
    gamesPlayed: number;
}

interface ApiLastMove {
    row: number;
    col: number;
}

interface ApiWinningPosition {
    row: number;
    col: number;
}

interface ApiGameResponse {
    game_id: string;
    board: number[][];
    current_player: 1 | 2;
    winner: 1 | 2 | null;
    is_draw: boolean;
    last_move: ApiLastMove | null;
    winning_positions?: ApiWinningPosition[] | null;
    valid_moves: number[];
    move_count: number;
    players?: ApiPlayer[];
}


function transformGameResponse(game: ApiGameResponse): GameState {
    const player1Data = game.players?.find(p => p.side === "1");
    const player2Data = game.players?.find(p => p.side === "2");

    return {
        game_id: game.game_id,
        board: game.board as (0 | 1 | 2)[][],
        current_player: game.current_player,
        winner: game.winner,
        is_draw: game.is_draw,
        valid_moves: game.valid_moves,
        status: game.winner
            ? `Player ${game.winner} wins!`
            : game.is_draw
                ? "It's a draw!"
                : `Player ${game.current_player}'s turn`,

        lastMove: game.last_move
            ? { row: game.last_move.row, col: game.last_move.col }
            : null,

        winningPositions: game.winning_positions
            ? game.winning_positions.map(pos => ({
                row: pos.row,
                col: pos.col,
            }))
            : null,

        player_1: player1Data
            ? {
                id: player1Data.playerId,
                name: player1Data.playerName,
                discriminator: player1Data.discriminator,
                pfpUrl: player1Data.pfpUrl,
            }
            : {
                id: "player-1",
                name: "Player 1",
                discriminator: "0000",
                pfpUrl: "",
            },
        player_2: player2Data
            ? {
                id: player2Data.playerId,
                name: player2Data.playerName,
                discriminator: player2Data.discriminator,
                pfpUrl: player2Data.pfpUrl,
            }
            : {
                id: "player-2",
                name: "Player 2",
                discriminator: "0000",
                pfpUrl: "",
            },
    };
}

export const gameService = {
    async fetchGameState(gameId: string): Promise<GameState> {
        if (!gameId) {
            throw new Error("No game ID provided");
        }
        const game = await apiGet<ApiGameResponse>(`/games/${gameId}`);
        return transformGameResponse(game);
    },

    async makeMove(gameId: string, column: number): Promise<GameState> {
        if (!gameId) {
            throw new Error("No game ID provided");
        }
        const game = await apiPost<ApiGameResponse>(`/games/${gameId}/move`, { column });
        return transformGameResponse(game);
    },

    async createGame(request: CreateGameRequest): Promise<GameState> {
        const game = await apiPost<ApiGameResponse>("/games", request);
        return transformGameResponse(game);
    }
};
