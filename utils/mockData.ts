/**
 * Mock Data for SF App
 * Enhanced with authentication, PIN/OTP, and service types
 */

import { JOB_STATUS, JOB_SUB_STATUS, LOGISTICS_TYPES, SERVICE_CATEGORIES } from '../constants/serviceTypes';

// User Data with Authentication
export const MOCK_USER = {
  id: 'USR-001',
  user_id: 'SF2025001', // Unique user identifier
  name: 'David John',
  email: 'david.john@example.com',
  phone: '+2348123456789',
  role: 'provider',
  pin: '1234', // 4-digit PIN for transactions
  otp: '123456', // Current OTP for verification
  otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes from now
  isVerified: true,
  balance: 128000,
  avatar: 'DJ',
  rating: 4.8,
  completedJobs: 12,
  earnings: {
    today: 4500,
    thisWeek: 18200,
    thisMonth: 52800,
    total: 128000
  }
};

// Enhanced Job Data with Non-Logistics Services
export const MOCK_JOBS = {
  available: [
    {
      id: 1,
      from: "Camp",
      to: "Onikoko",
      amount: 4500,
      date: "Apr 30, 2025",
      time: "10:00 AM",
      distance: "12 km",
      estimatedTime: "45 mins",
      pickupTime: "10:30 AM",
      expectedDeliveryTime: "11:15 AM",
      priority: "high",
      category: LOGISTICS_TYPES.COURIER,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      status: JOB_STATUS.AVAILABLE,
      counterOffers: [],
      isCounterOfferAllowed: true,
      // Logistics specific fields
      packageType: 'Documents',
      weight: '2kg',
      dimensions: '30x20x10 cm',
      isFragile: false
    },
    {
      id: 2,
      from: "Ifo",
      to: "Lafenwa",
      amount: 3500,
      date: "Apr 30, 2025",
      time: "2:30 PM",
      distance: "8 km",
      estimatedTime: "30 mins",
      pickupTime: "3:00 PM",
      expectedDeliveryTime: "3:30 PM",
      priority: "medium",
      category: LOGISTICS_TYPES.COURIER,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      status: JOB_STATUS.AVAILABLE,
      counterOffers: [],
      isCounterOfferAllowed: true,
      packageType: 'Small Package',
      weight: '1.5kg',
      dimensions: '25x15x8 cm',
      isFragile: true
    },
    {
      id: 3,
      from: "Alagbada",
      to: "Owode",
      amount: 5000,
      date: "May 1, 2025",
      time: "9:00 AM",
      distance: "15 km",
      estimatedTime: "55 mins",
      pickupTime: "9:30 AM",
      expectedDeliveryTime: "10:25 AM",
      priority: "low",
      category: LOGISTICS_TYPES.MOVERS,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      status: JOB_STATUS.AVAILABLE,
      counterOffers: [],
      isCounterOfferAllowed: true,
      packageType: 'Furniture',
      weight: '45kg',
      dimensions: '200x80x60 cm',
      isFragile: true
    },
    {
      id: 4,
      from: "Panshin",
      to: "Ibadan",
      amount: 6000,
      date: "May 1, 2025",
      time: "11:30 AM",
      distance: "18 km",
      estimatedTime: "1 hr 10 mins",
      pickupTime: "12:00 PM",
      expectedDeliveryTime: "1:10 PM",
      priority: "high",
      category: LOGISTICS_TYPES.DELIVERY,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      status: JOB_STATUS.AVAILABLE,
      counterOffers: [],
      isCounterOfferAllowed: true,
      packageType: 'General Delivery',
      weight: '8kg',
      dimensions: '50x30x25 cm',
      isFragile: false
    },
    // Non-Logistics Services
    {
      id: 11,
      from: "Ikeja",
      to: "Ikeja", // Same location for non-logistics
      amount: 3200,
      date: "Apr 30, 2025",
      time: "1:00 PM",
      priority: "medium",
      category: SERVICE_CATEGORIES.MAINTENANCE,
      serviceCategory: SERVICE_CATEGORIES.MAINTENANCE,
      status: JOB_STATUS.AVAILABLE,
      counterOffers: [],
      isCounterOfferAllowed: true,
      // Non-logistics specific fields
      description: "AC unit maintenance and repair - Split system needs cleaning and refrigerant check",
      timeNeeded: "2 hours",
      expectedCompletionTime: "3:00 PM",
      serviceAddress: "15 Allen Avenue, Ikeja",
      contactPerson: "Mr. Adebayo",
      contactPhone: "+2348123456789",
      requirements: ["Tools", "Refrigerant gauge", "Cleaning supplies"]
    },
    {
      id: 12,
      from: "Lekki",
      to: "Lekki",
      amount: 4500,
      date: "May 1, 2025",
      time: "10:00 AM",
      priority: "high",
      category: SERVICE_CATEGORIES.BEAUTY_CARE,
      serviceCategory: SERVICE_CATEGORIES.BEAUTY_CARE,
      status: JOB_STATUS.AVAILABLE,
      counterOffers: [],
      isCounterOfferAllowed: true,
      description: "Professional hair styling and beauty services - Braids and makeup for wedding",
      timeNeeded: "3 hours",
      expectedCompletionTime: "1:00 PM",
      serviceAddress: "22 Admiralty Way, Lekki",
      contactPerson: "Ms. Johnson",
      contactPhone: "+2348234567890",
      requirements: ["Hair extensions", "Makeup kit", "Styling tools"]
    },
  ],
  accepted: [
    {
      id: 5,
      from: "Mowe",
      to: "Lekki",
      amount: 4000,
      date: "Apr 29, 2025",
      time: "3:00 PM",
      distance: "10 km",
      estimatedTime: "40 mins",
      pickupTime: "3:30 PM",
      expectedDeliveryTime: "4:10 PM",
      status: JOB_SUB_STATUS.PICKED,
      category: LOGISTICS_TYPES.DELIVERY,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      counterOffers: [],
      isCounterOfferAllowed: false,
      packageType: 'Electronics',
      weight: '3kg',
      dimensions: '40x30x15 cm',
      isFragile: true
    },
    {
      id: 6,
      from: "Sango",
      to: "Ota",
      amount: 3800,
      date: "Apr 28, 2025",
      time: "8:00 AM",
      distance: "9 km",
      estimatedTime: "35 mins",
      pickupTime: "8:30 AM",
      expectedDeliveryTime: "9:05 AM",
      status: JOB_SUB_STATUS.SCHEDULED,
      category: LOGISTICS_TYPES.COURIER,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      counterOffers: [],
      isCounterOfferAllowed: false,
      packageType: 'Documents',
      weight: '0.5kg',
      dimensions: '30x21x1 cm',
      isFragile: false
    },
  ],
  active: [
    {
      id: 7,
      from: "Sagamu",
      to: "Remo",
      amount: 5500,
      date: "Apr 30, 2025",
      time: "1:00 PM",
      distance: "14 km",
      estimatedTime: "50 mins",
      pickupTime: "1:30 PM",
      expectedDeliveryTime: "2:20 PM",
      status: JOB_SUB_STATUS.IN_PROGRESS,
      progress: 65,
      category: LOGISTICS_TYPES.MOVERS,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      counterOffers: [],
      isCounterOfferAllowed: false,
      packageType: 'Household Items',
      weight: '120kg',
      dimensions: 'Multiple boxes',
      isFragile: true,
      // Tracking states for logistics
      trackingState: 'on_the_way', // confirmed -> picked_up -> on_the_way -> delivered
      currentLocation: { lat: 6.8333, lng: 3.3833 },
      driverInfo: {
        name: 'Adeyi Olaniyan',
        phone: '+2348123456789',
        rating: 4.8,
        vehicle: 'Toyota Hiace - ABC123XY'
      }
    },
    // Non-logistics active job
    {
      id: 13,
      from: "Victoria Island",
      to: "Victoria Island",
      amount: 2800,
      date: "Apr 30, 2025",
      time: "9:00 AM",
      priority: "medium",
      category: SERVICE_CATEGORIES.CLEANING,
      serviceCategory: SERVICE_CATEGORIES.CLEANING,
      status: JOB_SUB_STATUS.IN_PROGRESS,
      progress: 40,
      counterOffers: [],
      isCounterOfferAllowed: false,
      description: "Deep cleaning service for 3-bedroom apartment",
      timeNeeded: "4 hours",
      expectedCompletionTime: "1:00 PM",
      serviceAddress: "45 Bourdillon Road, VI",
      contactPerson: "Mrs. Okon",
      contactPhone: "+2348345678901",
      requirements: ["Cleaning supplies", "Vacuum cleaner", "Mop and bucket"],
      // Non-logistics tracking
      trackingState: 'in_progress', // scheduled -> started -> in_progress -> completed
      serviceProvider: {
        name: 'CleanPro Services',
        phone: '+2348456789012',
        rating: 4.6
      }
    },
  ],
  completed: [
    {
      id: 8,
      from: "Epe",
      to: "Lagos",
      amount: 4200,
      date: "Apr 25, 2025",
      time: "4:00 PM",
      distance: "13 km",
      deliveredAt: "4:45 PM",
      rating: 5,
      category: LOGISTICS_TYPES.DELIVERY,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      counterOffers: [],
      isCounterOfferAllowed: false,
      packageType: 'Groceries',
      weight: '5kg',
      dimensions: '35x25x20 cm',
      isFragile: false
    },
    {
      id: 9,
      from: "Badagry",
      to: "Lekki",
      amount: 3900,
      date: "Apr 24, 2025",
      time: "10:30 AM",
      distance: "11 km",
      deliveredAt: "11:15 AM",
      rating: 4,
      category: LOGISTICS_TYPES.COURIER,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      counterOffers: [],
      isCounterOfferAllowed: false,
      packageType: 'Legal Documents',
      weight: '0.8kg',
      dimensions: '32x24x2 cm',
      isFragile: false
    },
    {
      id: 10,
      from: "Ikorodu",
      to: "VI",
      amount: 5800,
      date: "Apr 23, 2025",
      time: "2:00 PM",
      distance: "16 km",
      deliveredAt: "2:55 PM",
      rating: 5,
      category: LOGISTICS_TYPES.MOVERS,
      serviceCategory: SERVICE_CATEGORIES.LOGISTICS,
      counterOffers: [],
      isCounterOfferAllowed: false,
      packageType: 'Office Furniture',
      weight: '85kg',
      dimensions: '180x70x50 cm',
      isFragile: true
    },
    // Non-logistics completed job
    {
      id: 14,
      from: "Surulere",
      to: "Surulere",
      amount: 3500,
      date: "Apr 28, 2025",
      time: "11:00 AM",
      completedAt: "2:30 PM",
      rating: 5,
      category: SERVICE_CATEGORIES.MAINTENANCE,
      serviceCategory: SERVICE_CATEGORIES.MAINTENANCE,
      counterOffers: [],
      isCounterOfferAllowed: false,
      description: "Plumbing repair - leaking faucet and pipe replacement",
      timeNeeded: "3.5 hours",
      serviceAddress: "78 Ogunlana Drive, Surulere",
      contactPerson: "Mr. Adeyemi",
      contactPhone: "+2348567890123",
      requirements: ["Pipe wrench", "Plumber's tape", "Replacement pipes"]
    },
  ],
};

