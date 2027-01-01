
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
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
  ece: {
    '1-1': ['Engineering Physics', 'Linear Algebra & Calculus', 'Basic Electrical & Electronics Engineering', 'Engineering Graphics', 'Introduction to Programming', 'IT Workshop', 'Engineering Physics Lab', 'Electrical & Electronics Engineering Workshop', 'Computer Programming Lab', 'NSS / NCC / Community Service'],
    '1-2': ['Communicative English', 'Engineering Chemistry / Chemistry / Fundamental Chemistry', 'Differential Equations & Vector Calculus', 'Basic Civil & Mechanical Engineering', 'Network Analysis', 'Communicative English Lab', 'Engineering Chemistry / Chemistry / Fundamental Chemistry Lab', 'Engineering Workshop', 'Network Analysis and Simulation Lab', 'Health and Wellness, Yoga and Sports'],
    '2-1': ['Probability Theory and Stochastic Process', 'Universal Human Values – Understanding Harmony and Ethical Human Conduct', 'Signals and Systems', 'Electronic Devices and Circuits', 'Switching Theory and Logic Design', 'Electronic Devices and Circuits Lab', 'Switching Theory and Logic Design Lab', 'Data Structures using Python', 'Environmental Science'],
    '2-2': ['Managerial Economics and Financial Analysis', 'Linear Control Systems', 'Electromagnetic Waves and Transmission Lines', 'Electronic Circuit Analysis', 'Analog Communications', 'Signals and Systems Lab', 'Electronic Circuit Analysis Lab', 'Soft Skills', 'Design Thinking & Innovation', 'Community Service Project Internship'],
    '3-1': ['Analog & Digital IC Applications', 'Digital Communications', 'Antennas and Wave Propagation', 'Professional Elective-I: Digital System Design through HDL', 'Professional Elective-I: Optical Communications', 'Professional Elective-I: Electronic Measurements and Instrumentation', 'Professional Elective-I: Computer Organization and Architecture', 'Open Elective-I', 'Analog & Digital IC Applications Lab', 'Analog and Digital Communications Lab', 'Applications of LabVIEW for Instrumentation & Communications', 'Design of PCB & Antennas Lab', 'Community Service Internship Evaluation'],
    '3-2': ['VLSI Design', 'Microprocessors & Microcontrollers', 'Digital Signal Processing', 'Professional Elective-II: Analog IC Design', 'Professional Elective-II: Satellite Communication', 'Professional Elective-II: Smart and Wireless Instrumentation', 'Professional Elective-II: Machine Learning', 'Professional Elective-III: Bio-Medical Instrumentation', 'Professional Elective-III: Microwave Engineering', 'Professional Elective-III: Embedded Systems', 'Professional Elective-III: Artificial Intelligence', 'Open Elective-II', 'VLSI Design Lab', 'Microprocessors & Microcontrollers Lab', 'Machine Learning Lab', 'Research Methodology and IPR', 'Industry Internship'],
    '4-1': ['Cellular & Mobile Communications', 'Management Science', 'Professional Elective-IV: Low Power VLSI Design', 'Professional Elective-IV: Coding Theory and Applications', 'Professional Elective-IV: DSP Processors and Architectures', 'Professional Elective-IV: Soft Computing Techniques', 'Professional Elective-V: Design for Testability', 'Professional Elective-V: Radar Engineering', 'Professional Elective-V: Digital Image Processing', 'Professional Elective-V: Internet of Things', 'Open Elective-III', 'Open Elective-IV', 'Digital Signal and Image Processing Lab', 'Constitution of India', 'Industry Internship Evaluation'],
    '4-2': ['Full Semester Internship', 'Project Work'],
  },
  cse: {
    '1-1': ['Mathematics-I', 'Engineering Physics', 'Communicative English', 'Programming for Problem Solving'],
    '1-2': ['Mathematics-II', 'Engineering Chemistry', 'Data Structures', 'Engineering Graphics'],
    '2-1': ['Discrete Mathematics', 'Object Oriented Programming', 'Digital Logic Design', 'Computer Organization and Architecture'],
    '2-2': ['Design and Analysis of Algorithms', 'Database Management Systems', 'Operating Systems', 'Java Programming'],
    '3-1': ['Computer Networks', 'Theory of Computation', 'Software Engineering', 'Web Technologies'],
    '3-2': ['Compiler Design', 'Artificial Intelligence', 'Machine Learning', 'Computer Graphics'],
    '4-1': ['Cloud Computing', 'Cyber Security', 'Internet of Things', 'Elective-I'],
    '4-2': ['Project Work', 'Professional Elective', 'Open Elective'],
  },
  it: {
    '1-1': ['Mathematics-I', 'Engineering Physics', 'Communicative English', 'Programming for Problem Solving'],
    '1-2': ['Mathematics-II', 'Engineering Chemistry', 'Data Structures', 'Engineering Graphics'],
    '2-1': ['Discrete Mathematics', 'Object Oriented Programming', 'Digital Logic Design', 'Computer Organization and Architecture'],
    '2-2': ['Design and Analysis of Algorithms', 'Database Management Systems', 'Operating Systems', 'Java Programming'],
    '3-1': ['Computer Networks', 'Software Engineering', 'Web Technologies', 'Data Warehousing and Data Mining'],
    '3-2': ['Cloud Computing', 'Cyber Security', 'Machine Learning', 'Mobile Application Development'],
    '4-1': ['Internet of Things', 'Big Data Analytics', 'Information Security', 'Elective-I'],
    '4-2': ['Project Work', 'Professional Elective', 'Open Elective'],
  },
};

