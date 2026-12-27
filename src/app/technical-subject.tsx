import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TechnicalSubjectScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{branch?:string;branchName?:string;semester?:string;subject?:string}>();
  const go = (type:'Textbook / topics'|'Previous-year paper') => router.push({pathname:'/exam-preparation',params:{branch:params.branchName || params.branch || 'Civil Engineering',semester:params.semester || '1-1',subject:params.subject || '',resourceType:type}});
  return (
    <View style={styles.screen}>
      <TouchableOpacity style={styles.back} onPress={() => router.back()}><Text style={styles.backText}>← Back to subjects</Text></TouchableOpacity>
      <Text style={styles.brand}>MY CAREER • {params.branch || 'ENGINEERING'}</Text>
      <Text style={styles.sem}>Semester {params.semester}</Text>
      <Text style={styles.heading}>{params.subject}</Text>
      <Text style={styles.sub}>Choose the study material you want to explore.</Text>
      <TouchableOpacity style={[styles.option,{backgroundColor:'#E0F2FE',borderColor:'#7DD3FC'}]} onPress={() => go('Textbook / topics')}>
        <Text style={styles.icon}>📘</Text><Text style={[styles.optionTitle,{color:'#075985'}]}>TEXTBOOK & IMPORTANT TOPICS</Text><Text style={styles.optionDesc}>Textbook PDFs, unit-wise topics, simplified notes, definitions and formulas.</Text><Text style={[styles.open,{color:'#0369A1'}]}>Open study materials →</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.option,{backgroundColor:'#FEF3C7',borderColor:'#FCD34D'}]} onPress={() => go('Previous-year paper')}>
        <Text style={styles.icon}>📄</Text><Text style={[styles.optionTitle,{color:'#92400E'}]}>PREVIOUS QUESTION PAPERS</Text><Text style={styles.optionDesc}>Year-wise question papers, repeated questions and exam practice.</Text><Text style={[styles.open,{color:'#B45309'}]}>View question papers →</Text>
      </TouchableOpacity>
      <Text style={styles.footer}>Study consistently. Practice smartly.</Text>
    </View>
  );
}
const styles=StyleSheet.create({
 screen:{flex:1,backgroundColor:'#F5F7FB',padding:20,justifyContent:'center'},back:{alignSelf:'flex-start',backgroundColor:'#E2E8F0',paddingVertical:10,paddingHorizontal:14,borderRadius:10,position:'absolute',top:24,left:20},backText:{color:'#1E293B',fontWeight:'700'},
 brand:{textAlign:'center',color:'#4F46E5',fontWeight:'900',letterSpacing:1},sem:{textAlign:'center',color:'#64748B',fontSize:13,marginTop:18},heading:{fontSize:25,fontWeight:'900',color:'#172554',textAlign:'center',marginTop:7},sub:{fontSize:13,color:'#64748B',textAlign:'center',marginTop:8,marginBottom:22},
 option:{borderWidth:1.5,borderRadius:18,padding:19,marginBottom:14},icon:{fontSize:30},optionTitle:{fontSize:16,fontWeight:'900',marginTop:12},optionDesc:{fontSize:12,color:'#475569',lineHeight:19,marginTop:8},open:{fontSize:13,fontWeight:'900',marginTop:15},footer:{textAlign:'center',fontSize:11,color:'#94A3B8',marginTop:12}
});
