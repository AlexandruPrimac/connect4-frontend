export interface SessionConfig {
    gameId: string | null;
    myPlayerNumber: string | null;
    myPlayerName: string | null;
    myPlatformPlayerId: string | null;
    platformGameId: string | null;
    mySide: string | null;
    myToken: string | null;
    matchId: string | null;
}

export function parseSessionFromUrl(): SessionConfig {
    const urlParams = new URLSearchParams(window.location.search);
    const pathParts = window.location.pathname.split('/');

    // Platform parameters - matching spec format
    const myPlatformPlayerId = urlParams.get('playerId');
    const mySide = urlParams.get('side');
    const myToken = urlParams.get('token');
    const platformGameId = urlParams.get('gameId');

    // Extract matchId from path: /games/{matchId}
    const matchId = pathParts[pathParts.length - 1] || pathParts[pathParts.indexOf('games') + 1];

    // Map side to player number for internal use (P1 -> 1, P2 -> 2)
    const myPlayerNumber = mySide === 'P1' ? '1' : mySide === 'P2' ? '2' : urlParams.get('player');

    // For backward compatibility - also check old format
    const gameId = matchId || urlParams.get('sessionId') || urlParams.get('game');

    return {
        gameId,
        myPlayerNumber,
        myPlayerName: null, // Will be populated from game state
        myPlatformPlayerId,
        platformGameId,
        mySide,
        myToken,
        matchId: matchId || gameId
    };
}

export function getPlayerColor(playerNumber: string | null): string {
    return playerNumber === '1' ? 'Red' : 'Yellow';
}

export function generateGameLink(gameId: string, playerNumber: number = 2): string {
    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}?game=${gameId}&player=${playerNumber}`;
}
