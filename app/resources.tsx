import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Package, TrendingUp, Clock, MapPin, Check } from 'lucide-react-native';
import { getResourcesData, refreshAllData, Resource, Distribution } from '../services/api';

export default function ResourcesScreen() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [distributions, setDistributions] = useState<Distribution[]>([]);
  const [activeTab, setActiveTab] = useState<'available' | 'distributed'>('available');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const { resources: fetchedResources, distributions: fetchedDistributions } = await getResourcesData();
      setResources(fetchedResources);
      setDistributions(fetchedDistributions);
    } catch (error) {
      console.error("Failed to fetch resources data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshAllData();
    await fetchData();
    setRefreshing(false);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return '#10b981';
      case 'distributed': return '#6b7280';
      case 'in-transit': return '#f59e0b';
      case 'requested': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const availableResources = resources.filter(r => r.status === 'available');
  const distributedResources = distributions;
  const inTransitResources = resources.filter(r => r.status === 'in-transit').length;

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#7c3aed" />
        <Text style={styles.loaderText}>Loading Resources...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#7c3aed" />
        }
      >
        {/* Header */}
        <LinearGradient
          colors={['#7c3aed', '#8b5cf6']}
          style={styles.header}
        >
          <Package size={32} color="#ffffff" />
          <Text style={styles.headerTitle}>Resource Distribution</Text>
          <Text style={styles.headerSubtitle}>Transparent blockchain-powered aid tracking</Text>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <StatCard
              title="Available"
              value={availableResources.length.toString()}
              icon={<Package size={20} color="#10b981" />}
              color="#10b981"
            />
            <StatCard
              title="Distributed"
              value={distributedResources.length.toString()}
              icon={<Check size={20} color="#6b7280" />}
              color="#6b7280"
            />
            <StatCard
              title="In Transit"
              value={inTransitResources.toString()}
              icon={<Clock size={20} color="#f59e0b" />}
              color="#f59e0b"
            />
          </View>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'available' && styles.activeTab]}
            onPress={() => setActiveTab('available')}
          >
            <Text style={[styles.tabText, activeTab === 'available' && styles.activeTabText]}>
              Available Resources
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'distributed' && styles.activeTab]}
            onPress={() => setActiveTab('distributed')}
          >
            <Text style={[styles.tabText, activeTab === 'distributed' && styles.activeTabText]}>
              Distribution History
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        {activeTab === 'available' ? (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Available Resources</Text>
            <View style={styles.resourcesContainer}>
              {availableResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} getPriorityColor={getPriorityColor} getStatusColor={getStatusColor} />
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Recent Distributions</Text>
            <View style={styles.distributionsContainer}>
              {distributedResources.map((distribution) => (
                <DistributionCard key={distribution.id} distribution={distribution} formatTimestamp={formatTimestamp} />
              ))}
            </View>
          </View>
        )}

        {/* Blockchain Info */}
        <View style={styles.blockchainSection}>
          <Text style={styles.sectionTitle}>Blockchain Transparency</Text>
          <View style={styles.blockchainCard}>
            <LinearGradient
              colors={['#1f2937', '#374151']}
              style={styles.blockchainGradient}
            >
              <View style={styles.blockchainIcon}>
                <TrendingUp size={24} color="#ffffff" />
              </View>
              <Text style={styles.blockchainTitle}>Smart Contract Verified</Text>
              <Text style={styles.blockchainDescription}>
                All resource distributions are recorded on the blockchain ensuring complete transparency and immutable tracking.
              </Text>
              <TouchableOpacity style={styles.viewContractButton}>
                <Text style={styles.viewContractText}>View Smart Contracts</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: `${color}20` }]}>
        {icon}
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );
}

interface ResourceCardProps {
  resource: Resource;
  getPriorityColor: (priority: string) => string;
  getStatusColor: (status: string) => string;
}

function ResourceCard({ resource, getPriorityColor, getStatusColor }: ResourceCardProps) {
  return (
    <View style={styles.resourceCard}>
      <View style={styles.resourceHeader}>
        <View style={styles.resourceInfo}>
          <Text style={styles.resourceName}>{resource.name}</Text>
          <Text style={styles.resourceType}>{resource.type}</Text>
        </View>
        <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(resource.priority) }]}>
          <Text style={styles.priorityText}>{resource.priority.toUpperCase()}</Text>
        </View>
      </View>
      
      <View style={styles.resourceDetails}>
        <View style={styles.resourceDetail}>
          <Package size={16} color="#6b7280" />
          <Text style={styles.resourceDetailText}>
            {resource.quantity} {resource.unit}
          </Text>
        </View>
        <View style={styles.resourceDetail}>
          <MapPin size={16} color="#6b7280" />
          <Text style={styles.resourceDetailText}>{resource.location}</Text>
        </View>
      </View>

      <View style={styles.resourceFooter}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(resource.status) }]}>
          <Text style={styles.statusText}>{resource.status.toUpperCase()}</Text>
        </View>
        <TouchableOpacity style={styles.requestButton}>
          <Text style={styles.requestButtonText}>Request</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

interface DistributionCardProps {
  distribution: Distribution;
  formatTimestamp: (ts: string) => string;
}

function DistributionCard({ distribution, formatTimestamp }: DistributionCardProps) {
  return (
    <View style={styles.distributionCard}>
      <View style={styles.distributionHeader}>
        <Check size={20} color="#10b981" />
        <View style={styles.distributionInfo}>
          <Text style={styles.distributionTitle}>{distribution.resourceType}</Text>
          <Text style={styles.distributionRecipient}>to {distribution.recipient}</Text>
        </View>
        <Text style={styles.distributionTime}>{formatTimestamp(distribution.timestamp)}</Text>
      </View>
      
      <View style={styles.distributionDetails}>
        <Text style={styles.distributionQuantity}>
          Quantity: {distribution.quantity} units
        </Text>
        <Text style={styles.distributionLocation}>
          Location: {distribution.location}
        </Text>
        <Text style={styles.distributionTx}>
          TX: {distribution.txHash.substring(0, 20)}...
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
  loaderText: {
    marginTop: 10,
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
  },
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#c4b5fd',
    marginTop: 4,
    textAlign: 'center',
  },
  statsContainer: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    marginHorizontal: 4,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#111827',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
  },
  activeTabText: {
    color: '#111827',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginBottom: 16,
  },
  resourcesContainer: {
    gap: 12,
  },
  resourceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  resourceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginBottom: 4,
  },
  resourceType: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priorityText: {
    color: '#ffffff',
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  resourceDetails: {
    marginBottom: 16,
  },
  resourceDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  resourceDetailText: {
    marginLeft: 8,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#374151',
  },
  resourceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  requestButton: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  requestButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  distributionsContainer: {
    gap: 12,
  },
  distributionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  distributionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  distributionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  distributionTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginBottom: 2,
  },
  distributionRecipient: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  distributionTime: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  distributionDetails: {
    gap: 4,
  },
  distributionQuantity: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  distributionLocation: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  distributionTx: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    fontFamily: 'monospace',
  },
  blockchainSection: {
    padding: 20,
  },
  blockchainCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  blockchainGradient: {
    padding: 20,
    alignItems: 'center',
  },
  blockchainIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  blockchainTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
    marginBottom: 8,
  },
  blockchainDescription: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#d1d5db',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  viewContractButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  viewContractText: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
});
