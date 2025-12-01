import { Link } from "react-router-dom";

export default function HomePage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
            <div className="text-center max-w-2xl px-6">
                <div className="mb-8">
                    <div className="inline-block p-4 bg-gradient-to-br from-red-500 to-yellow-500 rounded-full mb-4">
                        <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                        </svg>
                    </div>
                    <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-red-400 via-yellow-400 to-red-400 bg-clip-text text-transparent">
                        Connect 4
                    </h1>
                    <p className="text-xl text-gray-300 mb-8">
                        Challenge your friends to a classic game of Connect 4!
                    </p>
                </div>

                <div className="space-y-4 mb-8">
                    <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700">
                        <h2 className="text-2xl font-semibold mb-4 text-white">How to Play</h2>
                        <ul className="text-left space-y-2 text-gray-300">
                            <li className="flex items-start">
                                <span className="text-green-400 mr-2">✓</span>
                                Create a new game and share the link with a friend
                            </li>
                            <li className="flex items-start">
                                <span className="text-green-400 mr-2">✓</span>
                                Take turns dropping pieces into the board
                            </li>
                            <li className="flex items-start">
                                <span className="text-green-400 mr-2">✓</span>
                                First player to connect 4 pieces in a row wins!
                            </li>
                            <li className="flex items-start">
                                <span className="text-green-400 mr-2">✓</span>
                                Connect horizontally, vertically, or diagonally
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/game"
                        className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg text-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-blue-500/50 transform hover:scale-105"
                    >
                        Create New Game
                    </Link>
                    <Link
                        to="/game?demo=true"
                        className="inline-block px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-lg text-xl font-semibold hover:from-gray-600 hover:to-gray-700 transition-all shadow-lg transform hover:scale-105"
                    >
                        Try Demo
                    </Link>
                </div>

                <div className="mt-8 text-sm text-gray-400">
                    <p>Multiplayer ready • Real-time updates • Share and play!</p>
                    <p className="mt-2">Or try the demo to see how it works</p>
                </div>
            </div>
        </div>
    );
}
