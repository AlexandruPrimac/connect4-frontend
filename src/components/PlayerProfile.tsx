interface PlayerProfileProps {
    name: string;
    discriminator: string;
    color: 'red' | 'yellow';
    isActive: boolean;
    isYourTurn?: boolean;
    pfpUrl?: string;
}

export default function PlayerProfile({name, discriminator, color, isActive, isYourTurn, pfpUrl}: PlayerProfileProps) {

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const colorClasses = {
        red: 'from-red-500 to-red-600',
        yellow: 'from-yellow-400 to-yellow-500'
    };

    const borderColor = isActive
        ? 'border-green-400 shadow-lg shadow-green-400/50'
        : 'border-gray-600';

    const glowColor = isActive
        ? (color === 'red' ? 'shadow-red-500/50' : 'shadow-yellow-500/50')
        : '';

    return (
        <div
            className={`flex flex-col items-center p-6 bg-gray-800 rounded-xl border-4 transition-all duration-300 ${
                borderColor
            } ${isActive ? 'scale-105' : 'scale-100'}`}
        >
            <div className={`relative mb-3 ${isActive ? 'animate-pulse' : ''}`}>
                <div
                    className={`w-24 h-24 rounded-full bg-gradient-to-br ${
                        colorClasses[color]
                    } flex items-center justify-center text-3xl font-bold text-white shadow-xl ${glowColor} overflow-hidden`}
                >
                    {pfpUrl ? (
                        <img
                            src={pfpUrl}
                            alt={`${name}'s profile`}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        getInitials(name)
                    )}
                </div>

                {isActive && (
                    <>
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-4 border-gray-800 animate-ping"></div>
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-4 border-gray-800"></div>
                    </>
                )}
            </div>

            <div className="text-center w-full">
                <div className="flex items-center justify-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white">{name}</h3>
                </div>

                <p className="text-gray-400 text-sm font-mono">#{discriminator}</p>

                {/* SHOW ONLY IF IT IS *YOUR* TURN */}
                {isYourTurn && (
                    <div className="mt-3 inline-block px-3 py-1 bg-green-500 text-white rounded-full text-sm font-bold animate-pulse">
                        YOUR TURN
                    </div>
                )}
            </div>
        </div>
    );
}
