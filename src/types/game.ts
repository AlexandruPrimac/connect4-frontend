export type Player = 0 | 1 | 2;

export type Board = Player[][];

export interface PlayerInfo {
    id: string;
    name: string;
    discriminator: string;
    pfpUrl: string;
}

export interface LastMove {
    row: number;
    col: number;
}

export interface WinningPosition {
    row: number;
    col: number;
}

export interface GameState {
    game_id: string;
    board: Board;
    current_player: 1 | 2;
    winner: 1 | 2 | null;
    is_draw: boolean;
    status: string;
    player_1: PlayerInfo;
    player_2: PlayerInfo;
    valid_moves: number[];
    platform_game_id?: string;
    lastMove: LastMove | null;
    winningPositions?: WinningPosition[] | null;   // 👈 NEW
}
