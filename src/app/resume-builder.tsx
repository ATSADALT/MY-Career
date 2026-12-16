import { featureThemes } from '../lib/featureThemes';

import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Education = {
  id: string;
  degree: string;
  college: string;
  graduation: string;
  grade: string;
};

type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string;
  link: string;
};

type Internship = {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
};

type Certification = {
  id: string;
  name: string;
  organization: string;
  year: string;
};

type BasicField = {
  label: string;
  value: string;
  placeholder: string;
  multiline?: boolean;
  onChange: (value: string) => void;
};

function Field({
  label,
  value,
  placeholder,
  multiline = false,
  onChange,
}: BasicField) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multiline]}
        value={value}
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        onChangeText={onChange}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        autoCorrect
      />
    </View>
  );
}

function createEducation(): Education {
  return {
    id: `${Date.now()}-${Math.random()}`,
    degree: '',
    college: '',
    graduation: '',
    grade: '',
  };
}

function createProject(): Project {
  return {
    id: `${Date.now()}-${Math.random()}`,
    title: '',
    description: '',
    technologies: '',
    link: '',
  };
}

function createInternship(): Internship {
  return {
    id: `${Date.now()}-${Math.random()}`,
    company: '',
    role: '',
    duration: '',
    description: '',
  };
}

function createCertification(): Certification {
  return {
    id: `${Date.now()}-${Math.random()}`,
    name: '',
    organization: '',
    year: '',
  };
}

