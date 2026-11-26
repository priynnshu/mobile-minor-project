
import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import {
    loadChatData,
    saveChatData,
    loadTheme,
    saveTheme,
} from '../storage/chatStorage';

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {

    const [chatData, setChatData] = useState(null);
    const [theme, setTheme] = useState('light');
    const [loading, setLoading] = useState(true);

    // Load saved data when the app starts
    useEffect(() => {
        const initializeApp = async () => {
            try {
                const [data, savedTheme] = await Promise.all([
                    loadChatData(),
                    loadTheme(),
                ]);

                setChatData(data);
                setTheme(savedTheme);

            } catch (error) {
                console.log('Initialization error:', error);
            } finally {
                setLoading(false);
            }
        };

        initializeApp();
    }, []);

    // Update data and save it locally
    const updateChatData = async (updatedData) => {
        setChatData(updatedData);
        await saveChatData(updatedData);
    };

    // Send a new message
    const sendMessage = async (conversationId, content) => {
        if (!chatData || !content.trim()) return;

        const newMessage = {
            id: `message-${Date.now()}`,
            senderId: chatData.currentUserId,
            content: content.trim(),
            createdAt: new Date().toISOString(),
        };

        const currentMessages = chatData.messages[conversationId] || [];

        const updatedData = {
            ...chatData,

            messages: {
                ...chatData.messages,
                [conversationId]: [
                    ...currentMessages,
                    newMessage,
                ],
            },

            conversations: chatData.conversations.map(conversation =>
                conversation.id === conversationId
                    ? {
                        ...conversation,
                        lastMessage: newMessage.content,
                        updatedAt: newMessage.createdAt,
                    }
                    : conversation
            ),
        };

        await updateChatData(updatedData);
    };

    // Create a new conversation
    const createConversation = async (userId) => {
        if (!chatData) return null;

        const existingConversation = chatData.conversations.find(
            conversation =>
                conversation.participants_ids.includes(userId) &&
                conversation.participants_ids.includes(chatData.currentUserId)
        );

        if (existingConversation) {
            return existingConversation.id;
        }

        const user = chatData.users.find(
            item => item.id === userId
        );

        if (!user) return null;

        const newConversation = {
            id: `conversation-${Date.now()}`,
            name: user.name,
            type: 'DM',
            participants_ids: [
                chatData.currentUserId,
                userId,
            ],
            lastMessage: 'Start a conversation',
            updatedAt: new Date().toISOString(),
        };

        const updatedData = {
            ...chatData,
            conversations: [
                newConversation,
                ...chatData.conversations,
            ],
            messages: {
                ...chatData.messages,
                [newConversation.id]: [],
            },
        };

        await updateChatData(updatedData);

        return newConversation.id;
    };

    // Change application theme
    const toggleTheme = async () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';

        setTheme(newTheme);
        await saveTheme(newTheme);
    };

    // Provide everything to the screens
    return (
        <ChatContext.Provider
            value={{
                chatData,
                users: chatData?.users || [],
                conversations: chatData?.conversations || [],
                messages: chatData?.messages || {},
                currentUserId: chatData?.currentUserId,

                theme,
                loading,

                sendMessage,
                createConversation,
                toggleTheme,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};

// Custom hook to access chat context
export const useChat = () => {
    const context = useContext(ChatContext);

    if (!context) {
        throw new Error(
            'useChat must be used inside ChatProvider'
        );
    }

    return context;
};
