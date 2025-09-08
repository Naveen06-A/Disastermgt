import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, MapPin, Users, Package, AlertTriangle, Upload, Send } from 'lucide-react-native';

interface ReportForm {
  type: string;
  severity: string;
  location: string;
  description: string;
  needsHelp: string[];
  estimatedAffected: string;
  urgency: string;
}

export default function ReportScreen() {
  const [form, setForm] = useState<ReportForm>({
    type: '',
    severity: '',
    location: '',
    description: '',
    needsHelp: [],
    estimatedAffected: '',
    urgency: '',
  });

  const [photos, setPhotos] = useState<string[]>([]);

  const disasterTypes = [
    'Earthquake', 'Flood', 'Wildfire', 'Hurricane', 'Tornado', 
    'Landslide', 'Tsunami', 'Volcanic Eruption', 'Severe Storm'
  ];

  const severityLevels = ['Low', 'Medium', 'High', 'Critical'];
  const urgencyLevels = ['Not Urgent', 'Moderate', 'Urgent', 'Extremely Urgent'];
  
  const helpNeeds = [
    'Medical Assistance', 'Food & Water', 'Shelter', 'Rescue Operations',
    'Transportation', 'Communication', 'Supplies', 'Volunteers'
  ];

  const handleSubmit = () => {
    if (!form.type || !form.severity || !form.location || !form.description) {
      Alert.alert('Incomplete Form', 'Please fill in all required fields.');
      return;
    }

    Alert.alert(
      'Report Submitted',
      'Your disaster report has been submitted to the blockchain network. Emergency responders will be notified.',
      [{ text: 'OK', onPress: () => resetForm() }]
    );
  };

  const resetForm = () => {
    setForm({
      type: '',
      severity: '',
      location: '',
      description: '',
      needsHelp: [],
      estimatedAffected: '',
      urgency: '',
    });
    setPhotos([]);
  };

  const toggleHelpNeed = (need: string) => {
    setForm(prev => ({
      ...prev,
      needsHelp: prev.needsHelp.includes(need)
        ? prev.needsHelp.filter(item => item !== need)
        : [...prev.needsHelp, need]
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <LinearGradient
          colors={['#dc2626', '#ef4444']}
          style={styles.header}
        >
          <AlertTriangle size={32} color="#ffffff" />
          <Text style={styles.headerTitle}>Report Disaster</Text>
          <Text style={styles.headerSubtitle}>Help save lives by reporting incidents quickly</Text>
        </LinearGradient>

        <View style={styles.form}>
          {/* Disaster Type */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Disaster Type *</Text>
            <View style={styles.optionsContainer}>
              {disasterTypes.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.optionButton,
                    form.type === type && styles.optionButtonSelected
                  ]}
                  onPress={() => setForm(prev => ({ ...prev, type }))}
                >
                  <Text style={[
                    styles.optionText,
                    form.type === type && styles.optionTextSelected
                  ]}>
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Severity Level */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Severity Level *</Text>
            <View style={styles.severityContainer}>
              {severityLevels.map((level, index) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.severityButton,
                    form.severity === level && styles.severityButtonSelected,
                    { backgroundColor: getSeverityColor(level, form.severity === level) }
                  ]}
                  onPress={() => setForm(prev => ({ ...prev, severity: level }))}
                >
                  <Text style={[
                    styles.severityText,
                    form.severity === level && styles.severityTextSelected
                  ]}>
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Location */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location *</Text>
            <View style={styles.inputContainer}>
              <MapPin size={20} color="#6b7280" />
              <TextInput
                style={styles.textInput}
                placeholder="Enter location or use GPS"
                value={form.location}
                onChangeText={(text) => setForm(prev => ({ ...prev, location: text }))}
              />
              <TouchableOpacity style={styles.gpsButton}>
                <Text style={styles.gpsButtonText}>Use GPS</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description *</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Describe what happened, current situation, and immediate concerns..."
              multiline
              numberOfLines={4}
              value={form.description}
              onChangeText={(text) => setForm(prev => ({ ...prev, description: text }))}
            />
          </View>

          {/* Help Needed */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Help Needed</Text>
            <View style={styles.helpNeedsContainer}>
              {helpNeeds.map((need) => (
                <TouchableOpacity
                  key={need}
                  style={[
                    styles.helpNeedButton,
                    form.needsHelp.includes(need) && styles.helpNeedButtonSelected
                  ]}
                  onPress={() => toggleHelpNeed(need)}
                >
                  <Text style={[
                    styles.helpNeedText,
                    form.needsHelp.includes(need) && styles.helpNeedTextSelected
                  ]}>
                    {need}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Estimated People Affected */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Estimated People Affected</Text>
            <View style={styles.inputContainer}>
              <Users size={20} color="#6b7280" />
              <TextInput
                style={styles.textInput}
                placeholder="Number of people affected"
                keyboardType="numeric"
                value={form.estimatedAffected}
                onChangeText={(text) => setForm(prev => ({ ...prev, estimatedAffected: text }))}
              />
            </View>
          </View>

          {/* Urgency Level */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Urgency Level</Text>
            <View style={styles.urgencyContainer}>
              {urgencyLevels.map((level) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.urgencyButton,
                    form.urgency === level && styles.urgencyButtonSelected
                  ]}
                  onPress={() => setForm(prev => ({ ...prev, urgency: level }))}
                >
                  <Text style={[
                    styles.urgencyText,
                    form.urgency === level && styles.urgencyTextSelected
                  ]}>
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Photo Upload */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Add Photos/Videos</Text>
            <TouchableOpacity style={styles.uploadButton}>
              <Camera size={24} color="#6b7280" />
              <Text style={styles.uploadButtonText}>Take Photo/Video</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.uploadButton}>
              <Upload size={24} color="#6b7280" />
              <Text style={styles.uploadButtonText}>Upload from Gallery</Text>
            </TouchableOpacity>
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <LinearGradient
              colors={['#dc2626', '#ef4444']}
              style={styles.submitGradient}
            >
              <Send size={20} color="#ffffff" />
              <Text style={styles.submitButtonText}>Submit Report</Text>
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.disclaimer}>
            Your report will be verified and added to the blockchain network for transparency and immutable record-keeping.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function getSeverityColor(level: string, isSelected: boolean) {
  const colors = {
    'Low': isSelected ? '#65a30d' : '#f3f4f6',
    'Medium': isSelected ? '#d97706' : '#f3f4f6',
    'High': isSelected ? '#ea580c' : '#f3f4f6',
    'Critical': isSelected ? '#dc2626' : '#f3f4f6',
  };
  return colors[level as keyof typeof colors] || '#f3f4f6';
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
    color: '#fecaca',
    marginTop: 4,
    textAlign: 'center',
  },
  form: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#111827',
    marginBottom: 12,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  optionButtonSelected: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  optionText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  optionTextSelected: {
    color: '#ffffff',
  },
  severityContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  severityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  severityButtonSelected: {
    borderColor: '#ffffff',
  },
  severityText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#374151',
  },
  severityTextSelected: {
    color: '#ffffff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  textInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#111827',
  },
  gpsButton: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  gpsButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  textArea: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#111827',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  helpNeedsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  helpNeedButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  helpNeedButtonSelected: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  helpNeedText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  helpNeedTextSelected: {
    color: '#ffffff',
  },
  urgencyContainer: {
    gap: 8,
  },
  urgencyButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  urgencyButtonSelected: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  urgencyText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
    textAlign: 'center',
  },
  urgencyTextSelected: {
    color: '#ffffff',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
    marginBottom: 8,
  },
  uploadButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
  },
  submitButton: {
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 8,
  },
  submitGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  submitButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
  },
  disclaimer: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
});
