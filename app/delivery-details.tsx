import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { CounterOfferModal } from "../components/CounterOfferModal";
import { colors } from "../theme/colors";

const { width } = Dimensions.get('window');

export default function DeliveryDetails() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const {
    jobId,
    title,
    description,
    amount,
    location,
    userName,
    category,
    type,
    status
  } = params;

  const [scaleAnim] = useState(new Animated.Value(1));
  const [accepted, setAccepted] = useState(false);
  const [showCounterOfferModal, setShowCounterOfferModal] = useState(false);

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      })
    ]).start();
  };

  const handleAccept = () => {
    animatePress();
    setAccepted(true);
    // Simulate acceptance process
    setTimeout(() => {
      Alert.alert("Job Accepted!", "You've successfully accepted this job. The client will be notified.", [
        { text: "OK", onPress: () => router.back() }
      ]);
    }, 1500);
  };

  const handleReject = () => {
    animatePress();
    router.back();
  };

  const handleCounterOffer = () => {
    setShowCounterOfferModal(true);
  };

  const handleCancelJob = () => {
    Alert.alert(
      "Cancel Job",
      "Are you sure you want to cancel this job? This action cannot be undone.",
      [
        { text: "Keep Job", style: "cancel" },
        {
          text: "Cancel Job",
          style: "destructive",
          onPress: () => {
            Alert.alert("Job Cancelled", "The job has been cancelled successfully.", [
              { text: "OK", onPress: () => router.back() }
            ]);
          },
        },
      ]
    );
  };

  const handleCounterOfferSubmit = (amount: number, reason: string) => {
    // Mock counter offer submission
    console.log('Counter offer submitted:', {
      jobId,
      proposedAmount: amount,
      reason: reason
    });

    Alert.alert("Counter Offer Sent", "Your counter offer has been sent to the client.");
    setShowCounterOfferModal(false);
  };

  // Dynamic title based on job type
  const getPageTitle = () => {
    if (type === "logistics") {
      return "Delivery Details";
    }
    return "Job Details";
  };

  // Check if job is already accepted
  const isAccepted = status === "accepted";
  const isActive = status === "active";
  const isCompleted = status === "completed";
  const isAvailable = status === "available";

  const deliveryDetails = {
    pickup: {
      address: "123, Main Street, Camp, Abeokuta, Ogun State",
      contact: {
        name: "Benjamin Johnson",
        phone: "+234 801 234 5678",
      },
      instructions: "Ring bell twice, package is at reception",
      timeframe: "Pickup by 10:30 AM"
    },
    dropoff: {
      address: "455, Side Road, Onikoko, Abeokuta, Ogun State",
      contact: {
        name: "Sarah Williams",
        phone: "+234 802 345 6789",
      },
      instructions: "Leave at front desk, call upon arrival",
      timeframe: "Deliver by 11:30 AM"
    },
    package: {
      type: "Medium-Sized Box",
      dimensions: "30 × 20 × 15 cm",
      weight: "2.5 kg",
      contents: "Electronics",
      fragile: true,
      insurance: "₦20,000"
    },
    payment: {
      base: 4000,
      bonus: 1000,
      total: 5000,
      paymentMethod: "Cash on Delivery",
      estimatedTime: "45-60 minutes",
      distance: "12 km"
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#2B7BEE', '#1A5FC8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientHeader}
      >
        <View style={styles.header}>
          <Pressable 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="white" />
          </Pressable>
          <Text style={styles.headerTitle}>{getPageTitle()}</Text>
          <View style={styles.headerRight} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Job Overview Card */}
        <View style={styles.jobOverviewCard}>
          <View style={styles.jobHeader}>
            <View style={styles.categoryIcon}>
              <Ionicons
                name={
                  category === 'moving' ? 'car' :
                  category === 'courier' ? 'document-text' :
                  category === 'pickup' ? 'bag' :
                  category === 'cleaning' ? 'sparkles' :
                  category === 'repair' ? 'build' :
                  category === 'installation' ? 'construct' :
                  'briefcase'
                }
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.jobTitleSection}>
              <Text style={styles.jobTitle}>{title}</Text>
              <View style={styles.jobMeta}>
                <Ionicons name="person-outline" size={14} color="#64748B" />
                <Text style={styles.userName}>{userName}</Text>
                <View style={styles.jobTypeBadge}>
                  <Text style={styles.jobTypeText}>
                    {type === 'logistics' ? 'Delivery' : 'Service'}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.amountContainer}>
              <Text style={styles.amount}>₦{parseInt(amount as string).toLocaleString()}</Text>
            </View>
          </View>

          <Text style={styles.jobDescription}>{description}</Text>

          <View style={styles.jobDetails}>
            <View style={styles.detailItem}>
              <Ionicons name="location-outline" size={16} color="#64748B" />
              <Text style={styles.detailText}>{location}</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="pricetag-outline" size={16} color="#64748B" />
              <Text style={styles.detailText}>{category}</Text>
            </View>
          </View>

          {/* Status Badge */}
          {isAccepted && (
            <View style={styles.statusBadge}>
              <Ionicons name="checkmark-circle" size={16} color="#10B981" />
              <Text style={styles.statusBadgeText}>Accepted</Text>
            </View>
          )}
          {isActive && (
            <View style={styles.statusBadge}>
              <Ionicons name="play-circle" size={16} color="#F59E0B" />
              <Text style={styles.statusBadgeText}>In Progress</Text>
            </View>
          )}
          {isCompleted && (
            <View style={styles.statusBadge}>
              <Ionicons name="checkmark-done-circle" size={16} color="#10B981" />
              <Text style={styles.statusBadgeText}>Completed</Text>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        {isAvailable && (
          <View style={styles.actionButtonsGroup}>
            <View style={styles.actionButtons}>
              <Pressable 
                style={styles.rejectButton}
                onPress={handleReject}
                disabled={accepted}
              >
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                  <Text style={styles.rejectButtonText}>Reject Job</Text>
                </Animated.View>
              </Pressable>

              <Pressable 
                style={styles.counterOfferButton}
                onPress={handleCounterOffer}
                disabled={accepted}
              >
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                  <Text style={styles.counterOfferButtonText}>Make Counter Offer</Text>
                </Animated.View>
              </Pressable>

            </View>
            <Pressable 
              style={[
                styles.acceptButton,
                accepted && styles.acceptButtonDisabled
              ]}
              onPress={handleAccept}
              disabled={accepted}
            >
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                {accepted ? (
                  <View style={styles.acceptingContainer}>
                    <Text style={styles.acceptingText}>Accepting...</Text>
                  </View>
                ) : (
                  <>
                    <Text style={styles.acceptButtonText}>Accept Job</Text>
                    <Text style={styles.acceptButtonSubtext}>₦{parseInt(amount as string).toLocaleString()}</Text>
                  </>
                )}
              </Animated.View>
            </Pressable>
          </View>
        )}

        {isAccepted && (
          <View style={styles.acceptedActions}>
            <Pressable 
              style={styles.messageButton}
              onPress={() => router.push("/(tabs)/messages")}
            >
              <Ionicons name="chatbubbles" size={16} color={colors.primary} />
              <Text style={styles.messageButtonText}>Message Client</Text>
            </Pressable>
            <Pressable 
              style={styles.cancelButton}
              onPress={handleCancelJob}
            >
              <Ionicons name="close-circle" size={16} color="#EF4444" />
              <Text style={styles.cancelButtonText}>Cancel Job</Text>
            </Pressable>
          </View>
        )}

        {isActive && (
          <View style={styles.activeActions}>
            <Pressable 
              style={styles.trackButton}
              onPress={() => router.push("/tracking")}
            >
              <Ionicons name="navigate" size={16} color={colors.primary} />
              <Text style={styles.trackButtonText}>Track Progress</Text>
            </Pressable>
            {type === "non-logistics" && (
              <Pressable 
                style={styles.cancelJobButton}
                onPress={handleCancelJob}
              >
                <Text style={styles.cancelJobButtonText}>Cancel Job</Text>
              </Pressable>
            )}
          </View>
        )}

        {/* Terms & Conditions */}
        <View style={styles.termsCard}>
          <Ionicons name="shield-checkmark-outline" size={18} color="#64748B" />
          <Text style={styles.termsText}>
            By accepting, you agree to our Terms of Service and confirm that you have verified all job details.
          </Text>
        </View>
      </ScrollView>

      {/* Counter Offer Modal */}
      <CounterOfferModal
        isVisible={showCounterOfferModal}
        onClose={() => setShowCounterOfferModal(false)}
        onSubmit={handleCounterOfferSubmit}
        jobAmount={parseInt(amount as string)}
        existingOffers={[]}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  gradientHeader: {
    paddingTop: 60,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: 'white',
    letterSpacing: 0.5,
  },
  headerRight: {
    width: 40,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  jobOverviewCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#b5b5b5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  jobHeader: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    // marginRight: 16,
  },
  jobTitleSection: {
    flex: 1,
    marginRight: 12,
  },
  jobTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  jobMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 4,
    marginRight: 8,
  },
  jobTypeBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  jobTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  jobDescription: {
    fontSize: 16,
    color: '#64748B',
    lineHeight: 24,
    marginBottom: 16,
  },
  jobDetails: {
    gap: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 16,
  },
  statusBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#166534',
    marginLeft: 6,
  },
  actionButtons: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 12,
  },
  actionButtonsGroup: {
    flexDirection: 'column',
    gap: 12,
    marginBottom: 24,
  },
  rejectButton: {
    flex: 1,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  rejectButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#DC2626',
  },
  counterOfferButton: {
    flex: 1,
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  counterOfferButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D97706',
  },
  acceptButton: {
    flex: 2,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  acceptButtonDisabled: {
    backgroundColor: '#CBD5E1',
  },
  acceptButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'white',
  },
  acceptButtonSubtext: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  acceptingContainer: {
    alignItems: 'center',
  },
  acceptingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
  },
  acceptedActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  messageButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  messageButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 8,
  },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
    marginLeft: 8,
  },
  activeActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  trackButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  trackButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 8,
  },
  cancelJobButton: {
    flex: 1,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  cancelJobButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
  },
  termsCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'flex-start',
    shadowColor: '#b5b5b5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  termsText: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 12,
    lineHeight: 20,
    flex: 1,
  },
});