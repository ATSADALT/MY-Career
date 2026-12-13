import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SAVED_KEY = '@my_career_saved_opportunities';

type Opportunity = {
  id: string;
  company: string;
  role: string;
  type: 'Job' | 'Internship';
  location: string;
  mode: string;
  eligibility: string;
  skills: string[];
  deadline: string;
  description: string;
  applyUrl: string;
};

const opportunities: Opportunity[] = [
  {
    id: '1',
    company: 'TCS',
    role: 'Graduate Trainee',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'Hybrid',
    eligibility: 'B.E., B.Tech, BCA, MCA or relevant degree. Check the official drive for batch and academic criteria.',
    skills: ['Programming', 'Problem Solving', 'Communication'],
    deadline: 'Check official website',
    description: 'Sample listing for a fresher-oriented graduate trainee role. Verify current openings and eligibility before applying.',
    applyUrl: 'https://www.tcs.com/careers',
  },
  {
    id: '2',
    company: 'Infosys',
    role: 'Systems Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility: 'Relevant undergraduate or postgraduate degree. Eligibility varies by recruitment drive.',
    skills: ['Java', 'Python', 'SQL', 'Communication'],
    deadline: 'Check official website',
    description: 'Sample entry-level technology role. Review the current recruitment requirements on the official careers portal.',
    applyUrl: 'https://career.infosys.com/',
  },
  {
    id: '3',
    company: 'Wipro',
    role: 'Project Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility: 'Engineering or relevant degree. Academic requirements depend on the hiring programme.',
    skills: ['Programming', 'Aptitude', 'Problem Solving'],
    deadline: 'Check official website',
    description: 'Sample fresher role for students interested in software and technology services.',
    applyUrl: 'https://careers.wipro.com/',
  },
  {
    id: '4',
    company: 'Accenture',
    role: 'Associate Software Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'Hybrid',
    eligibility: 'Relevant degree and skills as specified in the active job advertisement.',
    skills: ['Java', 'Python', 'Cloud', 'Communication'],
    deadline: 'Check official website',
    description: 'Sample entry-level software engineering opportunity. Confirm that a suitable position is currently open.',
    applyUrl: 'https://www.accenture.com/in-en/careers',
  },
  {
    id: '5',
    company: 'Cognizant',
    role: 'Programmer Analyst Trainee',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility: 'Relevant degree. Batch, branch and academic criteria vary by hiring drive.',
    skills: ['Coding', 'SQL', 'Analytical Thinking'],
    deadline: 'Check official website',
    description: 'Sample trainee role for graduates interested in IT services and software development.',
    applyUrl: 'https://careers.cognizant.com/',
  },
  {
    id: '6',
    company: 'Capgemini',
    role: 'Software Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'Hybrid',
    eligibility: 'Relevant undergraduate degree. Refer to the specific job advertisement.',
    skills: ['Programming', 'Communication', 'Problem Solving'],
    deadline: 'Check official website',
    description: 'Sample entry-level technology role. Check the official careers site for current openings.',
    applyUrl: 'https://www.capgemini.com/in-en/careers/',
  },
  {
    id: '7',
    company: 'Microsoft',
    role: 'Software Engineering Intern',
    type: 'Internship',
    location: 'India / Multiple Locations',
    mode: 'Varies by opening',
    eligibility: 'Students enrolled in a relevant degree programme. Requirements vary by internship.',
    skills: ['Data Structures', 'Algorithms', 'Programming'],
    deadline: 'Check official website',
    description: 'Sample internship category. Look for currently open student internship positions.',
    applyUrl: 'https://careers.microsoft.com/',
  },
  {
    id: '8',
    company: 'Google',
    role: 'Student Research / Software Intern',
    type: 'Internship',
    location: 'India / Multiple Locations',
    mode: 'Varies by opening',
    eligibility: 'Enrolled students who meet the requirements of the individual internship listing.',
    skills: ['Programming', 'Algorithms', 'Problem Solving'],
    deadline: 'Check official website',
    description: 'Sample student internship category. Availability depends on the current recruitment cycle.',
    applyUrl: 'https://www.google.com/about/careers/applications/',
  },
  {
    id: '9',
    company: 'Amazon',
    role: 'Software Development Intern',
    type: 'Internship',
    location: 'India / Multiple Locations',
    mode: 'Varies by opening',
    eligibility: 'Students pursuing a relevant degree. Check the job description for graduation and academic requirements.',
    skills: ['Java', 'Python', 'Data Structures'],
    deadline: 'Check official website',
    description: 'Sample internship category for students interested in software development.',
    applyUrl: 'https://www.amazon.jobs/',
  },
  {
    id: '10',
    company: 'HCLTech',
    role: 'Graduate Engineer Trainee',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility: 'Relevant degree. Refer to the specific vacancy for academic and branch requirements.',
    skills: ['Programming', 'Communication', 'Technical Skills'],
    deadline: 'Check official website',
    description: 'Sample graduate role. Check the official careers portal for open positions.',
    applyUrl: 'https://www.hcltech.com/careers',
  },
  {
    id: '11',
    company: 'Tech Mahindra',
    role: 'Associate Software Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility: 'Relevant degree. Requirements depend on the current hiring drive.',
    skills: ['Coding', 'Aptitude', 'Communication'],
    deadline: 'Check official website',
    description: 'Sample fresher-oriented role for technology graduates.',
    applyUrl: 'https://www.techmahindra.com/careers/',
  },
  {
    id: '12',
    company: 'IBM',
    role: 'Technology Intern',
    type: 'Internship',
    location: 'India / Multiple Locations',
    mode: 'Varies by opening',
    eligibility: 'Students pursuing relevant undergraduate or postgraduate degrees.',
    skills: ['Cloud', 'Python', 'Problem Solving'],
    deadline: 'Check official website',
    description: 'Sample technology internship category. Search for active student positions.',
    applyUrl: 'https://www.ibm.com/careers',
  },
];

