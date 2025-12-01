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

export const gameService = {
    async fetchGameState(gameId: string): Promise<GameState> {
        if (!gameId) {
            throw new Error("No game ID provided");
        }
        return apiGet<GameState>(`/games/${gameId}`);
    },

    async makeMove(gameId: string, column: number): Promise<GameState> {
        if (!gameId) {
            throw new Error("No game ID provided");
        }
        return apiPost<GameState>(`/games/${gameId}/move`, { column });
    },

    async createGame(request: CreateGameRequest): Promise<GameState> {
        return apiPost<GameState>("/games", request);
    }
};
