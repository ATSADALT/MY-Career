import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type Skill = {
  title: string;
  icon: string;
  level: string;
  duration: string;
  description: string;
  topics: string[];
  courseId?: string;
};

const branchSkills: Record<string, Skill[]> = {
  civil: [
    { title: 'AutoCAD', icon: '📐', level: 'Beginner', duration: '4 Weeks', description: 'Learn professional 2D drafting and basic 3D modelling.', topics: ['AutoCAD interface and drawing setup', 'Drawing and modify commands', 'Layers, text and dimensions', 'Floor plans and elevations', 'Practice: residential building plan'] },
    { title: 'Revit Architecture', icon: '🏢', level: 'Beginner', duration: '5 Weeks', description: 'Learn Building Information Modelling for building design.', topics: ['Revit interface and project setup', 'Walls, doors and windows', 'Floors, roofs and stairs', 'Views, schedules and sheets', 'Practice: basic 3D building model'] },
    { title: 'STAAD.Pro', icon: '🏗️', level: 'Intermediate', duration: '5 Weeks', description: 'Understand structural modelling and analysis workflows.', topics: ['Structural analysis fundamentals', 'Creating nodes and members', 'Supports and load cases', 'Analysis results and design checks', 'Practice: simple portal frame'] },
    { title: 'Estimation and Quantity Surveying', icon: '📊', level: 'Beginner', duration: '3 Weeks', description: 'Learn construction quantities, costing and BOQ preparation.', topics: ['Types of estimates', 'Taking-off quantities', 'Rate analysis', 'BOQ preparation', 'Practice: small building estimate'] },
    { title: 'Surveying with Total Station', icon: '🧭', level: 'Beginner', duration: '3 Weeks', description: 'Learn modern surveying instruments and field workflows.', topics: ['Surveying fundamentals', 'Total station parts and setup', 'Field measurements', 'Coordinates and setting out', 'Practice: basic site survey'] },
  ],
  mechanical: [
    { title: 'AutoCAD', icon: '📐', level: 'Beginner', duration: '4 Weeks', description: 'Learn engineering drawings and mechanical drafting.', topics: ['Drawing fundamentals', 'Geometric construction', 'Dimensioning and tolerances', 'Orthographic and sectional views', 'Practice: machine component drawing'] },
    { title: 'SolidWorks', icon: '⚙️', level: 'Beginner', duration: '5 Weeks', description: 'Learn 3D mechanical modelling and assembly design.', topics: ['Sketching tools and constraints', 'Part modelling features', 'Assembly mates', 'Engineering drawings', 'Practice: mechanical assembly'] },
    { title: 'CATIA', icon: '🛠️', level: 'Intermediate', duration: '5 Weeks', description: 'Understand product design and 3D modelling.', topics: ['CATIA interface', 'Part design', 'Surface modelling basics', 'Assembly design', 'Practice: product model'] },
    { title: 'CNC Programming', icon: '🏭', level: 'Intermediate', duration: '4 Weeks', description: 'Learn CNC machining principles and G-code basics.', topics: ['CNC machine fundamentals', 'Coordinate systems and offsets', 'G and M codes', 'Tool paths and workholding', 'Practice: simple machining program'] },
    { title: 'MATLAB', icon: '📈', level: 'Beginner', duration: '4 Weeks', description: 'Learn numerical computing and engineering simulations.', topics: ['MATLAB environment', 'Variables and matrices', 'Plots and graphs', 'Engineering calculations', 'Practice: simple simulation'] },
  ],
  eee: [
    { title: 'MATLAB and Simulink', icon: '📊', level: 'Beginner', duration: '5 Weeks', description: 'Learn electrical system modelling and simulation.', topics: ['MATLAB fundamentals', 'Simulink interface', 'Building block diagrams', 'Running system simulations', 'Practice: motor model'], courseId: 'matlab-simulink' },
    { title: 'PLC Programming', icon: '⚡', level: 'Beginner', duration: '5 Weeks', description: 'Learn industrial automation and PLC fundamentals.', topics: ['PLC architecture and scan cycle', 'Inputs and outputs', 'Ladder logic', 'Timers and counters', 'Practice: motor control logic'], courseId: 'plc-programming' },
    { title: 'SCADA Systems', icon: '🖥️', level: 'Intermediate', duration: '4 Weeks', description: 'Understand industrial monitoring and control systems.', topics: ['SCADA architecture', 'Communication protocols', 'HMI fundamentals', 'Alarms and trends', 'Practice: monitoring screen'], courseId: 'scada-systems' },
    { title: 'ETAP', icon: '🔌', level: 'Intermediate', duration: '5 Weeks', description: 'Learn electrical power system analysis workflows.', topics: ['ETAP interface', 'Single-line diagrams', 'Load flow analysis', 'Short-circuit studies', 'Practice: simple power network'], courseId: 'etap' },
    { title: 'Electrical Machines', icon: '🔋', level: 'Beginner', duration: '4 Weeks', description: 'Understand motors, generators and their applications.', topics: ['DC machines', 'Transformers', 'Induction motors', 'Synchronous machines', 'Practice: machine performance study'], courseId: 'electrical-machines' },
  ],
  ece: [
    { title: 'C Programming', icon: '💻', level: 'Beginner', duration: '4 Weeks', description: 'Build programming fundamentals for electronics engineering.', topics: ['C basics', 'Conditions and loops', 'Arrays and functions', 'Pointers and structures', 'Mini project: embedded calculator'], courseId: 'c-programming' },
    { title: 'Python Programming', icon: '🐍', level: 'Beginner', duration: '5 Weeks', description: 'Learn Python for automation, data analysis and electronics.', topics: ['Python fundamentals', 'Conditions and loops', 'Functions and modules', 'Libraries and data', 'Mini project: sensor data analysis'], courseId: 'python-programming' },
    { title: 'Embedded Systems', icon: '🔧', level: 'Intermediate', duration: '6 Weeks', description: 'Learn microcontrollers and embedded application development.', topics: ['Embedded system basics', 'Microcontroller architecture', 'GPIO and interrupts', 'UART, SPI and I2C', 'Mini project: embedded application'], courseId: 'embedded-systems' },
    { title: 'Arduino and ESP32', icon: '🤖', level: 'Beginner', duration: '4 Weeks', description: 'Build electronics projects using development boards.', topics: ['Board introduction', 'Digital and analog I/O', 'Sensors and actuators', 'Wi-Fi and Bluetooth basics', 'Mini project: smart monitoring system'], courseId: 'arduino-esp32' },
    { title: 'VLSI and Verilog HDL', icon: '🔬', level: 'Intermediate', duration: '6 Weeks', description: 'Learn digital hardware design and HDL simulation.', topics: ['Digital logic fundamentals', 'Verilog syntax', 'Combinational circuits', 'Sequential circuits', 'Mini project: digital system design'], courseId: 'vlsi-verilog' },
    { title: 'MATLAB for Communication', icon: '📡', level: 'Intermediate', duration: '4 Weeks', description: 'Explore signal processing and communication simulations.', topics: ['MATLAB fundamentals', 'Signal generation', 'Signal operations', 'Modulation simulation', 'Mini project: communication system'], courseId: 'matlab-communication' },
  ],
};

