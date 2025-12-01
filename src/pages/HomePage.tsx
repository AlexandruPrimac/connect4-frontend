import { Link } from "react-router-dom";

export default function HomePage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white">
            <div className="text-center max-w-2xl px-6">
                <h1 className="text-6xl font-bold mb-4 text-blue-600">Connect 4</h1>
                <p className="text-xl text-gray-600 mb-8">
                    Challenge your friends to a classic game of Connect 4!
                </p>

                <div className="space-y-4 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold mb-4">How to Play</h2>
                        <ul className="text-left space-y-2 text-gray-700">
                            <li>• Create a new game and share the link with a friend</li>
                            <li>• Take turns dropping pieces into the board</li>
                            <li>• First player to connect 4 pieces in a row wins!</li>
                            <li>• Connect horizontally, vertically, or diagonally</li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/game"
                        className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg text-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                    >
                        Create New Game
                    </Link>
                    <Link
                        to="/game?demo=true"
                        className="inline-block px-8 py-4 bg-gray-600 text-white rounded-lg text-xl font-semibold hover:bg-gray-700 transition-colors shadow-lg"
                    >
                        Try Demo
                    </Link>
                </div>

                <div className="mt-8 text-sm text-gray-500">
                    <p>Multiplayer ready • Real-time updates • Share and play!</p>
                    <p className="mt-2">Or try the demo to see how it works</p>
                </div>
            </div>
        </div>
    );
}
