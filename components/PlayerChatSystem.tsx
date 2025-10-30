import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface ChatMessage {
  id: string;
  message: string;
  sender: 'player' | 'staff';
  sender_name: string;
  timestamp: string;
  isFromStaff: boolean;
}

interface PlayerChatSystemProps {
  playerId: number;
  playerName: string;
  isInDialog?: boolean;
  onClose?: () => void;
}

export function PlayerChatSystem({ playerId, playerName, isInDialog = false, onClose }: PlayerChatSystemProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [sessionStatus, setSessionStatus] = useState<'none' | 'pending' | 'active' | 'recent'>('none');
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const messagesEndRef = useRef<FlatList>(null);

  // Mock initial message - replace with actual API calls
  useEffect(() => {
    const mockMessages: ChatMessage[] = [
      {
        id: '1',
        message: 'Welcome! How can we help you?',
        sender: 'staff',
        sender_name: 'Support Staff',
        timestamp: new Date().toISOString(),
        isFromStaff: true,
      },
    ];
    setMessages(mockMessages);
    setSessionStatus('active');
    setIsConnected(true);
  }, [playerId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      message: newMessage,
      sender: 'player',
      sender_name: playerName,
      timestamp: new Date().toISOString(),
      isFromStaff: false,
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // TODO: Send to API
    console.log('Sending message:', message);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isPlayer = item.sender === 'player';
    const date = new Date(item.timestamp);

    return (
      <View style={[
        styles.messageContainer,
        isPlayer ? styles.messageContainerPlayer : styles.messageContainerStaff
      ]}>
        <View style={[
          styles.messageBubble,
          isPlayer ? styles.messageBubblePlayer : styles.messageBubbleStaff
        ]}>
          {!isPlayer && (
            <Text style={styles.senderName}>{item.sender_name}</Text>
          )}
          <Text style={[
            styles.messageText,
            isPlayer ? styles.messageTextPlayer : styles.messageTextStaff
          ]}>
            {item.message}
          </Text>
          <Text style={[
            styles.messageTime,
            isPlayer ? styles.messageTimePlayer : styles.messageTimeStaff
          ]}>
            {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </View>
    );
  };

  if (!isInDialog && !isOpen) {
    // Floating button mode
    return (
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setIsOpen(true)}
      >
        <Ionicons name="chatbubble" size={24} color="#FFFFFF" />
        {hasUnread && <View style={styles.unreadBadge} />}
      </TouchableOpacity>
    );
  }

  // Full dialog mode
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.statusIndicator, { backgroundColor: isConnected ? '#10B981' : '#EF4444' }]} />
          <Text style={styles.headerTitle}>
            {sessionStatus === 'active' ? 'Chat Support' : 'Start New Chat'}
          </Text>
        </View>
        {onClose && (
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#94A3B8" />
          </TouchableOpacity>
        )}
        {!isInDialog && (
          <TouchableOpacity onPress={() => setIsOpen(false)}>
            <Ionicons name="close" size={24} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        ref={messagesEndRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={scrollToBottom}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No messages yet. Start a conversation!</Text>
          </View>
        }
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          placeholderTextColor="#94A3B8"
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.sendButton, !newMessage.trim() && styles.sendButtonDisabled]}
          onPress={sendMessage}
          disabled={!newMessage.trim()}
        >
          <Ionicons name="send" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    zIndex: 1000,
  },
  unreadBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    backgroundColor: '#1E293B',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  messagesContent: {
    padding: 16,
    flexGrow: 1,
  },
  messageContainer: {
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  messageContainerPlayer: {
    alignItems: 'flex-end',
  },
  messageContainerStaff: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '75%',
    borderRadius: 16,
    padding: 12,
  },
  messageBubblePlayer: {
    backgroundColor: '#2563EB',
    borderTopRightRadius: 4,
  },
  messageBubbleStaff: {
    backgroundColor: '#1E293B',
    borderTopLeftRadius: 4,
  },
  senderName: {
    color: '#60A5FA',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  messageTextPlayer: {
    color: '#FFFFFF',
  },
  messageTextStaff: {
    color: '#E5E7EB',
  },
  messageTime: {
    fontSize: 10,
    marginTop: 4,
  },
  messageTimePlayer: {
    color: '#93C5FD',
  },
  messageTimeStaff: {
    color: '#94A3B8',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#1E293B',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: '#0F172A',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 15,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: '#334155',
    marginRight: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#374151',
    opacity: 0.5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 16,
  },
});

