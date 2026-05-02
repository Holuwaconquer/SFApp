import { Ionicons } from "@expo/vector-icons";
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Animated,
    Dimensions,
    Easing,
    Pressable,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

const { width } = Dimensions.get('window');

// Mock data for tracking
const TRACKING_STEPS = [
  { id: 1, title: "Order Confirmed", time: "10:00 AM", completed: true },
  { id: 2, title: "Picked Up", time: "10:15 AM", completed: true },
  { id: 3, title: "On the Way", time: "10:30 AM", completed: true },
  { id: 4, title: "Near Destination", time: "10:45 AM", completed: false },
  { id: 5, title: "Delivered", time: "11:00 AM", completed: false },
];

const DELIVERY_DETAILS = {
  driver: {
    name: "Adeyi Olaniyan",
    rating: 4.8,
    vehicle: "Toyota Corolla - ABC123XY",
    phone: "+234 812 345 6789",
    avatarColor: "#4F46E5"
  },
  package: {
    id: "PKG-789012",
    weight: "2.5 kg",
    dimensions: "30x20x15 cm",
    fragile: true,
    instructions: "Handle with care. Call upon arrival."
  },
  eta: "11:00 AM",
  distance: "2.4 km remaining",
  currentLocation: "Camp Area, Abeokuta"
};

