import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FoodBeverageTab } from '../components/FoodBeverageTab';
import { NotificationHistoryTab } from '../components/NotificationHistoryTab';
import OfferCarousel from '../components/OfferCarousel';
import { PlayerChatSystem } from '../components/PlayerChatSystem';
import { PlayerTransactionHistory } from '../components/PlayerTransactionHistory';
import { PlaytimeTracker } from '../components/PlaytimeTracker';
import { VipPointsDisplay } from '../components/VipPointsDisplay';

type TabType = 'game' | 'offers' | 'food' | 'session' | 'balance' | 'profile' | 'feedback' | 'notifications';

export default function DashboardScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('game');
  const [showTournaments, setShowTournaments] = useState(false);
  const router = useRouter();

  // Mock data - replace with actual data fetching
  const user = {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    balance: 5000,
    creditBalance: 1000,
    creditLimit: 5000,
  };

  const balance = { chip: 5000, cash: 1000 };
  const offers = [
    { id: '1', title: 'Welcome Bonus', description: 'New player bonus', offer_type: 'banner' },
    { id: '2', title: 'Weekend Special', description: 'Extra chips this weekend', offer_type: 'carousel' },
  ];
  const tables = [
    { id: '1', name: 'Table 1', game: 'Texas Hold\'em', stakes: '$1/$2', players: 6, maxPlayers: 9, status: 'active' },
    { id: '2', name: 'Table 2', game: 'Omaha', stakes: '$2/$4', players: 4, maxPlayers: 9, status: 'active' },
  ];
  const tournaments = [
    { id: '1', name: 'Daily Tournament', buyIn: 1000, startTime: '20:00', players: 45, maxPlayers: 100 },
  ];

  const tabs: Array<{ id: TabType; icon: keyof typeof Ionicons.glyphMap; label: string }> = [
    { id: 'game', icon: 'diamond-outline', label: 'Game' },
    { id: 'offers', icon: 'gift-outline', label: 'Offers' },
    { id: 'food', icon: 'restaurant-outline', label: 'Food' },
    { id: 'session', icon: 'time-outline', label: 'Session' },
    { id: 'balance', icon: 'wallet-outline', label: 'Balance' },
    { id: 'profile', icon: 'person-outline', label: 'Profile' },
    { id: 'feedback', icon: 'chatbubbles-outline', label: 'Feedback' },
    { id: 'notifications', icon: 'notifications-outline', label: 'Notifications' },
  ];

  const renderGameTab = () => (
    <ScrollView style={styles.content}>
      {/* Active Sessions */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="play-circle" size={20} color="#10B981" />
          <Text style={styles.cardTitle}>You Are Seated!</Text>
        </View>
        <Text style={styles.emptyText}>No active sessions</Text>
      </View>

      {/* Offer Carousel Placeholder */}
      <View style={[styles.card, { marginBottom: 16 }]}>
        <Text style={styles.cardTitle}>Special Offers</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {offers.map((offer) => (
            <View key={offer.id} style={styles.offerCard}>
              <Ionicons name="gift" size={32} color="#10B981" />
              <Text style={styles.offerTitle}>{offer.title}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Toggle: Cash Tables vs Tournaments */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, !showTournaments && styles.toggleButtonActive]}
          onPress={() => setShowTournaments(false)}
        >
          <Ionicons name="grid-outline" size={16} color={!showTournaments ? '#FFFFFF' : '#94A3B8'} style={{ marginRight: 6 }} />
          <Text style={[styles.toggleText, !showTournaments && styles.toggleTextActive]}>Cash Tables</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, showTournaments && styles.toggleButtonActive]}
          onPress={() => setShowTournaments(true)}
        >
          <Ionicons name="trophy-outline" size={16} color={showTournaments ? '#FFFFFF' : '#94A3B8'} style={{ marginRight: 6 }} />
          <Text style={[styles.toggleText, showTournaments && styles.toggleTextActive]}>Tournaments</Text>
        </TouchableOpacity>
      </View>

      {/* Cash Tables or Tournaments */}
      {!showTournaments ? (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Live Cash Tables</Text>
          {tables.map((table) => (
            <TouchableOpacity key={table.id} style={styles.tableCard}>
              <View style={styles.tableHeader}>
                <Text style={styles.tableName}>{table.name}</Text>
                <View style={[styles.badge, { backgroundColor: '#10B981' }]}>
                  <Text style={styles.badgeText}>{table.status}</Text>
                </View>
              </View>
              <Text style={styles.tableInfo}>{table.game} • {table.stakes}</Text>
              <Text style={styles.tableInfo}>Players: {table.players}/{table.maxPlayers}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Tournaments</Text>
          {tournaments.map((tournament) => (
            <View key={tournament.id} style={styles.tableCard}>
              <Text style={styles.tableName}>{tournament.name}</Text>
              <Text style={styles.tableInfo}>Buy-in: ${tournament.buyIn}</Text>
              <Text style={styles.tableInfo}>Start: {tournament.startTime}</Text>
              <Text style={styles.tableInfo}>Players: {tournament.players}/{tournament.maxPlayers}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );

  const renderOffersTab = () => (
    <ScrollView style={styles.content}>
      <OfferCarousel 
        onOfferClick={(offerId) => {
          console.log('Offer clicked:', offerId);
          // TODO: Navigate to offer details
        }} 
      />
      <View style={{ padding: 16 }}>
        {offers.map((offer) => (
          <View key={offer.id} style={styles.offerCard}>
            <Ionicons name="gift" size={32} color="#10B981" />
            <Text style={styles.offerTitle}>{offer.title}</Text>
            <Text style={styles.offerDescription}>{offer.description}</Text>
            <View style={[styles.badge, { backgroundColor: '#2563EB', marginTop: 8 }]}>
              <Text style={styles.badgeText}>{offer.offer_type}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderFoodTab = () => (
    <FoodBeverageTab playerId={user.id} />
  );

  const renderSessionTab = () => (
    <View style={styles.content}>
      <ScrollView>
        <Text style={styles.sectionTitle}>Session Tracker</Text>
        <Text style={styles.emptyText}>Tap the floating button to view active session</Text>
      </ScrollView>
      <PlaytimeTracker playerId={user.id} />
    </View>
  );

  const renderBalanceTab = () => {
    const renderBalanceHeader = () => (
      <View style={styles.content}>
        {/* Dual Balance Display */}
        <View style={[styles.balanceCard, { backgroundColor: '#065F46', marginBottom: 16 }]}>
          <View style={styles.balanceHeader}>
            <Ionicons name="wallet" size={20} color="#6EE7B7" />
            <Text style={styles.balanceLabel}>Real Balance</Text>
          </View>
          <Text style={styles.balanceValue}>₹{balance.chip.toLocaleString()}</Text>
          <Text style={styles.balanceSubtext}>Cash deposits & buy-ins</Text>
        </View>

        <View style={[styles.balanceCard, { backgroundColor: '#78350F', marginBottom: 16 }]}>
          <View style={styles.balanceHeader}>
            <Ionicons name="card" size={20} color="#FCD34D" />
            <Text style={styles.balanceLabel}>Credit Balance</Text>
          </View>
          <Text style={styles.balanceValue}>₹{balance.cash.toLocaleString()}</Text>
          <Text style={styles.balanceSubtext}>Limit: ₹5,000.00</Text>
        </View>

        <View style={[styles.balanceCard, { backgroundColor: '#1E3A8A', marginBottom: 16 }]}>
          <View style={styles.balanceHeader}>
            <Ionicons name="add-circle" size={20} color="#93C5FD" />
            <Text style={styles.balanceLabel}>Total Available</Text>
          </View>
          <Text style={styles.balanceValue}>₹{(balance.chip + balance.cash).toLocaleString()}</Text>
          <Text style={styles.balanceSubtext}>Real + Credit combined</Text>
        </View>
      </View>
    );

    return (
      <View style={{ flex: 1 }}>
        {renderBalanceHeader()}
        <View style={{ flex: 1, paddingHorizontal: 16 }}>
          <PlayerTransactionHistory playerId={user.id} limit={10} />
        </View>
      </View>
    );
  };

  const renderProfileTab = () => (
    <ScrollView style={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Profile Information</Text>
        <View style={styles.profileRow}>
          <Text style={styles.profileLabel}>Name</Text>
          <Text style={styles.profileValue}>{user.firstName} {user.lastName}</Text>
        </View>
        <View style={styles.profileRow}>
          <Text style={styles.profileLabel}>Email</Text>
          <Text style={styles.profileValue}>{user.email}</Text>
        </View>
        <View style={styles.profileRow}>
          <Text style={styles.profileLabel}>Phone</Text>
          <Text style={styles.profileValue}>{user.phone}</Text>
        </View>
      </View>
      
      {/* VIP Points Display */}
      <View style={{ padding: 16 }}>
        <VipPointsDisplay userId={user.id} />
      </View>
    </ScrollView>
  );

  const renderFeedbackTab = () => (
    <View style={styles.content}>
      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Send Feedback</Text>
          <Text style={styles.emptyText}>Tap the chat button to send feedback or chat with support</Text>
        </View>
      </ScrollView>
      <PlayerChatSystem 
        playerId={parseInt(user.id)} 
        playerName={`${user.firstName} ${user.lastName}`}
      />
    </View>
  );

  const renderNotificationsTab = () => (
    <NotificationHistoryTab userId={user.id} />
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'game':
        return renderGameTab();
      case 'offers':
        return renderOffersTab();
      case 'food':
        return renderFoodTab();
      case 'session':
        return renderSessionTab();
      case 'balance':
        return renderBalanceTab();
      case 'profile':
        return renderProfileTab();
      case 'feedback':
        return renderFeedbackTab();
      case 'notifications':
        return renderNotificationsTab();
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Player Dashboard</Text>
          <Text style={styles.headerSubtitle}>Welcome back, {user.firstName}</Text>
        </View>
        <TouchableOpacity onPress={() => router.replace('/')}>
          <Ionicons name="log-out-outline" size={24} color="#60A5FA" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tabScrollView}
        contentContainerStyle={styles.tabContainer}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.tabActive]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Ionicons 
              name={tab.icon} 
              size={20} 
              color={activeTab === tab.id ? '#FFFFFF' : '#94A3B8'} 
            />
            <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
              {tab.label}
            </Text>
            {tab.id === 'notifications' && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>0</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Content */}
      <View style={styles.scrollView}>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  headerSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 2,
  },
  tabScrollView: {
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    maxHeight: 60,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#1E293B',
    marginRight: 8,
    position: 'relative',
  },
  tabActive: {
    backgroundColor: '#2563EB',
  },
  tabText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  notificationBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  tableCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 12,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tableName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  tableInfo: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 4,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  offerCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#10B981',
    marginBottom: 16,
    alignItems: 'center',
    minWidth: 200,
    marginRight: 12,
  },
  offerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 8,
    textAlign: 'center',
  },
  offerDescription: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
  },
  balanceCard: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  balanceLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  balanceValue: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 8,
  },
  balanceSubtext: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 4,
    opacity: 0.8,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  profileLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },
  profileValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    marginHorizontal: 16,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  toggleButtonActive: {
    backgroundColor: '#10B981',
  },
  toggleText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 32,
  },
});
