import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface VipPointsDisplayProps {
  userId: string;
}

export function VipPointsDisplay({ userId }: VipPointsDisplayProps) {
  // Mock VIP data - replace with actual API calls
  const vipData = {
    totalVipPoints: 1250.5,
    breakdown: {
      bigBlindPoints: 450.2,
      avgBigBlind: 900,
      rsPlayedPoints: 600.3,
      totalRsPlayed: 2001,
      frequencyPoints: 200,
      visitFrequency: 1000,
    },
  };

  const handleRedeem = (redemptionType: string, pointsRequired: number) => {
    if (vipData.totalVipPoints < pointsRequired) {
      alert(`You need at least ${pointsRequired} VIP points for this redemption.`);
      return;
    }
    // TODO: Implement redemption API call
    console.log('Redeeming:', redemptionType, pointsRequired);
    alert(`Redemption request sent: ${redemptionType}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Text style={styles.headerTitle}>VIP Points System</Text>
        </View>
      </View>

      {/* Total Points */}
      <View style={styles.totalPointsContainer}>
        <Text style={styles.totalPointsValue}>{vipData.totalVipPoints.toFixed(1)}</Text>
        <Text style={styles.totalPointsLabel}>Total VIP Points</Text>
      </View>

      {/* Points Breakdown */}
      <View style={styles.breakdownContainer}>
        <Text style={styles.breakdownTitle}>Points Breakdown:</Text>
        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>
            Big Blind (₹{vipData.breakdown.avgBigBlind} × 0.5)
          </Text>
          <Text style={styles.breakdownValue}>
            {vipData.breakdown.bigBlindPoints.toFixed(1)}
          </Text>
        </View>
        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>
            Rs Played (₹{vipData.breakdown.totalRsPlayed} × 0.3)
          </Text>
          <Text style={styles.breakdownValue}>
            {vipData.breakdown.rsPlayedPoints.toFixed(1)}
          </Text>
        </View>
        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>
            Visit Frequency ({vipData.breakdown.visitFrequency} days × 0.2)
          </Text>
          <Text style={styles.breakdownValue}>
            {vipData.breakdown.frequencyPoints.toFixed(1)}
          </Text>
        </View>
      </View>

      {/* Redemption Options */}
      <View style={styles.redemptionContainer}>
        <Text style={styles.redemptionTitle}>Redemption Options:</Text>
        <TouchableOpacity
          style={[
            styles.redemptionButton,
            vipData.totalVipPoints < 500 && styles.redemptionButtonDisabled
          ]}
          onPress={() => handleRedeem('Tournament Ticket', 500)}
          disabled={vipData.totalVipPoints < 500}
        >
          <Text style={[
            styles.redemptionButtonText,
            vipData.totalVipPoints < 500 && styles.redemptionButtonTextDisabled
          ]}>
            Tournament Ticket (500 pts)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.redemptionButton,
            vipData.totalVipPoints < 300 && styles.redemptionButtonDisabled
          ]}
          onPress={() => handleRedeem('Buy-in Discount', 300)}
          disabled={vipData.totalVipPoints < 300}
        >
          <Text style={[
            styles.redemptionButtonText,
            vipData.totalVipPoints < 300 && styles.redemptionButtonTextDisabled
          ]}>
            Buy-in Discount (300 pts)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.redemptionButton,
            vipData.totalVipPoints < 1000 && styles.redemptionButtonDisabled
          ]}
          onPress={() => handleRedeem('Premium Product', 1000)}
          disabled={vipData.totalVipPoints < 1000}
        >
          <Text style={[
            styles.redemptionButtonText,
            vipData.totalVipPoints < 1000 && styles.redemptionButtonTextDisabled
          ]}>
            Premium Product (1000 pts)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Formula Display */}
      <View style={styles.formulaContainer}>
        <Text style={styles.formulaText}>
          <Text style={styles.formulaBold}>Formula:</Text> VIP Points = (Big Blind × 0.5) + (Rs Played × 0.3) + (Visit Frequency × 0.2)
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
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
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  totalPointsContainer: {
    backgroundColor: '#78350F',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  totalPointsValue: {
    color: '#FCD34D',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  totalPointsLabel: {
    color: '#FDE68A',
    fontSize: 14,
  },
  breakdownContainer: {
    marginBottom: 16,
  },
  breakdownTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  breakdownLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },
  breakdownValue: {
    color: '#FCD34D',
    fontSize: 14,
    fontWeight: '600',
  },
  redemptionContainer: {
    marginBottom: 16,
  },
  redemptionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  redemptionButton: {
    backgroundColor: '#334155',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#475569',
  },
  redemptionButtonDisabled: {
    backgroundColor: '#1E293B',
    opacity: 0.5,
  },
  redemptionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
  },
  redemptionButtonTextDisabled: {
    color: '#6B7280',
  },
  formulaContainer: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 12,
  },
  formulaText: {
    color: '#94A3B8',
    fontSize: 11,
    lineHeight: 16,
  },
  formulaBold: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

