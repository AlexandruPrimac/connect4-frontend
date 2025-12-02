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
    const pathParts = window.location.pathname.split('/').filter(Boolean);

    console.log('Parsing URL:', window.location.href);
    console.log('Path parts:', pathParts);

    // Platform parameters - matching spec format
    const myPlatformPlayerId = urlParams.get('playerId');
    const mySide = urlParams.get('side');
    const myToken = urlParams.get('token');
    const platformGameId = urlParams.get('gameId');

    // Parse path: /game/{gameId}/{playerNumber}
    let gameId: string | null = null;
    let myPlayerNumber: string | null = null;

    if (pathParts[0] === 'game' && pathParts.length >= 3) {
        gameId = pathParts[1];
        myPlayerNumber = pathParts[2];
    }

    // Map side to player number for internal use (P1 -> 1, P2 -> 2)
    if (!myPlayerNumber) {
        myPlayerNumber = mySide === 'P1' ? '1' : mySide === 'P2' ? '2' : urlParams.get('player');
    }

    // For backward compatibility - also check old format
    if (!gameId) {
        gameId = urlParams.get('sessionId') || urlParams.get('game');
    }

    console.log('Parsed gameId:', gameId);
    console.log('Parsed playerNumber:', myPlayerNumber);

    return {
        gameId,
        myPlayerNumber,
        myPlayerName: null,
        myPlatformPlayerId,
        platformGameId,
        mySide,
        myToken,
        matchId: gameId
    };
}

export function getPlayerColor(playerNumber: string | null): string {
    return playerNumber === '1' ? 'Red' : 'Yellow';
}

export function generateGameLink(gameId: string, playerNumber: number = 2): string {
    const baseUrl = window.location.origin;
    return `${baseUrl}/game/${gameId}/${playerNumber}`;
}
