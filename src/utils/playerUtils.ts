export function generateDiscriminator(playerId: string): string {
    // Generate a consistent 5-digit discriminator from player ID
    let hash = 0;
    for (let i = 0; i < playerId.length; i++) {
        const char = playerId.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }

    // Convert to positive 5-digit number
    const discriminator = Math.abs(hash % 100000).toString().padStart(5, '0');
    return discriminator;
}