export default function ResumeBuilder() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const router = useRouter();

  const [personal, setPersonal] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
    objective: '',
  });

  const [education, setEducation] = useState<Education[]>([
    createEducation(),
  ]);

  const [projects, setProjects] = useState<Project[]>([
    createProject(),
  ]);

  const [internships, setInternships] = useState<Internship[]>([
    createInternship(),
  ]);

  const [certifications, setCertifications] = useState<Certification[]>([
    createCertification(),
  ]);

  const [skills, setSkills] = useState({
    technicalSkills: '',
    softSkills: '',
    achievements: '',
    languages: '',
    activities: '',
  });

  const updatePersonal = (key: keyof typeof personal, value: string) => {
    setPersonal(previous => ({ ...previous, [key]: value }));
  };

  const updateSkills = (key: keyof typeof skills, value: string) => {
    setSkills(previous => ({ ...previous, [key]: value }));
  };

  const updateEducation = (
    id: string,
    key: keyof Omit<Education, 'id'>,
    value: string
  ) => {
    setEducation(previous =>
      previous.map(item =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const updateProject = (
    id: string,
    key: keyof Omit<Project, 'id'>,
    value: string
  ) => {
    setProjects(previous =>
      previous.map(item =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const updateInternship = (
    id: string,
    key: keyof Omit<Internship, 'id'>,
    value: string
  ) => {
    setInternships(previous =>
      previous.map(item =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const updateCertification = (
    id: string,
    key: keyof Omit<Certification, 'id'>,
    value: string
  ) => {
    setCertifications(previous =>
      previous.map(item =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const cleanEducation = education.filter(item =>
    Object.values(item).some(value => value.trim() !== '') &&
    item.id
  );

  const cleanProjects = projects
    .filter(item =>
      [item.title, item.description, item.technologies, item.link]
        .some(value => value.trim() !== '')
    )
    .map(({ id, ...item }) => item);

  const cleanInternships = internships
    .filter(item =>
      [item.company, item.role, item.duration, item.description]
        .some(value => value.trim() !== '')
    )
    .map(({ id, ...item }) => item);

  const cleanCertifications = certifications
    .filter(item =>
      [item.name, item.organization, item.year]
        .some(value => value.trim() !== '')
    )
    .map(({ id, ...item }) => item);

  const generateResume = () => {
    if (!personal.name.trim() || !personal.email.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter your full name and email address.'
      );
      return;
    }

    const validEducation = cleanEducation.filter(
      item => item.degree.trim() && item.college.trim()
    );

    if (validEducation.length === 0) {
      Alert.alert(
        'Education Required',
        'Please enter at least one degree and college or university.'
      );
      return;
    }

    const firstEducation = validEducation[0];
    const firstProject = cleanProjects[0];

    router.push({
      pathname: '/resume-templates',
      params: {
        ...personal,
        ...skills,

        // Keep the original fields for compatibility.
        degree: firstEducation.degree,
        college: firstEducation.college,
        graduation: firstEducation.graduation,
        grade: firstEducation.grade,

        projectTitle: firstProject?.title || '',
        projectDescription: firstProject?.description || '',
        technologies: firstProject?.technologies || '',
        projectLink: firstProject?.link || '',

        internship: cleanInternships.map(item =>
          [
            item.company,
            item.role,
            item.duration,
            item.description,
          ].filter(Boolean).join('\n')
        ).join('\n\n'),

        certifications: cleanCertifications.map(item =>
          [
            item.name,
            item.organization,
            item.year,
          ].filter(Boolean).join(' | ')
        ).join('\n'),

        // Complete lists for the upgraded preview screen.
        educationList: JSON.stringify(
          validEducation.map(({ id, ...item }) => item)
        ),
        projectsList: JSON.stringify(cleanProjects),
        internshipsList: JSON.stringify(cleanInternships),
        certificationsList: JSON.stringify(cleanCertifications),
      },
    });
  };

  const removeButton = (onPress: () => void) => (
    <Pressable style={styles.removeButton} onPress={onPress}>
      <Text style={styles.removeText}>− Remove this entry</Text>
    </Pressable>
  );

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={styles.backButton}
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>

        <Text style={styles.heading}>
          Professional Resume Builder
        </Text>

        <Text style={styles.subtitle}>
          Build your resume with as many education, project and experience
          entries as you need.
        </Text>

        {/* PERSONAL INFORMATION */}

        <View style={styles.card}>
          <Text style={styles.section}>1. Personal Information</Text>

          <Field
            label="Full Name *"
            value={personal.name}
            placeholder="Your full name"
            onChange={value => updatePersonal('name', value)}
          />

          <Field
            label="Email Address *"
            value={personal.email}
            placeholder="example@email.com"
            onChange={value => updatePersonal('email', value)}
          />

          <Field
            label="Phone Number"
            value={personal.phone}
            placeholder="Your phone number"
            onChange={value => updatePersonal('phone', value)}
          />

          <Field
            label="City and State"
            value={personal.location}
            placeholder="Hyderabad, Telangana"
            onChange={value => updatePersonal('location', value)}
          />

          <Field
            label="LinkedIn Profile"
            value={personal.linkedin}
            placeholder="LinkedIn profile URL"
            onChange={value => updatePersonal('linkedin', value)}
          />

          <Field
            label="Portfolio / GitHub"
            value={personal.portfolio}
            placeholder="Portfolio or GitHub URL"
            onChange={value => updatePersonal('portfolio', value)}
          />

          <Text style={styles.section}>2. Career Objective</Text>

          <Field
            label="Professional Summary"
            value={personal.objective}
            placeholder="Write 2–3 sentences about your career goals, strengths and interests."
            multiline
            onChange={value => updatePersonal('objective', value)}
          />
        </View>

        {/* DYNAMIC EDUCATION */}

        <View style={styles.card}>
          <Text style={styles.section}>3. Education</Text>

          <Text style={styles.helper}>
            Add every degree, diploma or qualification you have completed
            or are currently pursuing.
          </Text>

          {education.map((item, index) => (
            <View style={styles.entryCard} key={item.id}>
              <Text style={styles.entryHeading}>
                Education {index + 1}
              </Text>

              <Field
                label="Degree / Course *"
                value={item.degree}
                placeholder="B.Tech Computer Science"
                onChange={value =>
                  updateEducation(item.id, 'degree', value)
                }
              />

              <Field
                label="College / University *"
                value={item.college}
                placeholder="College or university name"
                onChange={value =>
                  updateEducation(item.id, 'college', value)
                }
              />

              <Field
                label="Graduation Year"
                value={item.graduation}
                placeholder="2027"
                onChange={value =>
                  updateEducation(item.id, 'graduation', value)
                }
              />

              <Field
                label="CGPA / Percentage"
                value={item.grade}
                placeholder="8.5 CGPA or 85%"
                onChange={value =>
                  updateEducation(item.id, 'grade', value)
                }
              />

              {education.length > 1 &&
                removeButton(() =>
                  setEducation(previous =>
                    previous.filter(entry => entry.id !== item.id)
                  )
                )}
            </View>
          ))}

          <Pressable
            style={styles.addButton}
            onPress={() =>
              setEducation(previous => [...previous, createEducation()])
            }
          >
            <Text style={styles.addButtonText}>+ Add Another Education</Text>
          </Pressable>
        </View>

        {/* SKILLS */}

        <View style={styles.card}>
          <Text style={styles.section}>4. Skills</Text>

          <Field
            label="Technical Skills"
            value={skills.technicalSkills}
            placeholder="Java, Python, React Native, SQL..."
            multiline
            onChange={value => updateSkills('technicalSkills', value)}
          />

          <Field
            label="Soft Skills"
            value={skills.softSkills}
            placeholder="Communication, teamwork, leadership..."
            multiline
            onChange={value => updateSkills('softSkills', value)}
          />
        </View>

        {/* DYNAMIC PROJECTS */}

        <View style={styles.card}>
          <Text style={styles.section}>5. Academic Projects</Text>

          <Text style={styles.helper}>
            Add college projects, personal projects, apps or other work.
          </Text>

          {projects.map((item, index) => (
            <View style={styles.entryCard} key={item.id}>
              <Text style={styles.entryHeading}>
                Project {index + 1}
              </Text>

              <Field
                label="Project Title"
                value={item.title}
                placeholder="Student Management App"
                onChange={value =>
                  updateProject(item.id, 'title', value)
                }
              />

              <Field
                label="Project Description"
                value={item.description}
                placeholder="Explain what your project does and your contribution."
                multiline
                onChange={value =>
                  updateProject(item.id, 'description', value)
                }
              />

              <Field
                label="Technologies Used"
                value={item.technologies}
                placeholder="React Native, Firebase, Java..."
                onChange={value =>
                  updateProject(item.id, 'technologies', value)
                }
              />

              <Field
                label="Project Link"
                value={item.link}
                placeholder="GitHub or project URL"
                onChange={value =>
                  updateProject(item.id, 'link', value)
                }
              />

              {projects.length > 1 &&
                removeButton(() =>
                  setProjects(previous =>
                    previous.filter(entry => entry.id !== item.id)
                  )
                )}
            </View>
          ))}

          <Pressable
            style={styles.addButton}
            onPress={() =>
              setProjects(previous => [...previous, createProject()])
            }
          >
            <Text style={styles.addButtonText}>+ Add Another Project</Text>
          </Pressable>
        </View>

        {/* DYNAMIC INTERNSHIPS */}

        <View style={styles.card}>
          <Text style={styles.section}>6. Internships / Experience</Text>

          {internships.map((item, index) => (
            <View style={styles.entryCard} key={item.id}>
              <Text style={styles.entryHeading}>
                Experience {index + 1}
              </Text>

              <Field
                label="Company / Organization"
                value={item.company}
                placeholder="Company name"
                onChange={value =>
                  updateInternship(item.id, 'company', value)
                }
              />

              <Field
                label="Role / Position"
                value={item.role}
                placeholder="Software Developer Intern"
                onChange={value =>
                  updateInternship(item.id, 'role', value)
                }
              />

              <Field
                label="Duration"
                value={item.duration}
                placeholder="June 2026 - August 2026"
                onChange={value =>
                  updateInternship(item.id, 'duration', value)
                }
              />

              <Field
                label="Responsibilities / Description"
                value={item.description}
                placeholder="Describe your work and achievements."
                multiline
                onChange={value =>
                  updateInternship(item.id, 'description', value)
                }
              />

              {internships.length > 1 &&
                removeButton(() =>
                  setInternships(previous =>
                    previous.filter(entry => entry.id !== item.id)
                  )
                )}
            </View>
          ))}

          <Pressable
            style={styles.addButton}
            onPress={() =>
              setInternships(previous => [
                ...previous,
                createInternship(),
              ])
            }
          >
            <Text style={styles.addButtonText}>+ Add Another Internship</Text>
          </Pressable>
        </View>

        {/* DYNAMIC CERTIFICATIONS */}

        <View style={styles.card}>
          <Text style={styles.section}>7. Certifications</Text>

          {certifications.map((item, index) => (
            <View style={styles.entryCard} key={item.id}>
              <Text style={styles.entryHeading}>
                Certification {index + 1}
              </Text>

              <Field
                label="Certificate / Course Name"
                value={item.name}
                placeholder="Java Programming"
                onChange={value =>
                  updateCertification(item.id, 'name', value)
                }
              />

              <Field
                label="Issuing Organization"
                value={item.organization}
                placeholder="Coursera, Topgrade, Google..."
                onChange={value =>
                  updateCertification(item.id, 'organization', value)
                }
              />

              <Field
                label="Year"
                value={item.year}
                placeholder="2026"
                onChange={value =>
                  updateCertification(item.id, 'year', value)
                }
              />

              {certifications.length > 1 &&
                removeButton(() =>
                  setCertifications(previous =>
                    previous.filter(entry => entry.id !== item.id)
                  )
                )}
            </View>
          ))}

          <Pressable
            style={styles.addButton}
            onPress={() =>
              setCertifications(previous => [
                ...previous,
                createCertification(),
              ])
            }
          >
            <Text style={styles.addButtonText}>
              + Add Another Certification
            </Text>
          </Pressable>
        </View>

        {/* ADDITIONAL INFORMATION */}

        <View style={styles.card}>
          <Text style={styles.section}>8. Additional Information</Text>

          <Field
            label="Awards and Achievements"
            value={skills.achievements}
            placeholder="Academic awards, hackathons, competitions..."
            multiline
            onChange={value => updateSkills('achievements', value)}
          />

          <Field
            label="Languages Known"
            value={skills.languages}
            placeholder="English, Telugu, Hindi..."
            onChange={value => updateSkills('languages', value)}
          />

          <Field
            label="Activities and Leadership"
            value={skills.activities}
            placeholder="Volunteering, clubs, student leadership..."
            multiline
            onChange={value => updateSkills('activities', value)}
          />

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={generateResume}
          >
            <Text style={styles.buttonText}>
              Create My Professional Resume →
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 14,
  },
  backButtonText: {
    color: '#172554',
    fontSize: 16,
    fontWeight: '600',
  },
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 18,
    paddingBottom: 60,
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 20,
  },
  subtitle: {
    color: '#64748B',
    marginTop: 8,
    marginBottom: 20,
    lineHeight: 21,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
  },
  section: {
    fontSize: 18,
    fontWeight: 'bold',
    color: featureThemes.resume.primary,
    marginTop: 15,
    marginBottom: 10,
  },
  helper: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  entryCard: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 13,
    padding: 13,
    marginTop: 12,
  },
  entryHeading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 5,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginTop: 15,
    marginBottom: 7,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    padding: 13,
    borderRadius: 10,
    fontSize: 14,
    color: '#172554',
  },
  multiline: {
    minHeight: 85,
  },
  addButton: {
    backgroundColor: featureThemes.resume.soft,
    borderWidth: 1,
    borderColor: '#A5B4FC',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 15,
  },
  addButtonText: {
    color: featureThemes.resume.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  removeButton: {
    alignSelf: 'flex-start',
    marginTop: 15,
    paddingVertical: 8,
    paddingHorizontal: 11,
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
  },
  removeText: {
    color: '#B91C1C',
    fontSize: 12,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: featureThemes.resume.primary,
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 10,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