export default function Tracking() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { from, to, amount, date, time, jobId, serviceCategory, category, description } = params;
  const progress = React.useRef(new Animated.Value(0.6));
  const progressValueRef = React.useRef(0.6);
  const [showDetails, setShowDetails] = useState(false);
  const [estimatedTime, setEstimatedTime] = useState("15-20 mins");
  const [isSharing, setIsSharing] = useState(false);
  const pulseAnim = React.useRef(new Animated.Value(1));

  // Determine if this is a logistics service
  const isLogistics = serviceCategory === 'LOGISTICS' || !serviceCategory;

  // Different tracking steps based on service type
  const LOGISTICS_STEPS = [
    { id: 1, title: "Order Confirmed", time: "10:00 AM", completed: true },
    { id: 2, title: "Picked Up", time: "10:15 AM", completed: true },
    { id: 3, title: "On the Way", time: "10:30 AM", completed: true },
    { id: 4, title: "Near Destination", time: "10:45 AM", completed: false },
    { id: 5, title: "Delivered", time: "11:00 AM", completed: false },
  ];

  const NON_LOGISTICS_STEPS = [
    { id: 1, title: "Service Confirmed", time: "9:00 AM", completed: true },
    { id: 2, title: "Provider Assigned", time: "9:15 AM", completed: true },
    { id: 3, title: "On the Way", time: "9:30 AM", completed: true },
    { id: 4, title: "Arrived at Location", time: "9:45 AM", completed: false },
    { id: 5, title: "Service Started", time: "10:00 AM", completed: false },
    { id: 6, title: "Service Completed", time: "11:00 AM", completed: false },
  ];

  const trackingSteps = isLogistics ? LOGISTICS_STEPS : NON_LOGISTICS_STEPS;

  // Dynamic details based on service type
  const getServiceDetails = () => {
    if (isLogistics) {
      return {
        provider: {
          name: "Adeyi Olaniyan",
          rating: 4.8,
          vehicle: "Toyota Corolla - ABC123XY",
          phone: "+234 812 345 6789",
          avatarColor: "#4F46E5",
          title: "Driver"
        },
        item: {
          id: "PKG-789012",
          weight: "2.5 kg",
          dimensions: "30x20x15 cm",
          fragile: true,
          instructions: "Handle with care. Call upon arrival.",
          title: "Package"
        },
        eta: "11:00 AM",
        distance: "2.4 km remaining",
        currentLocation: "Camp Area, Abeokuta",
        status: "In Transit"
      };
    } else {
      return {
        provider: {
          name: "Sarah Johnson",
          rating: 4.9,
          specialty: "Professional Hair Stylist",
          phone: "+234 803 456 7890",
          avatarColor: "#EC4899",
          title: "Service Provider"
        },
        item: {
          id: "SRV-456789",
          service: category || "Beauty Care",
          duration: "3 hours",
          requirements: "Hair extensions, makeup kit, styling tools",
          instructions: description || "Professional hair styling and beauty services",
          title: "Service"
        },
        eta: "11:00 AM",
        distance: "1.2 km away",
        currentLocation: "Lekki Phase 1",
        status: "En Route"
      };
    }
  };

  const serviceDetails = getServiceDetails();

  // Simulate live progress
  useEffect(() => {
    const interval = setInterval(() => {
      const newValue = Math.min(0.9, progressValueRef.current + 0.05);
      progressValueRef.current = newValue;
      Animated.timing(progress.current, {
        toValue: newValue,
        duration: 30000,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start();
    }, 30000);

    // Pulsing animation for live tracking indicator
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim.current, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim.current, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    return () => clearInterval(interval);
  }, []);

  const handleShare = async () => {
    try {
      setIsSharing(true);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const result = await Share.share({
        message: isLogistics 
          ? `🚚 Tracking my delivery from ${from} to ${to}. Current location: ${serviceDetails.currentLocation}. Track live: https://riders.com/track/${jobId}`
          : `🛠️ Tracking my ${category} service. Provider: ${serviceDetails.provider.name}. Current status: ${serviceDetails.status}. Track live: https://riders.com/track/${jobId}`,
        title: isLogistics ? 'Delivery Tracking' : 'Service Tracking',
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share tracking information');
    } finally {
      setIsSharing(false);
    }
  };

  const handleCall = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      `Call ${serviceDetails.provider.title}`,
      `Call ${serviceDetails.provider.name} at ${serviceDetails.provider.phone}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => console.log('Calling...') },
      ]
    );
  };

  const handleEmergency = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'Emergency Support',
      'Contact emergency support?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Support', style: 'destructive' },
      ]
    );
  };

  const mapHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <style>
          body { 
            margin: 0; 
            padding: 0; 
            width: 100%;
            height: 100%;
          }
          html {
            width: 100%;
            height: 100%;
          }
          #map { 
            width: 100%; 
            height: 100%; 
          }
          .leaflet-control-attribution { 
            display: none; 
          }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          // Initialize map
          const map = L.map('map').setView([7.1969, 3.6753], 15);
          
          // Add tile layer
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19,
          }).addTo(map);
          
          // Add markers
          L.marker([7.1969, 3.6753])
            .addTo(map)
            .bindPopup('<b>Delivery Location</b><br>Abeokuta, Nigeria');
          
          // Add route line
          L.polyline([
            [7.1960, 3.6740],
            [7.1978, 3.6766]
          ], {
            color: 'blue',
            weight: 3,
            opacity: 0.7
          }).addTo(map);
        </script>
      </body>
    </html>
    `;

  const progressWidth = progress.current.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%']
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom','left','right']}>
      {/* Status Bar Background */}
      <LinearGradient
        colors={['#4F46E5', '#3730A3']}
        style={styles.statusBar}
      >
        <View style={styles.statusHeader}>
          <Pressable 
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </Pressable>
          <View style={styles.statusTitleContainer}>
            <Text style={styles.statusTitle}>Live Tracking</Text>
            <View style={styles.liveIndicator}>
              <Animated.View 
                style={[
                  styles.liveDot,
                  { transform: [{ scale: pulseAnim.current }] }
                ]} 
              />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          </View>
          <Pressable onPress={handleShare} style={styles.shareButton}>
            <Ionicons 
              name={isSharing ? "share-social" : "share-outline"} 
              size={22} 
              color="white" 
            />
          </Pressable>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <Animated.View 
              style={[
                styles.progressFill, 
                { width: progressWidth }
              ]} 
            />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>Picked Up</Text>
            <Text style={styles.progressLabel}>On the Way</Text>
            <Text style={styles.progressLabel}>Delivered</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Map Section */}
        <View style={styles.mapContainer}>
          <View style={styles.mapHeader}>
            <View style={styles.routeInfo}>
              <View style={styles.locationRow}>
                <View style={[styles.locationDot, styles.pickupDot]} />
                <Text style={styles.locationText} numberOfLines={1}>{from}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.locationRow}>
                <View style={[styles.locationDot, styles.deliveryDot]} />
                <Text style={styles.locationText} numberOfLines={1}>{to}</Text>
              </View>
            </View>
            <View style={styles.etaBadge}>
              <Ionicons name="time-outline" size={16} color="white" />
              <Text style={styles.etaText}>{estimatedTime}</Text>
            </View>
          </View>
          
          <View style={styles.mapWrapper}>
            <WebView
              style={styles.map}
              source={{ html: mapHTML }}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              startInLoadingState={true}
              scalesPageToFit={true}
              mixedContentMode="always"
              originWhitelist={['*']}
              onError={(syntheticEvent) => {
                const { nativeEvent } = syntheticEvent;
                console.warn('WebView error: ', nativeEvent);
              }}
              renderError={(errorDomain, errorCode, errorDesc) => (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                  <Text>Error loading map: {errorDesc}</Text>
                </View>
              )}
            />
            <View style={styles.mapOverlay}>
              <Pressable 
                style={styles.zoomButton}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <Ionicons name="add" size={20} color="#4F46E5" />
              </Pressable>
              <Pressable 
                style={styles.zoomButton}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <Ionicons name="remove" size={20} color="#4F46E5" />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Delivery Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.detailsHeader}>
            <Text style={styles.detailsTitle}>Delivery Details</Text>
            <Pressable 
              onPress={() => setShowDetails(!showDetails)}
              style={styles.toggleButton}
            >
              <Ionicons 
                name={showDetails ? "chevron-up" : "chevron-down"} 
                size={24} 
                color="#64748B" 
              />
            </Pressable>
          </View>

          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Ionicons name={isLogistics ? "cube-outline" : "construct-outline"} size={20} color="#4F46E5" />
              <Text style={styles.infoLabel}>{serviceDetails.item.title} ID</Text>
              <Text style={styles.infoValue}>{serviceDetails.item.id}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="calendar-outline" size={20} color="#4F46E5" />
              <Text style={styles.infoLabel}>{isLogistics ? 'Delivery' : 'Service'} Time</Text>
              <Text style={styles.infoValue}>{serviceDetails.eta}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="cash-outline" size={20} color="#4F46E5" />
              <Text style={styles.infoLabel}>Amount</Text>
              <Text style={styles.infoValue}>₦{amount}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="navigate-outline" size={20} color="#4F46E5" />
              <Text style={styles.infoLabel}>Distance</Text>
              <Text style={styles.infoValue}>{serviceDetails.distance}</Text>
            </View>
          </View>

          {showDetails && (
            <View style={styles.expandedDetails}>
              <View style={styles.detailSection}>
                <Text style={styles.sectionTitle}>{serviceDetails.item.title} Info</Text>
                {isLogistics ? (
                  <>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Weight:</Text>
                      <Text style={styles.detailValue}>{serviceDetails.item.weight}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Dimensions:</Text>
                      <Text style={styles.detailValue}>{serviceDetails.item.dimensions}</Text>
                    </View>
                    {serviceDetails.item.fragile && (
                      <View style={styles.warningBadge}>
                        <Ionicons name="warning-outline" size={16} color="#DC2626" />
                        <Text style={styles.warningText}>Fragile Item</Text>
                      </View>
                    )}
                  </>
                ) : (
                  <>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Service:</Text>
                      <Text style={styles.detailValue}>{serviceDetails.item.service}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Duration:</Text>
                      <Text style={styles.detailValue}>{serviceDetails.item.duration}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Requirements:</Text>
                      <Text style={styles.detailValue}>{serviceDetails.item.requirements}</Text>
                    </View>
                  </>
                )}
              </View>

              <View style={styles.detailSection}>
                <Text style={styles.sectionTitle}>Special Instructions</Text>
                <Text style={styles.instructionsText}>
                  {serviceDetails.item.instructions}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Provider Info Card */}
        <View style={styles.driverCard}>
          <View style={styles.driverHeader}>
            <View style={styles.driverInfo}>
              <View style={[styles.driverAvatar, { backgroundColor: serviceDetails.provider.avatarColor }]}>
                <Text style={styles.driverInitials}>
                  {serviceDetails.provider.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <View style={styles.driverDetails}>
                <Text style={styles.driverName}>{serviceDetails.provider.name}</Text>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={14} color="#FBBF24" />
                  <Text style={styles.ratingText}>{serviceDetails.provider.rating}</Text>
                  <Text style={styles.vehicleText}> • {isLogistics ? serviceDetails.provider.vehicle : serviceDetails.provider.specialty}</Text>
                </View>
              </View>
            </View>
            <View style={styles.actionButtons}>
              <Pressable 
                style={styles.callButton}
                onPress={handleCall}
              >
                <Ionicons name="call-outline" size={20} color="#4F46E5" />
              </Pressable>
              <Pressable 
                style={styles.messageButton}
                onPress={() => router.push("/(tabs)/messages")}
              >
                <Ionicons name="chatbubble-outline" size={20} color="white" />
              </Pressable>
            </View>
          </View>

          <View style={styles.currentLocation}>
            <Ionicons name="navigate" size={16} color="#4F46E5" />
            <Text style={styles.locationUpdate}>
              Currently at: <Text style={styles.locationHighlight}>{serviceDetails.currentLocation}</Text>
            </Text>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.timelineCard}>
          <Text style={styles.timelineTitle}>Delivery Timeline</Text>
          {trackingSteps.map((step, index) => (
            <View key={step.id} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View style={[
                  styles.timelineDot,
                  step.completed && styles.timelineDotCompleted
                ]}>
                  {step.completed ? (
                    <Ionicons name="checkmark" size={12} color="white" />
                  ) : (
                    <View style={styles.timelineInnerDot} />
                  )}
                </View>
                {index < trackingSteps.length - 1 && (
                  <View style={[
                    styles.timelineLine,
                    step.completed && styles.timelineLineCompleted
                  ]} />
                )}
              </View>
              <View style={styles.timelineContent}>
                <Text style={[
                  styles.timelineStep,
                  step.completed && styles.timelineStepCompleted
                ]}>
                  {step.title}
                </Text>
                <Text style={styles.timelineTime}>{step.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Emergency Button */}
        <Pressable 
          style={styles.emergencyButton}
          onPress={handleEmergency}
        >
          <Ionicons name="shield-outline" size={20} color="white" />
          <Text style={styles.emergencyText}>Emergency Support</Text>
        </Pressable>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <Pressable 
          style={styles.updateButton}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
        >
          <Ionicons name="refresh" size={20} color="#4F46E5" />
          <Text style={styles.updateText}>Refresh</Text>
        </Pressable>
        <Pressable 
          style={styles.completeButton}
          onPress={() => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert(
              'Delivery Complete',
              'Mark this delivery as complete?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Confirm', onPress: () => router.back() },
              ]
            );
          }}
        >
          <Text style={styles.completeText}>Mark as Delivered</Text>
          <Ionicons name="checkmark-circle" size={20} color="white" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  statusBar: {
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusTitleContainer: {
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  liveText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
    opacity: 0.9,
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    paddingHorizontal: 24,
  },
  progressBackground: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 3,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100,
  },
  mapContainer: {
    backgroundColor: 'white',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  routeInfo: {
    flex: 1,
    gap: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  pickupDot: {
    backgroundColor: '#10B981',
  },
  deliveryDot: {
    backgroundColor: '#EF4444',
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  divider: {
    width: 2,
    height: 12,
    backgroundColor: '#CBD5E1',
    marginLeft: 4,
  },
  etaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4F46E5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  etaText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
  },
  mapWrapper: {
    position: 'relative',
  },
  map: {
    width: '100%',
    height: 280,
  },
  mapOverlay: {
    position: 'absolute',
    right: 16,
    top: 16,
    gap: 8,
  },
  zoomButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailsCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  toggleButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoItem: {
    width: (width - 72) / 2,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 12,
    gap: 4,
  },
  infoLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    marginTop: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  expandedDetails: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  detailSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  warningBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
    marginTop: 8,
  },
  warningText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
  },
  instructionsText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
  },
  driverCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  driverHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverInitials: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
    marginLeft: 2,
  },
  vehicleText: {
    fontSize: 12,
    color: '#64748B',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 8,
  },
  locationUpdate: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
    flex: 1,
  },
  locationHighlight: {
    color: '#1E40AF',
    fontWeight: '600',
  },
  timelineCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  timelineTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 20,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 12,
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  timelineDotCompleted: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  timelineInnerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CBD5E1',
  },
  timelineLine: {
    width: 2,
    height: 40,
    backgroundColor: '#E2E8F0',
    marginTop: 4,
  },
  timelineLineCompleted: {
    backgroundColor: '#4F46E5',
  },
  timelineContent: {
    flex: 1,
  },
  timelineStep: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 4,
  },
  timelineStepCompleted: {
    color: '#1E293B',
  },
  timelineTime: {
    fontSize: 12,
    color: '#94A3B8',
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
    marginBottom: 16,
  },
  emergencyText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'white',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 34,
    flexDirection: 'row',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 16,
  },
  updateButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
  },
  updateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4F46E5',
  },
  completeButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
  },
  completeText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'white',
  },
});