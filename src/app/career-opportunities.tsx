import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { featureThemes } from '../lib/featureThemes';

const SAVED_KEY = '@my_career_all_saved_opportunities';

type TabType = 'Jobs' | 'Placements' | 'Internships';

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  salary: string;
  icon: string;
  description: string;
  skills: string[];
  requirements: string[];
  applyUrl?: string;
  isLive?: boolean;
};

type Placement = {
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

type InternshipPlatform = {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  type: string;
  website: string;
};

// SAMPLE JOBS

const jobs: Job[] = [
  {
    id: 'job1',
    title: 'Frontend Developer Intern',
    company: 'TechStart Solutions',
    location: 'Hyderabad',
    type: 'Internship',
    category: 'Technology',
    salary: 'Stipend varies',
    icon: '💻',
    description:
      'Learn to build modern websites and user interfaces while working with an experienced development team.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React basics'],
    requirements: [
      'Basic knowledge of HTML and CSS',
      'Interest in web development',
      'Willingness to learn',
    ],
  },
  {
    id: 'job2',
    title: 'Python Developer Intern',
    company: 'CodeBridge',
    location: 'Remote',
    type: 'Internship',
    category: 'Technology',
    salary: 'Stipend varies',
    icon: '🐍',
    description:
      'Get practical exposure to Python programming and beginner-level software projects.',
    skills: ['Python', 'Problem solving', 'Programming basics'],
    requirements: [
      'Basic Python knowledge',
      'Good logical thinking',
      'Interest in software development',
    ],
  },
  {
    id: 'job3',
    title: 'Digital Marketing Trainee',
    company: 'Bright Media',
    location: 'Hyderabad',
    type: 'Entry Level',
    category: 'Marketing',
    salary: 'Salary varies',
    icon: '📱',
    description:
      'Learn social media marketing, content planning and digital campaign basics.',
    skills: ['Communication', 'Social media', 'Content writing'],
    requirements: [
      'Good communication skills',
      'Interest in digital marketing',
      'Basic computer knowledge',
    ],
  },
  {
    id: 'job4',
    title: 'Data Analyst Intern',
    company: 'DataSpark',
    location: 'Remote',
    type: 'Internship',
    category: 'Data',
    salary: 'Stipend varies',
    icon: '📊',
    description:
      'Work with spreadsheets and learn how to organise, analyse and present data.',
    skills: ['Excel', 'Data analysis', 'Basic statistics'],
    requirements: [
      'Basic Excel knowledge',
      'Attention to detail',
      'Interest in working with data',
    ],
  },
  {
    id: 'job5',
    title: 'Human Resources Assistant',
    company: 'PeopleFirst',
    location: 'Bengaluru',
    type: 'Entry Level',
    category: 'Business',
    salary: 'Salary varies',
    icon: '🤝',
    description:
      'Support recruitment activities, communication and basic HR administration.',
    skills: ['Communication', 'Organisation', 'Teamwork'],
    requirements: [
      'Good communication skills',
      'Basic computer knowledge',
      'Interest in human resources',
    ],
  },
  {
    id: 'job6',
    title: 'UI/UX Design Intern',
    company: 'Pixel Studio',
    location: 'Remote',
    type: 'Internship',
    category: 'Design',
    salary: 'Stipend varies',
    icon: '🎨',
    description:
      'Explore user interface design and create simple, user-friendly digital experiences.',
    skills: ['Creativity', 'Figma basics', 'Design thinking'],
    requirements: [
      'Interest in design',
      'Creative problem solving',
      'Willingness to build a portfolio',
    ],
  },
  {
    id: 'job7',
    title: 'Business Development Trainee',
    company: 'GrowthWorks',
    location: 'Hyderabad',
    type: 'Entry Level',
    category: 'Business',
    salary: 'Salary varies',
    icon: '📈',
    description:
      'Learn about customer relationships, business research and sales support.',
    skills: ['Communication', 'Research', 'Teamwork'],
    requirements: [
      'Good communication skills',
      'Confidence speaking with people',
      'Interest in business',
    ],
  },
  {
    id: 'job8',
    title: 'Content Writing Intern',
    company: 'WordCraft',
    location: 'Remote',
    type: 'Internship',
    category: 'Marketing',
    salary: 'Stipend varies',
    icon: '✍️',
    description:
      'Create simple articles, website content and social media captions.',
    skills: ['Writing', 'Grammar', 'Research'],
    requirements: [
      'Good written communication',
      'Basic research skills',
      'Interest in content creation',
    ],
  },
];

