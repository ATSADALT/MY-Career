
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

const subjects: Record<string, Record<string, string[]>> = {
  civil: {
    '1-1': ['Mathematics-I', 'Engineering Physics', 'Communicative English', 'Basic Civil Engineering'],
    '1-2': ['Mathematics-II', 'Engineering Chemistry', 'Programming for Problem Solving', 'Engineering Graphics'],
    '2-1': ['Strength of Materials', 'Fluid Mechanics', 'Surveying', 'Building Materials and Construction'],
    '2-2': ['Structural Analysis', 'Geotechnical Engineering', 'Hydraulics and Hydraulic Machines', 'Concrete Technology'],
    '3-1': ['Design of Reinforced Concrete Structures', 'Transportation Engineering', 'Environmental Engineering', 'Geotechnical Engineering-II'],
    '3-2': ['Design of Steel Structures', 'Water Resources Engineering', 'Estimation and Costing', 'Foundation Engineering'],
    '4-1': ['Advanced Structural Design', 'Construction Management', 'Elective-I', 'Elective-II'],
    '4-2': ['Project Work', 'Professional Elective', 'Open Elective'],
  },

  mech: {
    '1-1': ['Mathematics-I', 'Engineering Physics', 'Communicative English', 'Basic Mechanical Engineering'],
    '1-2': ['Mathematics-II', 'Engineering Chemistry', 'Programming for Problem Solving', 'Engineering Graphics'],
    '2-1': ['Engineering Mechanics', 'Thermodynamics', 'Material Science', 'Manufacturing Processes'],
    '2-2': ['Fluid Mechanics', 'Strength of Materials', 'Kinematics of Machinery', 'Thermal Engineering'],
    '3-1': ['Dynamics of Machinery', 'Heat Transfer', 'Machine Design', 'Manufacturing Technology'],
    '3-2': ['Design of Machine Elements', 'Refrigeration and Air Conditioning', 'CAD/CAM', 'Industrial Engineering'],
    '4-1': ['Finite Element Methods', 'Robotics', 'Elective-I', 'Elective-II'],
    '4-2': ['Project Work', 'Professional Elective', 'Open Elective'],
  },

  eee: {
    '1-1': ['Mathematics-I', 'Engineering Physics', 'Communicative English', 'Basic Electrical Engineering'],
    '1-2': ['Mathematics-II', 'Engineering Chemistry', 'Programming for Problem Solving', 'Engineering Graphics'],
    '2-1': ['Electrical Circuit Analysis', 'Electrical Machines-I', 'Electromagnetic Fields', 'Electronic Devices and Circuits'],
    '2-2': ['Electrical Machines-II', 'Power Systems-I', 'Control Systems', 'Power Electronics'],
    '3-1': ['Power Systems-II', 'Electrical Measurements', 'Microprocessors and Microcontrollers', 'Electrical Machine Design'],
    '3-2': ['Power System Protection', 'Switchgear and Protection', 'Power System Analysis', 'Renewable Energy Sources'],
    '4-1': ['Electrical Drives', 'Power System Operation and Control', 'Elective-I', 'Elective-II'],
    '4-2': ['Project Work', 'Professional Elective', 'Open Elective'],
  },

  // JNTUK R23 ECE
  ece: {
    // I Year - I Semester (Group B)
    '1-1': [
      'Engineering Physics',
      'Linear Algebra & Calculus',
      'Basic Electrical & Electronics Engineering',
      'Engineering Graphics',
      'Introduction to Programming',
      'IT Workshop',
      'Engineering Physics Lab',
      'Electrical & Electronics Engineering Workshop',
      'Computer Programming Lab',
      'NSS / NCC / Community Service',
    ],

    // I Year - II Semester (Group B)
    '1-2': [
      'Communicative English',
      'Engineering Chemistry / Chemistry / Fundamental Chemistry',
      'Differential Equations & Vector Calculus',
      'Basic Civil & Mechanical Engineering',
      'Network Analysis',
      'Communicative English Lab',
      'Engineering Chemistry / Chemistry / Fundamental Chemistry Lab',
      'Engineering Workshop',
      'Network Analysis and Simulation Lab',
      'Health and Wellness, Yoga and Sports',
    ],

    // II Year - I Semester
    '2-1': [
      'Probability Theory and Stochastic Process',
      'Universal Human Values – Understanding Harmony and Ethical Human Conduct',
      'Signals and Systems',
      'Electronic Devices and Circuits',
      'Switching Theory and Logic Design',
      'Electronic Devices and Circuits Lab',
      'Switching Theory and Logic Design Lab',
      'Data Structures using Python',
      'Environmental Science',
    ],

    // II Year - II Semester
    '2-2': [
      'Managerial Economics and Financial Analysis',
      'Linear Control Systems',
      'Electromagnetic Waves and Transmission Lines',
      'Electronic Circuit Analysis',
      'Analog Communications',
      'Signals and Systems Lab',
      'Electronic Circuit Analysis Lab',
      'Soft Skills',
      'Design Thinking & Innovation',
      'Community Service Project Internship',
    ],

    // III Year - I Semester
    '3-1': [
      'Analog & Digital IC Applications',
      'Digital Communications',
      'Antennas and Wave Propagation',
      'Professional Elective-I: Digital System Design through HDL',
      'Professional Elective-I: Optical Communications',
      'Professional Elective-I: Electronic Measurements and Instrumentation',
      'Professional Elective-I: Computer Organization and Architecture',
      'Open Elective-I',
      'Analog & Digital IC Applications Lab',
      'Analog and Digital Communications Lab',
      'Applications of LabVIEW for Instrumentation & Communications',
      'Design of PCB & Antennas Lab',
      'Community Service Internship Evaluation',
    ],

    // III Year - II Semester
    '3-2': [
      'VLSI Design',
      'Microprocessors & Microcontrollers',
      'Digital Signal Processing',
      'Professional Elective-II: Analog IC Design',
      'Professional Elective-II: Satellite Communication',
      'Professional Elective-II: Smart and Wireless Instrumentation',
      'Professional Elective-II: Machine Learning',
      'Professional Elective-III: Bio-Medical Instrumentation',
      'Professional Elective-III: Microwave Engineering',
      'Professional Elective-III: Embedded Systems',
      'Professional Elective-III: Artificial Intelligence',
      'Open Elective-II',
      'VLSI Design Lab',
      'Microprocessors & Microcontrollers Lab',
      'Machine Learning Lab',
      'Research Methodology and IPR',
      'Industry Internship',
    ],

    // IV Year - I Semester
    '4-1': [
      'Cellular & Mobile Communications',
      'Management Science',
      'Professional Elective-IV: Low Power VLSI Design',
      'Professional Elective-IV: Coding Theory and Applications',
      'Professional Elective-IV: DSP Processors and Architectures',
      'Professional Elective-IV: Soft Computing Techniques',
      'Professional Elective-V: Design for Testability',
      'Professional Elective-V: Radar Engineering',
      'Professional Elective-V: Digital Image Processing',
      'Professional Elective-V: Internet of Things',
      'Open Elective-III',
      'Open Elective-IV',
      'Digital Signal and Image Processing Lab',
      'Constitution of India',
      'Industry Internship Evaluation',
    ],

    // IV Year - II Semester
    '4-2': [
      'Full Semester Internship',
      'Project Work',
    ],
  },
};

