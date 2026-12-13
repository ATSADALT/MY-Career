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

const internshipPlatforms = [
  {
    id: '1',
    name: 'Internshala',
    category: 'All Internships',
    icon: '🎓',
    description:
      'Explore internships across different fields, including technology, marketing, business and design.',
    type: 'Online and Work From Home',
    website: 'https://internshala.com/',
  },
  {
    id: '2',
    name: 'AICTE Internship Portal',
    category: 'Technical',
    icon: '💻',
    description:
      'Explore internship opportunities and programs listed through the AICTE internship portal.',
    type: 'Various Locations',
    website: 'https://internship.aicte-india.org/',
  },
  {
    id: '3',
    name: 'National Career Service',
    category: 'All Internships',
    icon: '🏢',
    description:
      'Explore career opportunities and employment-related services through the Government of India portal.',
    type: 'Various Locations',
    website: 'https://www.ncs.gov.in/',
  },
  {
    id: '4',
    name: 'LinkedIn Internships',
    category: 'All Internships',
    icon: '🌐',
    description:
      'Search for internships, connect with recruiters and explore opportunities shared by companies.',
    type: 'Online and On-site',
    website:
      'https://www.linkedin.com/jobs/internship-jobs/',
  },
  {
    id: '5',
    name: 'Wellfound',
    category: 'Technology',
    icon: '🚀',
    description:
      'Discover opportunities at startups, including roles in technology, product and business.',
    type: 'Various Locations',
    website: 'https://wellfound.com/jobs',
  },
  {
    id: '6',
    name: 'Google Careers',
    category: 'Technology',
    icon: '🔎',
    description:
      'Check official student and early-career opportunities at Google.',
    type: 'Various Locations',
    website: 'https://www.google.com/about/careers/applications/',
  },
];

const categories = [
  'All',
  'All Internships',
  'Technical',
  'Technology',
];

export default function FreeInternshipsScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [savedInternships, setSavedInternships] = useState<string[]>([]);

  const filteredInternships = internshipPlatforms.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const toggleSave = (id: string) => {
    setSavedInternships((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const openWebsite = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        'Unable to open',
        'Please check your internet connection and try again.'
      );
    }
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🎓</Text>

        <Text style={styles.headerTitle}>
          Free Internships
        </Text>

        <Text style={styles.headerSubtitle}>
          Discover internship opportunities, gain experience
          and build your career.
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search internship platforms..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Text style={styles.sectionTitle}>
        Explore Categories
      </Text>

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
          These platforms help you discover internships.
          Not every opportunity is free or paid. Check the
          official listing for fees, stipend, eligibility,
          deadlines and application requirements before applying.
        </Text>
      </View>

      <View style={styles.resultsHeader}>
        <Text style={styles.sectionTitle}>
          Internship Platforms
        </Text>

        <Text style={styles.resultCount}>
          {filteredInternships.length} platforms
        </Text>
      </View>

      {filteredInternships.map((item) => (
        <View key={item.id} style={styles.internshipCard}>
          <View style={styles.cardTop}>
            <View style={styles.iconContainer}>
              <Text style={styles.cardIcon}>
                {item.icon}
              </Text>
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>
                {item.name}
              </Text>

              <Text style={styles.cardCategory}>
                {item.category}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => toggleSave(item.id)}
            >
              <Text style={styles.saveIcon}>
                {savedInternships.includes(item.id)
                  ? '❤️'
                  : '🤍'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.description}>
            {item.description}
          </Text>

          <View style={styles.typeContainer}>
            <Text style={styles.typeText}>
              📍 {item.type}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.applyButton}
            onPress={() => openWebsite(item.website)}
          >
            <Text style={styles.applyButtonText}>
              Explore Internships →
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      {filteredInternships.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔎</Text>

          <Text style={styles.emptyTitle}>
            No platforms found
          </Text>

          <Text style={styles.emptyText}>
            Try searching with another keyword or category.
          </Text>
        </View>
      )}

      <View style={styles.savedContainer}>
        <Text style={styles.savedTitle}>
          ❤️ Saved Platforms
        </Text>

        <Text style={styles.savedText}>
          You have saved {savedInternships.length} platform(s)
          in this session.
        </Text>
      </View>

      <View style={styles.warningBox}>
        <Text style={styles.warningTitle}>
          ⚠️ Internship Safety Tips
        </Text>

        <Text style={styles.warningText}>
          • Never pay someone just to guarantee an internship.
          {'\n'}• Verify the company and its official website.
          {'\n'}• Read the internship terms carefully.
          {'\n'}• Never share passwords or banking PINs.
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
  header: {
    backgroundColor: '#047857',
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
    color: '#D1FAE5',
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
    backgroundColor: '#047857',
    borderColor: '#047857',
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
    backgroundColor: '#D1FAE5',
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
    color: '#065F46',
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
  internshipCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 15,
    padding: 16,
    borderRadius: 15,
    elevation: 2,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#D1FAE5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIcon: {
    fontSize: 25,
  },
  cardInfo: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  cardCategory: {
    color: '#047857',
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
  description: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 14,
    marginBottom: 12,
  },
  typeContainer: {
    backgroundColor: '#F0FDF4',
    padding: 9,
    borderRadius: 8,
    marginBottom: 14,
  },
  typeText: {
    color: '#166534',
    fontSize: 12,
    fontWeight: '600',
  },
  applyButton: {
    backgroundColor: '#047857',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
  },
  applyButtonText: {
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
  warningBox: {
    backgroundColor: '#FFF7ED',
    marginHorizontal: 18,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  warningTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#9A3412',
    marginBottom: 10,
  },
  warningText: {
    color: '#9A3412',
    fontSize: 12,
    lineHeight: 22,
  },
});