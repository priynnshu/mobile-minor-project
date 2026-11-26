
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAT_STORAGE_KEY = '@mychat_chat_data';
const THEME_STORAGE_KEY = '@mychat_theme';

// Sample users
export const sampleUsers = [
    {
        id: 'user-1',
        name: 'Priyanshu',
        bio: 'Hey there! I am using MyChat.',
    },
    {
        id: 'user-2',
        name: 'Aarav Sharma',
        bio: 'Computer Science student',
    },
    {
        id: 'user-3',
        name: 'Rahul Verma',
        bio: 'Always available to chat',
    },
    {
        id: 'user-4',
        name: 'Ananya Singh',
        bio: 'Coffee and coding!',
    },
    {
        id: 'user-5',
        name: 'Rohan Gupta',
        bio: 'Building something awesome',
    },
];

// Initial conversations and messages
export const initialChatData = {
    currentUserId: 'user-1',

    users: sampleUsers,

    conversations: [
        {
            id: 'conversation-1',
            name: 'Aarav Sharma',
            type: 'DM',
            participants_ids: ['user-1', 'user-2'],
            lastMessage: 'Hey! How are you?',
        },
        {
            id: 'conversation-2',
            name: 'Rahul Verma',
            type: 'DM',
            participants_ids: ['user-1', 'user-3'],
            lastMessage: 'See you tomorrow!',
        },
    ],

    messages: {
        'conversation-1': [
            {
                id: 'message-1',
                senderId: 'user-2',
                content: 'Hey Priyanshu!',
                createdAt: '2026-11-25T10:00:00.000Z',
            },
            {
                id: 'message-2',
                senderId: 'user-1',
                content: 'Hey! How are you?',
                createdAt: '2026-11-25T10:01:00.000Z',
            },
        ],

        'conversation-2': [
            {
                id: 'message-3',
                senderId: 'user-3',
                content: 'Are we meeting tomorrow?',
                createdAt: '2026-11-25T11:00:00.000Z',
            },
            {
                id: 'message-4',
                senderId: 'user-1',
                content: 'See you tomorrow!',
                createdAt: '2026-11-25T11:05:00.000Z',
            },
        ],
    },
};

// Load chat data
export const loadChatData = async () => {
    try {
        const storedData = await AsyncStorage.getItem(CHAT_STORAGE_KEY);

        if (storedData !== null) {
            return JSON.parse(storedData);
        }

        await saveChatData(initialChatData);
        return initialChatData;

    } catch (error) {
        console.log('Error loading chat data:', error);
        return initialChatData;
    }
};

// Save chat data
export const saveChatData = async (data) => {
    try {
        await AsyncStorage.setItem(
            CHAT_STORAGE_KEY,
            JSON.stringify(data)
        );
    } catch (error) {
        console.log('Error saving chat data:', error);
    }
};

// Load selected theme
export const loadTheme = async () => {
    try {
        const theme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        return theme || 'light';
    } catch (error) {
        console.log('Error loading theme:', error);
        return 'light';
    }
};

// Save selected theme
export const saveTheme = async (theme) => {
    try {
        await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
        console.log('Error saving theme:', error);
    }
};