// PLACEMENT OPPORTUNITIES

const placements: Placement[] = [
  {
    id: 'placement1',
    company: 'TCS',
    role: 'Graduate Trainee',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'Hybrid',
    eligibility:
      'B.E., B.Tech, BCA, MCA or relevant degree. Check the official drive for batch and academic criteria.',
    skills: ['Programming', 'Problem Solving', 'Communication'],
    deadline: 'Check official website',
    description:
      'Sample listing for a fresher-oriented graduate trainee role. Verify current openings and eligibility before applying.',
    applyUrl: 'https://www.tcs.com/careers',
  },
  {
    id: 'placement2',
    company: 'Infosys',
    role: 'Systems Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility:
      'Relevant undergraduate or postgraduate degree. Eligibility varies by recruitment drive.',
    skills: ['Java', 'Python', 'SQL', 'Communication'],
    deadline: 'Check official website',
    description:
      'Sample entry-level technology role. Review current recruitment requirements on the official careers portal.',
    applyUrl: 'https://career.infosys.com/',
  },
  {
    id: 'placement3',
    company: 'Wipro',
    role: 'Project Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility:
      'Engineering or relevant degree. Academic requirements depend on the hiring programme.',
    skills: ['Programming', 'Aptitude', 'Problem Solving'],
    deadline: 'Check official website',
    description:
      'Sample fresher role for students interested in software and technology services.',
    applyUrl: 'https://careers.wipro.com/',
  },
  {
    id: 'placement4',
    company: 'Accenture',
    role: 'Associate Software Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'Hybrid',
    eligibility:
      'Relevant degree and skills as specified in the active job advertisement.',
    skills: ['Java', 'Python', 'Cloud', 'Communication'],
    deadline: 'Check official website',
    description:
      'Sample entry-level software engineering opportunity. Confirm that a suitable position is currently open.',
    applyUrl: 'https://www.accenture.com/in-en/careers',
  },
  {
    id: 'placement5',
    company: 'Cognizant',
    role: 'Programmer Analyst Trainee',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility:
      'Relevant degree. Batch, branch and academic criteria vary by hiring drive.',
    skills: ['Coding', 'SQL', 'Analytical Thinking'],
    deadline: 'Check official website',
    description:
      'Sample trainee role for graduates interested in IT services and software development.',
    applyUrl: 'https://careers.cognizant.com/',
  },
  {
    id: 'placement6',
    company: 'Capgemini',
    role: 'Software Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'Hybrid',
    eligibility:
      'Relevant undergraduate degree. Refer to the specific job advertisement.',
    skills: ['Programming', 'Communication', 'Problem Solving'],
    deadline: 'Check official website',
    description:
      'Sample entry-level technology role. Check the official careers site for current openings.',
    applyUrl: 'https://www.capgemini.com/in-en/careers/',
  },
  {
    id: 'placement7',
    company: 'Microsoft',
    role: 'Software Engineering Intern',
    type: 'Internship',
    location: 'India / Multiple Locations',
    mode: 'Varies by opening',
    eligibility:
      'Students enrolled in a relevant degree programme. Requirements vary by internship.',
    skills: ['Data Structures', 'Algorithms', 'Programming'],
    deadline: 'Check official website',
    description:
      'Sample internship category. Look for currently open student internship positions.',
    applyUrl: 'https://careers.microsoft.com/',
  },
  {
    id: 'placement8',
    company: 'Google',
    role: 'Student Research / Software Intern',
    type: 'Internship',
    location: 'India / Multiple Locations',
    mode: 'Varies by opening',
    eligibility:
      'Enrolled students who meet the requirements of the individual internship listing.',
    skills: ['Programming', 'Algorithms', 'Problem Solving'],
    deadline: 'Check official website',
    description:
      'Sample student internship category. Availability depends on the current recruitment cycle.',
    applyUrl: 'https://www.google.com/about/careers/applications/',
  },
  {
    id: 'placement9',
    company: 'Amazon',
    role: 'Software Development Intern',
    type: 'Internship',
    location: 'India / Multiple Locations',
    mode: 'Varies by opening',
    eligibility:
      'Students pursuing a relevant degree. Check the job description for graduation and academic requirements.',
    skills: ['Java', 'Python', 'Data Structures'],
    deadline: 'Check official website',
    description:
      'Sample internship category for students interested in software development.',
    applyUrl: 'https://www.amazon.jobs/',
  },
  {
    id: 'placement10',
    company: 'HCLTech',
    role: 'Graduate Engineer Trainee',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility:
      'Relevant degree. Refer to the specific vacancy for academic and branch requirements.',
    skills: ['Programming', 'Communication', 'Technical Skills'],
    deadline: 'Check official website',
    description:
      'Sample graduate role. Check the official careers portal for open positions.',
    applyUrl: 'https://www.hcltech.com/careers',
  },
  {
    id: 'placement11',
    company: 'Tech Mahindra',
    role: 'Associate Software Engineer',
    type: 'Job',
    location: 'Multiple Locations, India',
    mode: 'On-site / Hybrid',
    eligibility:
      'Relevant degree. Requirements depend on the current hiring drive.',
    skills: ['Coding', 'Aptitude', 'Communication'],
    deadline: 'Check official website',
    description:
      'Sample fresher-oriented role for technology graduates.',
    applyUrl: 'https://www.techmahindra.com/careers/',
  },
  {
    id: 'placement12',
    company: 'IBM',
    role: 'Technology Intern',
    type: 'Internship',
    location: 'India / Multiple Locations',
    mode: 'Varies by opening',
    eligibility:
      'Students pursuing relevant undergraduate or postgraduate degrees.',
    skills: ['Cloud', 'Python', 'Problem Solving'],
    deadline: 'Check official website',
    description:
      'Sample technology internship category. Search for active student positions.',
    applyUrl: 'https://www.ibm.com/careers',
  },
];

