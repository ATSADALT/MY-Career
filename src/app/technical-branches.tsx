
import { useRouter } from 'expo-router';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const BRANCHES = [
  {
    id: 'civil',
    name: 'Civil Engineering',
    icon: '🏗️',
    color: '#0F766E',
    description: 'Construction, structures and infrastructure',
  },
  {
    id: 'mech',
    name: 'Mechanical Engineering',
    icon: '⚙️',
    color: '#B45309',
    description: 'Machines, manufacturing and thermal systems',
  },
  {
    id: 'eee',
    name: 'Electrical & Electronics Engineering',
    icon: '⚡',
    color: '#7C3AED',
    description: 'Electrical machines and power systems',
  },
  {
    id: 'ece',
    name: 'Electronics & Communication Engineering',
    icon: '📡',
    color: '#0369A1',
    description: 'Electronics, communication and embedded systems',
  },
  {
    id: 'cse',
    name: 'Computer Science & Engineering (General)',
    icon: '💻',
    color: '#2563EB',
    description: 'Programming, software and computer systems',
  },
  {
    id: 'it',
    name: 'Information Technology',
    icon: '🌐',
    color: '#0891B2',
    description: 'Web, databases, networks and IT solutions',
  },
];

export default function TechnicalBranchesScreen() {
  const router = useRouter();

  const selectBranch = (branch: (typeof BRANCHES)[number]) => {
    router.push({
      pathname: '/technical-semesters',
      params: {
        branch: branch.id,
        branchName: branch.name,
      },
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity
        style={styles.back}
        onPress={() =>
          router.canGoBack() ? router.back() : router.replace('/')
        }
        activeOpacity={0.8}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.brand}>MY CAREER • ENGINEERING</Text>

      <Text style={styles.heading}>TECHNICAL BRANCHES</Text>

      <Text style={styles.sub}>
        Choose your engineering branch to explore semester-wise
        subjects, learning materials, important topics,
        practice questions and previous question papers.
      </Text>

      <View style={styles.grid}>
        {BRANCHES.map((branch) => (
          <TouchableOpacity
            key={branch.id}
            onPress={() => selectBranch(branch)}
            style={[
              styles.branchCard,
              { borderTopColor: branch.color },
            ]}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: `${branch.color}15` },
              ]}
            >
              <Text style={styles.branchIcon}>{branch.icon}</Text>
            </View>

            <Text
              style={[
                styles.branchName,
                { color: branch.color },
              ]}
            >
              {branch.id.toUpperCase()}
            </Text>

            <Text style={styles.branchSub}>
              {branch.name}
            </Text>

            <Text style={styles.description}>
              {branch.description}
            </Text>

            <View
              style={[
                styles.chooseButton,
                { backgroundColor: `${branch.color}12` },
              ]}
            >
              <Text
                style={[
                  styles.chooseText,
                  { color: branch.color },
                ]}
              >
                Explore branch →
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          📚 Your Engineering Learning Hub
        </Text>
        <Text style={styles.infoText}>
          Explore all eight semesters, subject-wise learning
          content, important questions and exam preparation
          resources.
        </Text>
      </View>

      <Text style={styles.footer}>
        MY CAREER • Learn. Grow. Succeed.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  container: {
    padding: 18,
    paddingBottom: 40,
  },
  back: {
    alignSelf: 'flex-start',
    backgroundColor: '#E2E8F0',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 11,
    marginBottom: 18,
  },
  backText: {
    color: '#1E293B',
    fontWeight: '700',
  },
  brand: {
    textAlign: 'center',
    color: '#4F46E5',
    fontWeight: '900',
    letterSpacing: 1,
  },
  heading: {
    fontSize: 27,
    fontWeight: '900',
    color: '#172554',
    textAlign: 'center',
    marginTop: 9,
  },
  sub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  branchCard: {
    width: '48%',
    minHeight: 225,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderTopWidth: 4,
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  branchIcon: {
    fontSize: 30,
  },
  branchName: {
    fontSize: 18,
    fontWeight: '900',
    marginTop: 4,
  },
  branchSub: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
    textAlign: 'center',
    marginTop: 5,
    lineHeight: 16,
  },
  description: {
    fontSize: 10,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 15,
  },
  chooseButton: {
    borderRadius: 9,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginTop: 'auto',
    width: '100%',
    alignItems: 'center',
  },
  chooseText: {
    fontSize: 11,
    fontWeight: '800',
  },
  infoCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 15,
    padding: 16,
    marginTop: 8,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#312E81',
  },
  infoText: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 19,
    marginTop: 7,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 22,
  },
});
