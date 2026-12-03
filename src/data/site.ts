// Facts here come from the owner's CV and _inbox/about.md. Do not add claims
// that are not in those sources.

export const site = {
  name: 'Laurentius Nicholas',
  shortName: 'L. Nicholas',
  role: 'Software Engineer, AI',
  lede:
    'Computer Science at BINUS University and the Apple Developer Academy. iOS apps with computer vision, spatial audio and on-device speech, plus two accepted IEEE papers.',
  description:
    'Laurentius Nicholas is a software engineer focused on AI: iOS apps from the Apple Developer Academy and accepted IEEE research.',
  email: 'nicholas270205@gmail.com',
  linkedin: 'https://www.linkedin.com/in/laurentius-nicholas',
  github: 'https://github.com/Zeits27/',
  cv: '/cv/Laurentius-Nicholas-CV.pdf',
};

export const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

export const sectionNumber = (id: SectionId) =>
  String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0');

export const about = {
  statement:
    'Software engineer exploring the intersection of artificial intelligence and software development.',
};

export const experience = [
  {
    period: 'Mar – Dec 2026',
    title: 'Junior iOS Developer, Internship',
    org: 'Apple Developer Academy @ BINUS',
    text: 'Completed 7 projects in a Challenge-Based Learning program: 5 working apps plus 2 self-directed learning projects, each taken from user research and prototyping to stakeholder presentation. Developed apps using Vision, ARKit, MultipeerConnectivity, and Nearby Interaction, with computer vision used in three projects across iOS and IoT.',
  },
  {
    period: 'Aug 2023 – 2027',
    title: 'Computer Science',
    org: 'BINUS University',
    text: 'GPA 3.76 / 4.00. Expected graduation 2027.',
  },
  {
    period: 'Apr – Sep 2025',
    title: 'AI Machine Learning Engineering',
    org: 'Dibimbing, certification',
    text: '',
  },
];

export const research = [
  {
    venue: '3rd ICITCOM 2025',
    publisher: 'IEEE',
    title:
      'Comparative Analysis of Machine Learning and Deep Learning for Air Quality Prediction Using Meteorological and Climate Data',
    text: 'Built XGBoost, Informer and LSTM models for air quality prediction.',
    result: '97.27% accuracy with XGBoost',
  },
  {
    venue: 'WE ARE Student 2026',
    publisher: 'IEEE',
    title: 'Lightweight Fingerprint Verification Using Bézier Curve Ridge Modelling for Accessible Digital Identity',
    text: 'Developed a hybrid of Siamese CNNs and Bézier curve-based ridge modelling.',
    result: 'Equal error rate reduced from 31.28% to 23.15%',
  },
];

export const stack = [
  { label: 'Languages', items: ['Swift', 'Python', 'SQL', 'Java', 'JavaScript', 'C/C++'] },
  {
    label: 'Frameworks',
    items: ['SwiftUI', 'ARKit', 'Vision', 'TensorFlow', 'PyTorch', 'Scikit-Learn', 'React', 'Flask'],
  },
  { label: 'Tools', items: ['Xcode', 'Git', 'Figma', 'PostgreSQL', 'Postman', 'Google Colab', 'Streamlit'] },
  { label: 'Spoken', items: ['Bahasa Indonesia', 'English'] },
];