// Enhanced Transaction History with new categories
export const MOCK_TRANSACTIONS = [
  {
    id: 1,
    type: 'earning',
    title: "Job Payment - Courier",
    amount: 4500,
    date: "Apr 29, 2025",
    time: "3:00 PM",
    category: "Earning",
    icon: "cash-outline",
    jobId: 8,
    description: "Payment for delivery job from Epe to Lagos"
  },
  {
    id: 2,
    type: 'withdrawal',
    title: "Bank Transfer",
    amount: -25000,
    date: "Apr 28, 2025",
    time: "10:15 AM",
    category: "Withdrawal",
    icon: "card-outline",
    bankName: "Sterling Bank",
    accountNumber: "****1234",
    reference: "WD-20250428-001"
  },
  {
    id: 3,
    type: 'earning',
    title: "Job Payment - Maintenance",
    amount: 3500,
    date: "Apr 28, 2025",
    time: "2:30 PM",
    category: "Earning",
    icon: "cash-outline",
    jobId: 14,
    description: "Payment for plumbing repair service"
  },
  {
    id: 4,
    type: 'transfer',
    title: "Transfer to Tunde George",
    amount: -7500,
    date: "Apr 27, 2025",
    time: "4:45 PM",
    category: "Transfer",
    icon: "swap-horizontal-outline",
    recipient: "Tunde George",
    recipientId: "USR-002",
    reference: "TX-20250427-001"
  },
  {
    id: 5,
    type: 'earning',
    title: "Job Payment - Movers",
    amount: 5800,
    date: "Apr 26, 2025",
    time: "11:20 AM",
    category: "Earning",
    icon: "cash-outline",
    jobId: 10,
    description: "Payment for office furniture moving"
  },
  {
    id: 6,
    type: 'deposit',
    title: "Card Deposit",
    amount: 50000,
    date: "Apr 25, 2025",
    time: "9:00 AM",
    category: "Deposit",
    icon: "add-circle-outline",
    cardType: "Mastercard",
    cardLast4: "****5678",
    reference: "DP-20250425-001"
  },
  {
    id: 7,
    type: 'transfer',
    title: "Transfer to Ola Mide",
    amount: -3000,
    date: "Apr 24, 2025",
    time: "7:30 PM",
    category: "Transfer",
    icon: "swap-horizontal-outline",
    recipient: "Ola Mide",
    recipientId: "USR-003",
    reference: "TX-20250424-001"
  },
  {
    id: 8,
    type: 'earning',
    title: "Job Payment - Courier",
    amount: 3900,
    date: "Apr 23, 2025",
    time: "1:15 PM",
    category: "Earning",
    icon: "cash-outline",
    jobId: 9,
    description: "Payment for document delivery"
  },
  {
    id: 9,
    type: 'service_fee',
    title: "Platform Fee",
    amount: -250,
    date: "Apr 23, 2025",
    time: "1:15 PM",
    category: "Service Fee",
    icon: "remove-circle-outline",
    description: "Platform service charge for job #9"
  },
  {
    id: 10,
    type: 'deposit',
    title: "Bank Deposit",
    amount: 15000,
    date: "Apr 22, 2025",
    time: "3:45 PM",
    category: "Deposit",
    icon: "add-circle-outline",
    bankName: "Access Bank",
    accountNumber: "****9012",
    reference: "DP-20250422-001"
  }
];

