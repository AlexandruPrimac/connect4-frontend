import { useEffect, useRef } from 'react';

interface UsePollingOptions {
    interval?: number;
    enabled?: boolean;
}

export function usePolling(
    callback: () => Promise<void>,
    { interval = 2000, enabled = true }: UsePollingOptions = {}
) {
    const savedCallback = useRef(callback);
    const intervalIdRef = useRef<ReturnType<typeof setInterval> | null>(null);


    // Update callback ref when it changes
    useEffect(() => {
        savedCallback.current = callback;
    }, [callback]);

    useEffect(() => {
        if (!enabled) {
            if (intervalIdRef.current) {
                clearInterval(intervalIdRef.current);
                intervalIdRef.current = null;
            }
            return;
        }

        const tick = async () => {
            try {
                await savedCallback.current();
            } catch (error) {
                console.error('Polling error:', error);
            }
        };

        intervalIdRef.current = setInterval(tick, interval);

        return () => {
            if (intervalIdRef.current) {
                clearInterval(intervalIdRef.current);
                intervalIdRef.current = null;
            }
        };
    }, [interval, enabled]);

    const stopPolling = () => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
            intervalIdRef.current = null;
        }
    };

    return { stopPolling };
}