export default function PlacementOpportunitiesScreen() {
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const loadSaved = async () => {
      try {
        const saved = await AsyncStorage.getItem(SAVED_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setSavedIds(parsed);
        }
      } catch (error) {
        console.log('Could not load saved opportunities:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSaved();
  }, []);

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const matchesSearch =
        item.company.toLowerCase().includes(search.toLowerCase()) ||
        item.role.toLowerCase().includes(search.toLowerCase()) ||
        item.skills.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        );

      const matchesType =
        filter === 'All' || item.type === filter;

      const matchesSaved =
        !showSaved || savedIds.includes(item.id);

      return matchesSearch && matchesType && matchesSaved;
    });
  }, [search, filter, showSaved, savedIds]);

  const toggleSave = async (id: string) => {
    const updated = savedIds.includes(id)
      ? savedIds.filter((item) => item !== id)
      : [...savedIds, id];

    setSavedIds(updated);

    try {
      await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(updated));
    } catch (error) {
      console.log('Could not save opportunity:', error);
      Alert.alert('Error', 'Could not save this opportunity.');
    }
  };

  const openApplication = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Unable to open link', 'Please try again later.');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4338CA" />
        <Text style={styles.loadingText}>Loading opportunities...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
          </Pressable>

          <Text style={styles.logo}>MY CAREER</Text>
          <Text style={styles.title}>Placement Opportunities</Text>
          <Text style={styles.subtitle}>
            Explore company careers, student internships and fresher opportunities.
          </Text>
        </View>

        <View style={styles.noticeCard}>
          <Text style={styles.noticeTitle}>Important information</Text>
          <Text style={styles.noticeText}>
            These are sample listings to demonstrate the app. They are not confirmed vacancies. Always check the official company website for current openings, eligibility and deadlines.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{opportunities.length}</Text>
            <Text style={styles.statLabel}>Sample Listings</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {opportunities.filter((item) => item.type === 'Job').length}
            </Text>
            <Text style={styles.statLabel}>Job Categories</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {opportunities.filter((item) => item.type === 'Internship').length}
            </Text>
            <Text style={styles.statLabel}>Internships</Text>
          </View>
        </View>

        <View style={styles.mainContent}>
          <Text style={styles.sectionTitle}>Find Opportunities</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search company, role or skill..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />

          <View style={styles.filterRow}>
            {['All', 'Job', 'Internship'].map((item) => (
              <Pressable
                key={item}
                onPress={() => setFilter(item)}
                style={[
                  styles.filterButton,
                  filter === item && styles.filterButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === item && styles.filterTextActive,
                  ]}
                >
                  {item === 'All' ? 'All' : item === 'Job' ? 'Jobs' : 'Internships'}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            style={[
              styles.savedToggle,
              showSaved && styles.savedToggleActive,
            ]}
            onPress={() => setShowSaved(!showSaved)}
          >
            <Text style={[
              styles.savedToggleText,
              showSaved && styles.savedToggleTextActive,
            ]}>
              {showSaved ? '♥ Showing Saved Opportunities' : `♡ Show Saved Opportunities (${savedIds.length})`}
            </Text>
          </Pressable>

          <View style={styles.resultsHeader}>
            <Text style={styles.sectionTitle}>
              {showSaved ? 'Saved Opportunities' : 'Available Listings'}
            </Text>
            <Text style={styles.resultsCount}>
              {filteredOpportunities.length} found
            </Text>
          </View>

          {filteredOpportunities.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No opportunities found</Text>
              <Text style={styles.emptyText}>
                Try another search or change the filters.
              </Text>
            </View>
          ) : (
            filteredOpportunities.map((item) => {
              const isSaved = savedIds.includes(item.id);
              const expanded = expandedId === item.id;

              return (
                <View key={item.id} style={styles.opportunityCard}>
                  <View style={styles.cardTop}>
                    <View style={styles.companyIcon}>
                      <Text style={styles.companyIconText}>
                        {item.company.substring(0, 1)}
                      </Text>
                    </View>

                    <View style={styles.cardTitleArea}>
                      <Text style={styles.companyName}>{item.company}</Text>
                      <Text style={styles.roleName}>{item.role}</Text>
                    </View>

                    <Pressable
                      style={styles.saveButton}
                      onPress={() => toggleSave(item.id)}
                    >
                      <Text style={styles.saveButtonText}>
                        {isSaved ? '♥' : '♡'}
                      </Text>
                    </Pressable>
                  </View>

                  <View style={styles.badgeRow}>
                    <Text style={[
                      styles.typeBadge,
                      item.type === 'Internship' && styles.internshipBadge,
                    ]}>
                      {item.type}
                    </Text>
                    <Text style={styles.modeBadge}>{item.mode}</Text>
                  </View>

                  <Text style={styles.locationText}>📍 {item.location}</Text>

                  <Text style={styles.deadlineText}>
                    Application: {item.deadline}
                  </Text>

                  {expanded && (
                    <View style={styles.detailsBox}>
                      <Text style={styles.detailHeading}>About the role</Text>
                      <Text style={styles.detailText}>{item.description}</Text>

                      <Text style={styles.detailHeading}>Eligibility</Text>
                      <Text style={styles.detailText}>{item.eligibility}</Text>

                      <Text style={styles.detailHeading}>Skills</Text>
                      <View style={styles.skillsRow}>
                        {item.skills.map((skill) => (
                          <Text key={skill} style={styles.skillBadge}>
                            {skill}
                          </Text>
                        ))}
                      </View>
                    </View>
                  )}

                  <Pressable
                    style={styles.detailsButton}
                    onPress={() => setExpandedId(expanded ? null : item.id)}
                  >
                    <Text style={styles.detailsButtonText}>
                      {expanded ? 'Hide Details ↑' : 'View Details ↓'}
                    </Text>
                  </Pressable>

                  <Pressable
                    style={styles.applyButton}
                    onPress={() => openApplication(item.applyUrl)}
                  >
                    <Text style={styles.applyButtonText}>
                      Visit Official Careers Page ↗
                    </Text>
                  </Pressable>
                </View>
              );
            })
          )}

          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>Placement Preparation Tips</Text>
            <Text style={styles.tipText}>
              • Keep your resume updated.
            </Text>
            <Text style={styles.tipText}>
              • Practise aptitude and coding regularly.
            </Text>
            <Text style={styles.tipText}>
              • Prepare a short self-introduction.
            </Text>
            <Text style={styles.tipText}>
              • Check eligibility before applying.
            </Text>
            <Text style={styles.tipText}>
              • Never pay money to an unverified recruiter for a job offer.
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          MY CAREER • Your career journey starts here.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFF',
  },
  loadingText: {
    color: '#64748B',
    marginTop: 12,
  },
  scrollContent: {
    paddingBottom: 35,
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 20,
  },
  backText: {
    color: '#4F46E5',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 18,
  },
  logo: {
    color: '#4F46E5',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  title: {
    color: '#172554',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 14,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  noticeCard: {
    marginHorizontal: 20,
    backgroundColor: '#FFF7ED',
    borderColor: '#FED7AA',
    borderWidth: 1,
    padding: 15,
    borderRadius: 14,
  },
  noticeTitle: {
    color: '#9A3412',
    fontWeight: 'bold',
    fontSize: 14,
  },
  noticeText: {
    color: '#9A3412',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 15,
    marginTop: 17,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 5,
    paddingVertical: 15,
    borderRadius: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statNumber: {
    color: '#4338CA',
    fontSize: 22,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 5,
    textAlign: 'center',
  },
  mainContent: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  sectionTitle: {
    color: '#172554',
    fontSize: 19,
    fontWeight: 'bold',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 14,
    color: '#172554',
    marginTop: 15,
  },
  filterRow: {
    flexDirection: 'row',
    marginTop: 14,
  },
  filterButton: {
    paddingHorizontal: 19,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 20,
    marginRight: 9,
  },
  filterButtonActive: {
    backgroundColor: '#4338CA',
    borderColor: '#4338CA',
  },
  filterText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: 'bold',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  savedToggle: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    borderRadius: 11,
    marginTop: 14,
    alignItems: 'center',
  },
  savedToggleActive: {
    backgroundColor: '#FCE7F3',
    borderColor: '#F9A8D4',
  },
  savedToggleText: {
    color: '#475569',
    fontWeight: 'bold',
    fontSize: 12,
  },
  savedToggleTextActive: {
    color: '#BE185D',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 13,
  },
  resultsCount: {
    color: '#64748B',
    fontSize: 12,
  },
  opportunityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companyIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#EDE9FE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  companyIconText: {
    color: '#4338CA',
    fontSize: 21,
    fontWeight: 'bold',
  },
  cardTitleArea: {
    flex: 1,
    marginLeft: 12,
  },
  companyName: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: 'bold',
  },
  roleName: {
    color: '#172554',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 4,
  },
  saveButton: {
    width: 37,
    height: 37,
    borderRadius: 20,
    backgroundColor: '#FCE7F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#BE185D',
    fontSize: 22,
  },
  badgeRow: {
    flexDirection: 'row',
    marginTop: 14,
    alignItems: 'center',
  },
  typeBadge: {
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    overflow: 'hidden',
    fontSize: 10,
    fontWeight: 'bold',
  },
  internshipBadge: {
    backgroundColor: '#DCFCE7',
    color: '#15803D',
  },
  modeBadge: {
    color: '#64748B',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    overflow: 'hidden',
    fontSize: 10,
    marginLeft: 8,
  },
  locationText: {
    color: '#475569',
    fontSize: 12,
    marginTop: 13,
  },
  deadlineText: {
    color: '#B45309',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
  },
  detailsBox: {
    backgroundColor: '#F8FAFC',
    padding: 13,
    borderRadius: 12,
    marginTop: 14,
  },
  detailHeading: {
    color: '#172554',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 10,
  },
  detailText: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 5,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  skillBadge: {
    backgroundColor: '#EDE9FE',
    color: '#4338CA',
    fontSize: 10,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 6,
    marginBottom: 6,
    overflow: 'hidden',
  },
  detailsButton: {
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 5,
  },
  detailsButtonText: {
    color: '#4338CA',
    fontWeight: 'bold',
    fontSize: 12,
  },
  applyButton: {
    backgroundColor: '#4338CA',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  emptyTitle: {
    color: '#172554',
    fontWeight: 'bold',
    fontSize: 16,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 7,
    textAlign: 'center',
  },
  tipCard: {
    backgroundColor: '#EEF2FF',
    padding: 17,
    borderRadius: 15,
    marginTop: 18,
  },
  tipTitle: {
    color: '#312E81',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  tipText: {
    color: '#3730A3',
    fontSize: 12,
    lineHeight: 22,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 25,
  },
});