const branchNames: Record<string, string> = {
  civil: 'Civil Engineering',
  mech: 'Mechanical Engineering',
  eee: 'Electrical and Electronics Engineering',
  ece: 'Electronics and Communication Engineering',
  cse: 'Computer Science and Engineering',
  it: 'Information Technology',
};

export default function TechnicalSubjects() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    branch?: string | string[];
    branchName?: string | string[];
    semester?: string | string[];
  }>();

  const getParam = (value?: string | string[]) =>
    Array.isArray(value) ? value[0] ?? '' : value ?? '';

  const branch = getParam(params.branch).toLowerCase();
  const branchName =
    getParam(params.branchName) || branchNames[branch] || 'Engineering';
  const semester = getParam(params.semester);

  const semesterSubjects = subjects[branch]?.[semester] ?? [];

  const openSubject = (subject: string) => {
    router.push({
      pathname: '/technical-subject',
      params: {
        branch,
        branchName,
        semester,
        subject,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: '/technical-semesters',
              params: { branch, branchName },
            })
          }
          style={styles.backButton}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Select Subject</Text>
        <Text style={styles.subheading}>{branchName}</Text>
        <Text style={styles.semester}>Semester {semester}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {semesterSubjects.length > 0 ? (
          semesterSubjects.map((subject, index) => (
            <TouchableOpacity
              key={`${subject}-${index}`}
              style={styles.subjectCard}
              activeOpacity={0.75}
              onPress={() => openSubject(subject)}
            >
              <View style={styles.number}>
                <Text style={styles.numberText}>{index + 1}</Text>
              </View>
              <Text style={styles.subjectText}>{subject}</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No subjects found</Text>
            <Text style={styles.emptyText}>
              Please go back and select another branch or semester.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FC',
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    marginBottom: 15,
  },
  backText: {
    color: '#263B70',
    fontSize: 15,
    fontWeight: '700',
  },
  heading: {
    fontSize: 27,
    fontWeight: '900',
    color: '#10234F',
  },
  subheading: {
    marginTop: 7,
    color: '#53627F',
    fontSize: 14,
    fontWeight: '600',
  },
  semester: {
    marginTop: 5,
    color: '#3156A5',
    fontSize: 13,
    fontWeight: '700',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 35,
    gap: 12,
  },
  subjectCard: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: '#E2E8F4',
  },
  number: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: '#EAF0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  numberText: {
    color: '#3156A5',
    fontSize: 14,
    fontWeight: '800',
  },
  subjectText: {
    flex: 1,
    color: '#17284D',
    fontSize: 14,
    fontWeight: '700',
  },
  arrow: {
    color: '#8290AA',
    fontSize: 27,
    marginLeft: 8,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 22,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#17284D',
  },
  emptyText: {
    marginTop: 8,
    color: '#68758D',
    textAlign: 'center',
    lineHeight: 20,
  },
});
