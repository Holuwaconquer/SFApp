/**
 * Service Types and Categories
 * Standardized naming and categorization for all services in the app
 */

// Main Service Categories
export const SERVICE_CATEGORIES = {
  LOGISTICS: 'Logistics',
  MAINTENANCE: 'Maintenance', 
  BEAUTY_CARE: 'Beauty & Care',
  CLEANING: 'Cleaning',
  MOVING: 'Moving',
  OTHER: 'Other'
} as const;

// Logistics Subcategories
export const LOGISTICS_TYPES = {
  COURIER: 'Courier',      // Small packages/documents
  MOVERS: 'Movers',        // Large packages/furniture
  DELIVERY: 'Delivery'     // General delivery service
} as const;

// Job Status
export const JOB_STATUS = {
  AVAILABLE: 'available',
  ACCEPTED: 'accepted', 
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const;

// Job Sub-Status
export const JOB_SUB_STATUS = {
  PENDING: 'pending',
  SCHEDULED: 'scheduled',
  PICKED: 'picked',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  DELIVERED: 'delivered'
} as const;

// Priority Levels
export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
} as const;

// Counter Offer Status
export const COUNTER_OFFER_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  EXPIRED: 'expired'
} as const;

// Color mapping for service categories
export const SERVICE_CATEGORY_COLORS: Record<string, { bg: string; text: string; gradient: string[] }> = {
  [SERVICE_CATEGORIES.LOGISTICS]: {
    bg: '#F0F9FF',
    text: '#0C4A6E',
    gradient: ['#2B7BEE', '#1A5FC8']
  },
  [LOGISTICS_TYPES.COURIER]: {
    bg: '#FEF3C7',
    text: '#78350F',
    gradient: ['#F59E0B', '#D97706']
  },
  [LOGISTICS_TYPES.MOVERS]: {
    bg: '#F5E6FF',
    text: '#5B21B6',
    gradient: ['#8B5CF6', '#7C3AED']
  },
  [LOGISTICS_TYPES.DELIVERY]: {
    bg: '#DBEAFE',
    text: '#0C4A6E',
    gradient: ['#3B82F6', '#2563EB']
  },
  [SERVICE_CATEGORIES.MAINTENANCE]: {
    bg: '#F0FDF4',
    text: '#14532D',
    gradient: ['#10B981', '#059669']
  },
  [SERVICE_CATEGORIES.BEAUTY_CARE]: {
    bg: '#FCE7F3',
    text: '#500724',
    gradient: ['#EC4899', '#DB2777']
  },
  [SERVICE_CATEGORIES.CLEANING]: {
    bg: '#F8F3FF',
    text: '#4C1D95',
    gradient: ['#A78BFA', '#9333EA']
  },
  [SERVICE_CATEGORIES.MOVING]: {
    bg: '#FFEDD5',
    text: '#54245E',
    gradient: ['#FB923C', '#F97316']
  }
};
