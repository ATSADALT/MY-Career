import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Semester = '1-1' | '1-2' | '2-1' | '2-2' | '3-1' | '3-2' | '4-1' | '4-2';

type Branch = {
  id: string;
  name: string;
  icon: string;
  color: string;
  subjects: Record<Semester, string[]>;
};

const DATA: Branch[] = [
  {
    "id": "CIVIL",
    "name": "Civil Engineering",
    "icon": "🏗️",
    "color": "#0F766E",
    "subjects": {
      "1-1": [
        "Engineering Physics",
        "Linear Algebra & Calculus",
        "Basic Electrical & Electronics Engineering",
        "Engineering Graphics",
        "Introduction to Programming"
      ],
      "1-2": [
        "Engineering Chemistry",
        "Differential Equations & Vector Calculus",
        "Basic Civil & Mechanical Engineering",
        "Engineering Mechanics",
        "Communicative English"
      ],
      "2-1": [
        "Strength of Materials",
        "Fluid Mechanics",
        "Surveying",
        "Building Materials and Construction",
        "Concrete Technology"
      ],
      "2-2": [
        "Structural Analysis",
        "Geotechnical Engineering",
        "Hydraulics and Hydraulic Machines",
        "Transportation Engineering",
        "Environmental Engineering"
      ],
      "3-1": [
        "Design of Reinforced Concrete Structures",
        "Water Resources Engineering",
        "Soil Mechanics",
        "Highway Engineering",
        "Engineering Geology"
      ],
      "3-2": [
        "Design of Steel Structures",
        "Foundation Engineering",
        "Water Supply Engineering",
        "Wastewater Engineering",
        "Quantity Surveying"
      ],
      "4-1": [
        "Estimation and Costing",
        "Irrigation Engineering",
        "Construction Planning and Management",
        "Advanced Structural Design"
      ],
      "4-2": [
        "Earthquake Resistant Design",
        "Remote Sensing and GIS",
        "Project Work",
        "Professional Elective"
      ]
    }
  },
  {
    "id": "MECH",
    "name": "Mechanical Engineering",
    "icon": "⚙️",
    "color": "#B45309",
    "subjects": {
      "1-1": [
        "Engineering Physics",
        "Linear Algebra & Calculus",
        "Basic Electrical & Electronics Engineering",
        "Engineering Graphics",
        "Introduction to Programming"
      ],
      "1-2": [
        "Engineering Chemistry",
        "Differential Equations & Vector Calculus",
        "Engineering Mechanics",
        "Basic Civil & Mechanical Engineering",
        "Communicative English"
      ],
      "2-1": [
        "Engineering Mechanics",
        "Thermodynamics",
        "Manufacturing Processes",
        "Material Science and Metallurgy",
        "Mechanics of Solids"
      ],
      "2-2": [
        "Fluid Mechanics and Hydraulic Machines",
        "Kinematics of Machinery",
        "Thermal Engineering-I",
        "Metal Cutting and Machine Tools"
      ],
      "3-1": [
        "Dynamics of Machinery",
        "Heat Transfer",
        "Design of Machine Elements-I",
        "Applied Thermodynamics"
      ],
      "3-2": [
        "Machine Design-II",
        "Refrigeration and Air Conditioning",
        "CAD/CAM",
        "Production Planning and Control"
      ],
      "4-1": [
        "Finite Element Methods",
        "Automobile Engineering",
        "Power Plant Engineering",
        "Mechatronics"
      ],
      "4-2": [
        "Industrial Engineering",
        "Renewable Energy Systems",
        "Project Work",
        "Professional Elective"
      ]
    }
  },
  {
    "id": "EEE",
    "name": "Electrical & Electronics Engineering",
    "icon": "⚡",
    "color": "#7C3AED",
    "subjects": {
      "1-1": [
        "Communicative English",
        "Linear Algebra & Calculus",
        "Engineering Physics",
        "Basic Electrical & Electronics Engineering",
        "Engineering Graphics"
      ],
      "1-2": [
        "Engineering Chemistry",
        "Differential Equations & Vector Calculus",
        "Electrical Circuit Analysis-I",
        "Basic Electronics Engineering",
        "Programming for Problem Solving"
      ],
      "2-1": [
        "Electrical Circuit Analysis-II",
        "Electrical Machines-I",
        "Electromagnetic Fields",
        "Electrical Measurements and Instrumentation"
      ],
      "2-2": [
        "Electrical Machines-II",
        "Power Systems-I",
        "Control Systems",
        "Power Electronics"
      ],
      "3-1": [
        "Electrical Machines-III",
        "Power Systems-II",
        "Microprocessors and Microcontrollers",
        "Electrical and Electronic Measurements"
      ],
      "3-2": [
        "Power System Protection",
        "Power System Analysis",
        "Digital Signal Processing",
        "Electrical Drives"
      ],
      "4-1": [
        "Power System Operation and Control",
        "Switchgear and Protection",
        "Utilization of Electrical Energy",
        "Renewable Energy Sources"
      ],
      "4-2": [
        "High Voltage Engineering",
        "Smart Grid Technologies",
        "Project Work",
        "Professional Elective"
      ]
    }
  },
  {
    "id": "ECE",
    "name": "Electronics & Communication Engineering",
    "icon": "📡",
    "color": "#0369A1",
    "subjects": {
      "1-1": [
        "Communicative English",
        "Linear Algebra & Calculus",
        "Engineering Physics",
        "Basic Electrical & Electronics Engineering",
        "Engineering Graphics"
      ],
      "1-2": [
        "Engineering Chemistry",
        "Differential Equations & Vector Calculus",
        "Electronic Devices",
        "Digital System Design",
        "Programming for Problem Solving"
      ],
      "2-1": [
        "Electronic Circuit Analysis",
        "Signals and Systems",
        "Network Analysis",
        "Switching Theory and Logic Design"
      ],
      "2-2": [
        "Analog Communications",
        "Electromagnetic Waves and Transmission Lines",
        "Linear IC Applications",
        "Random Variables and Stochastic Processes"
      ],
      "3-1": [
        "Digital Communications",
        "Analog IC Design",
        "Microprocessors and Microcontrollers",
        "Antennas and Wave Propagation"
      ],
      "3-2": [
        "Digital Signal Processing",
        "VLSI Design",
        "Embedded Systems",
        "Computer Networks"
      ],
      "4-1": [
        "Microwave Engineering",
        "Optical Communications",
        "Wireless Communications",
        "Internet of Things"
      ],
      "4-2": [
        "Radar Systems",
        "Satellite Communications",
        "Project Work",
        "Professional Elective"
      ]
    }
  }
];

