import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { featureThemes } from '../lib/featureThemes';

const eventSources = [
  {
    id: '1',
    title: 'Unstop',
    category: 'Hackathons',
    description:
      'Discover hackathons, coding competitions, quizzes, case studies and student challenges.',
    icon: '🏆',
    website: 'https://unstop.com/hackathons',
  },
  {
    id: '2',
    title: 'Devpost',
    category: 'Hackathons',
    description:
      'Explore online and in-person hackathons and build projects with other developers.',
    icon: '💻',
    website: 'https://devpost.com/hackathons',
  },
  {
    id: '3',
    title: 'Major League Hacking',
    category: 'Hackathons',
    description:
      'Find student-focused hackathons and opportunities to collaborate with developers.',
    icon: '🚀',
    website: 'https://mlh.io/',
  },
  {
    id: '4',
    title: 'Eventbrite',
    category: 'Workshops',
    description:
      'Explore technology events, workshops, networking sessions and learning events.',
    icon: '🎤',
    website: 'https://www.eventbrite.com/d/india/technology--events/',
  },
  {
    id: '5',
    title: 'Microsoft Events',
    category: 'Workshops',
    description:
      'Discover technology events, developer sessions and learning opportunities.',
    icon: '🌐',
    website: 'https://events.microsoft.com/',
  },
  {
    id: '6',
    title: 'Google Developer Groups',
    category: 'Community',
    description:
      'Find developer communities, technical sessions and events in your area.',
    icon: '🤝',
    website: 'https://gdg.community.dev/',
  },
];

const categories = [
  'All',
  'Hackathons',
  'Workshops',
  'Community',
];

export default function HackathonsEventsScreen() {
  const [search, setSearch] = useState('');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [savedEvents, setSavedEvents] = useState<string[]>([]);

  const filteredEvents = eventSources.filter((event) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      event.category === selectedCategory;

    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const toggleSave = (id: string) => {
    setSavedEvents((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const openWebsite = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Error', 'Unable to open this website.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={handleBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.headerIcon}>🏆</Text>
        <Text style={styles.headerTitle}>Hackathons & Events</Text>
        <Text style={styles.headerSubtitle}>
          Discover opportunities, learn new skills and connect with other students.
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search events and platforms..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Text style={styles.sectionTitle}>Explore Categories</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category &&
                styles.selectedCategory,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category &&
                  styles.selectedCategoryText,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.infoBox}>
        <Text style={styles.infoIcon}>💡</Text>
        <Text style={styles.infoText}>
          These are trusted platforms where you can discover opportunities.
          Check each event's official page for current dates, eligibility,
          deadlines and registration details.
        </Text>
      </View>

      <View style={styles.resultsHeader}>
        <Text style={styles.sectionTitle}>Explore Opportunities</Text>
        <Text style={styles.resultCount}>
          {filteredEvents.length} platforms
        </Text>
      </View>

      {filteredEvents.map((event) => (
        <View key={event.id} style={styles.eventCard}>
          <View style={styles.eventTop}>
            <View style={styles.eventIconContainer}>
              <Text style={styles.eventIcon}>{event.icon}</Text>
            </View>

            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventCategory}>
                {event.category}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => toggleSave(event.id)}
            >
              <Text style={styles.saveIcon}>
                {savedEvents.includes(event.id) ? '❤️' : '🤍'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.eventDescription}>
            {event.description}
          </Text>

          <TouchableOpacity
            style={styles.visitButton}
            onPress={() => openWebsite(event.website)}
          >
            <Text style={styles.visitButtonText}>
              Explore Opportunities →
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      {filteredEvents.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔎</Text>
          <Text style={styles.emptyTitle}>No results found</Text>
          <Text style={styles.emptyText}>
            Try another search or select a different category.
          </Text>
        </View>
      )}

      <View style={styles.savedContainer}>
        <Text style={styles.savedTitle}>❤️ Saved Platforms</Text>
        <Text style={styles.savedText}>
          You have saved {savedEvents.length} platform(s) in this session.
        </Text>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 18,
    marginTop: 12,
    marginBottom: 8,
    minHeight: 42,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  backButtonText: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    backgroundColor: featureThemes.hackathons.primary,
    padding: 25,
    paddingTop: 45,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E0E7FF',
    marginTop: 8,
    lineHeight: 21,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    margin: 18,
    paddingHorizontal: 15,
    borderRadius: 12,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 18,
  },
  searchInput: {
    flex: 1,
    padding: 14,
    fontSize: 14,
    color: '#222',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginHorizontal: 18,
    marginBottom: 12,
  },
  categoryScroll: {
    paddingLeft: 18,
    marginBottom: 15,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 17,
    borderRadius: 20,
    marginRight: 9,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedCategory: {
    backgroundColor: featureThemes.hackathons.primary,
    borderColor: featureThemes.hackathons.primary,
  },
  categoryText: {
    color: '#475569',
    fontWeight: '600',
    fontSize: 13,
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  infoBox: {
    backgroundColor: featureThemes.hackathons.soft,
    marginHorizontal: 18,
    marginBottom: 22,
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  infoText: {
    flex: 1,
    color: '#3730A3',
    fontSize: 12,
    lineHeight: 19,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 18,
  },
  resultCount: {
    color: '#64748B',
    fontSize: 12,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 15,
    padding: 16,
    borderRadius: 15,
    elevation: 2,
  },
  eventTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: featureThemes.hackathons.soft,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventIcon: {
    fontSize: 25,
  },
  eventInfo: {
    flex: 1,
    marginLeft: 12,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  eventCategory: {
    color: '#6366F1',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
  saveButton: {
    padding: 7,
  },
  saveIcon: {
    fontSize: 22,
  },
  eventDescription: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 14,
    marginBottom: 15,
  },
  visitButton: {
    backgroundColor: featureThemes.hackathons.primary,
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
  },
  visitButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 35,
  },
  emptyIcon: {
    fontSize: 35,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 10,
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
  },
  savedContainer: {
    margin: 18,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  savedTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  savedText: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 7,
  },
});