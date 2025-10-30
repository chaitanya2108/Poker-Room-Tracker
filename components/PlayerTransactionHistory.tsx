import { Ionicons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, View } from 'react-native';

interface Transaction {
  id: number;
  player_id: number;
  type: string;
  amount: string;
  description: string;
  created_at: string;
  staff_id?: string;
}

interface PlayerTransactionHistoryProps {
  playerId: string;
  limit?: number;
}

export function PlayerTransactionHistory({ playerId, limit = 10 }: PlayerTransactionHistoryProps) {
  // Mock data - replace with actual API calls
  const transactions: Transaction[] = [
    {
      id: 1,
      player_id: parseInt(playerId),
      type: 'cash_in',
      amount: '5000',
      description: 'Initial deposit',
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      player_id: parseInt(playerId),
      type: 'table_buy_in',
      amount: '1000',
      description: 'Buy-in at Table 1',
      created_at: new Date(Date.now() - 3600000).toISOString(),
    },
  ];

  const getTransactionIcon = (type: string): keyof typeof Ionicons.glyphMap => {
    switch (type) {
      case 'cash_in': return 'add-circle';
      case 'cash_out': return 'drop-circle';
      case 'table_buy_in': return 'dice';
      case 'table_cash_out': return 'trophy';
      case 'add_credit': return 'card';
      case 'clear_credit': return 'refresh';
      default: return 'cash';
    }
  };

  const getTransactionLabel = (type: string) => {
    switch (type) {
      case 'cash_in':
      case 'funds_added': return 'Funds Added';
      case 'cash_out':
      case 'cashier_withdrawal': return 'Cash Withdrawal';
      case 'table_buy_in': return 'Table Buy-in';
      case 'table_cash_out': return 'Table Cash-out';
      case 'add_credit': return 'Add Credit';
      case 'clear_credit': return 'Clear Credit';
      default: return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
  };

  const getAmountColor = (type: string) => {
    switch (type) {
      case 'add_credit': return '#60A5FA';
      case 'clear_credit': return '#FB923C';
      case 'cash_in':
      case 'table_cash_out':
      case 'funds_added': return '#10B981';
      case 'cash_out':
      case 'cashier_withdrawal':
      case 'table_buy_in': return '#EF4444';
      default: return '#94A3B8';
    }
  };

  const getAmountPrefix = (type: string) => {
    switch (type) {
      case 'add_credit':
      case 'cash_in':
      case 'table_cash_out':
      case 'funds_added': return '+';
      case 'clear_credit':
      case 'cash_out':
      case 'cashier_withdrawal':
      case 'table_buy_in': return '-';
      default: return '';
    }
  };

  const renderTransaction = ({ item }: { item: Transaction }) => {
    const date = new Date(item.created_at);
    const iconName = getTransactionIcon(item.type);
    const amountColor = getAmountColor(item.type);
    const amountPrefix = getAmountPrefix(item.type);

    return (
      <View style={styles.transactionCard}>
        <View style={styles.transactionRow}>
          <View style={styles.transactionLeft}>
            <View style={styles.iconContainer}>
              <Ionicons name={iconName} size={24} color="#94A3B8" />
            </View>
            <View style={styles.transactionInfo}>
              <Text style={styles.transactionLabel}>{getTransactionLabel(item.type)}</Text>
              <Text style={styles.transactionDate}>
                {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
              {item.description && (
                <Text style={styles.transactionDescription}>{item.description}</Text>
              )}
              {item.staff_id && (
                <Text style={styles.transactionStaff}>Processed by: {item.staff_id}</Text>
              )}
            </View>
          </View>
          <Text style={[styles.transactionAmount, { color: amountColor }]}>
            {amountPrefix}₹{parseFloat(item.amount).toLocaleString()}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recent Transactions</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Last {limit} Transactions</Text>
        </View>
      </View>
      {transactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No transactions found</Text>
        </View>
      ) : (
        <FlatList
          data={transactions.slice(0, limit)}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderTransaction}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  badge: {
    backgroundColor: '#2563EB',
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
    padding: 16,
  },
  transactionCard: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  transactionLeft: {
    flexDirection: 'row',
    flex: 1,
    marginRight: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#334155',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  transactionDate: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 4,
  },
  transactionDescription: {
    color: '#6B7280',
    fontSize: 11,
    marginTop: 4,
  },
  transactionStaff: {
    color: '#6B7280',
    fontSize: 11,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 16,
  },
});