const SEMESTERS: Semester[] = ['1-1','1-2','2-1','2-2','3-1','3-2','4-1','4-2'];

export default function TechnicalBranchesScreen() {
  const router = useRouter();
  const [branch, setBranch] = useState<Branch>(DATA[0]);
  const [semester, setSemester] = useState<Semester>('1-1');
  const selectedSubjects: string[] = branch.subjects[semester] ?? [];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => router.canGoBack() ? router.back() : router.replace('/')}><Text style={styles.backText}>← Back</Text></TouchableOpacity>
      <Text style={styles.brand}>MY CAREER • ENGINEERING</Text>
      <Text style={styles.heading}>TECHNICAL BRANCHES</Text>
      <Text style={styles.sub}>Choose your engineering branch to explore semester-wise subjects, textbooks, important topics and previous question papers.</Text>
      <View style={styles.grid}>
        {DATA.map(item => <TouchableOpacity key={item.id} onPress={() => setBranch(item)} style={[styles.branchCard, branch.id === item.id && {borderColor:item.color,backgroundColor:item.color+'12'}]}>
          <Text style={styles.branchIcon}>{item.icon}</Text><Text style={[styles.branchName,branch.id===item.id&&{color:item.color}]}>{item.id}</Text><Text style={styles.branchSub}>{item.name}</Text>
        </TouchableOpacity>)}
      </View>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>{branch.name}</Text>
        <Text style={styles.label}>Select semester</Text>
        <View style={styles.chips}>{SEMESTERS.map(s => <TouchableOpacity key={s} onPress={() => setSemester(s)} style={[styles.chip,semester===s&&styles.active]}><Text style={[styles.chipText,semester===s&&styles.activeText]}>{s}</Text></TouchableOpacity>)}</View>
        <Text style={styles.label}>Subjects • Semester {semester}</Text>
        {selectedSubjects.map((subject: string, index: number) => <TouchableOpacity key={subject} style={styles.subject} onPress={() => router.push({pathname:'/technical-subject',params:{branch:branch.id,branchName:branch.name,semester,subject}})}>
          <View style={styles.number}><Text style={styles.numberText}>{index+1}</Text></View><View style={{flex:1}}><Text style={styles.subjectName}>{subject}</Text><Text style={styles.subjectHint}>Textbook • Important topics • Previous papers</Text></View><Text style={styles.arrow}>›</Text>
        </TouchableOpacity>)}
        <Text style={styles.note}>Subject lists are an initial R23 reference and should be checked against your college's official course structure before relying on them for exam preparation.</Text>
      </View>
      <Text style={styles.footer}>MY CAREER • Learn. Grow. Succeed.</Text>
    </ScrollView>
  );
}
const styles=StyleSheet.create({
 screen:{flex:1,backgroundColor:'#F5F7FB'},container:{padding:18,paddingBottom:40},
 back:{alignSelf:'flex-start',backgroundColor:'#E2E8F0',paddingVertical:10,paddingHorizontal:15,borderRadius:11,marginBottom:18},backText:{color:'#1E293B',fontWeight:'700'},
 brand:{textAlign:'center',color:'#4F46E5',fontWeight:'900',letterSpacing:1},heading:{fontSize:27,fontWeight:'900',color:'#172554',textAlign:'center',marginTop:9},
 sub:{fontSize:13,color:'#64748B',textAlign:'center',lineHeight:20,marginTop:8,marginBottom:20},
 grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'},branchCard:{width:'48%',backgroundColor:'#FFFFFF',borderWidth:1.5,borderColor:'#E2E8F0',borderRadius:16,padding:15,marginBottom:12,alignItems:'center'},
 branchIcon:{fontSize:30},branchName:{fontSize:18,fontWeight:'900',color:'#172554',marginTop:6},branchSub:{fontSize:11,color:'#64748B',textAlign:'center',marginTop:4},
 card:{backgroundColor:'#FFFFFF',borderRadius:16,padding:16,marginTop:8,borderWidth:1,borderColor:'#E2E8F0'},sectionTitle:{fontSize:19,fontWeight:'900',color:'#172554'},label:{fontSize:13,fontWeight:'800',color:'#334155',marginTop:16,marginBottom:9},
 chips:{flexDirection:'row',flexWrap:'wrap',gap:7},chip:{borderWidth:1,borderColor:'#CBD5E1',borderRadius:20,paddingVertical:8,paddingHorizontal:13},active:{backgroundColor:'#E0E7FF',borderColor:'#4F46E5'},chipText:{fontSize:12,color:'#475569'},activeText:{color:'#3730A3',fontWeight:'900'},
 subject:{flexDirection:'row',alignItems:'center',paddingVertical:13,borderBottomWidth:1,borderBottomColor:'#E2E8F0',gap:11},number:{width:30,height:30,borderRadius:10,backgroundColor:'#EEF2FF',alignItems:'center',justifyContent:'center'},numberText:{color:'#4338CA',fontWeight:'900'},subjectName:{fontSize:14,fontWeight:'800',color:'#172554'},subjectHint:{fontSize:11,color:'#64748B',marginTop:4},arrow:{fontSize:25,color:'#64748B'},note:{fontSize:11,color:'#64748B',lineHeight:17,marginTop:13},footer:{textAlign:'center',color:'#94A3B8',fontSize:11,marginTop:20}
});

