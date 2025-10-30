import { Ionicons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NotificationHistoryItem {
  id: number;
  title: string;
  message: string;
  message_type: string;
  priority: string;
  sender_name: string;
  sender_role: string;
  media_url?: string;
  created_at: string;
  read_at?: string;
}

interface NotificationHistoryTabProps {
  userId?: string;
}

export function NotificationHistoryTab({ userId }: NotificationHistoryTabProps) {
  // Mock notifications - replace with actual API calls
  const notifications: NotificationHistoryItem[] = [
    {
      id: 1,
      title: 'Welcome!',
      message: 'Welcome to the poker room',
      message_type: 'general',
      priority: 'normal',
      sender_name: 'System',
      sender_role: 'system',
      created_at: new Date().toISOString(),
    },
  ];

  const getNotificationIcon = (type: string): keyof typeof Ionicons.glyphMap => {
    switch (type) {
      case 'login': return 'log-in';
      case 'seat_waiting': return 'time';
      case 'tournament': return 'trophy';
      case 'payment': return 'card';
      case 'urgent': return 'flash';
      default: return 'notifications';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'login': return '#3B82F6';
      case 'seat_waiting': return '#FB923C';
      case 'tournament': return '#A855F7';
      case 'payment': return '#10B981';
      case 'urgent': return '#EF4444';
      default: return '#10B981';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return diffInMinutes <= 1 ? 'Just now' : `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const renderNotification = ({ item }: { item: NotificationHistoryItem }) => {
    const iconName = getNotificationIcon(item.message_type);
    const iconColor = getNotificationColor(item.message_type);
    const isUnread = !item.read_at;

    return (
      <TouchableOpacity style={[
        styles.notificationCard,
        isUnread && styles.notificationCardUnread
      ]}>
        <View style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}>
          <Ionicons name={iconName} size={20} color={iconColor} />
        </View>
        <View style={styles.notificationContent}>
          <View style={styles.notificationHeader}>
            <Text style={[styles.notificationTitle, isUnread && styles.notificationTitleUnread]}>
              {item.title}
            </Text>
            {isUnread && <View style={styles.unreadDot} />}
          </View>
          <Text style={styles.notificationMessage} numberOfLines={2}>
            {item.message}
          </Text>
          <View style={styles.notificationFooter}>
            <Text style={styles.notificationTime}>{formatTimeAgo(item.created_at)}</Text>
            <View style={[styles.badge, { backgroundColor: `${iconColor}30` }]}>
              <Text style={[styles.badgeText, { color: iconColor }]}>
                {item.message_type.replace('_', ' ')}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="notifications" size={24} color="#FFFFFF" />
          <Text style={styles.headerTitle}>Notifications (24h)</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{notifications.length} total</Text>
        </View>
      </View>

      {notifications.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="notifications-outline" size={48} color="#6B7280" />
          <Text style={styles.emptyText}>No notifications in the last 24 hours</Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderNotification}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  badge: {
    backgroundColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 16,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  notificationCardUnread: {
    borderColor: '#3B82F6',
    borderWidth: 2,
    backgroundColor: '#1E3A8A20',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notificationTitle: {
    color: '#94A3B8',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  notificationTitleUnread: {
    color: '#FFFFFF',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    marginLeft: 8,
  },
  notificationMessage: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 8,
  },
  notificationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notificationTime: {
    color: '#6B7280',
    fontSize: 12,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'capitalize',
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
    marginTop: 16,
  },
});

