import Board from "../components/board/Board";
import PlayerProfile from "../components/PlayerProfile";
import GameTimer from "../components/GameTimer";
import { useConnect4 } from "../hooks/useConnect4";
import { useLocalGame } from "../hooks/useLocalGame";
import { useState, useMemo } from "react";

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
        createGame,
        elapsedSeconds
    } = isDemoMode
        ? {
            gameState: localGame.gameState,
            error: null,
            loading: false,
            sessionConfig: { gameId: 'demo', myPlayerNumber: null },
            isMyTurn: true,
            statusText: localGame.gameState.status,
            makeMove: async (col: number) => localGame.makeMove(col),
            createGame: async (_player1Name: string, _player2Name: string) => {},
            elapsedSeconds: localGame.elapsedSeconds
        }
        : backendGame;

    const [showCreateForm, setShowCreateForm] = useState(false);
    const [player1Name, setPlayer1Name] = useState("");
    const [player2Name, setPlayer2Name] = useState("");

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

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
                <div className="text-xl text-white">Loading game...</div>
            </div>
        );
    }

    // Show create game form if no game ID in URL
    if (!sessionConfig.gameId) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
                <div className="bg-gray-800 p-8 rounded-xl shadow-lg max-w-md w-full border border-gray-700">
                    <h2 className="text-3xl font-bold mb-6 text-center text-white">Create New Game</h2>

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
                                <label className="block text-sm font-medium mb-1 text-gray-300">Player 1 Name</label>
                                <input
                                    type="text"
                                    value={player1Name}
                                    onChange={(e) => setPlayer1Name(e.target.value)}
                                    placeholder="Player 1"
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-300">Player 2 Name</label>
                                <input
                                    type="text"
                                    value={player2Name}
                                    onChange={(e) => setPlayer2Name(e.target.value)}
                                    placeholder="Player 2"
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
                <div className="bg-red-900 border border-red-600 text-red-200 px-6 py-4 rounded-lg">
                    <p className="font-bold">Error</p>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    if (!gameState) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
                <div className="text-xl text-white">No game found</div>
            </div>
        );
    }

    const isPlayer1Turn = gameState.current_player === 1;
    const isPlayer2Turn = gameState.current_player === 2;
    const isPlayer1You = sessionConfig.myPlayerNumber === '1';
    const isPlayer2You = sessionConfig.myPlayerNumber === '2';

    const gameSummaryUrl = `${import.meta.env.VITE_FRONTEND_URL || window.location.origin}/game-summary/${gameState.game_id}`;

    return (
        <div className="min-h-screen bg-gray-900 py-8 px-4">
            {isDemoMode && (
                <div className="mb-4 bg-yellow-900 border border-yellow-600 text-yellow-200 px-4 py-3 rounded-lg max-w-4xl mx-auto">
                    <p className="font-semibold text-center">Demo Mode - Play locally to test the game!</p>
                </div>
            )}

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Connect 4</h1>
                    {!isDemoMode && (
                        <p className="text-gray-400 text-sm">Game ID: {sessionConfig.gameId}</p>
                    )}
                </div>

                {/* Timer */}
                {gameState && (
                    <GameTimer
                        elapsedSeconds={elapsedSeconds}
                        isGameOver={gameState.winner !== null || gameState.is_draw}
                    />
                )}

                {error && (
                    <div className="mb-4 bg-red-900 border border-red-600 text-red-200 px-4 py-3 rounded max-w-4xl mx-auto">
                        {error}
                    </div>
                )}

                {/* Game Area */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8">
                    {/* Player 1 Profile */}
                    <div className="order-1 lg:order-1">
                        <PlayerProfile
                            name={gameState.player_1.name}
                            discriminator={gameState.player_1.discriminator}
                            color="red"
                            isActive={isPlayer1Turn && !gameState.winner && !gameState.is_draw}
                            isYourTurn={isPlayer1You && isPlayer1Turn}
                            pfpUrl={gameState.player_1.pfpUrl}
                        />
                    </div>

                    {/* Board */}
                    <div className="order-3 lg:order-2">
                        <Board
                            board={gameState.board}
                            lastMove={gameState.lastMove ?? null}
                            currentPlayer={gameState.current_player}
                            winningPositions={gameState.winningPositions ?? null}
                            onColumnClick={handleColumnClick}
                        />
                    </div>

                    {/* Player 2 Profile */}
                    <div className="order-2 lg:order-3">
                        <PlayerProfile
                            name={gameState.player_2.name}
                            discriminator={gameState.player_2.discriminator}
                            color="yellow"
                            isActive={isPlayer2Turn && !gameState.winner && !gameState.is_draw}
                            isYourTurn={isPlayer2You && isPlayer2Turn}
                            pfpUrl={gameState.player_2.pfpUrl}
                        />
                    </div>
                </div>

                {/* Status Message */}
                <div className="mt-8 text-center">
                    <div className="text-2xl font-bold text-white mb-4">
                        {gameState.winner ? (
                            <span className={gameState.winner === 1 ? 'text-red-400' : 'text-yellow-400'}>
                                {gameState.winner === 1 ? gameState.player_1.name : gameState.player_2.name} Wins!
                            </span>
                        ) : gameState.is_draw ? (
                            <span className="text-gray-400">It's a Draw!</span>
                        ) : (
                            <span className="text-gray-300">{statusText}</span>
                        )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex gap-4 justify-center">
                    {isDemoMode ? (
                        <button
                            onClick={localGame.reset}
                            className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 font-semibold transition-colors"
                        >
                            Reset Game
                        </button>
                    ) : (
                        (gameState.winner || gameState.is_draw) && (
                            <a
                                href={gameSummaryUrl}
                                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                            >
                                Return to platform
                            </a>
                        )
                    )}
                </div>

            </div>
        </div>
    );
}