// INTERNSHIP DISCOVERY PLATFORMS

const internshipPlatforms: InternshipPlatform[] = [
  {
    id: 'platform1',
    name: 'Internshala',
    category: 'All Internships',
    icon: '🎓',
    description:
      'Explore internships across different fields, including technology, marketing, business and design.',
    type: 'Online and Work From Home',
    website: 'https://internshala.com/',
  },
  {
    id: 'platform2',
    name: 'AICTE Internship Portal',
    category: 'Technical',
    icon: '💻',
    description:
      'Explore internship opportunities and programs listed through the AICTE internship portal.',
    type: 'Various Locations',
    website: 'https://internship.aicte-india.org/',
  },
  {
    id: 'platform3',
    name: 'National Career Service',
    category: 'All Internships',
    icon: '🏢',
    description:
      'Explore career opportunities and employment-related services through the Government of India portal.',
    type: 'Various Locations',
    website: 'https://www.ncs.gov.in/',
  },
  {
    id: 'platform4',
    name: 'LinkedIn Internships',
    category: 'All Internships',
    icon: '🌐',
    description:
      'Search for internships, connect with recruiters and explore opportunities shared by companies.',
    type: 'Online and On-site',
    website: 'https://www.linkedin.com/jobs/internship-jobs/',
  },
  {
    id: 'platform5',
    name: 'Wellfound',
    category: 'Technology',
    icon: '🚀',
    description:
      'Discover opportunities at startups, including roles in technology, product and business.',
    type: 'Various Locations',
    website: 'https://wellfound.com/jobs',
  },
  {
    id: 'platform6',
    name: 'Google Careers',
    category: 'Technology',
    icon: '🔎',
    description:
      'Check official student and early-career opportunities at Google.',
    type: 'Various Locations',
    website: 'https://www.google.com/about/careers/applications/',
  },
];

