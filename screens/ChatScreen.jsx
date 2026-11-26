
import React, { useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

import { useChat } from '../context/ChatContext';

const ChatScreen = ({ route }) => {

    const {
        messages,
        currentUserId,
        sendMessage,
        theme,
    } = useChat();

    const [currentMessage, setCurrentMessage] = useState('');

    const conversationId = route.params.data.conversationId;
    const conversationMessages = messages[conversationId] || [];

    const isDark = theme === 'dark';

    const colors = {
        background: isDark ? '#121212' : '#FFFFFF',
        text: isDark ? '#FFFFFF' : '#222222',
        secondary: isDark ? '#AAAAAA' : '#777777',
        input: isDark ? '#252525' : '#F2F2F2',
        outgoing: '#4A90E2',
        incoming: isDark ? '#2A2A2A' : '#EAEAEA',
        border: isDark ? '#333333' : '#DDDDDD',
    };

    // Format message timestamp
    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    // Send message
    const handleSend = async () => {

        if (!currentMessage.trim()) return;

        const message = currentMessage;

        setCurrentMessage('');

        await sendMessage(conversationId, message);
    };

    return (

        <KeyboardAvoidingView
            style={[
                styles.container,
                { backgroundColor: colors.background }
            ]}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >

            {/* Messages section */}

            <ScrollView
                style={styles.messageArea}
                contentContainerStyle={styles.messageContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

                {conversationMessages.length === 0 ? (

                    <View style={styles.emptyContainer}>

                        <Text style={{ color: colors.secondary }}>
                            No messages yet.
                        </Text>

                        <Text style={{
                            color: colors.secondary,
                            marginTop: 5,
                        }}>
                            Send a message to start chatting!
                        </Text>

                    </View>

                ) : (

                    conversationMessages.map(message => {

                        const isOwnMessage =
                            message.senderId === currentUserId;

                        return (

                            <View
                                key={message.id}
                                style={[
                                    styles.messageWrapper,
                                    {
                                        alignItems: isOwnMessage
                                            ? 'flex-end'
                                            : 'flex-start',
                                    }
                                ]}
                            >

                                <View
                                    style={[
                                        styles.messageBubble,
                                        {
                                            backgroundColor: isOwnMessage
                                                ? colors.outgoing
                                                : colors.incoming,
                                        }
                                    ]}
                                >

                                    <Text style={[
                                        styles.messageText,
                                        {
                                            color: isOwnMessage
                                                ? '#FFFFFF'
                                                : colors.text,
                                        }
                                    ]}>
                                        {message.content}
                                    </Text>

                                    <Text style={[
                                        styles.timestamp,
                                        {
                                            color: isOwnMessage
                                                ? '#E0EFFF'
                                                : colors.secondary,
                                        }
                                    ]}>
                                        {formatTime(message.createdAt)}
                                    </Text>

                                </View>

                            </View>

                        );

                    })

                )}

            </ScrollView>

            {/* Message input section */}

            <View style={[
                styles.inputContainer,
                {
                    backgroundColor: colors.background,
                    borderTopColor: colors.border,
                }
            ]}>

                <TextInput
                    style={[
                        styles.input,
                        {
                            backgroundColor: colors.input,
                            color: colors.text,
                        }
                    ]}
                    placeholder="Type a message..."
                    placeholderTextColor={colors.secondary}
                    value={currentMessage}
                    onChangeText={setCurrentMessage}
                    multiline
                />

                <TouchableOpacity
                    style={[
                        styles.sendButton,
                        {
                            opacity: currentMessage.trim() ? 1 : 0.5,
                        }
                    ]}
                    onPress={handleSend}
                    disabled={!currentMessage.trim()}
                    activeOpacity={0.7}
                >

                    <Text style={styles.sendButtonText}>
                        Send
                    </Text>

                </TouchableOpacity>

            </View>

        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
    },

    messageArea: {
        flex: 1,
    },

    messageContent: {
        padding: 15,
        flexGrow: 1,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    messageWrapper: {
        width: '100%',
        marginVertical: 5,
    },

    messageBubble: {
        maxWidth: '80%',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 16,
    },

    messageText: {
        fontSize: 15,
        lineHeight: 21,
    },

    timestamp: {
        fontSize: 10,
        textAlign: 'right',
        marginTop: 5,
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderTopWidth: 0.5,
        gap: 10,
    },

    input: {
        flex: 1,
        minHeight: 45,
        maxHeight: 100,
        borderRadius: 22,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 15,
    },

    sendButton: {
        backgroundColor: '#4A90E2',
        paddingHorizontal: 18,
        paddingVertical: 12,
        borderRadius: 22,
    },

    sendButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },

});

export default ChatScreen;