// Enhanced Messages with Actions
export const MOCK_CONVERSATIONS = [
  {
    id: 1,
    name: "Adeyi Olaniyan",
    lastMessage: "Thanks for the delivery, it was quick!",
    timestamp: "2 mins ago",
    unread: true,
    unreadCount: 3,
    avatarColor: "#4F46E5",
    isOnline: true,
    jobId: "JOB-001",
    deliveryStatus: "Delivered",
    userId: "USR-002",
    userProfile: {
      rating: 4.8,
      completedJobs: 45,
      joinedDate: "Jan 2024",
      specialization: "Courier Services"
    }
  },
  {
    id: 2,
    name: "Kemi Adebayo",
    lastMessage: "When will you be available for pickup?",
    timestamp: "15 mins ago",
    unread: false,
    unreadCount: 0,
    avatarColor: "#10B981",
    isOnline: false,
    jobId: "JOB-002",
    deliveryStatus: "In Progress",
    userId: "USR-004",
    userProfile: {
      rating: 4.6,
      completedJobs: 28,
      joinedDate: "Mar 2024",
      specialization: "General Delivery"
    }
  },
  {
    id: 3,
    name: "Tunde George",
    lastMessage: "Package received successfully ✅",
    timestamp: "1 hour ago",
    unread: false,
    unreadCount: 0,
    avatarColor: "#F59E0B",
    isOnline: true,
    jobId: "JOB-003",
    deliveryStatus: "Completed",
    userId: "USR-005",
    userProfile: {
      rating: 4.9,
      completedJobs: 67,
      joinedDate: "Dec 2023",
      specialization: "Moving Services"
    }
  }
];