export default function CareerOpportunitiesScreen() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<TabType>('Jobs');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [liveJobs, setLiveJobs] = useState<Job[]>([]);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobsError, setJobsError] = useState('');
  const [jobsRefreshKey, setJobsRefreshKey] = useState(0);
  const [jobLocation, setJobLocation] = useState('India');

  useEffect(() => {
    const loadSaved = async () => {
      try {
        const saved = await AsyncStorage.getItem(SAVED_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);

          if (Array.isArray(parsed)) {
            setSavedIds(parsed);
          }
        }
      } catch (error) {
        console.log('Could not load saved opportunities:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSaved();
  }, []);

  useEffect(() => {
    setSearch('');
    setFilter('All');
    setShowSaved(false);
    setExpandedId(null);
  }, [activeTab]);

  // FETCH LIVE JOBS FROM THE RENDER + ADZUNA BACKEND

  useEffect(() => {
    if (activeTab !== 'Jobs') return;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setJobsLoading(true);
      setJobsError('');

      try {
        const keyword = search.trim() || 'software developer';
        const location = jobLocation.trim() || 'India';

        const url =
          'https://my-career-jobs-api.onrender.com/api/jobs' +
          `?what=${encodeURIComponent(keyword)}` +
          `&where=${encodeURIComponent(location)}`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `The jobs service returned ${response.status}.`
          );
        }

        const data = await response.json();

        if (!Array.isArray(data.jobs)) {
          throw new Error(
            data.error ||
              'The jobs service returned an unexpected response.'
          );
        }

        const mappedJobs: Job[] = data.jobs.map(
          (job: any, index: number) => {
            const salary =
              job.salaryMin || job.salaryMax
                ? `₹${
                    job.salaryMin
                      ? Number(job.salaryMin).toLocaleString('en-IN')
                      : 'Not listed'
                  } - ₹${
                    job.salaryMax
                      ? Number(job.salaryMax).toLocaleString('en-IN')
                      : 'Not listed'
                  }`
                : 'Salary not disclosed';

            return {
              id: `adzuna-${String(job.id || index)}`,
              title: String(job.title || 'Job opportunity'),
              company: String(
                job.company || 'Company not listed'
              ),
              location: String(
                job.location || 'Location not listed'
              ),
              type: String(job.contractType || 'Job'),
              category: 'Technology',
              salary,
              icon: '💼',
              description: String(
                job.description ||
                  'Open the original listing to view full details.'
              ),
              skills: [],
              requirements: [],
              applyUrl: String(job.redirectUrl || ''),
              isLive: true,
            };
          }
        );

        setLiveJobs(mappedJobs);
      } catch (error: any) {
        if (error?.name !== 'AbortError') {
          console.log('Could not load live jobs:', error);

          setJobsError(
            error?.message ||
              'Could not load live jobs. Please try again.'
          );

          setLiveJobs([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setJobsLoading(false);
        }
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [activeTab, search, jobLocation, jobsRefreshKey]);

  const toggleSave = async (id: string) => {
    const updated = savedIds.includes(id)
      ? savedIds.filter(item => item !== id)
      : [...savedIds, id];

    setSavedIds(updated);

    try {
      await AsyncStorage.setItem(
        SAVED_KEY,
        JSON.stringify(updated)
      );
    } catch (error) {
      console.log('Could not save opportunity:', error);
      Alert.alert(
        'Error',
        'Could not save this opportunity.'
      );
    }
  };

  const openWebsite = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        'Unable to open link',
        'Please check your internet connection and try again.'
      );
    }
  };

  const filteredJobs = useMemo(() => {
    const text = search.trim().toLowerCase();

    return [...liveJobs, ...jobs].filter(item => {
      const matchesSearch =
        item.title.toLowerCase().includes(text) ||
        item.company.toLowerCase().includes(text) ||
        item.location.toLowerCase().includes(text) ||
        item.skills.some(skill =>
          skill.toLowerCase().includes(text)
        );

      const matchesFilter =
        filter === 'All' ||
        item.category === filter ||
        item.type === filter ||
        (filter === 'Technology' && item.isLive === true);

      const matchesSaved =
        !showSaved ||
        savedIds.includes(`job:${item.id}`);

      return (
        matchesSearch &&
        matchesFilter &&
        matchesSaved
      );
    });
  }, [
    search,
    filter,
    showSaved,
    savedIds,
    liveJobs,
  ]);

  const filteredPlacements = useMemo(() => {
    const text = search.trim().toLowerCase();

    return placements.filter(item => {
      const matchesSearch =
        item.company.toLowerCase().includes(text) ||
        item.role.toLowerCase().includes(text) ||
        item.location.toLowerCase().includes(text) ||
        item.skills.some(skill =>
          skill.toLowerCase().includes(text)
        );

      const matchesFilter =
        filter === 'All' || item.type === filter;

      const matchesSaved =
        !showSaved ||
        savedIds.includes(`placement:${item.id}`);

      return (
        matchesSearch &&
        matchesFilter &&
        matchesSaved
      );
    });
  }, [search, filter, showSaved, savedIds]);

  const filteredPlatforms = useMemo(() => {
    const text = search.trim().toLowerCase();

    return internshipPlatforms.filter(item => {
      const matchesSearch =
        item.name.toLowerCase().includes(text) ||
        item.description.toLowerCase().includes(text) ||
        item.category.toLowerCase().includes(text);

      const matchesFilter =
        filter === 'All' || item.category === filter;

      const matchesSaved =
        !showSaved ||
        savedIds.includes(`platform:${item.id}`);

      return (
        matchesSearch &&
        matchesFilter &&
        matchesSaved
      );
    });
  }, [search, filter, showSaved, savedIds]);

  const savedCount = savedIds.length;

  const renderJob = (item: Job) => {
    const key = `job:${item.id}`;
    const saved = savedIds.includes(key);
    const expanded = expandedId === key;

    return (
      <View key={key} style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.iconBox}>
            <Text style={styles.cardIcon}>
              {item.icon}
            </Text>
          </View>

          <View style={styles.cardHeading}>
            <Text style={styles.cardTitle}>
              {item.title}
            </Text>

            <Text style={styles.company}>
              {item.company}
            </Text>
          </View>

          <Pressable onPress={() => toggleSave(key)}>
            <Text style={styles.saveIcon}>
              {saved ? '❤️' : '🤍'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.badgeRow}>
          <Text style={styles.badge}>
            📍 {item.location}
          </Text>

          <Text style={styles.badge}>
            🕒 {item.type}
          </Text>

          <Text style={styles.badge}>
            {item.category}
          </Text>
        </View>

        {item.isLive && (
          <Text
            style={[
              styles.badge,
              {
                alignSelf: 'flex-start',
                marginTop: 10,
                backgroundColor: '#DCFCE7',
              },
            ]}
          >
            ● LIVE LISTING • ADZUNA
          </Text>
        )}

        <Text style={styles.compensation}>
          💰 {item.salary}
        </Text>

        <Pressable
          style={styles.detailsButton}
          onPress={() =>
            setExpandedId(expanded ? null : key)
          }
        >
          <Text style={styles.detailsButtonText}>
            {expanded
              ? 'Hide Details ↑'
              : 'View Details →'}
          </Text>
        </Pressable>

        {expanded && (
          <View style={styles.expandedDetails}>
            <Text style={styles.detailHeading}>
              About the Role
            </Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

            {!!item.skills.length && (
              <>
                <Text style={styles.detailHeading}>
                  Skills
                </Text>

                {item.skills.map(skill => (
                  <Text
                    key={skill}
                    style={styles.bullet}
                  >
                    • {skill}
                  </Text>
                ))}
              </>
            )}

            {!!item.requirements.length && (
              <>
                <Text style={styles.detailHeading}>
                  Requirements
                </Text>

                {item.requirements.map(requirement => (
                  <Text
                    key={requirement}
                    style={styles.bullet}
                  >
                    • {requirement}
                  </Text>
                ))}
              </>
            )}

            {item.isLive && item.applyUrl ? (
              <>
                <View style={styles.notice}>
                  <Text style={styles.noticeText}>
                    This live listing is provided by
                    Adzuna. Check the employer's original
                    advertisement for full details and
                    verify the employer before applying.
                  </Text>
                </View>

                <Pressable
                  style={styles.applyButton}
                  onPress={() =>
                    openWebsite(item.applyUrl!)
                  }
                >
                  <Text style={styles.applyButtonText}>
                    Apply / View Original Listing ↗
                  </Text>
                </Pressable>
              </>
            ) : (
              <View style={styles.notice}>
                <Text style={styles.noticeText}>
                  This is a sample opportunity for
                  demonstration. It is not a verified
                  live vacancy. No application will be
                  submitted from this listing.
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  const renderPlacement = (item: Placement) => {
    const key = `placement:${item.id}`;
    const saved = savedIds.includes(key);
    const expanded = expandedId === key;

    return (
      <View key={key} style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.companyIcon}>
            <Text style={styles.companyInitial}>
              {item.company.substring(0, 1)}
            </Text>
          </View>

          <View style={styles.cardHeading}>
            <Text style={styles.cardTitle}>
              {item.company}
            </Text>

            <Text style={styles.company}>
              {item.role}
            </Text>
          </View>

          <Pressable onPress={() => toggleSave(key)}>
            <Text style={styles.saveIcon}>
              {saved ? '❤️' : '🤍'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.badgeRow}>
          <Text style={styles.badge}>
            💼 {item.type}
          </Text>

          <Text style={styles.badge}>
            📍 {item.location}
          </Text>
        </View>

        <Text style={styles.compensation}>
          🏢 {item.mode}
        </Text>

        <Pressable
          style={styles.detailsButton}
          onPress={() =>
            setExpandedId(expanded ? null : key)
          }
        >
          <Text style={styles.detailsButtonText}>
            {expanded
              ? 'Hide Details ↑'
              : 'View Details →'}
          </Text>
        </Pressable>

        {expanded && (
          <View style={styles.expandedDetails}>
            <Text style={styles.detailHeading}>
              About
            </Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

            <Text style={styles.detailHeading}>
              Eligibility
            </Text>

            <Text style={styles.description}>
              {item.eligibility}
            </Text>

            <Text style={styles.detailHeading}>
              Required Skills
            </Text>

            {item.skills.map(skill => (
              <Text
                key={skill}
                style={styles.bullet}
              >
                • {skill}
              </Text>
            ))}

            <Text style={styles.detailHeading}>
              Deadline
            </Text>

            <Text style={styles.description}>
              {item.deadline}
            </Text>

            <View style={styles.notice}>
              <Text style={styles.noticeText}>
                This is a sample listing, not a confirmed
                vacancy. Always verify the current opening
                and eligibility on the official company
                website.
              </Text>
            </View>

            <Pressable
              style={styles.applyButton}
              onPress={() =>
                openWebsite(item.applyUrl)
              }
            >
              <Text style={styles.applyButtonText}>
                Visit Official Careers Page ↗
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  };

  const renderPlatform = (
    item: InternshipPlatform
  ) => {
    const key = `platform:${item.id}`;
    const saved = savedIds.includes(key);

    return (
      <View key={key} style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.iconBox}>
            <Text style={styles.cardIcon}>
              {item.icon}
            </Text>
          </View>

          <View style={styles.cardHeading}>
            <Text style={styles.cardTitle}>
              {item.name}
            </Text>

            <Text style={styles.company}>
              {item.category}
            </Text>
          </View>

          <Pressable onPress={() => toggleSave(key)}>
            <Text style={styles.saveIcon}>
              {saved ? '❤️' : '🤍'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.description}>
          {item.description}
        </Text>

        <Text style={styles.compensation}>
          📍 {item.type}
        </Text>

        <Pressable
          style={styles.applyButton}
          onPress={() => openWebsite(item.website)}
        >
          <Text style={styles.applyButtonText}>
            Explore Internships ↗
          </Text>
        </Pressable>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#4338CA"
        />

        <Text style={styles.loadingText}>
          Loading career opportunities...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => {
              if (router.canGoBack()) router.back();
              else router.replace('/');
            }}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </Pressable>

          <Text style={styles.logo}>
            MY CAREER 🚀
          </Text>

          <Text style={styles.title}>
            Career Opportunities
          </Text>

          <Text style={styles.subtitle}>
            Find jobs, explore internships and discover
            placement opportunities in one place.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {liveJobs.length +
                jobs.length +
                placements.length}
            </Text>

            <Text style={styles.statLabel}>
              Live + Sample
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {internshipPlatforms.length}
            </Text>

            <Text style={styles.statLabel}>
              Platforms
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {savedCount}
            </Text>

            <Text style={styles.statLabel}>
              Saved
            </Text>
          </View>
        </View>

        <View style={styles.tabRow}>
          {(
            [
              ['Jobs', '💼 Jobs'],
              ['Placements', '🏢 Placements'],
              ['Internships', '🎓 Internships'],
            ] as [TabType, string][]
          ).map(([tab, label]) => (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tabButton,
                activeTab === tab && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab &&
                    styles.activeTabText,
                ]}
              >
                {label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.searchCard}>
          <Text style={styles.searchLabel}>
            Search opportunities
          </Text>

          <TextInput
            style={styles.searchInput}
            placeholder={
              activeTab === 'Jobs'
                ? 'Search job title, company or skill...'
                : 'Search company, role, skill or location...'
            }
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
            returnKeyType="search"
          />

          {activeTab === 'Jobs' && (
            <>
              <Text
                style={[
                  styles.searchLabel,
                  { marginTop: 12 },
                ]}
              >
                Job location
              </Text>

              <TextInput
                style={styles.searchInput}
                placeholder="e.g. Hyderabad, India"
                placeholderTextColor="#94A3B8"
                value={jobLocation}
                onChangeText={setJobLocation}
                autoCapitalize="words"
                returnKeyType="search"
              />
            </>
          )}
        </View>

        <Pressable
          style={[
            styles.savedToggle,
            showSaved && styles.savedToggleActive,
          ]}
          onPress={() => setShowSaved(!showSaved)}
        >
          <Text
            style={[
              styles.savedToggleText,
              showSaved &&
                styles.savedToggleTextActive,
            ]}
          >
            {showSaved
              ? '♥ Showing Saved Items'
              : `♡ Show Saved Items (${savedCount})`}
          </Text>
        </Pressable>

        {activeTab === 'Jobs' && (
          <>
            <Text style={styles.sectionTitle}>
              Browse Job Categories
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              {[
                'All',
                'Technology',
                'Marketing',
                'Data',
                'Business',
                'Design',
                'Internship',
                'Entry Level',
              ].map(item => (
                <Pressable
                  key={item}
                  onPress={() => setFilter(item)}
                  style={[
                    styles.filterButton,
                    filter === item &&
                      styles.filterButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === item &&
                        styles.filterTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <View
              style={{
                marginHorizontal: 18,
                marginBottom: 12,
              }}
            >
              <Text style={styles.description}>
                Live job listings powered by Adzuna.
                Search by role and location.
              </Text>

              {jobsLoading && (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 8,
                  }}
                >
                  <ActivityIndicator
                    size="small"
                    color="#4338CA"
                  />

                  <Text
                    style={[
                      styles.resultCount,
                      { marginLeft: 8 },
                    ]}
                  >
                    Loading live jobs...
                  </Text>
                </View>
              )}

              {!!jobsError && (
                <View style={styles.warningBox}>
                  <Text style={styles.warningText}>
                    {jobsError}
                  </Text>

                  <Pressable
                    onPress={() => {
                      setJobsError('');
                      setJobsRefreshKey(
                        value => value + 1
                      );
                    }}
                  >
                    <Text
                      style={[
                        styles.applyButtonText,
                        {
                          color: '#4338CA',
                          marginTop: 8,
                        },
                      ]}
                    >
                      Try again
                    </Text>
                  </Pressable>
                </View>
              )}
            </View>

            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>
                {showSaved
                  ? 'Saved Jobs'
                  : 'Explore Jobs'}
              </Text>

              <Text style={styles.resultCount}>
                {filteredJobs.length} found
              </Text>
            </View>

            {filteredJobs.length > 0 ? (
              filteredJobs.map(renderJob)
            ) : (
              <EmptyState />
            )}
          </>
        )}

        {activeTab === 'Placements' && (
          <>
            <Text style={styles.sectionTitle}>
              Browse Placement Opportunities
            </Text>

            <View style={styles.filterRow}>
              {['All', 'Job', 'Internship'].map(item => (
                <Pressable
                  key={item}
                  onPress={() => setFilter(item)}
                  style={[
                    styles.filterButton,
                    filter === item &&
                      styles.filterButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === item &&
                        styles.filterTextActive,
                    ]}
                  >
                    {item === 'Job'
                      ? 'Jobs'
                      : item === 'Internship'
                        ? 'Internships'
                        : item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>
                {showSaved
                  ? 'Saved Placements'
                  : 'Company Opportunities'}
              </Text>

              <Text style={styles.resultCount}>
                {filteredPlacements.length} found
              </Text>
            </View>

            {filteredPlacements.length > 0 ? (
              filteredPlacements.map(renderPlacement)
            ) : (
              <EmptyState />
            )}
          </>
        )}

        {activeTab === 'Internships' && (
          <>
            <Text style={styles.sectionTitle}>
              Internship Discovery Platforms
            </Text>

            <View style={styles.filterRow}>
              {[
                'All',
                'All Internships',
                'Technical',
                'Technology',
              ].map(item => (
                <Pressable
                  key={item}
                  onPress={() => setFilter(item)}
                  style={[
                    styles.filterButton,
                    filter === item &&
                      styles.filterButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === item &&
                        styles.filterTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>
                {showSaved
                  ? 'Saved Platforms'
                  : 'Explore Platforms'}
              </Text>

              <Text style={styles.resultCount}>
                {filteredPlatforms.length} found
              </Text>
            </View>

            {filteredPlatforms.length > 0 ? (
              filteredPlatforms.map(renderPlatform)
            ) : (
              <EmptyState />
            )}

            <View style={styles.warningBox}>
              <Text style={styles.warningTitle}>
                ⚠️ Internship Safety Tips
              </Text>

              <Text style={styles.warningText}>
                • Never pay someone just to guarantee an
                internship.
                {'\n'}• Verify the company and its official
                website.
                {'\n'}• Read the internship terms carefully.
                {'\n'}• Check fees, stipend and eligibility.
                {'\n'}• Never share passwords or banking PINs.
              </Text>
            </View>
          </>
        )}

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Jobs marked LIVE LISTING are fetched from
            Adzuna and link to the original advertisement.
            Other job and placement cards are sample
            listings, not confirmed vacancies. Internship
            platforms help you discover opportunities but
            do not guarantee that every listing is free or
            paid. Always verify openings, deadlines,
            eligibility and application requirements on
            the original website.
          </Text>
        </View>

        <Text style={styles.footer}>
          MY CAREER • Your future, your journey.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyCard}>
      <Text style={styles.emptyIcon}>🔎</Text>

      <Text style={styles.emptyTitle}>
        Nothing found
      </Text>

      <Text style={styles.emptyText}>
        Try another search or change the selected filters.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFF',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F8FAFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
    fontSize: 14,
  },
  scrollContent: {
    paddingBottom: 25,
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginBottom: 20,
  },
  backText: { color: '#1F2937', fontSize: 15, fontWeight: '700' },
  logo: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  title: {
    color: '#172554',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 12,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 18,
    gap: 8,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#4338CA',
    paddingVertical: 15,
    paddingHorizontal: 5,
    borderRadius: 14,
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
  },
  statLabel: {
    color: '#DDD6FE',
    fontSize: 10,
    marginTop: 5,
    textAlign: 'center',
  },
  tabRow: {
    flexDirection: 'row',
    marginHorizontal: 18,
    marginBottom: 18,
    backgroundColor: '#EDE9FE',
    borderRadius: 13,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#4338CA',
  },
  tabText: {
    color: '#4338CA',
    fontSize: 11,
    fontWeight: '800',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  searchCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EEF2FF',
  },
  searchLabel: {
    color: '#172554',
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 9,
  },
  searchInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 13,
    color: '#172554',
  },
  savedToggle: {
    marginHorizontal: 18,
    marginTop: 12,
    marginBottom: 20,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  savedToggleActive: {
    backgroundColor: '#4338CA',
  },
  savedToggleText: {
    color: '#4338CA',
    fontSize: 12,
    fontWeight: '800',
  },
  savedToggleTextActive: {
    color: '#FFFFFF',
  },
  sectionTitle: {
    color: '#172554',
    fontSize: 17,
    fontWeight: '900',
    marginHorizontal: 18,
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 18,
    paddingBottom: 16,
    gap: 8,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
  },
  filterButtonActive: {
    backgroundColor: '#4338CA',
    borderColor: '#4338CA',
  },
  filterText: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '700',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 18,
    marginTop: 5,
  },
  resultCount: {
    color: '#64748B',
    fontSize: 11,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 13,
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEF2FF',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#EDE9FE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardIcon: {
    fontSize: 24,
  },
  cardHeading: {
    flex: 1,
    marginLeft: 11,
  },
  cardTitle: {
    color: '#172554',
    fontSize: 14,
    fontWeight: '900',
  },
  company: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },
  saveIcon: {
    fontSize: 22,
    padding: 5,
  },
  companyIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: featureThemes.careerOpportunities.soft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  companyInitial: {
    color: featureThemes.careerOpportunities.dark,
    fontSize: 22,
    fontWeight: '900',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 13,
  },
  badge: {
    color: '#475569',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 10,
  },
  compensation: {
    color: '#475569',
    fontSize: 12,
    marginTop: 13,
  },
  detailsButton: {
    backgroundColor: '#4338CA',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
  },
  detailsButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },
  expandedDetails: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginTop: 14,
    paddingTop: 13,
  },
  detailHeading: {
    color: '#172554',
    fontWeight: '900',
    fontSize: 13,
    marginTop: 10,
    marginBottom: 6,
  },
  description: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },
  bullet: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 20,
  },
  notice: {
    backgroundColor: '#FFF7ED',
    borderColor: '#FED7AA',
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginHorizontal: 18,
    marginTop: 18,
  },
  noticeText: {
    color: '#9A3412',
    fontSize: 11,
    lineHeight: 18,
  },
  applyButton: {
    backgroundColor: '#047857',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 13,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  emptyCard: {
    alignItems: 'center',
    padding: 30,
    marginHorizontal: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
  },
  emptyIcon: {
    fontSize: 32,
  },
  emptyTitle: {
    color: '#172554',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 10,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
  },
  warningBox: {
    backgroundColor: '#FFF7ED',
    marginHorizontal: 18,
    marginTop: 18,
    padding: 15,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  warningTitle: {
    color: '#9A3412',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 9,
  },
  warningText: {
    color: '#9A3412',
    fontSize: 12,
    lineHeight: 21,
  },
  footer: {
    color: '#94A3B8',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 25,
  },
});