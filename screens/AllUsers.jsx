
import React, { useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import { useChat } from '../context/ChatContext';

const AllUsers = ({ navigation }) => {

    const {
        users,
        currentUserId,
        createConversation,
        loading,
        theme,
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
        buttonText: '#FFFFFF',
    };

    // Start a chat with a selected user
    const startChat = async (user) => {

        try {
            const conversationId = await createConversation(user.id);

            if (!conversationId) {
                Alert.alert(
                    'Error',
                    'Unable to create conversation.'
                );
                return;
            }

            navigation.navigate('Conversations', {
                screen: 'Chat',
                params: {
                    data: {
                        name: user.name,
                        conversationId: conversationId,
                        participants: [currentUserId, user.id],
                    },
                },
            });

        } catch (error) {
            Alert.alert(
                'Error',
                'Something went wrong while opening the chat.'
            );
        }
    };

    if (loading) {
        return (
            <View style={[
                styles.center,
                { backgroundColor: colors.background }
            ]}>
                <Text style={{ color: colors.text }}>
                    Loading users...
                </Text>
            </View>
        );
    }

    // Exclude current user
    const otherUsers = users.filter(
        user => user.id !== currentUserId
    );

    // Search users by name or bio
    const filteredUsers = otherUsers.filter(user => {

        const query = searchQuery.trim().toLowerCase();

        if (!query) return true;

        return (
            (user.name || '').toLowerCase().includes(query) ||
            (user.bio || '').toLowerCase().includes(query)
        );
    });

    return (

        <View style={[
            styles.container,
            { backgroundColor: colors.background }
        ]}>

            {/* Header */}
            <View style={styles.header}>

                <Text style={[
                    styles.heading,
                    { color: colors.text }
                ]}>
                    All Users
                </Text>

                <Text style={[
                    styles.subtitle,
                    { color: colors.secondary }
                ]}>
                    Find people and start a conversation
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
                        placeholder="Search users..."
                        placeholderTextColor={colors.secondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoCapitalize="none"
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

            {/* Users List */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
            >

                {filteredUsers.length === 0 ? (

                    <View style={styles.center}>
                        <Text style={{
                            color: colors.secondary,
                            textAlign: 'center'
                        }}>
                            {searchQuery.trim()
                                ? 'No matching users found.'
                                : 'No users available.'}
                        </Text>
                    </View>

                ) : (

                    filteredUsers.map(user => (

                        <TouchableOpacity
                            key={user.id}
                            style={[
                                styles.userCard,
                                { backgroundColor: colors.card }
                            ]}
                            onPress={() => startChat(user)}
                            activeOpacity={0.7}
                        >

                            {/* Avatar */}
                            <View style={[
                                styles.avatar,
                                { backgroundColor: colors.accent }
                            ]}>

                                <Text style={styles.avatarText}>
                                    {(user.name || '?').charAt(0).toUpperCase()}
                                </Text>

                            </View>

                            {/* User Information */}
                            <View style={styles.userInfo}>

                                <Text style={[
                                    styles.userName,
                                    { color: colors.text }
                                ]}>
                                    {user.name}
                                </Text>

                                <Text style={[
                                    styles.bio,
                                    { color: colors.secondary }
                                ]}>
                                    {user.bio || 'Available to chat'}
                                </Text>

                            </View>

                            {/* Chat Button */}
                            <View style={[
                                styles.chatButton,
                                { backgroundColor: colors.accent }
                            ]}>

                                <Text style={styles.chatButtonText}>
                                    Chat
                                </Text>

                            </View>

                        </TouchableOpacity>

                    ))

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

    heading: {
        fontSize: 27,
        fontWeight: 'bold',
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

    userCard: {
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
        justifyContent: 'center',
        alignItems: 'center',
    },

    avatarText: {
        color: '#FFFFFF',
        fontSize: 21,
        fontWeight: 'bold',
    },

    userInfo: {
        flex: 1,
        marginLeft: 14,
    },

    userName: {
        fontSize: 16,
        fontWeight: '600',
    },

    bio: {
        fontSize: 13,
        marginTop: 5,
    },

    chatButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },

    chatButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 13,
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

});

export default AllUsers;
