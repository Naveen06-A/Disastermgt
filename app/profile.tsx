import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Settings, Bell, Shield, Award, MapPin, Calendar, LogOut, ChevronRight } from 'lucide-react-native';

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  const user = {
    name: 'Alex Rodriguez',
    email: 'alex.rodriguez@email.com',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    walletAddress: '0x742d35Cc82c8B8d2B8d8F8c8B8d2B8d8F8c8B8d2',
    joinedDate: '2023-05-15',
    location: 'San Francisco, CA',
    contributions: 47,
    reputation: 4.8,
    level: 'Expert Responder',
  };

  const stats = [
    { label: 'Reports Submitted', value: '23' },
    { label: 'Missions Completed', value: '15' },
    { label: 'People Helped', value: '847' },
    { label: 'Resources Distributed', value: '1.2K' },
  ];

  const achievements = [
    { id: 1, title: 'First Responder', description: 'Completed first emergency mission', earned: true },
    { id: 2, title: 'Life Saver', description: 'Helped save 100+ lives', earned: true },
    { id: 3, title: 'Resource Hero', description: 'Distributed 1000+ resources', earned: true },
    { id: 4, title: 'Network Builder', description: 'Recruited 50+ volunteers', earned: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <LinearGradient
          colors={['#374151', '#4b5563']}
          style={styles.header}
        >
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.level}>{user.level}</Text>
          <View style={styles.reputationContainer}>
            <Award size={16} color="#f59e0b" />
            <Text style={styles.reputation}>{user.reputation} Reputation</Text>
          </View>
        </LinearGradient>

        {/* Wallet Info */}
        <View style={styles.walletSection}>
          <View style={styles.walletCard}>
            <View style={styles.walletHeader}>
              <Shield size={20} color="#10b981" />
              <Text style={styles.walletTitle}>Blockchain Wallet</Text>
            </View>
            <Text style={styles.walletAddress}>{user.walletAddress}</Text>
            <View style={styles.walletActions}>
              <TouchableOpacity style={styles.walletButton}>
                <Text style={styles.walletButtonText}>View Transactions</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.walletButton, styles.secondaryButton]}>
                <Text style={[styles.walletButtonText, styles.secondaryButtonText]}>Copy Address</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Your Impact</Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsList}>
            {achievements.map((achievement) => (
              <View key={achievement.id} style={styles.achievementCard}>
                <View style={[
                  styles.achievementIcon,
                  { backgroundColor: achievement.earned ? '#fef3c7' : '#f3f4f6' }
                ]}>
                  <Award 
                    size={20} 
                    color={achievement.earned ? '#f59e0b' : '#9ca3af'} 
                    fill={achievement.earned ? '#f59e0b' : 'none'}
                  />
                </View>
                <View style={styles.achievementContent}>
                  <Text style={[
                    styles.achievementTitle,
                    !achievement.earned && styles.achievementTitleInactive
                  ]}>
                    {achievement.title}
                  </Text>
                  <Text style={styles.achievementDescription}>{achievement.description}</Text>
                </View>
                {achievement.earned && (
                  <View style={styles.achievementBadge}>
                    <Text style={styles.achievementBadgeText}>✓</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Profile Details */}
        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          <View style={styles.detailsList}>
            <DetailItem icon={<User size={20} color="#6b7280" />} label="Email" value={user.email} />
            <DetailItem icon={<MapPin size={20} color="#6b7280" />} label="Location" value={user.location} />
            <DetailItem icon={<Calendar size={20} color="#6b7280" />} label="Member Since" value={new Date(user.joinedDate).toLocaleDateString()} />
          </View>
        </View>

        {/* Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsList}>
            <SettingItem
              icon={<Bell size={20} color="#6b7280" />}
              label="Push Notifications"
              hasSwitch
              switchValue={notificationsEnabled}
              onSwitchToggle={setNotificationsEnabled}
            />
            <SettingItem
              icon={<MapPin size={20} color="#6b7280" />}
              label="Location Services"
              hasSwitch
              switchValue={locationEnabled}
              onSwitchToggle={setLocationEnabled}
            />
            <SettingItem
              icon={<Shield size={20} color="#6b7280" />}
              label="Privacy & Security"
              hasChevron
              onPress={() => {}}
            />
            <SettingItem
              icon={<Settings size={20} color="#6b7280" />}
              label="App Settings"
              hasChevron
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Logout */}
        <View style={styles.logoutSection}>
          <TouchableOpacity style={styles.logoutButton}>
            <LogOut size={20} color="#dc2626" />
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* Version Info */}
        <View style={styles.versionSection}>
          <Text style={styles.versionText}>Disaster Response Network v1.0.0</Text>
          <Text style={styles.versionSubtext}>Built on Ethereum • Powered by IPFS</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface DetailItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function DetailItem({ icon, label, value }: DetailItemProps) {
  return (
    <View style={styles.detailItem}>
      <View style={styles.detailIcon}>{icon}</View>
      <View style={styles.detailContent}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

interface SettingItemProps {
  icon: React.ReactNode;
  label: string;
  hasSwitch?: boolean;
  hasChevron?: boolean;
  switchValue?: boolean;
  onSwitchToggle?: (value: boolean) => void;
  onPress?: () => void;
}

function SettingItem({ icon, label, hasSwitch, hasChevron, switchValue, onSwitchToggle, onPress }: SettingItemProps) {
  return (
    <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={hasSwitch}>
      <View style={styles.settingIcon}>{icon}</View>
      <Text style={styles.settingLabel}>{label}</Text>
      {hasSwitch && (
        <Switch
          value={switchValue}
          onValueChange={onSwitchToggle}
          trackColor={{ false: '#f3f4f6', true: '#10b981' }}
          thumbColor="#ffffff"
        />
      )}
      {hasChevron && <ChevronRight size={20} color="#9ca3af" />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  name: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  level: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#d1d5db',
    marginBottom: 8,
  },
  reputationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reputation: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#f59e0b',
    marginLeft: 4,
  },
  walletSection: {
    padding: 20,
  },
  walletCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  walletHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  walletTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginLeft: 8,
  },
  walletAddress: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#6b7280',
    backgroundColor: '#f9fafb',
    padding: 8,
    borderRadius: 6,
    marginBottom: 16,
  },
  walletActions: {
    flexDirection: 'row',
    gap: 8,
  },
  walletButton: {
    flex: 1,
    backgroundColor: '#10b981',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#f3f4f6',
  },
  walletButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  secondaryButtonText: {
    color: '#374151',
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '47%',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
    textAlign: 'center',
  },
  achievementsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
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
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginBottom: 2,
  },
  achievementTitleInactive: {
    color: '#9ca3af',
  },
  achievementDescription: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  achievementBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
  },
  detailsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  detailsList: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  detailIcon: {
    marginRight: 12,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#111827',
  },
  settingsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  settingsList: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  settingIcon: {
    marginRight: 12,
  },
  settingLabel: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#111827',
  },
  logoutSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fecaca',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#dc2626',
    marginLeft: 8,
  },
  versionSection: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
    marginBottom: 4,
  },
  versionSubtext: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#9ca3af',
  },
});
