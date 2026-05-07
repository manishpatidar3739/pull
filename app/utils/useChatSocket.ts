import { useState, useEffect, useRef, useCallback } from 'react';
import apiEndPoints from './apiEndPoints';

export type SocketMessageType =
    | 'message'
    | 'file_message'
    | 'typing'
    | 'reaction'
    | 'edit_message'
    | 'message_edited'
    | 'delete_message'
    | 'message_deleted'
    | 'pin_message'
    | 'user_joined'
    | 'user_left'
    | 'poll'
    | 'system'
    | 'profile'
    | 'profile_message'
    | 'vote_poll'
    | 'create_poll'
    | 'poll_update';

export interface SocketMessage {
    type: SocketMessageType;
    content?: string;
    reply_to_id?: number | string;
    file_url?: string;
    file_type?: 'image' | 'file';
    is_typing?: boolean;
    message_id?: number | string;
    emoji?: string;
    reaction?: {
        action: 'added' | 'removed';
        emoji: string;
    };
    message?: any;
    user?: any;
    poll_id?: number | string;
    choice_id?: number | string;
    poll?: any;
    question?: string;
    choices?: string[];
    data?: any;
    profile?: any;
    shared_user?: any;
}

export const useChatSocket = (roomId: string | number, token: string, roomType: 'direct' | 'group' | 'community' = 'direct') => {
    const [isConnected, setIsConnected] = useState(false);
    const [incomingMessage, setIncomingMessage] = useState<SocketMessage | null>(null);
    const socketRef = useRef<WebSocket | null>(null);
    const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const connect = useCallback(() => {
        if (!roomId || !token) return;

        // wss://api.pullapp.net/ws/chat/direct/<chatroom-id>/?token=<auth_token>
        const socketUrl = `${apiEndPoints.SOCKET_BASE_URL}${roomType}/${roomId}/?token=${token}`;
        console.log('Connecting to socket:', socketUrl);

        const socket = new WebSocket(socketUrl);

        socket.onopen = () => {
            console.log('Socket connected');
            setIsConnected(true);
            if (reconnectTimeoutRef.current) {
                clearTimeout(reconnectTimeoutRef.current);
                reconnectTimeoutRef.current = null;
            }
        };

        socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                console.log('Socket message received:', data);
                setIncomingMessage(data);
            } catch (error) {
                console.error('Error parsing socket message:', error);
            }
        };

        socket.onclose = (event) => {
            console.log('Socket disconnected:', event.code, event.reason);
            setIsConnected(false);
            // Attempt reconnect after 3 seconds
            reconnectTimeoutRef.current = setTimeout(() => {
                connect();
            }, 3000);
        };

        socket.onerror = (error) => {
            console.error('Socket error:', error);
        };

        socketRef.current = socket;
    }, [roomId, token, roomType]);

    useEffect(() => {
        connect();
        return () => {
            if (socketRef.current) {
                socketRef.current.close();
            }
            if (reconnectTimeoutRef.current) {
                clearTimeout(reconnectTimeoutRef.current);
            }
        };
    }, [connect]);

    const sendMessage = useCallback((message: SocketMessage) => {
        if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
            socketRef.current.send(JSON.stringify(message));
        } else {
            console.warn('Socket not connected, message not sent');
        }
    }, []);

    return {
        isConnected,
        incomingMessage,
        sendMessage,
    };
};