export default function TechnicalSubjectsScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    branch?: string;
    branchName?: string;
    semester?: string;
  }>();

  const branch = params.branch || '';
  const branchName = params.branchName || '';
  const semester = params.semester || '';

  const currentSubjects = subjects[branch]?.[semester] || [];

  const openSubject = (subject: string) => {
    router.push({
      pathname: '/technical-subject',
      params: {
        branch,
        branchName,
        semester,
        subject,
      },
    } as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable
            onPress={() =>
              router.replace({
                pathname: '/technical-semesters',
                params: { branch, branchName },
              } as never)
            }
            style={styles.backButton}
          >
            <Text style={styles.back}>← Back</Text>
          </Pressable>

          <Text style={styles.heading}>Select Your Subject</Text>

          <Text style={styles.subtitle}>
            Choose a subject to access its study resources.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>SELECTED BRANCH</Text>
          <Text style={styles.infoValue}>
            {branchName || 'Engineering'}
          </Text>

          <View style={styles.infoDivider} />

          <Text style={styles.infoLabel}>SELECTED SEMESTER</Text>
          <Text style={styles.infoValue}>
            Semester {semester || 'Not selected'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Subjects</Text>

          <Text style={styles.sectionSubtitle}>
            {currentSubjects.length} subjects / course options available
          </Text>

          {currentSubjects.length > 0 ? (
            currentSubjects.map((subject, index) => (
              <Pressable
                key={`${branch}-${semester}-${subject}`}
                onPress={() => openSubject(subject)}
                style={styles.subjectCard}
              >
                <View style={styles.subjectNumber}>
                  <Text style={styles.numberText}>
                    {index + 1}
                  </Text>
                </View>

                <View style={styles.subjectInfo}>
                  <Text style={styles.subjectName}>
                    {subject}
                  </Text>

                  <Text style={styles.subjectDescription}>
                    View textbooks, important topics and question papers
                  </Text>
                </View>

                <Text style={styles.arrow}>›</Text>
              </Pressable>
            ))
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No subjects found</Text>

              <Text style={styles.emptyText}>
                Please go back and check your selected branch and semester.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>
            📘 JNTUK R23 Syllabus Information
          </Text>

          <Text style={styles.noteText}>
            ECE course names and elective pools are based on the
            published JNTUK R23 curriculum. Elective options are
            alternatives; students should select the subjects offered
            by their college. The first-year branch-specific course
            titles should be checked against the college-approved
            ECE course structure.
          </Text>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 18,
  },

  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingRight: 15,
    marginBottom: 18,
  },

  back: {
    fontSize: 16,
    color: '#334155',
    fontWeight: '700',
  },

  heading: {
    fontSize: 27,
    fontWeight: '900',
    color: '#172554',
  },

  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 7,
    lineHeight: 20,
  },

  infoCard: {
    marginHorizontal: 20,
    marginBottom: 25,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  infoLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 1.2,
  },

  infoValue: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172554',
    marginTop: 5,
  },

  infoDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15,
  },

  section: {
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#172554',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 15,
  },

  subjectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    marginBottom: 12,
  },

  subjectNumber: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  numberText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#4F46E5',
  },

  subjectInfo: {
    flex: 1,
  },

  subjectName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#172554',
  },

  subjectDescription: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 5,
    lineHeight: 15,
  },

  arrow: {
    fontSize: 27,
    color: '#64748B',
    marginLeft: 8,
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#DC2626',
  },

  emptyText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 7,
    lineHeight: 20,
  },

  note: {
    margin: 20,
    marginTop: 25,
    backgroundColor: '#EFF6FF',
    borderRadius: 15,
    padding: 17,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },

  noteTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1E40AF',
    marginBottom: 8,
  },

  noteText: {
    fontSize: 12,
    color: '#1E3A8A',
    lineHeight: 19,
  },
});
