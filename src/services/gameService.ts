import { apiGet, apiPost } from "./api";
import type { GameState } from "../types/game";

export interface CreateGameRequest {
    session_id?: string;
    player_1_id: string;
    player_2_id: string;
    player_1_name: string;
    player_2_name: string;
    platform_game_id?: string;
}

interface ApiGameResponse {
    game_id: string;
    board: number[][];
    current_player: 1 | 2;
    winner: 1 | 2 | null;
    is_draw: boolean;
    last_move: number | null;
    valid_moves: number[];
    move_count: number;
}

// Transform API response to GameState
function transformGameResponse(game: ApiGameResponse): GameState {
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
        player_1: {
            id: "player-1",
            name: "Player 1"
        },
        player_2: {
            id: "player-2",
            name: "Player 2"
        }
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
