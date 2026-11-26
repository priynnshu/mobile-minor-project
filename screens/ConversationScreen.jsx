
import React, { useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { useChat } from '../context/ChatContext';

const ConversationScreen = ({ navigation }) => {

    const {
        conversations,
        users,
        messages,
        currentUserId,
        loading,
        theme,
        toggleTheme,
    } = useChat();

    const [searchQuery, setSearchQuery] = useState('');

    const isDark = theme === 'dark';

    const colors = {
        background: isDark ? '#121212' : '#FFFFFF',
        card: isDark ? '#1E1E1E' : '#F5F5F5',
        text: isDark ? '#FFFFFF' : '#222222',
        secondary: isDark ? '#AAAAAA' : '#777777',
        accent: '#4A90E2',
        input: isDark ? '#252525' : '#F0F0F0',
    };

    // Find the other participant in a conversation
    const getConversationName = (conversation) => {

        if (conversation.type === 'GROUP') {
            return conversation.name;
        }

        const otherUserId = conversation.participants_ids.find(
            id => id !== currentUserId
        );

        const otherUser = users.find(
            user => user.id === otherUserId
        );

        return otherUser?.name || conversation.name || 'Unknown User';
    };

    // Open selected conversation
    const openChat = (conversation) => {

        navigation.navigate('Chat', {
            data: {
                name: getConversationName(conversation),
                conversationId: conversation.id,
                participants: conversation.participants_ids,
            },
        });

    };

    // Search conversations by name or message content
    const filteredConversations = conversations.filter((conversation) => {

        const query = searchQuery.trim().toLowerCase();

        if (!query) return true;

        const name = getConversationName(conversation).toLowerCase();

        const lastMessage = (conversation.lastMessage || '').toLowerCase();

        const conversationMessages = messages[conversation.id] || [];

        const messageMatches = conversationMessages.some((message) =>
            (message.content || '').toLowerCase().includes(query)
        );

        return (
            name.includes(query) ||
            lastMessage.includes(query) ||
            messageMatches
        );
    });

    if (loading) {
        return (
            <View style={[
                styles.center,
                { backgroundColor: colors.background }
            ]}>
                <Text style={{ color: colors.text }}>
                    Loading conversations...
                </Text>
            </View>
        );
    }

    return (

        <View style={[
            styles.container,
            { backgroundColor: colors.background }
        ]}>

            <View style={styles.header}>

                {/* Heading and Theme Toggle */}
                <View style={styles.headerTitleRow}>

                    <Text style={[
                        styles.heading,
                        { color: colors.text }
                    ]}>
                        Messages
                    </Text>

                    <TouchableOpacity
                        style={[
                            styles.themeButton,
                            { backgroundColor: colors.card }
                        ]}
                        onPress={toggleTheme}
                    >
                        <Text style={styles.themeButtonText}>
                            {isDark ? '☀️' : '🌙'}
                        </Text>
                    </TouchableOpacity>

                </View>

                <Text style={[
                    styles.subtitle,
                    { color: colors.secondary }
                ]}>
                    Your recent conversations
                </Text>

                {/* Search Bar */}
                <View style={[
                    styles.searchContainer,
                    { backgroundColor: colors.input }
                ]}>

                    <Text style={styles.searchIcon}>
                        🔍
                    </Text>

                    <TextInput
                        style={[
                            styles.searchInput,
                            { color: colors.text }
                        ]}
                        placeholder="Search conversations or messages..."
                        placeholderTextColor={colors.secondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoCapitalize="none"
                        clearButtonMode="while-editing"
                    />

                    {searchQuery.length > 0 && (
                        <TouchableOpacity
                            onPress={() => setSearchQuery('')}
                        >
                            <Text style={[
                                styles.clearButton,
                                { color: colors.secondary }
                            ]}>
                                ✕
                            </Text>
                        </TouchableOpacity>
                    )}

                </View>

            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
            >

                {filteredConversations.length === 0 ? (

                    <View style={styles.center}>

                        <Text style={{
                            color: colors.secondary,
                            textAlign: 'center'
                        }}>
                            {searchQuery.trim()
                                ? 'No matching conversations found.'
                                : 'No conversations yet.'}
                        </Text>

                    </View>

                ) : (

                    filteredConversations.map((conversation) => {

                        const name = getConversationName(conversation);

                        return (

                            <TouchableOpacity
                                key={conversation.id}
                                style={[
                                    styles.conversationCard,
                                    { backgroundColor: colors.card }
                                ]}
                                onPress={() => openChat(conversation)}
                            >

                                <View style={[
                                    styles.avatar,
                                    { backgroundColor: colors.accent }
                                ]}>
                                    <Text style={styles.avatarText}>
                                        {name.charAt(0).toUpperCase()}
                                    </Text>
                                </View>

                                <View style={styles.conversationInfo}>

                                    <Text style={[
                                        styles.name,
                                        { color: colors.text }
                                    ]}>
                                        {name}
                                    </Text>

                                    <Text
                                        numberOfLines={1}
                                        style={[
                                            styles.lastMessage,
                                            { color: colors.secondary }
                                        ]}
                                    >
                                        {conversation.lastMessage || 'Start chatting'}
                                    </Text>

                                </View>

                            </TouchableOpacity>

                        );

                    })

                )}

            </ScrollView>

        </View>
    );
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
    },

    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 15,
    },

    headerTitleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    heading: {
        fontSize: 27,
        fontWeight: 'bold',
    },

    themeButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        alignItems: 'center',
        justifyContent: 'center',
    },

    themeButtonText: {
        fontSize: 21,
    },

    subtitle: {
        fontSize: 14,
        marginTop: 5,
    },

    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        paddingHorizontal: 12,
        marginTop: 18,
        height: 48,
    },

    searchIcon: {
        fontSize: 17,
        marginRight: 9,
    },

    searchInput: {
        flex: 1,
        fontSize: 14,
        paddingVertical: 8,
    },

    clearButton: {
        fontSize: 18,
        paddingHorizontal: 5,
    },

    conversationCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 15,
        marginVertical: 6,
        padding: 14,
        borderRadius: 14,
    },

    avatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        alignItems: 'center',
        justifyContent: 'center',
    },

    avatarText: {
        color: '#FFFFFF',
        fontSize: 21,
        fontWeight: 'bold',
    },

    conversationInfo: {
        flex: 1,
        marginLeft: 14,
    },

    name: {
        fontSize: 16,
        fontWeight: '600',
    },

    lastMessage: {
        fontSize: 13,
        marginTop: 5,
    },

    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },

});

export default ConversationScreen;
