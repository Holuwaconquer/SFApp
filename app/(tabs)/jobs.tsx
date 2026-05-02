import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Animated,
    Dimensions,
    FlatList,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CounterOfferModal } from "../../components/CounterOfferModal";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";

const { width } = Dimensions.get('window');

const TABS = [
  { id: "available", label: "Available Jobs", icon: "briefcase-outline", count: 8 },
  { id: "accepted", label: "My Offers", icon: "checkmark-circle-outline", count: 3 },
  { id: "active", label: "In Progress", icon: "play-circle-outline", count: 2 },
  { id: "completed", label: "Completed", icon: "checkmark-done-circle-outline", count: 5 },
];

// Mock user job offers - in real app, this would come from API
const MOCK_USER_JOBS = [
  {
    id: "1",
    title: "Move furniture to new apartment",
    description: "Need help moving furniture from old apartment to new one. Large items include sofa, bed, and dining table. Moving from Lekki to Ikoyi.",
    category: "moving",
    type: "logistics",
    budget: 15000,
    location: "Lagos, Nigeria",
    urgency: "normal",
    createdAt: "2024-01-15",
    userName: "Alex Johnson",
    userRating: 4.8,
    status: "available",
  },
  {
    id: "2",
    title: "Deliver documents to office",
    description: "Urgent delivery of legal documents to corporate office in Victoria Island. Documents must be handled with care.",
    category: "courier",
    type: "logistics",
    budget: 5000,
    location: "Victoria Island, Lagos",
    urgency: "high",
    createdAt: "2024-01-14",
    userName: "Sarah Wilson",
    userRating: 4.9,
    status: "available",
  },
  {
    id: "3",
    title: "Pick up groceries",
    description: "Pick up grocery list from Shoprite and deliver to my house. Need someone reliable and trustworthy.",
    category: "pickup",
    type: "logistics",
    budget: 8000,
    location: "Ikeja, Lagos",
    urgency: "normal",
    createdAt: "2024-01-14",
    userName: "Mike Johnson",
    userRating: 4.5,
    status: "available",
  },
  {
    id: "4",
    title: "Clean house after party",
    description: "Deep cleaning service needed after a large party. Includes kitchen, living room, and bathrooms. Party had about 50 guests.",
    category: "cleaning",
    type: "non-logistics",
    budget: 12000,
    location: "Surulere, Lagos",
    urgency: "high",
    createdAt: "2024-01-13",
    userName: "Emma Davis",
    userRating: 4.7,
    status: "available",
  },
  {
    id: "5",
    title: "Fix leaking faucet",
    description: "Kitchen faucet is leaking. Need a plumber to fix it. Have all necessary parts ready.",
    category: "repair",
    type: "non-logistics",
    budget: 6000,
    location: "Yaba, Lagos",
    urgency: "normal",
    createdAt: "2024-01-12",
    userName: "John Smith",
    userRating: 4.6,
    status: "accepted",
    myOffer: 5500,
  },
  {
    id: "6",
    title: "Install ceiling fan",
    description: "Need help installing a new ceiling fan in the living room. Have all tools and instructions ready.",
    category: "installation",
    type: "non-logistics",
    budget: 10000,
    location: "Ajah, Lagos",
    urgency: "low",
    createdAt: "2024-01-11",
    userName: "Lisa Brown",
    userRating: 4.8,
    status: "active",
    myOffer: 9000,
  },
];

