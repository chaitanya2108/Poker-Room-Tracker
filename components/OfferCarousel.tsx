import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface OfferCarouselProps {
  onOfferClick: (offerId: string) => void;
}

interface Offer {
  id: string;
  title: string;
  description: string;
  offer_type: string;
  target_audience?: string;
  priority?: number;
}

export default function OfferCarousel({ onOfferClick }: OfferCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Mock offers - replace with actual API calls
  const offers: Offer[] = [
    {
      id: '1',
      title: 'Welcome Bonus',
      description: 'Special welcome offer for new players',
      offer_type: 'banner',
      target_audience: 'new_players',
      priority: 1,
    },
    {
      id: '2',
      title: 'Weekend Special',
      description: 'Extra chips this weekend',
      offer_type: 'carousel',
      target_audience: 'all',
      priority: 2,
    },
  ];

  const screenWidth = Dimensions.get('window').width;

  // Auto-scroll functionality
  useEffect(() => {
    if (offers.length <= 1) return;

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % offers.length;
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({ x: nextIndex * screenWidth, animated: true });
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, offers.length, screenWidth]);

  useEffect(() => {
    if (scrollViewRef.current && currentIndex !== undefined) {
      scrollViewRef.current.scrollTo({ x: currentIndex * screenWidth, animated: true });
    }
  }, [currentIndex, screenWidth]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    scrollViewRef.current?.scrollTo({ x: index * screenWidth, animated: true });
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % offers.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + offers.length) % offers.length);
  };

  if (offers.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No offers available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
          setCurrentIndex(index);
        }}
        scrollEventThrottle={16}
      >
        {offers.map((offer) => (
          <TouchableOpacity
            key={offer.id}
            style={[styles.offerCard, { width: screenWidth - 32 }]}
            onPress={() => onOfferClick(offer.id)}
            activeOpacity={0.9}
          >
            <View style={styles.offerImageContainer}>
              <Ionicons name="gift" size={64} color="#FFFFFF" />
              {offer.priority && offer.priority > 0 && (
                <View style={styles.priorityBadge}>
                  <Text style={styles.priorityText}>{offer.priority}</Text>
                </View>
              )}
              {offer.target_audience && (
                <View style={styles.audienceBadge}>
                  <Text style={styles.audienceText}>
                    {offer.target_audience.toUpperCase().replace('_', ' ')}
                  </Text>
                </View>
              )}
            </View>
            <View style={styles.offerContent}>
              <Text style={styles.offerTitle}>{offer.title}</Text>
              <Text style={styles.offerDescription} numberOfLines={2}>
                {offer.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Navigation buttons */}
      {offers.length > 1 && (
        <>
          <TouchableOpacity style={styles.navButtonLeft} onPress={prevSlide}>
            <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButtonRight} onPress={nextSlide}>
            <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </>
      )}

      {/* Dots indicator */}
      {offers.length > 1 && (
        <View style={styles.dotsContainer}>
          {offers.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.dot,
                index === currentIndex && styles.dotActive
              ]}
              onPress={() => goToSlide(index)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    position: 'relative',
  },
  offerCard: {
    backgroundColor: '#065F46',
    borderRadius: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#10B981',
  },
  offerImageContainer: {
    height: 180,
    backgroundColor: '#047857',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  priorityBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  priorityText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: 'bold',
  },
  audienceBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignItems: 'center',
  },
  audienceText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  offerContent: {
    padding: 16,
  },
  offerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  offerDescription: {
    color: '#D1D5DB',
    fontSize: 14,
  },
  navButtonLeft: {
    position: 'absolute',
    left: 8,
    top: '50%',
    transform: [{ translateY: -20 }],
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  navButtonRight: {
    position: 'absolute',
    right: 8,
    top: '50%',
    transform: [{ translateY: -20 }],
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6B7280',
  },
  dotActive: {
    backgroundColor: '#10B981',
    width: 24,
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

