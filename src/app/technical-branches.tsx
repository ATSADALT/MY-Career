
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
  },
  {
    id: 'mech',
    name: 'Mechanical Engineering',
    icon: '⚙️',
    color: '#B45309',
  },
  {
    id: 'eee',
    name: 'Electrical & Electronics Engineering',
    icon: '⚡',
    color: '#7C3AED',
  },
  {
    id: 'ece',
    name: 'Electronics & Communication Engineering',
    icon: '📡',
    color: '#0369A1',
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
    >
      <TouchableOpacity
        style={styles.back}
        onPress={() =>
          router.canGoBack() ? router.back() : router.replace('/')
        }
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.brand}>MY CAREER • ENGINEERING</Text>

      <Text style={styles.heading}>TECHNICAL BRANCHES</Text>

      <Text style={styles.sub}>
        Choose your engineering branch to explore semester-wise
        subjects, textbooks, important topics and previous question papers.
      </Text>

      <View style={styles.grid}>
        {BRANCHES.map((branch) => (
          <TouchableOpacity
            key={branch.id}
            onPress={() => selectBranch(branch)}
            style={styles.branchCard}
            activeOpacity={0.8}
          >
            <Text style={styles.branchIcon}>{branch.icon}</Text>

            <Text
              style={[styles.branchName, { color: branch.color }]}
            >
              {branch.id.toUpperCase()}
            </Text>

            <Text style={styles.branchSub}>{branch.name}</Text>

            <Text style={styles.chooseText}>Select branch →</Text>
          </TouchableOpacity>
        ))}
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
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  branchCard: {
    width: '48%',
    minHeight: 170,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  branchIcon: {
    fontSize: 32,
  },
  branchName: {
    fontSize: 19,
    fontWeight: '900',
    marginTop: 8,
  },
  branchSub: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 5,
  },
  chooseText: {
    fontSize: 11,
    color: '#4F46E5',
    fontWeight: '800',
    marginTop: 12,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 20,
  },
});