const branchNames: Record<string, string> = {
  civil: 'Civil Engineering',
  mechanical: 'Mechanical Engineering',
  eee: 'Electrical and Electronics Engineering',
  ece: 'Electronics and Communication Engineering',
};

export default function BranchSkillsScreen() {
  const router = useRouter();
  const { branch, branchName } = useLocalSearchParams<{
    branch?: string;
    branchName?: string;
  }>();
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  const selectedBranch = (branch || 'civil').toLowerCase();
  const selectedBranchName = branchName || branchNames[selectedBranch] || 'Engineering';
  const skills = branchSkills[selectedBranch] || [];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.back}>← Back</Text>
          </Pressable>
          <Text style={styles.heading}>Branch Skills 🚀</Text>
          <Text style={styles.subtitle}>Develop practical, career-focused technical skills.</Text>
        </View>

        <View style={styles.branchBanner}>
          <Text style={styles.bannerLabel}>YOUR SELECTED BRANCH</Text>
          <Text style={styles.branchTitle}>{selectedBranchName}</Text>
          <Text style={styles.bannerDescription}>Explore learning paths, study roadmaps and practise through projects.</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Available Learning Paths</Text>
          <Text style={styles.sectionSubtitle}>{skills.length} skills available</Text>
        </View>

        <View style={styles.skillList}>
          {skills.map((skill) => {
            const isExpanded = expandedSkill === skill.title;
            return (
              <View key={skill.title} style={styles.skillCard}>
                <Pressable
                  onPress={() => setExpandedSkill(isExpanded ? null : skill.title)}
                  style={styles.skillHeader}
                >
                  <View style={styles.skillIcon}>
                    <Text style={styles.skillEmoji}>{skill.icon}</Text>
                  </View>
                  <View style={styles.skillInfo}>
                    <Text style={styles.skillTitle}>{skill.title}</Text>
                    <Text style={styles.skillDescription}>{skill.description}</Text>
                    <View style={styles.metaRow}>
                      <Text style={styles.metaText}>{skill.level}</Text>
                      <Text style={styles.metaDot}>•</Text>
                      <Text style={styles.metaText}>{skill.duration}</Text>
                    </View>
                  </View>
                  <Text style={styles.expandArrow}>{isExpanded ? '⌃' : '›'}</Text>
                </Pressable>

                {isExpanded && (
                  <View style={styles.roadmap}>
                    <Text style={styles.roadmapTitle}>Learning Roadmap</Text>
                    {skill.topics.map((topic, index) => (
                      <View key={`${skill.title}-${index}`} style={styles.topicRow}>
                        <View style={styles.topicNumber}>
                          <Text style={styles.topicNumberText}>{index + 1}</Text>
                        </View>
                        <Text style={styles.topicText}>{topic}</Text>
                      </View>
                    ))}

                    {skill.courseId ? (
                      <Pressable
                        style={styles.startButton}
                        onPress={() =>
                          router.push({
                            pathname: '/branch-skill-detail',
                            params: { skillId: skill.courseId },
                          } as never)
                        }
                      >
                        <Text style={styles.startButtonText}>📚 Start Learning</Text>
                      </Pressable>
                    ) : (
                      <View style={styles.comingSoon}>
                        <Text style={styles.comingSoonText}>
                          Detailed lessons and quizzes for this branch are being prepared.
                        </Text>
                      </View>
                    )}
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {skills.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Skills coming soon</Text>
            <Text style={styles.emptyText}>No learning paths are available for this branch yet.</Text>
          </View>
        )}
        <View style={{ height: 35 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { padding: 22, paddingTop: 15 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 8, paddingRight: 15, marginBottom: 14 },
  back: { fontSize: 16, color: '#334155', fontWeight: '600' },
  heading: { fontSize: 27, fontWeight: '900', color: '#172554' },
  subtitle: { fontSize: 13, color: '#64748B', marginTop: 7 },
  branchBanner: { backgroundColor: '#EEF2FF', marginHorizontal: 20, padding: 20, borderRadius: 17, borderWidth: 1, borderColor: '#C7D2FE' },
  bannerLabel: { fontSize: 10, fontWeight: '900', color: '#4338CA', letterSpacing: 1 },
  branchTitle: { fontSize: 20, fontWeight: '900', color: '#172554', marginTop: 8 },
  bannerDescription: { fontSize: 12, color: '#475569', marginTop: 7, lineHeight: 19 },
  sectionHeader: { paddingHorizontal: 20, marginTop: 27, marginBottom: 13 },
  sectionTitle: { fontSize: 19, fontWeight: '900', color: '#172554' },
  sectionSubtitle: { fontSize: 12, color: '#64748B', marginTop: 5 },
  skillList: { paddingHorizontal: 20 },
  skillCard: { backgroundColor: '#FFFFFF', borderRadius: 15, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 13, overflow: 'hidden' },
  skillHeader: { flexDirection: 'row', alignItems: 'center', padding: 15 },
  skillIcon: { width: 51, height: 51, borderRadius: 14, backgroundColor: '#EEF2FF', alignItems: 'center', justifyContent: 'center' },
  skillEmoji: { fontSize: 25 },
  skillInfo: { flex: 1, marginLeft: 13 },
  skillTitle: { fontSize: 15, fontWeight: '900', color: '#172554' },
  skillDescription: { fontSize: 11, color: '#64748B', marginTop: 5, lineHeight: 16 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 7 },
  metaText: { fontSize: 10, fontWeight: '700', color: '#4F46E5' },
  metaDot: { marginHorizontal: 7, color: '#94A3B8' },
  expandArrow: { fontSize: 25, color: '#64748B', marginLeft: 8 },
  roadmap: { borderTopWidth: 1, borderTopColor: '#E2E8F0', padding: 16, backgroundColor: '#FAFBFF' },
  roadmapTitle: { fontSize: 14, fontWeight: '900', color: '#172554', marginBottom: 14 },
  topicRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  topicNumber: { width: 27, height: 27, borderRadius: 9, backgroundColor: '#E0E7FF', alignItems: 'center', justifyContent: 'center' },
  topicNumberText: { fontSize: 11, fontWeight: '900', color: '#4338CA' },
  topicText: { flex: 1, marginLeft: 11, fontSize: 12, color: '#334155' },
  startButton: { backgroundColor: '#4338CA', padding: 14, borderRadius: 10, marginTop: 12, alignItems: 'center' },
  startButtonText: { color: '#FFFFFF', fontWeight: '900', fontSize: 13 },
  comingSoon: { marginTop: 5, backgroundColor: '#EFF6FF', padding: 12, borderRadius: 10 },
  comingSoonText: { fontSize: 11, lineHeight: 17, color: '#1E40AF' },
  emptyCard: { marginHorizontal: 20, padding: 22, borderRadius: 15, backgroundColor: '#FFFFFF', alignItems: 'center' },
  emptyTitle: { fontSize: 16, fontWeight: '900', color: '#172554' },
  emptyText: { fontSize: 12, color: '#64748B', marginTop: 7, textAlign: 'center' },
});
