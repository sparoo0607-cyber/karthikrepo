import progrysImg from '../../images/PROGRYS Learning Workspace Illustration.png';
import maayamImg from '../../images/MAAYAM Lake Monitoring Dashboard.png';
import blockforgeImg from '../../images/Blockforge_ Minecraft Tower Workshop.png';
import charmilaImg from '../../images/Charmila Computers Storefront.png';
import owaspImg from '../../images/OWASP Juice Shop Security Workspace.png';

export const PROJECTS = [
  {
    id: 'progrys',
    number: '01',
    title: 'PROGRYS',
    status: 'LIVE',
    statusTone: 'live',
    url: 'https://www.progrys.in/',
    ctaLabel: 'Visit Website',
    description:
      'Progrys is a knowledge operating system for students and builders, designed to help people learn beyond traditional classrooms.',
    tags: ['React', 'Supabase', 'Vercel', 'Tailwind CSS'],
    image: progrysImg,
    imageAlt: 'Progrys learning operating system workspace illustration',
    accent: 'teal',
  },
  {
    id: 'maayam',
    number: '02',
    title: 'MAAYAM',
    status: 'HACKATHON PROJECT',
    statusTone: 'hackathon',
    url: 'https://maayam.vercel.app/',
    ctaLabel: 'Visit Website',
    description:
      'MAAYAM is an AI-powered lake verification and monitoring platform that investigates officially recorded lakes, verifies their boundaries and assesses water levels using satellite imagery.',
    tags: ['React', 'FastAPI', 'Gemini', 'Supabase', 'Geospatial Intelligence'],
    image: maayamImg,
    imageAlt: 'MAAYAM AI-powered lake verification and geospatial monitoring dashboard illustration',
    accent: 'coral',
  },
  {
    id: 'blockforge',
    number: '03',
    title: 'BLOCKFORGE',
    status: 'LIVE',
    statusTone: 'live',
    url: 'https://commandbuilds.vercel.app/',
    ctaLabel: 'Visit Website',
    description:
      'BLOCKFORGE is a Minecraft structure-generation platform where users select premade structures, enter world coordinates, preview builds in interactive 3D and generate edition-compatible commands or downloadable Java datapacks.',
    tags: ['React', '3D', 'Minecraft', 'Web Development'],
    image: blockforgeImg,
    imageAlt: 'BLOCKFORGE Minecraft structure generator and 3D workshop illustration',
    accent: 'amber',
  },
  {
    id: 'charmila',
    number: '04',
    title: 'CHARMILA COMPUTERS',
    status: 'LIVE',
    statusTone: 'live',
    url: 'https://www.charmilacomputers.in/',
    ctaLabel: 'Visit Website',
    description:
      'A computer retail website showcasing computer products and custom PC solutions.',
    tags: ['React', 'Supabase', 'Web Development', 'Automation'],
    image: charmilaImg,
    imageAlt: 'Charmila Computers illustrated storefront and custom PC showcase',
    accent: 'coral',
  },
  {
    id: 'owasp',
    number: '05',
    title: 'OWASP JUICE SHOP',
    status: 'CURRENTLY EXPLORING',
    statusTone: 'exploring',
    url: null,
    ctaLabel: null,
    isLearningActivity: true,
    learningNote: 'Ongoing hands-on security lab practice',
    description:
      'Hands-on web application security practice through OWASP Juice Shop. I have completed several challenges and am continuing to explore common web security vulnerabilities.',
    tags: ['Web Security', 'OWASP', 'Ethical Hacking'],
    image: owaspImg,
    imageAlt: 'OWASP Juice Shop web application security practice workspace illustration',
    accent: 'ink',
  },
];
