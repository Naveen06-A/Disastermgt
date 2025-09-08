import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, RefreshControl, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, Star, MapPin, Clock, Award, TrendingUp } from 'lucide-react-native';
import { getVolunteersData, refreshAllData, Volunteer, Mission } from '../services/api';

const getAvailabilityColor = (availability: string) => {
  switch (availability) {
    case 'available': return '#10b981';
    case 'busy': return '#f59e0b';
    case 'offline': return '#6b7280';
    default: return '#6b7280';
  }
};

const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case 'critical': return '#dc2626';
    case 'high': return '#ea580c';
    case 'medium': return '#d97706';
    case 'low': return '#65a30d';
    default: return '#6b7280';
  }
};

export default function VolunteersScreen() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [activeTab, setActiveTab] = useState<'volunteers' | 'missions'>('volunteers');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const { volunteers: fetchedVolunteers, missions: fetchedMissions } = await getVolunteersData();
      setVolunteers(fetchedVolunteers);
      setMissions(fetchedMissions);
    } catch (error) {
      console.error("Failed to fetch volunteers data:", error);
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

  const availableVolunteers = volunteers.filter(v => v.availability === 'available').length;
  const activeMissions = missions.length;
  const totalVolunteers = volunteers.length;

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#059669" />
        <Text style={styles.loaderText}>Loading Volunteer Network...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#059669" />
        }
      >
        {/* Header */}
        <LinearGradient
          colors={['#059669', '#10b981']}
          style={styles.header}
        >
          <Users size={32} color="#ffffff" />
          <Text style={styles.headerTitle}>Volunteer Network</Text>
          <Text style={styles.headerSubtitle}>Connect with heroes making a difference</Text>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <StatCard
              title="Available"
              value={availableVolunteers.toString()}
              icon={<Users size={20} color="#10b981" />}
              color="#10b981"
            />
            <StatCard
              title="Active Missions"
              value={activeMissions.toString()}
              icon={<TrendingUp size={20} color="#dc2626" />}
              color="#dc2626"
            />
            <StatCard
              title="Total Volunteers"
              value={totalVolunteers.toString()}
              icon={<Award size={20} color="#7c3aed" />}
              color="#7c3aed"
            />
          </View>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'volunteers' && styles.activeTab]}
            onPress={() => setActiveTab('volunteers')}
          >
            <Text style={[styles.tabText, activeTab === 'volunteers' && styles.activeTabText]}>
              Volunteers
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'missions' && styles.activeTab]}
            onPress={() => setActiveTab('missions')}
          >
            <Text style={[styles.tabText, activeTab === 'missions' && styles.activeTabText]}>
              Active Missions
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        {activeTab === 'volunteers' ? (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Available Volunteers</Text>
            <View style={styles.volunteersContainer}>
              {volunteers.map((volunteer) => (
                <VolunteerCard key={volunteer.id} volunteer={volunteer} />
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Active Missions</Text>
            <View style={styles.missionsContainer}>
              {missions.map((mission) => (
                <MissionCard key={mission.id} mission={mission} />
              ))}
            </View>
          </View>
        )}

        {/* Become Volunteer */}
        <View style={styles.joinSection}>
          <LinearGradient
            colors={['#1f2937', '#374151']}
            style={styles.joinCard}
          >
            <Award size={32} color="#10b981" />
            <Text style={styles.joinTitle}>Become a Volunteer</Text>
            <Text style={styles.joinDescription}>
              Join our decentralized network of heroes and help communities in need during disasters.
            </Text>
            <TouchableOpacity style={styles.joinButton}>
              <Text style={styles.joinButtonText}>Join Network</Text>
            </TouchableOpacity>
          </LinearGradient>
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

interface VolunteerCardProps {
  volunteer: Volunteer;
}

function VolunteerCard({ volunteer }: VolunteerCardProps) {
  return (
    <View style={styles.volunteerCard}>
      <View style={styles.volunteerHeader}>
        <Image source={{ uri: volunteer.avatar }} style={styles.volunteerAvatar} />
        <View style={styles.volunteerInfo}>
          <Text style={styles.volunteerName}>{volunteer.name}</Text>
          <Text style={styles.volunteerSpecialization}>{volunteer.specialization}</Text>
          <View style={styles.volunteerRating}>
            <Star size={14} color="#f59e0b" fill="#f59e0b" />
            <Text style={styles.ratingText}>{volunteer.rating}</Text>
            <Text style={styles.missionsText}>({volunteer.completedMissions} missions)</Text>
          </View>
        </View>
        <View style={[styles.availabilityBadge, { backgroundColor: getAvailabilityColor(volunteer.availability) }]}>
          <Text style={styles.availabilityText}>{volunteer.availability.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.volunteerSkills}>
        {volunteer.skills.map((skill, index) => (
          <View key={index} style={styles.skillBadge}>
            <Text style={styles.skillText}>{skill}</Text>
          </View>
        ))}
      </View>

      <View style={styles.volunteerFooter}>
        <View style={styles.locationContainer}>
          <MapPin size={14} color="#6b7280" />
          <Text style={styles.locationText}>{volunteer.location}</Text>
        </View>
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Contact</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

interface MissionCardProps {
  mission: Mission;
}

function MissionCard({ mission }: MissionCardProps) {
  const progressPercentage = (mission.volunteersJoined / mission.volunteersNeeded) * 100;

  return (
    <View style={styles.missionCard}>
      <View style={styles.missionHeader}>
        <View style={styles.missionInfo}>
          <Text style={styles.missionTitle}>{mission.title}</Text>
          <Text style={styles.missionType}>{mission.type}</Text>
        </View>
        <View style={[styles.urgencyBadge, { backgroundColor: getUrgencyColor(mission.urgency) }]}>
          <Text style={styles.urgencyText}>{mission.urgency.toUpperCase()}</Text>
        </View>
      </View>

      <Text style={styles.missionDescription}>{mission.description}</Text>

      <View style={styles.missionDetails}>
        <View style={styles.missionDetail}>
          <MapPin size={16} color="#6b7280" />
          <Text style={styles.missionDetailText}>{mission.location}</Text>
        </View>
        <View style={styles.missionDetail}>
          <Clock size={16} color="#6b7280" />
          <Text style={styles.missionDetailText}>{mission.estimatedDuration}</Text>
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressText}>
            {mission.volunteersJoined}/{mission.volunteersNeeded} volunteers
          </Text>
          <Text style={styles.progressPercentage}>{Math.round(progressPercentage)}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
        </View>
      </View>

      <TouchableOpacity style={styles.joinMissionButton}>
        <Text style={styles.joinMissionText}>Join Mission</Text>
      </TouchableOpacity>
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
    color: '#a7f3d0',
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
  volunteersContainer: {
    gap: 12,
  },
  volunteerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  volunteerHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  volunteerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  volunteerInfo: {
    flex: 1,
  },
  volunteerName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginBottom: 2,
  },
  volunteerSpecialization: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    marginBottom: 4,
  },
  volunteerRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#111827',
  },
  missionsText: {
    marginLeft: 4,
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  availabilityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  availabilityText: {
    color: '#ffffff',
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  volunteerSkills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  skillBadge: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  skillText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  volunteerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationText: {
    marginLeft: 4,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  contactButton: {
    backgroundColor: '#059669',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  contactButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  missionsContainer: {
    gap: 12,
  },
  missionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  missionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  missionInfo: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginBottom: 2,
  },
  missionType: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  urgencyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  urgencyText: {
    color: '#ffffff',
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  missionDescription: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#374151',
    marginBottom: 12,
    lineHeight: 20,
  },
  missionDetails: {
    marginBottom: 12,
  },
  missionDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  missionDetailText: {
    marginLeft: 6,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  progressText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  progressPercentage: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#059669',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#f3f4f6',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
  },
  joinMissionButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  joinMissionText: {
    color: '#ffffff',
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  joinSection: {
    padding: 20,
  },
  joinCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  joinTitle: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    marginTop: 12,
    marginBottom: 8,
  },
  joinDescription: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#d1d5db',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  joinButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  joinButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
});