export default function Jobs() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState((params.tab as string) || "available");
  const [scaleAnim] = useState(new Animated.Value(1));
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showCounterOfferModal, setShowCounterOfferModal] = useState(false);
  const [selectedJobForCounterOffer, setSelectedJobForCounterOffer] = useState<any>(null);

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

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return '#EF4444';
      case 'normal': return '#F97316';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'moving': return 'car';
      case 'courier': return 'document-text';
      case 'pickup': return 'bag';
      case 'cleaning': return 'sparkles';
      case 'repair': return 'build';
      case 'installation': return 'construct';
      default: return 'briefcase';
    }
  };

  const handleAcceptJob = (job: any) => {
    // Navigate to job details instead of showing alert
    router.push({
      pathname: "/delivery-details",
      params: {
        jobId: job.id,
        title: job.title,
        description: job.description,
        amount: job.budget,
        location: job.location,
        userName: job.userName,
        category: job.category,
        type: job.type,
        status: "available", // Job is being viewed from available tab
      }
    } as any);
  };

  const handleCounterOffer = (job: any) => {
    setSelectedJobForCounterOffer(job);
    setShowCounterOfferModal(true);
  };

  const handleCounterOfferSubmit = (amount: number) => {
    // Handle counter offer submission
    Alert.alert(
      "Counter Offer Sent",
      `Your counter offer of ₦${amount.toLocaleString()} has been sent to the client.`,
      [{ text: "OK" }]
    );
    setShowCounterOfferModal(false);
    setSelectedJobForCounterOffer(null);
  };

  const handleCancelJob = (job: any) => {
    Alert.alert(
      "Cancel Job",
      "Are you sure you want to cancel this job? This action cannot be undone.",
      [
        { text: "Keep Job", style: "cancel" },
        {
          text: "Cancel Job",
          style: "destructive",
          onPress: () => {
            // Mock cancellation - in real app, this would call API
            Alert.alert("Job Cancelled", "The job has been cancelled successfully.");
          },
        },
      ]
    );
  };

  const filteredJobs = MOCK_USER_JOBS.filter((job) => {
    const matchesTab =
      (activeTab === "available" && job.status === "available") ||
      (activeTab === "accepted" && job.status === "accepted") ||
      (activeTab === "active" && job.status === "active") ||
      (activeTab === "completed" && job.status === "completed");

    const matchesSearch = searchQuery === "" ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === null || job.category === selectedCategory;

    return matchesTab && matchesSearch && matchesCategory;
  });

  const renderJobItem = ({ item }: { item: any }) => {
    const isAvailable = activeTab === "available";
    const isAccepted = activeTab === "accepted";
    const isActive = activeTab === "active";
    const isCompleted = activeTab === "completed";

    return (
      <Pressable
        style={styles.jobCard}
        onPress={() => {
          animatePress();
          // Navigate to job details with appropriate status
          router.push({
            pathname: "/delivery-details",
            params: {
              jobId: item.id,
              title: item.title,
              description: item.description,
              amount: item.budget,
              location: item.location,
              userName: item.userName,
              category: item.category,
              type: item.type,
              status: activeTab, // Pass the current tab status
            }
          } as any);
        }}
      >
        <View style={styles.jobHeader}>
          <View style={styles.jobInfo}>
            <View style={styles.categoryIcon}>
              <Ionicons
                name={getCategoryIcon(item.category) as any}
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.jobDetails}>
              <Text style={styles.jobTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={styles.jobMeta}>
                <Ionicons name="person-outline" size={14} color="#64748B" />
                <Text style={styles.userName}>{item.userName}</Text>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={12} color="#FBBF24" />
                  <Text style={styles.ratingText}>{item.userRating}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.amountContainer}>
            <Text style={styles.amount}>₦{item.budget.toLocaleString()}</Text>
            {item.myOffer && (
              <Text style={styles.myOffer}>Your offer: ₦{item.myOffer.toLocaleString()}</Text>
            )}
          </View>
        </View>

        <Text style={styles.jobDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.jobFooter}>
          <View style={styles.footerLeft}>
            <View style={styles.locationContainer}>
              <Ionicons name="location-outline" size={14} color="#64748B" />
              <Text style={styles.locationText}>{item.location}</Text>
            </View>
            <Text style={styles.createdAt}>{item.createdAt}</Text>
          </View>

          <View style={[styles.urgencyBadge, { backgroundColor: `${getUrgencyColor(item.urgency)}20` }]}>
            <Text style={[styles.urgencyText, { color: getUrgencyColor(item.urgency) }]}>
              {item.urgency.charAt(0).toUpperCase() + item.urgency.slice(1)}
            </Text>
          </View>
        </View>

        {isAvailable && (
          <View style={styles.jobActions}>
            <Pressable
              style={[styles.actionButton, styles.acceptButton]}
              onPress={() => handleAcceptJob(item)}
            >
              <Text style={styles.acceptButtonText}>Accept Job</Text>
            </Pressable>
            <Pressable
              style={[styles.actionButton, styles.counterButton]}
              onPress={() => handleCounterOffer(item)}
            >
              <Text style={styles.counterButtonText}>Counter Offer</Text>
            </Pressable>
          </View>
        )}

        {isAccepted && (
          <View style={styles.jobActions}>
            <Pressable
              style={[styles.actionButton, styles.messageButton]}
              onPress={() => router.push("/(tabs)/messages")}
            >
              <Ionicons name="chatbubbles" size={16} color={colors.primary} />
              <Text style={styles.messageButtonText}>Message Client</Text>
            </Pressable>
            <Pressable
              style={[styles.actionButton, styles.cancelButton]}
              onPress={() => handleCancelJob(item)}
            >
              <Ionicons name="close-circle" size={16} color="#EF4444" />
              <Text style={styles.cancelButtonText}>Cancel Job</Text>
            </Pressable>
          </View>
        )}

        {isCompleted && (
          <View style={styles.jobStatusContainer}>
            <View style={styles.completedBadge}>
              <Ionicons name="checkmark-circle" size={12} color="#10B981" />
              <Text style={styles.completedBadgeText}>Completed</Text>
            </View>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient
        colors={['#2B7BEE', '#1A5FC8']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Job Offers</Text>
          <Text style={styles.headerSubtitle}>
            {filteredJobs.length} {activeTab === "available" ? "available" : activeTab} job{filteredJobs.length !== 1 ? "s" : ""}
          </Text>
        </View>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#64748B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search jobs..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {TABS.map((tab) => (
            <Pressable
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.activeTab]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Ionicons
                name={tab.icon as any}
                size={18}
                color={activeTab === tab.id ? "white" : "#64748B"}
              />
              <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
                {tab.label}
              </Text>
              <View style={[styles.tabBadge, activeTab === tab.id && styles.activeTabBadge]}>
                <Text style={[styles.tabBadgeText, activeTab === tab.id && styles.activeTabBadgeText]}>
                  {tab.count}
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Jobs List */}
      <FlatList
        data={filteredJobs}
        renderItem={renderJobItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.jobsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name={activeTab === "available" ? "briefcase-outline" : "checkmark-done-circle-outline"}
              size={64}
              color="#CBD5E1"
            />
            <Text style={styles.emptyTitle}>
              {activeTab === "available" ? "No available jobs" : `No ${activeTab} jobs`}
            </Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === "available"
                ? "New job offers will appear here when clients post them"
                : `Your ${activeTab} jobs will appear here`}
            </Text>
          </View>
        }
      />

      {/* Counter Offer Modal */}
      <CounterOfferModal
        isVisible={showCounterOfferModal}
        onClose={() => setShowCounterOfferModal(false)}
        onSubmit={handleCounterOfferSubmit}
        jobAmount={selectedJobForCounterOffer?.amount ?? 0}
        existingOffers={selectedJobForCounterOffer?.counterOffers ?? []}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: "center",
  },
  headerTitle: {
    ...typography.h2,
    color: "white",
    fontWeight: "700",
  },
  headerSubtitle: {
    ...typography.body,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 0,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    ...typography.body,
    color: "#1E293B",
  },
  tabsContainer: {
    padding: 20,
    paddingBottom: 0,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabText: {
    ...typography.body,
    color: "#64748B",
    fontWeight: "500",
    marginLeft: 6,
  },
  activeTabText: {
    color: "white",
  },
  tabBadge: {
    backgroundColor: "#F1F5F9",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
  },
  activeTabBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  tabBadgeText: {
    ...typography.caption,
    color: "#64748B",
    fontWeight: "600",
    fontSize: 12,
  },
  activeTabBadgeText: {
    color: "white",
  },
  jobsList: {
    padding: 20,
  },
  jobCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  jobInfo: {
    flexDirection: "row",
    flex: 1,
    marginRight: 12,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F0F9FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  jobDetails: {
    flex: 1,
  },
  jobTitle: {
    ...typography.h4,
    color: "#1E293B",
    marginBottom: 4,
  },
  jobMeta: {
    flexDirection: "row",
    alignItems: "center",
  },
  userName: {
    ...typography.caption,
    color: "#64748B",
    marginLeft: 4,
    marginRight: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    ...typography.caption,
    color: "#64748B",
    marginLeft: 2,
    fontSize: 12,
  },
  amountContainer: {
    alignItems: "flex-end",
  },
  amount: {
    ...typography.h4,
    color: colors.primary,
    fontWeight: "600",
  },
  myOffer: {
    ...typography.caption,
    color: "#64748B",
    marginTop: 2,
  },
  jobDescription: {
    ...typography.body,
    color: "#64748B",
    lineHeight: 20,
    marginBottom: 12,
  },
  jobFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerLeft: {
    flex: 1,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  locationText: {
    ...typography.caption,
    color: "#64748B",
    marginLeft: 4,
  },
  createdAt: {
    ...typography.caption,
    color: "#94A3B8",
  },
  urgencyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  urgencyText: {
    ...typography.caption,
    fontWeight: "500",
    fontSize: 12,
  },
  jobActions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  acceptButton: {
    backgroundColor: colors.primary,
  },
  acceptButtonText: {
    ...typography.body,
    color: "white",
    fontWeight: "600",
  },
  counterButton: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: colors.primary,
  },
  counterButtonText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: "600",
  },
  messageButton: {
    backgroundColor: "#F0F9FF",
  },
  messageButtonText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: "600",
    marginLeft: 6,
  },
  trackButton: {
    backgroundColor: "#F0F9FF",
  },
  trackButtonText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: "600",
    marginLeft: 6,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  },
  emptyTitle: {
    ...typography.h3,
    color: "#475569",
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    ...typography.body,
    color: "#64748B",
    textAlign: "center",
  },
  cancelButton: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  cancelButtonText: {
    ...typography.body,
    color: "#DC2626",
    fontWeight: "600",
    marginLeft: 6,
  },
  jobStatusContainer: {
    marginTop: 12,
    alignItems: "flex-end",
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FDF4",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  completedBadgeText: {
    ...typography.caption,
    color: "#166534",
    fontWeight: "600",
    fontSize: 12,
  },
});