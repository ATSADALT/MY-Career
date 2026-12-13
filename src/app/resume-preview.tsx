
import * as Print from 'expo-print';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type Entry = Record<string, string>;

type SectionData = {
  key: string;
  title: string;
  entries: Entry[];
  lines: string[];
};

const DESIGNS = [
  'Minimal White',
  'Classic Blue',
  'Premium Navy Gold',
  'Creative Green',
  'Modern Grey',
  'Academic',
];

const PALETTES: Record<string, {
  accent: string;
  dark: string;
  light: string;
  header: string;
}> = {
  'Minimal White': {
    accent: '#475569',
    dark: '#172554',
    light: '#F1F5F9',
    header: '#FFFFFF',
  },
  'Classic Blue': {
    accent: '#2875A8',
    dark: '#173B59',
    light: '#EAF3FA',
    header: '#EAF3FA',
  },
  'Premium Navy Gold': {
    accent: '#C6A04D',
    dark: '#172A43',
    light: '#F4F0E6',
    header: '#172A43',
  },
  'Creative Green': {
    accent: '#16845B',
    dark: '#10543D',
    light: '#EAF7EF',
    header: '#16845B',
  },
  'Modern Grey': {
    accent: '#64748B',
    dark: '#334155',
    light: '#F1F5F9',
    header: '#475569',
  },
  Academic: {
    accent: '#713B83',
    dark: '#512B60',
    light: '#F5EFF7',
    header: '#FFFFFF',
  },
};

function clean(value: unknown): string {
  if (value === undefined || value === null) return '';

  const result = String(value).trim();

  if (
    !result ||
    ['none', 'null', 'undefined'].includes(result.toLowerCase())
  ) {
    return '';
  }

  return result;
}

function parseList(value: unknown): Entry[] {
  const raw = clean(value);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(item => item && typeof item === 'object')
      .map(item => {
        const result: Entry = {};

        Object.entries(item).forEach(([key, val]) => {
          result[key] = clean(val);
        });

        return result;
      })
      .filter(item => Object.values(item).some(Boolean));
  } catch {
    return [];
  }
}

