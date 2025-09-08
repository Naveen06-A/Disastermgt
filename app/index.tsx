import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, TrendingUp, AlertCircle, Shield, Globe, Zap, Users, Package, AlertTriangle } from 'lucide-react-native';
import { getDashboardData, refreshAllData, DisasterAlert, Stats } from '../services/api';

const initialStats: Stats = {
  activeDisasters: 0,
  volunteersDeployed: 0,
  resourcesDistributed: 0,
  communitiesHelped: 0,
};

export default function Dashboard() {
  const [alerts, setAlerts] = useState<DisasterAlert[]>([]);
  const [stats, setStats] = useState<Stats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const { stats: fetchedStats, alerts: fetchedAlerts } = await getDashboardData();
      setStats(fetchedStats);
      setAlerts(fetchedAlerts);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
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

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#dc2626';
      case 'high': return '#ea580c';
      case 'medium': return '#d97706';
      case 'low': return '#65a30d';
      default: return '#6b7280';
    }
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#dc2626" />
        <Text style={styles.loaderText}>Loading Dashboard...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#dc2626" />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Disaster Response Network</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <Bell size={24} color="#374151" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <StatCard
              icon={<AlertCircle size={24} color="#dc2626" />}
              title="Active Disasters"
              value={stats.activeDisasters.toString()}
              gradient={['#fef2f2', '#fee2e2']}
            />
            <StatCard
              icon={<Users size={24} color="#059669" />}
              title="Volunteers"
              value={formatNumber(stats.volunteersDeployed)}
              gradient={['#f0fdf4', '#dcfce7']}
            />
          </View>
          <View style={styles.statsRow}>
            <StatCard
              icon={<Package size={24} color="#7c3aed" />}
              title="Resources"
              value={formatNumber(stats.resourcesDistributed)}
              gradient={['#faf5ff', '#f3e8ff']}
            />
            <StatCard
              icon={<Globe size={24} color="#0891b2" />}
              title="Communities"
              value={formatNumber(stats.communitiesHelped)}
              gradient={['#f0f9ff', '#e0f2fe']}
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsContainer}>
            <ActionButton
              icon={<AlertTriangle size={20} color="#ffffff" />}
              title="Report Incident"
              color="#dc2626"
              onPress={() => {}}
            />
            <ActionButton
              icon={<Shield size={20} color="#ffffff" />}
              title="Request Help"
              color="#059669"
              onPress={() => {}}
            />
            <ActionButton
              icon={<Zap size={20} color="#ffffff" />}
              title="Emergency Alert"
              color="#ea580c"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Recent Alerts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Alerts</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.alertsContainer}>
            {alerts.map((alert) => (
              <TouchableOpacity key={alert.id} style={styles.alertCard}>
                <View style={[styles.severityIndicator, { backgroundColor: getSeverityColor(alert.severity) }]} />
                <View style={styles.alertContent}>
                  <View style={styles.alertHeader}>
                    <Text style={styles.alertType}>{alert.type}</Text>
                    <Text style={styles.alertTime}>{getTimeAgo(alert.time)}</Text>
                  </View>
                  <Text style={styles.alertLocation}>{alert.location}</Text>
                  <Text style={styles.alertAffected}>{formatNumber(alert.affected)} people affected</Text>
                </View>
                <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(alert.severity) }]}>
                  <Text style={styles.severityText}>{alert.severity.toUpperCase()}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Blockchain Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Blockchain Network</Text>
          <View style={styles.blockchainCard}>
            <LinearGradient
              colors={['#1f2937', '#374151']}
              style={styles.blockchainGradient}
            >
              <View style={styles.blockchainHeader}>
                <Text style={styles.blockchainTitle}>Network Status</Text>
                <View style={styles.statusIndicator}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusText}>Active</Text>
                </View>
              </View>
              <View style={styles.blockchainStats}>
                <View style={styles.blockchainStat}>
                  <Text style={styles.blockchainStatValue}>1,247</Text>
                  <Text style={styles.blockchainStatLabel}>Smart Contracts</Text>
                </View>
                <View style={styles.blockchainStat}>
                  <Text style={styles.blockchainStatValue}>$2.4M</Text>
                  <Text style={styles.blockchainStatLabel}>Funds Distributed</Text>
                </View>
                <View style={styles.blockchainStat}>
                  <Text style={styles.blockchainStatValue}>99.9%</Text>
                  <Text style={styles.blockchainStatLabel}>Transparency</Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  gradient: string[];
}

function StatCard({ icon, title, value, gradient }: StatCardProps) {
  return (
    <LinearGradient colors={gradient} style={styles.statCard}>
      <View style={styles.statIcon}>{icon}</View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </LinearGradient>
  );
}

interface ActionButtonProps {
  icon: React.ReactNode;
  title: string;
  color: string;
  onPress: () => void;
}

function ActionButton({ icon, title, color, onPress }: ActionButtonProps) {
  return (
    <TouchableOpacity style={[styles.actionButton, { backgroundColor: color }]} onPress={onPress}>
      {icon}
      <Text style={styles.actionButtonText}>{title}</Text>
    </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#111827',
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#dc2626',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  statsContainer: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  statIcon: {
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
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
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#dc2626',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 8,
    textAlign: 'center',
  },
  alertsContainer: {
    gap: 12,
  },
  alertCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  severityIndicator: {
    width: 4,
    height: '100%',
    borderRadius: 2,
    marginRight: 16,
  },
  alertContent: {
    flex: 1,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  alertType: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
  },
  alertTime: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  alertLocation: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#374151',
    marginBottom: 4,
  },
  alertAffected: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginLeft: 12,
  },
  severityText: {
    color: '#ffffff',
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  blockchainCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  blockchainGradient: {
    padding: 20,
  },
  blockchainHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  blockchainTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#d1d5db',
  },
  blockchainStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  blockchainStat: {
    alignItems: 'center',
  },
  blockchainStatValue: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  blockchainStatLabel: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#d1d5db',
    textAlign: 'center',
  },
});
