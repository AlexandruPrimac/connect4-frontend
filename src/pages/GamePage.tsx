import Board from "../components/board/Board";
import { useConnect4 } from "../hooks/useConnect4";
import { useLocalGame } from "../hooks/useLocalGame";
import { useState, useMemo } from "react";
import { generateGameLink } from "../utils/sessionConfig";

export default function GamePage() {
    // Check if demo mode is enabled via URL parameter
    const isDemoMode = useMemo(() => {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('demo') === 'true';
    }, []);

    // Use local game for demo mode, otherwise use backend
    const localGame = useLocalGame();
    const backendGame = useConnect4();

    // Select the appropriate game hook based on mode
    const {
        gameState,
        error,
        loading,
        sessionConfig,
        isMyTurn,
        statusText,
        makeMove,
        createGame
    } = isDemoMode
        ? {
            gameState: localGame.gameState,
            error: null,
            loading: false,
            sessionConfig: { gameId: 'demo', myPlayerNumber: null, myPlayerName: null, myPlatformPlayerId: null, platformGameId: null, mySide: null, myToken: null, matchId: null },
            isMyTurn: true,
            statusText: localGame.gameState.status,
            makeMove: async (col: number) => localGame.makeMove(col),
            createGame: async () => {}
        }
        : backendGame;

    const [showCreateForm, setShowCreateForm] = useState(false);
    const [player1Name, setPlayer1Name] = useState("");
    const [player2Name, setPlayer2Name] = useState("");
    const [copySuccess, setCopySuccess] = useState(false);

    const handleColumnClick = async (col: number) => {
        if (!isMyTurn) return;

        try {
            await makeMove(col);
        } catch (err) {
            console.error('Failed to make move:', err);
        }
    };

    const handleCreateGame = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createGame(player1Name, player2Name);
        } catch (err) {
            console.error('Failed to create game:', err);
        }
    };

    const handleCopyLink = async () => {
        if (!sessionConfig.gameId) return;

        const gameUrl = generateGameLink(sessionConfig.gameId, 2);

        try {
            await navigator.clipboard.writeText(gameUrl);
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        } catch (err) {
            console.error('Failed to copy link:', err);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="text-xl">Loading game...</div>
            </div>
        );
    }

    // Show create game form if no game ID in URL
    if (!sessionConfig.gameId) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
                    <h2 className="text-3xl font-bold mb-6 text-center">Create New Game</h2>

                    {!showCreateForm ? (
                        <button
                            onClick={() => setShowCreateForm(true)}
                            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                        >
                            Create Game
                        </button>
                    ) : (
                        <form onSubmit={handleCreateGame} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Player 1 Name</label>
                                <input
                                    type="text"
                                    value={player1Name}
                                    onChange={(e) => setPlayer1Name(e.target.value)}
                                    placeholder="Player 1"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Player 2 Name</label>
                                <input
                                    type="text"
                                    value={player2Name}
                                    onChange={(e) => setPlayer2Name(e.target.value)}
                                    placeholder="Player 2"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                            >
                                Start Game
                            </button>
                        </form>
                    )}
                </div>
            </div>
        );
    }

    // Show error if game failed to load
    if (error && !gameState) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg">
                    <p className="font-bold">Error</p>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    if (!gameState) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="text-xl">No game found</div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center mt-10">
            {isDemoMode && (
                <div className="mb-4 bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded-lg">
                    <p className="font-semibold">Demo Mode - Play locally to test the game!</p>
                </div>
            )}

            <div className="mb-4 text-center">
                <h2 className="text-3xl font-bold mb-2">{statusText}</h2>
                <div className="text-sm text-gray-600">
                    {!isDemoMode && <p>Game ID: {sessionConfig.gameId}</p>}
                    {sessionConfig.myPlayerNumber && (
                        <p>You are Player {sessionConfig.myPlayerNumber}</p>
                    )}
                </div>
            </div>

            {error && (
                <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}

            <Board board={gameState.board} onColumnClick={handleColumnClick} />

            <div className="mt-6 flex gap-4">
                {isDemoMode ? (
                    <button
                        onClick={localGame.reset}
                        className="px-5 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-800 font-semibold"
                    >
                        Reset Game
                    </button>
                ) : (
                    sessionConfig.myPlayerNumber === '1' && !gameState.winner && !gameState.is_draw && (
                        <button
                            onClick={handleCopyLink}
                            className="px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                        >
                            {copySuccess ? 'Link Copied!' : 'Copy Link for Player 2'}
                        </button>
                    )
                )}
            </div>

            <div className="mt-4 text-center text-sm text-gray-500">
                <p>{gameState.player_1.name} (Red) vs {gameState.player_2.name} (Yellow)</p>
            </div>
        </div>
    );
}
