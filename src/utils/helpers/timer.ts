import {useCallback, useEffect, useState} from 'react';

interface TimerControls {
    start: () => void;
    pause: () => void;
    reset: () => void;
}

interface TimerState {
    time: number;
    progressValue: number;
    formattedTime: string;
    isRunning: boolean;
}

const useTimer = (initialTimeInSeconds: number): TimerState & TimerControls => {
    const [time, setTime] = useState(initialTimeInSeconds);
    const [isRunning, setIsRunning] = useState(false);

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    const reset = useCallback(() => {
        setTime(initialTimeInSeconds);
        setIsRunning(false);
    }, [initialTimeInSeconds]);

    useEffect(() => {
        let intervalId: NodeJS.Timeout;

        if (isRunning && time > 0) {
            intervalId = setInterval(() => {
                setTime(prev => prev - 1);
            }, 1000);
        } else if (time === 0) {
            setIsRunning(false);
        }

        return () => clearInterval(intervalId);
    }, [isRunning, time]);

    const progressValue = (time / initialTimeInSeconds) * 100;

    return {
        time,
        progressValue,
        formattedTime: formatTime(time),
        isRunning,
        start: () => setIsRunning(true),
        pause: () => setIsRunning(false),
        reset,
    };
};

export default useTimer;