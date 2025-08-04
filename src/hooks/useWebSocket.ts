"use client";

import { useState, useEffect, useRef } from 'react';

const WS_URL = "wss://monad-testnet.blockvision.org/v1/30pSTNNXnrCAO9vHs2dW3x207rb";

export function useWebSocket() {
    const [messages, setMessages] = useState<any[]>([]);
    const [connectionStatus, setConnectionStatus] = useState('Closed');
    const ws = useRef<WebSocket | null>(null);

    useEffect(() => {
        ws.current = new WebSocket(WS_URL);
        setConnectionStatus('Connecting');

        ws.current.onopen = () => setConnectionStatus('Open');
        ws.current.onclose = () => setConnectionStatus('Closed');
        ws.current.onerror = (event) => {
            console.error("WebSocket error:", event);
            setConnectionStatus('Error');
        };
        ws.current.onmessage = (event) => {
            try {
                const message = JSON.parse(event.data);
                // Prepend new messages to keep the latest at the top
                setMessages(prevMessages => [message, ...prevMessages].slice(0, 100)); // Keep last 100 messages
            } catch (error) {
                console.error("Error parsing WebSocket message:", error);
            }
        };

        const wsCurrent = ws.current;
        // Cleanup on component unmount
        return () => {
            if (wsCurrent.readyState === WebSocket.OPEN) {
                wsCurrent.close();
            }
        };
    }, []);

    const sendMessage = (message: any) => {
        if (ws.current?.readyState === WebSocket.OPEN) {
            ws.current.send(JSON.stringify(message));
        } else {
            console.error("WebSocket is not open. Ready state is:", ws.current?.readyState);
            // Optionally, queue the message to be sent once the connection is open
        }
    };

    const closeConnection = () => {
        if (ws.current) {
            ws.current.close();
        }
    }

    return { messages, connectionStatus, sendMessage, closeConnection };
}
