import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COUNTER_OFFER_STATUS } from '../constants/serviceTypes';

interface CounterOffer {
  id: string;
  amount: number;
  reason: string;
  status: typeof COUNTER_OFFER_STATUS[keyof typeof COUNTER_OFFER_STATUS];
  createdAt: string;
  respondedAt?: string;
}

interface CounterOfferModalProps {
  isVisible: boolean;
  onClose: () => void;
  jobAmount: number;
  onSubmit: (amount: number, reason: string) => void;
  existingOffers?: CounterOffer[];
}

export const CounterOfferModal: React.FC<CounterOfferModalProps> = ({
  isVisible,
  onClose,
  jobAmount,
  onSubmit,
  existingOffers = [],
}) => {
  const [proposedAmount, setProposedAmount] = useState(jobAmount.toString());
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const amount = parseFloat(proposedAmount);
    
    if (!proposedAmount || isNaN(amount)) {
      setError('Please enter a valid amount');
      return;
    }

    if (amount < jobAmount * 0.5) {
      setError('Amount cannot be less than 50% of original price');
      return;
    }

    if (!reason.trim()) {
      setError('Please provide a reason for the counter-offer');
      return;
    }

    onSubmit(amount, reason);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setProposedAmount(jobAmount.toString());
    setReason('');
    setError('');
  };

  const getPendingOffers = () => {
    return existingOffers.filter(offer => offer.status === COUNTER_OFFER_STATUS.PENDING);
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={false}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={onClose}>
              <Ionicons name="close" size={24} color="#1E293B" />
            </Pressable>
            <Text style={styles.headerTitle}>Make Counter Offer</Text>
            <View style={{ width: 24 }} />
          </View>

          {/* Original Price */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Original Price</Text>
            <View style={styles.priceCard}>
              <Text style={styles.originalPrice}>₦{jobAmount.toLocaleString()}</Text>
            </View>
          </View>

          {/* Proposed Price */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Proposed Price</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.currencySymbol}>₦</Text>
              <TextInput
                style={styles.priceInput}
                placeholder="Enter amount"
                value={proposedAmount}
                onChangeText={setProposedAmount}
                keyboardType="decimal-pad"
              />
            </View>
            <Text style={styles.priceHint}>
              Minimum: ₦{Math.floor(jobAmount * 0.5).toLocaleString()}
            </Text>
            {proposedAmount && (
              <Text style={styles.difference}>
                {Number(proposedAmount) > jobAmount
                  ? `+₦${(Number(proposedAmount) - jobAmount).toLocaleString()}`
                  : `-₦${(jobAmount - Number(proposedAmount)).toLocaleString()}`}
              </Text>
            )}
          </View>

          {/* Reason */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reason for Counter Offer</Text>
            <TextInput
              style={styles.reasonInput}
              placeholder="Explain why you're making this counter offer..."
              value={reason}
              onChangeText={setReason}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Error Message */}
          {error && (
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle" size={20} color="#EF4444" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Pending Offers */}
          {getPendingOffers().length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Pending Counter Offers</Text>
              {getPendingOffers().map(offer => (
                <View key={offer.id} style={styles.pendingOfferCard}>
                  <View style={styles.offerAmount}>
                    <Text style={styles.offerText}>₦{offer.amount.toLocaleString()}</Text>
                    <Text style={styles.offerStatus}>Pending</Text>
                  </View>
                  <Text style={styles.offerReason}>{offer.reason}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Submit Button */}
          <View style={styles.buttonContainer}>
            <Pressable 
              style={styles.cancelButton}
              onPress={onClose}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>

            <LinearGradient
              colors={['#2B7BEE', '#1A5FC8']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitButton}
            >
              <Pressable onPress={handleSubmit} style={styles.submitButtonContent}>
                {/* <Ionicons name="checkmark" size={20} color="white" /> */}
                <Text style={styles.submitButtonText}>Send Counter Offer</Text>
              </Pressable>
            </LinearGradient>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  priceCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  originalPrice: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E293B',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '700',
    color: '#64748B',
    marginRight: 4,
  },
  priceInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '600',
  },
  priceHint: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
  },
  difference: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 8,
    color: '#2B7BEE',
  },
  reasonInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#1E293B',
    textAlignVertical: 'top',
    minHeight: 100,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 24,
    gap: 8,
  },
  errorText: {
    flex: 1,
    fontSize: 14,
    color: '#991B1B',
    fontWeight: '500',
  },
  pendingOfferCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  offerAmount: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  offerText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  offerStatus: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F59E0B',
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  offerReason: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
    marginBottom: 32,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
  },
  submitButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  submitButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  submitButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'white',
  },
});
