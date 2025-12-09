export interface SessionConfig {
    gameId: string | null;
    myPlayerNumber: string | null;
}

export function parseSessionFromUrl(): SessionConfig {
    const pathParts = window.location.pathname.split('/').filter(Boolean);

    console.log('Parsing URL:', window.location.href);
    console.log('Path parts:', pathParts);

    // Parse path: /game/{gameId}/{playerNumber}
    let gameId: string | null = null;
    let myPlayerNumber: string | null = null;

    if (pathParts[0] === 'game' && pathParts.length >= 3) {
        gameId = pathParts[1];
        myPlayerNumber = pathParts[2];
    }

    console.log('Parsed gameId:', gameId);
    console.log('Parsed playerNumber:', myPlayerNumber);

    return {
        gameId,
        myPlayerNumber
    };
}

export function getPlayerColor(playerNumber: string | null): string {
    return playerNumber === '1' ? 'Red' : 'Yellow';
}

export function generateGameLink(gameId: string, playerNumber: number = 2): string {
    const baseUrl = window.location.origin;
    return `${baseUrl}/game/${gameId}/${playerNumber}`;
}
