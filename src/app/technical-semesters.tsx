
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const SEMESTERS = [
  { id: '1-1', name: 'First Year - First Semester' },
  { id: '1-2', name: 'First Year - Second Semester' },
  { id: '2-1', name: 'Second Year - First Semester' },
  { id: '2-2', name: 'Second Year - Second Semester' },
  { id: '3-1', name: 'Third Year - First Semester' },
  { id: '3-2', name: 'Third Year - Second Semester' },
  { id: '4-1', name: 'Fourth Year - First Semester' },
  { id: '4-2', name: 'Fourth Year - Second Semester' },
];

const BRANCH_NAMES: Record<string, string> = {
  civil: 'Civil Engineering',
  mech: 'Mechanical Engineering',
  mechanical: 'Mechanical Engineering',
  eee: 'Electrical & Electronics Engineering',
  ece: 'Electronics & Communication Engineering',
  cse: 'Computer Science & Engineering (General)',
  it: 'Information Technology',
};

export default function TechnicalSemestersScreen() {
  const router = useRouter();

  const { branch, branchName } = useLocalSearchParams<{
    branch?: string;
    branchName?: string;
  }>();

  const selectedBranch = String(branch || 'civil').toLowerCase();

  const selectedBranchName =
    String(branchName || '') ||
    BRANCH_NAMES[selectedBranch] ||
    'Engineering';

  const openSemester = (semester: string) => {
    router.push({
      pathname: '/technical-subjects',
      params: {
        branch: selectedBranch,
        branchName: selectedBranchName,
        semester,
      },
    } as never);
  };

  const openBranchSkills = () => {
    router.push({
      pathname: '/branch-skills',
      params: {
        branch: selectedBranch,
        branchName: selectedBranchName,
      },
    } as never);
  };

  return (
    <SafeAreaView style={styles.container}>
     <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.replace('/technical-branches' as never)}
            style={styles.backButton}
          >
            <Text style={styles.back}>← Back</Text>
          </Pressable>

          <Text style={styles.heading}>Select Semester</Text>

          <Text style={styles.subtitle}>
            {selectedBranchName}
          </Text>

          <Text style={styles.helperText}>
            Choose your semester to explore subjects and learning materials.
          </Text>
        </View>

        {/* Semester List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Academic Semesters</Text>

          {SEMESTERS.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => openSemester(item.id)}
              style={({ pressed }) => [
                styles.card,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.numberBox}>
                <Text style={styles.number}>{item.id}</Text>
              </View>

              <View style={styles.info}>
                <Text style={styles.semesterTitle}>
                  Semester {item.id}
                </Text>

                <Text style={styles.semesterDescription}>
                  {item.name}
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </Pressable>
          ))}

          {/* Branch Skills */}
          <Pressable
            onPress={openBranchSkills}
            style={({ pressed }) => [
              styles.skillsCard,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.skillsIcon}>
              <Text style={styles.skillsEmoji}>🚀</Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.skillsTitle}>
                Learn Branch Skills
              </Text>

              <Text style={styles.skillsDescription}>
                Explore practical skills, software tools and
                industry technologies.
              </Text>

              <Text style={styles.skillsBranch}>
                Personalized for {selectedBranchName}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 15,
  },

  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingRight: 15,
    marginBottom: 14,
  },

  back: {
    fontSize: 16,
    color: '#334155',
    fontWeight: '600',
  },

  heading: {
    fontSize: 27,
    fontWeight: '900',
    color: '#172554',
  },

  subtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4F46E5',
    marginTop: 8,
  },

  helperText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 6,
    lineHeight: 19,
  },

  section: {
    paddingHorizontal: 20,
    marginTop: 25,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172554',
    marginBottom: 14,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 13,
  },

  numberBox: {
    width: 52,
    height: 52,
    backgroundColor: '#EEF2FF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  number: {
    fontSize: 16,
    fontWeight: '900',
    color: '#4338CA',
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  semesterTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172554',
  },

  semesterDescription: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
  },

  arrow: {
    fontSize: 27,
    color: '#64748B',
    marginLeft: 5,
  },

  skillsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    padding: 17,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginTop: 12,
    marginBottom: 15,
  },

  skillsIcon: {
    width: 52,
    height: 52,
    backgroundColor: '#DBEAFE',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  skillsEmoji: {
    fontSize: 25,
  },

  skillsTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1D4ED8',
  },

  skillsDescription: {
    fontSize: 11,
    color: '#475569',
    marginTop: 5,
    lineHeight: 17,
  },

  skillsBranch: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2563EB',
    marginTop: 7,
  },

  pressed: {
    opacity: 0.7,
  },

  bottomSpace: {
    height: 30,
  },
});