function splitLines(value: string): string[] {
  return value
    .split(/\n|,/)
    .map(item => item.trim())
    .filter(Boolean);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function isChipSection(key: string): boolean {
  return [
    'technical',
    'soft',
    'languages',
    'achievements',
    'activities',
  ].includes(key);
}

export default function ResumePreview() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [generatingPDF, setGeneratingPDF] = useState(false);

  const getValue = (key: string): string => {
    const raw = params[key];
    return Array.isArray(raw) ? clean(raw[0]) : clean(raw);
  };

  const name = getValue('name') || 'Your Name';
  const email = getValue('email');
  const phone = getValue('phone');
  const location = getValue('location');
  const linkedin = getValue('linkedin');
  const portfolio = getValue('portfolio');
  const objective = getValue('objective');

  const resumeType = getValue('resumeType') || 'Skills-Based';
  const requestedDesign = getValue('design');

  const design = DESIGNS.includes(requestedDesign)
    ? requestedDesign
    : 'Minimal White';

  const palette = PALETTES[design];

  const educationList = useMemo(
    () => parseList(params.educationList),
    [params.educationList]
  );

  const projectsList = useMemo(
    () => parseList(params.projectsList),
    [params.projectsList]
  );

  const internshipsList = useMemo(
    () => parseList(params.internshipsList),
    [params.internshipsList]
  );

  const certificationsList = useMemo(
    () => parseList(params.certificationsList),
    [params.certificationsList]
  );

  const education = educationList.length
    ? educationList
    : [{
        degree: getValue('degree'),
        college: getValue('college'),
        graduation: getValue('graduation'),
        grade: getValue('grade'),
      }].filter(item => Object.values(item).some(Boolean));

  const projects = projectsList.length
    ? projectsList
    : [{
        title: getValue('projectTitle'),
        description: getValue('projectDescription'),
        technologies: getValue('technologies'),
        link: getValue('projectLink'),
      }].filter(item => Object.values(item).some(Boolean));

  const internships = internshipsList.length
    ? internshipsList
    : getValue('internship')
      ? [{ description: getValue('internship') }]
      : [];

  const certifications = certificationsList.length
    ? certificationsList
    : getValue('certifications')
      ? [{ name: getValue('certifications') }]
      : [];

  const technicalSkills = splitLines(getValue('technicalSkills'));
  const softSkills = splitLines(getValue('softSkills'));
  const achievements = splitLines(getValue('achievements'));
  const languages = splitLines(getValue('languages'));
  const activities = splitLines(getValue('activities'));

  const sections: SectionData[] = [
    {
      key: 'summary',
      title: 'Professional Summary',
      entries: [],
      lines: objective ? [objective] : [],
    },
    {
      key: 'technical',
      title: 'Technical Skills',
      entries: [],
      lines: technicalSkills,
    },
    {
      key: 'soft',
      title: 'Soft Skills',
      entries: [],
      lines: softSkills,
    },
    {
      key: 'education',
      title: 'Education',
      entries: education,
      lines: [],
    },
    {
      key: 'projects',
      title: 'Academic Projects',
      entries: projects,
      lines: [],
    },
    {
      key: 'internship',
      title: 'Internships / Experience',
      entries: internships,
      lines: [],
    },
    {
      key: 'certifications',
      title: 'Certifications',
      entries: certifications,
      lines: [],
    },
    {
      key: 'achievements',
      title: 'Achievements',
      entries: [],
      lines: achievements,
    },
    {
      key: 'languages',
      title: 'Languages',
      entries: [],
      lines: languages,
    },
    {
      key: 'activities',
      title: 'Activities and Leadership',
      entries: [],
      lines: activities,
    },
  ];

  const orders: Record<string, string[]> = {
    'Skills-Based': [
      'summary', 'technical', 'soft', 'projects',
      'education', 'internship', 'certifications',
      'achievements', 'languages', 'activities',
    ],
    Chronological: [
      'summary', 'education', 'internship', 'projects',
      'technical', 'soft', 'certifications',
      'achievements', 'languages', 'activities',
    ],
    Combination: [
      'summary', 'technical', 'soft', 'projects',
      'internship', 'education', 'certifications',
      'achievements', 'languages', 'activities',
    ],
    Academic: [
      'education', 'summary', 'projects', 'achievements',
      'certifications', 'technical', 'internship',
      'soft', 'languages', 'activities',
    ],
  };

  const selectedSections = (
    orders[resumeType] || orders['Skills-Based']
  )
    .map(key => sections.find(section => section.key === key))
    .filter((section): section is SectionData =>
      !!section &&
      (section.lines.length > 0 || section.entries.length > 0)
    );

  const contacts = [email, phone, location].filter(Boolean);

  function getEntryTitle(
    section: SectionData,
    entry: Entry,
    index: number
  ): string {
    if (section.key === 'education') {
      return entry.degree || `Education ${index + 1}`;
    }

    if (section.key === 'projects') {
      return entry.title || `Project ${index + 1}`;
    }

    if (section.key === 'internship') {
      return entry.role || entry.company || `Experience ${index + 1}`;
    }

    if (section.key === 'certifications') {
      return entry.name || `Certification ${index + 1}`;
    }

    return '';
  }

  function getEntryDetails(
    section: SectionData,
    entry: Entry
  ): string[] {
    if (section.key === 'education') {
      return [
        entry.college,
        entry.graduation ? `Graduation Year: ${entry.graduation}` : '',
        entry.grade ? `CGPA / Percentage: ${entry.grade}` : '',
      ].filter(Boolean);
    }

    if (section.key === 'projects') {
      return [
        entry.description,
        entry.technologies
          ? `Technologies: ${entry.technologies}`
          : '',
        entry.link ? `Project Link: ${entry.link}` : '',
      ].filter(Boolean);
    }

    if (section.key === 'internship') {
      return [
        entry.company,
        entry.duration,
        entry.description,
      ].filter(Boolean);
    }

    if (section.key === 'certifications') {
      return [
        entry.organization,
        entry.year,
      ].filter(Boolean);
    }

    return Object.entries(entry)
      .filter(([key, value]) => key !== 'id' && Boolean(clean(value)))
      .map(([, value]) => clean(value));
  }

  function renderHtmlSection(section: SectionData): string {
    let body = '';

    if (section.lines.length > 0) {
      if (isChipSection(section.key)) {
        body = `
          <div class="chips">
            ${section.lines.map(item =>
              `<span class="chip">${escapeHtml(item)}</span>`
            ).join('')}
          </div>
        `;
      } else {
        body = section.lines
          .map(item => `<p>${escapeHtml(item)}</p>`)
          .join('');
      }
    } else {
      body = section.entries.map((entry, index) => {
        const title = getEntryTitle(section, entry, index);
        const details = getEntryDetails(section, entry);

        return `
          <div class="entry">
            ${title ? `<h3>${escapeHtml(title)}</h3>` : ''}
            ${details.map(item =>
              `<p>${escapeHtml(item)}</p>`
            ).join('')}
          </div>
        `;
      }).join('');
    }

    if (!body.trim()) return '';

    return `
      <section class="section section-${section.key}">
        <h2>${escapeHtml(section.title)}</h2>
        ${body}
      </section>
    `;
  }

  function createResumeHtml(): string {
    const headerContact = [
      ...contacts,
      linkedin ? `LinkedIn: ${linkedin}` : '',
      portfolio ? `Portfolio: ${portfolio}` : '',
    ]
      .filter(Boolean)
      .map(item => `<span>${escapeHtml(item)}</span>`)
      .join('<span class="separator"> | </span>');

    const sidebarKeys = [
      'technical',
      'soft',
      'languages',
      'certifications',
    ];

    const mainSections = selectedSections.filter(
      section => !sidebarKeys.includes(section.key)
    );

    const sidebarSections = selectedSections.filter(
      section => sidebarKeys.includes(section.key)
    );

    const normalLayout = `
      <main class="resume-grid">
        ${selectedSections.map(renderHtmlSection).join('')}
      </main>
    `;

    const navyLayout = `
      <div class="navy-layout">
        <aside class="navy-sidebar">
          ${sidebarSections.map(renderHtmlSection).join('')}
        </aside>
        <main class="navy-main">
          ${mainSections.map(renderHtmlSection).join('')}
        </main>
      </div>
    `;

    const bodyHtml = design === 'Premium Navy Gold'
      ? navyLayout
      : normalLayout;

    const subtitle = design === 'Academic'
      ? 'ACADEMIC CURRICULUM VITAE'
      : design === 'Premium Navy Gold'
        ? 'PROFESSIONAL PROFILE'
        : 'PROFESSIONAL RESUME';

    const safeName = escapeHtml(
      design === 'Premium Navy Gold' ? name.toUpperCase() : name
    );

    const designClasses: Record<string, string> = {
      'Minimal White': 'design-minimal',
      'Classic Blue': 'design-blue',
      'Premium Navy Gold': 'design-navy',
      'Creative Green': 'design-green',
      'Modern Grey': 'design-grey',
      Academic: 'design-academic',
    };

    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<style>
  @page {
    size: A4 portrait;
    margin: 8mm;
  }

  * {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
  }

  body {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 10pt;
    line-height: 1.45;
    color: #334155;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .resume-header {
    padding: 20px 22px;
    margin-bottom: 15px;
    border-bottom: 4px solid #475569;
    overflow-wrap: anywhere;
  }

  h1 {
    font-size: 27pt;
    margin: 0 0 9px;
    line-height: 1.2;
  }

  .subtitle {
    font-size: 8pt;
    letter-spacing: 2px;
    margin-bottom: 10px;
  }

  .contact {
    font-size: 9pt;
    line-height: 1.7;
    overflow-wrap: anywhere;
  }

  .separator {
    margin: 0 3px;
  }

  .design-minimal .resume-header {
    padding-left: 0;
    padding-right: 0;
    background: white;
    border-color: #475569;
  }

  .design-minimal h1 {
    color: #172554;
  }

  .design-blue .resume-header {
    background: #EAF3FA;
    border-color: #2875A8;
  }

  .design-blue h1,
  .design-blue .section h2 {
    color: #2875A8;
  }

  .design-navy .resume-header {
    background: #172A43;
    border-color: #C6A04D;
    color: white;
  }

  .design-navy h1 {
    color: white;
    letter-spacing: 1px;
  }

  .design-navy .subtitle {
    color: #E8D29D;
  }

  .design-navy .contact {
    color: #E2E8F0;
  }

  .design-green .resume-header {
    background: #16845B;
    border-color: #A7D9B8;
    color: white;
  }

  .design-green h1,
  .design-green .contact {
    color: white;
  }

  .design-green .section h2 {
    color: #16845B;
  }

  .design-grey .resume-header {
    background: #475569;
    border-color: #CBD5E1;
    color: white;
  }

  .design-grey h1,
  .design-grey .contact {
    color: white;
  }

  .design-grey .section h2 {
    color: #475569;
  }

  .design-academic .resume-header {
    text-align: center;
    background: white;
    border-color: #713B83;
  }

  .design-academic h1,
  .design-academic .section h2 {
    color: #713B83;
  }

  .design-academic .contact {
    text-align: center;
  }

  .resume-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 20px;
    row-gap: 15px;
    align-items: start;
    align-content: space-between;
    min-height: 235mm;
  }

  .section {
    min-width: 0;
    margin: 0;
    padding-bottom: 10px;
    border-bottom: 1px solid #E2E8F0;
    break-inside: auto;
    page-break-inside: auto;
  }

  .section-summary {
    grid-column: 1 / -1;
  }

  .section h2 {
    font-size: 10.5pt;
    letter-spacing: .7px;
    color: #475569;
    border-bottom: 1px solid #CBD5E1;
    padding-bottom: 6px;
    margin: 0 0 9px;
    break-after: avoid;
    page-break-after: avoid;
  }

  .section p {
    font-size: 9.5pt;
    line-height: 1.5;
    margin: 3px 0;
    overflow-wrap: anywhere;
  }

  .entry {
    margin: 0 0 11px;
    padding-bottom: 5px;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .entry h3 {
    font-size: 10pt;
    color: #172554;
    margin: 0 0 5px;
    break-after: avoid;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .chip {
    display: inline-block;
    background: #EEF2F7;
    color: #334155;
    border: 1px solid #D8E0EA;
    border-radius: 4px;
    padding: 4px 8px;
    margin: 2px;
    font-size: 9pt;
  }

  .navy-layout {
    display: grid;
    grid-template-columns: 32% 1fr;
    gap: 18px;
    align-items: stretch;
    min-height: 235mm;
  }

  .navy-sidebar {
    background: #172A43;
    color: white;
    padding: 13px;
    min-width: 0;
  }

  .navy-sidebar .section {
    border-color: #42556D;
  }

  .navy-sidebar .section h2 {
    color: #E8D29D;
    border-color: #C6A04D;
  }

  .navy-sidebar p,
  .navy-sidebar .entry h3 {
    color: white;
  }

  .navy-sidebar .chip {
    background: #263F5D;
    border-color: #C6A04D;
    color: white;
  }

  .navy-main {
    min-width: 0;
  }
</style>
</head>

<body class="${designClasses[design]}">
  <header class="resume-header">
    <h1>${safeName}</h1>
    <div class="subtitle">${subtitle}</div>
    <div class="contact">${headerContact}</div>
  </header>
  ${bodyHtml}
</body>
</html>`;
  }

  async function downloadPDF() {
    if (generatingPDF) return;

    try {
      setGeneratingPDF(true);

      await Print.printAsync({
        html: createResumeHtml(),
      });
    } catch (error) {
      console.error('Resume PDF error:', error);

      Alert.alert(
        'PDF Error',
        'Could not open the PDF print screen. Please try again.'
      );
    } finally {
      setGeneratingPDF(false);
    }
  }

  function renderSection(section: SectionData) {
    const chips = isChipSection(section.key);

    return (
      <View
        key={section.key}
        style={[
          styles.section,
          section.key === 'summary' && styles.fullWidthSection,
        ]}
      >
        <Text
          style={[
            styles.sectionTitle,
            { color: palette.accent },
          ]}
        >
          {section.title.toUpperCase()}
        </Text>

        {chips ? (
          <View style={styles.chipContainer}>
            {section.lines.map((line, index) => (
              <View
                key={`${section.key}-${index}`}
                style={[
                  styles.chip,
                  { backgroundColor: palette.light },
                ]}
              >
                <Text style={styles.chipText}>{line}</Text>
              </View>
            ))}
          </View>
        ) : (
          <>
            {section.lines.map((line, index) => (
              <Text
                key={`${section.key}-${index}`}
                style={styles.sectionText}
              >
                {line}
              </Text>
            ))}

            {section.entries.map((entry, index) => (
              <View
                key={`${section.key}-${index}`}
                style={styles.entry}
              >
                {!!getEntryTitle(section, entry, index) && (
                  <Text style={styles.entryTitle}>
                    {getEntryTitle(section, entry, index)}
                  </Text>
                )}

                {getEntryDetails(section, entry).map(
                  (detail, detailIndex) => (
                    <Text
                      key={`${section.key}-${index}-${detailIndex}`}
                      style={styles.sectionText}
                    >
                      {detail}
                    </Text>
                  )
                )}
              </View>
            ))}
          </>
        )}
      </View>
    );
  }

  const isNavy = design === 'Premium Navy Gold';

  const navySidebarKeys = [
    'technical',
    'soft',
    'languages',
    'certifications',
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>Your Resume Preview</Text>

      <Text style={styles.subtitle}>
        {resumeType} Format · {design} Design
      </Text>

      <View
        style={[
          styles.paper,
          design === 'Classic Blue' && styles.bluePaper,
          design === 'Premium Navy Gold' && styles.navyPaper,
          design === 'Creative Green' && styles.greenPaper,
          design === 'Modern Grey' && styles.greyPaper,
          design === 'Academic' && styles.academicPaper,
        ]}
      >
        <View
          style={[
            styles.previewHeader,
            { backgroundColor: palette.header },
            { borderBottomColor: palette.accent },
            design === 'Minimal White' && styles.minimalHeader,
            design === 'Academic' && styles.academicHeader,
          ]}
        >
          <Text
            style={[
              styles.name,
              {
                color:
                  design === 'Premium Navy Gold' ||
                  design === 'Creative Green' ||
                  design === 'Modern Grey'
                    ? '#FFFFFF'
                    : palette.dark,
              },
            ]}
          >
            {name}
          </Text>

          {!!contacts.length && (
            <Text
              style={[
                styles.contactText,
                (design === 'Premium Navy Gold' ||
                  design === 'Creative Green' ||
                  design === 'Modern Grey') &&
                  styles.lightContact,
              ]}
            >
              {contacts.join('  |  ')}
            </Text>
          )}

          {!!linkedin && (
            <Text
              style={[
                styles.contactText,
                (design === 'Premium Navy Gold' ||
                  design === 'Creative Green' ||
                  design === 'Modern Grey') &&
                  styles.lightContact,
              ]}
            >
              LinkedIn: {linkedin}
            </Text>
          )}

          {!!portfolio && (
            <Text
              style={[
                styles.contactText,
                (design === 'Premium Navy Gold' ||
                  design === 'Creative Green' ||
                  design === 'Modern Grey') &&
                  styles.lightContact,
              ]}
            >
              Portfolio: {portfolio}
            </Text>
          )}
        </View>

        {isNavy ? (
          <View style={styles.navyLayout}>
            <View style={styles.navySidebar}>
              {selectedSections
                .filter(section =>
                  navySidebarKeys.includes(section.key)
                )
                .map(renderSection)}
            </View>

            <View style={styles.navyMain}>
              {selectedSections
                .filter(section =>
                  !navySidebarKeys.includes(section.key)
                )
                .map(renderSection)}
            </View>
          </View>
        ) : (
          <View style={styles.previewGrid}>
            {selectedSections.map(renderSection)}
          </View>
        )}
      </View>

      <Text style={styles.pageNote}>
        Your resume is arranged into columns where suitable.
        Longer resumes continue onto additional pages to protect
        your information from being cut off.
      </Text>

      <Pressable
        style={[
          styles.downloadButton,
          generatingPDF && styles.disabledButton,
        ]}
        onPress={downloadPDF}
        disabled={generatingPDF}
      >
        {generatingPDF ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Download / Save Resume PDF
          </Text>
        )}
      </Pressable>

      <Pressable
        style={styles.changeButton}
        onPress={() =>
          router.push({
            pathname: '/resume-templates',
            params: { ...params },
          })
        }
      >
        <Text style={styles.buttonText}>
          Change Resume Design
        </Text>
      </Pressable>

      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>
          ← Back to Previous Page
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E9EDF2',
  },
  content: {
    padding: 14,
    paddingBottom: 45,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 20,
  },
  subtitle: {
    color: '#64748B',
    marginTop: 7,
    marginBottom: 16,
    fontSize: 12,
  },
  paper: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 5,
    elevation: 3,
  },
  bluePaper: {
    borderTopWidth: 4,
    borderTopColor: '#2875A8',
  },
  navyPaper: {
    padding: 12,
  },
  greenPaper: {
    borderTopWidth: 4,
    borderTopColor: '#16845B',
  },
  greyPaper: {
    borderTopWidth: 4,
    borderTopColor: '#64748B',
  },
  academicPaper: {
    borderTopWidth: 3,
    borderTopColor: '#713B83',
  },
  previewHeader: {
    padding: 14,
    marginBottom: 15,
    borderBottomWidth: 3,
  },
  minimalHeader: {
    paddingLeft: 0,
    paddingRight: 0,
  },
  academicHeader: {
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  contactText: {
    color: '#475569',
    fontSize: 9,
    lineHeight: 16,
    marginTop: 2,
  },
  lightContact: {
    color: '#FFFFFF',
  },
  previewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  section: {
    width: '48.5%',
    marginBottom: 15,
  },
  fullWidthSection: {
    width: '100%',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.6,
    marginBottom: 7,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
  },
  sectionText: {
    fontSize: 10,
    lineHeight: 16,
    color: '#475569',
    marginBottom: 3,
  },
  entry: {
    marginBottom: 9,
  },
  entryTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 4,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  chip: {
    borderColor: '#D8E0EA',
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 4,
    paddingHorizontal: 7,
    marginBottom: 3,
  },
  chipText: {
    fontSize: 9,
    color: '#334155',
  },
  navyLayout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  navySidebar: {
    width: '32%',
    backgroundColor: '#172A43',
    padding: 9,
  },
  navyMain: {
    flex: 1,
  },
  pageNote: {
    fontSize: 11,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 13,
  },
  downloadButton: {
    backgroundColor: '#0F766E',
    padding: 17,
    minHeight: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  disabledButton: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  changeButton: {
    backgroundColor: '#4338CA',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  backButton: {
    backgroundColor: '#E2E8F0',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  backText: {
    color: '#172554',
    fontWeight: 'bold',
  },
});
