import type {Board} from "../types/game";

export const createEmptyBoard = (): Board =>
    Array.from({ length: 6 }, () => Array(7).fill(0));
