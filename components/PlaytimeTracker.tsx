import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PlaytimeTrackerProps {
  playerId: string;
  gameStatus?: any;
}

export function PlaytimeTracker({ playerId, gameStatus }: PlaytimeTrackerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [liveTimer, setLiveTimer] = useState('00:00:00');
  const [session, setSession] = useState<any>(null);

  // Mock session data - replace with actual API calls
  useEffect(() => {
    // Simulate session data
    const mockSession = {
      id: '1',
      tableName: 'Table 1',
      gameType: 'Texas Hold\'em',
      stakes: '$1/$2',
      sessionStartTime: new Date().toISOString(),
      buyInAmount: 1000,
      isLive: true,
      sessionPhase: 'MINIMUM_PLAY',
      minPlayTimeCompleted: false,
      callTimeAvailable: false,
      callTimeActive: false,
      canCashOut: false,
    };
    setSession(mockSession);
  }, [playerId]);

  // Live timer update
  useEffect(() => {
    if (!session?.sessionStartTime) {
      setLiveTimer('00:00:00');
      return;
    }

    const updateLiveTimer = () => {
      const start = new Date(session.sessionStartTime);
      const now = new Date();
      const diff = Math.max(0, now.getTime() - start.getTime());

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      setLiveTimer(timeString);
    };

    updateLiveTimer();
    const interval = setInterval(updateLiveTimer, 1000);
    return () => clearInterval(interval);
  }, [session?.sessionStartTime]);

  const getPhaseStatus = () => {
    if (!session) return { phase: 'Unknown', description: '', timeRemaining: 0 };
    
    switch (session.sessionPhase) {
      case 'MINIMUM_PLAY':
        return {
          phase: 'Minimum Play Time',
          description: 'Must play 2 minutes minimum',
          timeRemaining: 2
        };
      case 'CALL_TIME_AVAILABLE':
        return {
          phase: 'Call Time Available',
          description: 'Can request call time',
          timeRemaining: 0
        };
      case 'CALL_TIME_ACTIVE':
        return {
          phase: 'Call Time Active',
          description: '2-minute countdown running',
          timeRemaining: session.callTimeRemaining || 0
        };
      case 'CASH_OUT_WINDOW':
        return {
          phase: 'Cash Out Window',
          description: '2-minute window to cash out',
          timeRemaining: session.cashOutTimeRemaining || 0
        };
      default:
        return {
          phase: 'Unknown',
          description: 'Session state unclear',
          timeRemaining: 0
        };
    }
  };

  // Don't render if no session
  if (!session) {
    return null;
  }

  const phaseStatus = getPhaseStatus();

  return (
    <>
      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setIsDialogOpen(true)}
      >
        <Ionicons name="play-circle" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Session Details Modal */}
      <Modal
        visible={isDialogOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsDialogOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <Ionicons name="time" size={20} color="#10B981" />
                <Text style={styles.modalTitle}>
                  Live Session - {session.tableName || 'Poker Table'}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setIsDialogOpen(false)}>
                <Ionicons name="close" size={24} color="#94A3B8" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              {/* Session Timer */}
              <View style={[styles.timerContainer, { marginBottom: 16 }]}>
                <Text style={styles.timerText}>{liveTimer}</Text>
                <Text style={styles.timerLabel}>Session Time</Text>
              </View>

              {/* Balance Info */}
              <View style={[styles.balanceContainer, { marginBottom: 16 }]}>
                <Text style={styles.balanceAmount}>₹{session.buyInAmount?.toLocaleString() || '0'}</Text>
                <Text style={styles.balanceLabel}>Buy-in</Text>
              </View>

              {/* Table Information */}
              <View style={[styles.infoCard, { marginBottom: 16 }]}>
                <Text style={styles.infoText}>
                  Table: {session.tableName || 'Unknown'}
                </Text>
                <Text style={styles.infoText}>
                  {session.gameType || 'Texas Hold\'em'} • {session.stakes || '₹1000/10000'}
                </Text>
              </View>

              {/* Current Phase Status */}
              <View style={[styles.phaseCard, { marginBottom: 16 }]}>
                <Text style={styles.phaseTitle}>Current Phase: {phaseStatus.phase}</Text>
                <Text style={styles.phaseDescription}>{phaseStatus.description}</Text>
                {phaseStatus.timeRemaining > 0 && (
                  <Text style={styles.phaseTime}>{phaseStatus.timeRemaining} minutes remaining</Text>
                )}
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    (!session.callTimeAvailable || session.callTimeActive) && styles.actionButtonDisabled
                  ]}
                  disabled={!session.callTimeAvailable || session.callTimeActive}
                >
                  <Ionicons 
                    name="time-outline" 
                    size={18} 
                    color={session.callTimeAvailable && !session.callTimeActive ? '#FFFFFF' : '#6B7280'} 
                  />
                  <Text style={[
                    styles.actionButtonText,
                    (!session.callTimeAvailable || session.callTimeActive) && styles.actionButtonTextDisabled
                  ]}>
                    {session.callTimeActive 
                      ? `Call Time: ${session.callTimeRemaining || 0}m left`
                      : 'Start Call Time'
                    }
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    styles.actionButtonGreen,
                    !session.canCashOut && styles.actionButtonDisabled
                  ]}
                  disabled={!session.canCashOut}
                >
                  <Ionicons 
                    name="arrow-forward" 
                    size={18} 
                    color={session.canCashOut ? '#FFFFFF' : '#6B7280'} 
                  />
                  <Text style={[
                    styles.actionButtonText,
                    !session.canCashOut && styles.actionButtonTextDisabled
                  ]}>
                    {session.canCashOut 
                      ? `Cash Out (${session.cashOutTimeRemaining || 0}m left)`
                      : 'Cash Out Unavailable'
                    }
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    zIndex: 1000,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1E293B',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  modalBody: {
    padding: 16,
  },
  timerContainer: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  timerLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },
  balanceContainer: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 4,
  },
  balanceLabel: {
    color: '#94A3B8',
    fontSize: 12,
  },
  infoCard: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  infoText: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 4,
  },
  phaseCard: {
    backgroundColor: '#1E3A8A',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#3B82F6',
    alignItems: 'center',
  },
  phaseTitle: {
    color: '#93C5FD',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  phaseDescription: {
    color: '#60A5FA',
    fontSize: 12,
    marginBottom: 8,
  },
  phaseTime: {
    color: '#BFDBFE',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F59E0B',
    borderRadius: 8,
    padding: 14,
    gap: 8,
  },
  actionButtonGreen: {
    backgroundColor: '#10B981',
  },
  actionButtonDisabled: {
    backgroundColor: '#374151',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  actionButtonTextDisabled: {
    color: '#6B7280',
  },
});

