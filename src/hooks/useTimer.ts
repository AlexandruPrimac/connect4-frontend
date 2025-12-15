import { useState, useRef, useEffect } from 'react';

interface UseTimerReturn {
    elapsedSeconds: number;
    startTimer: () => void;
    stopTimer: () => void;
    resetTimer: () => void;
}

export function useTimer(autoStart: boolean = false, storageKey?: string): UseTimerReturn {
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const startTimeRef = useRef<number | null>(null);

    // Helper to get localStorage key
    const getStorageKey = () => storageKey ? `timer_start_${storageKey}` : null;

    // Calculate elapsed seconds from start time
    const calculateElapsed = (startTime: number): number => {
        return Math.floor((Date.now() - startTime) / 1000);
    };

    // Load start time from localStorage on mount
    useEffect(() => {
        const key = getStorageKey();
        if (key) {
            const stored = localStorage.getItem(key);
            if (stored) {
                const startTime = parseInt(stored, 10);
                startTimeRef.current = startTime;
                setElapsedSeconds(calculateElapsed(startTime));
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const startTimer = () => {
        if (intervalRef.current) return; // Prevent multiple intervals

        // Set start time if not already set
        if (!startTimeRef.current) {
            startTimeRef.current = Date.now();
            const key = getStorageKey();
            if (key) {
                localStorage.setItem(key, startTimeRef.current.toString());
            }
        }

        intervalRef.current = setInterval(() => {
            if (startTimeRef.current) {
                setElapsedSeconds(calculateElapsed(startTimeRef.current));
            }
        }, 1000);
    };

    const stopTimer = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        // Clear localStorage when stopping
        const key = getStorageKey();
        if (key) {
            localStorage.removeItem(key);
        }
        startTimeRef.current = null;
    };

    const resetTimer = () => {
        stopTimer();
        setElapsedSeconds(0);
        if (autoStart) {
            startTimer();
        }
    };

    // Auto-start if requested and cleanup on unmount
    useEffect(() => {
        if (autoStart && !intervalRef.current) {
            startTimer();
        }
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { elapsedSeconds, startTimer, stopTimer, resetTimer };
}