// Mock Messages for Chat
export const MOCK_MESSAGES = {
  1: [ // Conversation with Adeyi Olaniyan
    {
      id: 1,
      sender: "other",
      text: "Hi! I received your package. Thanks for the quick delivery!",
      timestamp: "10:30 AM",
      status: "read"
    },
    {
      id: 2,
      sender: "self",
      text: "You're welcome! Glad it arrived safely. How was the service?",
      timestamp: "10:32 AM",
      status: "read"
    },
    {
      id: 3,
      sender: "other",
      text: "Excellent! Will definitely use your service again. 5 stars! ⭐⭐⭐⭐⭐",
      timestamp: "10:35 AM",
      status: "read"
    },
    {
      id: 4,
      sender: "self",
      text: "Thank you for the feedback! Have a great day!",
      timestamp: "10:36 AM",
      status: "read"
    },
    {
      id: 5,
      sender: "other",
      text: "Thanks for the delivery, it was quick!",
      timestamp: "2 mins ago",
      status: "delivered"
    }
  ],
  2: [ // Conversation with Kemi Adebayo
    {
      id: 6,
      sender: "other",
      text: "Hello, I need to send a package to Lagos Island",
      timestamp: "9:00 AM",
      status: "read"
    },
    {
      id: 7,
      sender: "self",
      text: "Hi Kemi! I'd be happy to help. What's the pickup location?",
      timestamp: "9:05 AM",
      status: "read"
    },
    {
      id: 8,
      sender: "other",
      text: "It's at 15 Marina Street, Lagos Island. The package is ready now.",
      timestamp: "9:10 AM",
      status: "read"
    },
    {
      id: 9,
      sender: "self",
      text: "Perfect! I can pick it up in about 30 minutes. Should I call when I'm there?",
      timestamp: "9:12 AM",
      status: "read"
    },
    {
      id: 10,
      sender: "other",
      text: "Yes please. When will you be available for pickup?",
      timestamp: "15 mins ago",
      status: "delivered"
    }
  ]
};

// Service Options for new job creation
export const SERVICE_OPTIONS = [
  {
    id: 'logistics',
    title: 'Logistics & Delivery',
    description: 'Courier, movers, and delivery services',
    icon: 'car-outline',
    color: '#2B7BEE',
    subcategories: [
      { id: 'courier', name: 'Courier', description: 'Small packages and documents' },
      { id: 'movers', name: 'Movers', description: 'Furniture and large items' },
      { id: 'delivery', name: 'Delivery', description: 'General delivery services' }
    ]
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Repairs',
    description: 'Home and appliance repairs',
    icon: 'construct-outline',
    color: '#10B981',
    subcategories: [
      { id: 'electrical', name: 'Electrical', description: 'Wiring and electrical repairs' },
      { id: 'plumbing', name: 'Plumbing', description: 'Pipe and fixture repairs' },
      { id: 'ac_repair', name: 'AC Repair', description: 'Air conditioning maintenance' },
      { id: 'general', name: 'General', description: 'General home maintenance' }
    ]
  },
  {
    id: 'beauty_care',
    title: 'Beauty & Care',
    description: 'Personal care and beauty services',
    icon: 'heart-outline',
    color: '#EC4899',
    subcategories: [
      { id: 'hair_styling', name: 'Hair Styling', description: 'Braids, cuts, and styling' },
      { id: 'makeup', name: 'Makeup', description: 'Professional makeup services' },
      { id: 'nails', name: 'Nails', description: 'Manicure and pedicure' },
      { id: 'spa', name: 'Spa Services', description: 'Massage and relaxation' }
    ]
  },
  {
    id: 'cleaning',
    title: 'Cleaning Services',
    description: 'Home and office cleaning',
    icon: 'sparkles-outline',
    color: '#8B5CF6',
    subcategories: [
      { id: 'house_cleaning', name: 'House Cleaning', description: 'Deep cleaning services' },
      { id: 'office_cleaning', name: 'Office Cleaning', description: 'Commercial cleaning' },
      { id: 'carpet_cleaning', name: 'Carpet Cleaning', description: 'Specialized carpet care' }
    ]
  }
];

// Counteroffer data
export const MOCK_COUNTEROFFERS = [
  {
    id: 1,
    jobId: 1,
    originalAmount: 4500,
    proposedAmount: 4000,
    reason: "Long distance and traffic conditions",
    status: 'pending',
    createdAt: new Date('2025-04-29T08:00:00'),
    expiresAt: new Date('2025-04-29T20:00:00')
  },
  {
    id: 2,
    jobId: 3,
    originalAmount: 5000,
    proposedAmount: 4500,
    reason: "Heavy furniture requires special handling",
    status: 'accepted',
    createdAt: new Date('2025-04-28T14:00:00'),
    acceptedAt: new Date('2025-04-28T15:30:00')
  }
];

// OTP and PIN validation helpers
export const validatePIN = (enteredPin: string): boolean => {
  return enteredPin === MOCK_USER.pin;
};

export const validateOTP = (enteredOtp: string): boolean => {
  const now = new Date();
  return enteredOtp === MOCK_USER.otp && now < MOCK_USER.otpExpiresAt;
};

export const generateNewOTP = (): string => {
  const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
  MOCK_USER.otp = newOtp;
  MOCK_USER.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
  return newOtp;
};

// Transaction filtering helpers
export const getTransactionFilters = () => [
  { id: 'all', label: 'All', count: MOCK_TRANSACTIONS.length },
  { id: 'earning', label: 'Earning', count: MOCK_TRANSACTIONS.filter(t => t.type === 'earning').length },
  { id: 'withdrawal', label: 'Withdrawal', count: MOCK_TRANSACTIONS.filter(t => t.type === 'withdrawal').length },
  { id: 'transfer', label: 'Transfer', count: MOCK_TRANSACTIONS.filter(t => t.type === 'transfer').length },
  { id: 'deposit', label: 'Deposit', count: MOCK_TRANSACTIONS.filter(t => t.type === 'deposit').length }
];