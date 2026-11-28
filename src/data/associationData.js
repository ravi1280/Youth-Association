export const ASSOCIATION_INFO = {
  name: {
    en: 'Youth Association',
    si: 'තරුණ සංගමය',
  },
  shortName: 'YA',
  description: {
    en: 'Connect with driven young people for leadership, lifelong friendships, community service, and future opportunities.',
    si: 'නායකත්වය, ජීවිත කාලය පුරා පවතින මිතුදම්, ප්‍රජා සේවය සහ අනාගත අවස්ථා සඳහා උද්යෝගිමත් තරුණ තරුණියන් සමඟ එක්වන්න.',
  },
  email: 'hello@youth-association.org',
  phone: '+94 11 234 5678',
  location: {
    en: 'No. 42, Independence Avenue, Colombo 07',
    si: 'නො. 42, නිදහස් මාවත, කොළඹ 07',
  },
  foundedYear: 2014,
};

export const IMPACT_STATS = [
  { label: { en: 'Active Members', si: 'සක්‍රීය සාමාජිකයින්' }, value: '450+' },
  { label: { en: 'Community Projects', si: 'ප්‍රජා ව්‍යාපෘති' }, value: '85+' },
  { label: { en: 'Annual Events', si: 'වාර්ෂික ඉසව්' }, value: '24' },
  { label: { en: 'Years of Service', si: 'වසර ගණනක සේවය' }, value: '12' },
];

export const CORE_PILLARS = [
  {
    id: 'leadership',
    title: { en: 'Leadership & Career Growth', si: 'නායකත්වය සහ වෘත්තීය වර්ධනය' },
    description: {
      en: 'Monthly mentorship circles, public speaking workshops, and entrepreneurship clinics led by industry professionals.',
      si: 'වෘත්තීය ප්‍රවීණයන් විසින් මෙහෙයවන මාසික මගපෙන්වීම්, කථිකත්ව වැඩමුළු සහ ව්‍යවසායකත්ව පුහුණු සැසි.',
    },
    tag: { en: 'Mentorship', si: 'මගපෙන්වීම' },
    accent: 'bg-blue-50 text-blue-700 border-blue-100',
  },
  {
    id: 'service',
    title: { en: 'Community Service & Charity', si: 'ප්‍රජා සේවය සහ පුණ්‍ය කටයුතු' },
    description: {
      en: 'Grassroots blood donation camps, school supply drives, and neighborhood upliftment initiatives every quarter.',
      si: 'සෑම කාර්තුවකම පැවැත්වෙන ලේ දන්දීමේ කඳවුරු, පාසල් උපකරණ බෙදාදීමේ වැඩසටහන් සහ ප්‍රජා සත්කාර.',
    },
    tag: { en: 'Impact', si: 'බලපෑම' },
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  },
  {
    id: 'sports',
    title: { en: 'Sports, Health & Fellowship', si: 'ක්‍රීඩා, සෞඛ්‍යය සහ සුහදත්වය' },
    description: {
      en: 'Inter-club sports tournaments, morning fitness runs, and outdoor leadership retreats for everyone.',
      si: 'සැමට විවෘත අන්තර්-සමාජ ක්‍රීඩා තරඟාවලි, උදෑසන යෝග්‍යතා ධාවන සහ එළිමහන් නායකත්ව කඳවුරු.',
    },
    tag: { en: 'Wellness', si: 'සුවතාවය' },
    accent: 'bg-amber-50 text-amber-700 border-amber-100',
  },
  {
    id: 'network',
    title: { en: 'Youth Networking & Culture', si: 'තරුණ ජාලකරණය සහ සංස්කෘතිය' },
    description: {
      en: 'An inclusive space for young people aged 18–30 to collaborate, share ideas, and build lifelong friendships.',
      si: 'වයස අවුරුදු 18–30 අතර තරුණ තරුණියන්ට අදහස් හුවමාරු කරගැනීමට සහ මිතුදම් ගොඩනගා ගැනීමට විවෘත අවකාශයක්.',
    },
    tag: { en: 'Community', si: 'ප්‍රජාව' },
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-100',
  },
];

export const EVENTS = [
  {
    id: 'evt-1',
    title: {
      en: 'Annual Youth Leadership Summit 2026',
      si: 'වාර්ෂික තරුණ නායකත්ව සමුළුව 2026',
    },
    category: 'Leadership',
    categoryLabel: { en: 'Leadership', si: 'නායකත්වය' },
    date: 'Dec 14, 2026',
    time: '9:00 AM – 4:00 PM',
    location: { en: 'Town Hall Auditorium, Colombo', si: 'නගර ශාලා ශ්‍රවණාගාරය, කොළඹ' },
    spots: { en: '32 spots left', si: 'ආසන 32ක් ඉතිරිව ඇත' },
    status: 'Upcoming',
    summary: {
      en: 'Keynote talks, panel discussions, and hands-on career workshops with founders and community leaders.',
      si: 'ප්‍රජා නායකයින් සහ ව්‍යවසායකයින් සමඟ ප්‍රධාන දේශන, සංවාද සහ ප්‍රායෝගික වෘත්තීය වැඩමුළු.',
    },
  },
  {
    id: 'evt-2',
    title: {
      en: 'YA Champions Sports & Unity Cup',
      si: 'YA ශූරයන්ගේ ක්‍රීඩා සහ එකමුතු කුසලානය',
    },
    category: 'Sports',
    categoryLabel: { en: 'Sports', si: 'ක්‍රීඩා' },
    date: 'Dec 21, 2026',
    time: '7:30 AM – 5:30 PM',
    location: { en: 'CR&FC Sports Complex', si: 'CR&FC ක්‍රීඩා සංකීර්ණය' },
    spots: { en: 'Open for teams', si: 'කණ්ඩායම් සඳහා විවෘතයි' },
    status: 'Upcoming',
    summary: {
      en: 'Our flagship annual sports day bringing together 16 youth teams for friendly competition and teamwork.',
      si: 'තරුණ කණ්ඩායම් 16ක් එක් කරමින් සුහද තරඟකාරීත්වය සහ කණ්ඩායම් හැඟීම වර්ධනය කරන වාර්ෂික ක්‍රීඩා දිනය.',
    },
  },
  {
    id: 'evt-3',
    title: {
      en: 'Winter Community Blood & Book Drive',
      si: 'ප්‍රජා ලේ දන්දීමේ සහ පොත් බෙදාදීමේ වැඩසටහන',
    },
    category: 'Service',
    categoryLabel: { en: 'Service', si: 'ප්‍රජා සේවය' },
    date: 'Jan 10, 2027',
    time: '8:30 AM – 2:00 PM',
    location: { en: 'YA Community Center', si: 'YA ප්‍රජා මධ්‍යස්ථානය' },
    spots: { en: 'Volunteers needed', si: 'ස්වේච්ඡා සේවකයින් අවශ්‍යයි' },
    status: 'Upcoming',
    summary: {
      en: 'Partnering with local hospitals and rural schools to collect 200+ blood units and 1,000+ textbooks.',
      si: 'රෝහල් සහ ග්‍රාමීය පාසල් සමඟ එක්ව ලේ ඒකක 200+ ක් සහ පාසල් පොත් 1,000+ ක් එකතු කිරීමේ වැඩසටහන.',
    },
  },
  {
    id: 'evt-4',
    title: {
      en: 'Tech & Startup Career Bootcamp',
      si: 'තාක්ෂණ සහ නව ව්‍යාපාර වෘත්තීය පුහුණු කඳවුර',
    },
    category: 'Leadership',
    categoryLabel: { en: 'Leadership', si: 'නායකත්වය' },
    date: 'Jan 25, 2027',
    time: '10:00 AM – 3:00 PM',
    location: { en: 'Innovation Hub, Colombo 03', si: 'Innovation Hub, කොළඹ 03' },
    spots: { en: '45 spots left', si: 'ආසන 45ක් ඉතිරිව ඇත' },
    status: 'Upcoming',
    summary: {
      en: 'Resume reviews, mock interviews, and practical software & business skill sessions for university students and grads.',
      si: 'විශ්වවිද්‍යාල සිසුන් සහ උපාධිධාරීන් සඳහා CV සැකසීම, සම්මුඛ පරීක්ෂණ පුහුණුව සහ ප්‍රායෝගික කුසලතා සැසි.',
    },
  },
  {
    id: 'evt-5',
    title: {
      en: 'Coastal Clean-Up & Reforestation',
      si: 'වෙරළ පිරිසිදු කිරීම සහ රුක් රෝපණ වැඩසටහන',
    },
    category: 'Service',
    categoryLabel: { en: 'Service', si: 'ප්‍රජා සේවය' },
    date: 'Oct 18, 2026',
    time: '6:30 AM – 11:00 AM',
    location: { en: 'Mount Lavinia Beachfront', si: 'ගල්කිස්ස වෙරළ තීරය' },
    spots: { en: '120 volunteers joined', si: 'ස්වේච්ඡා සේවකයින් 120ක් එක්විය' },
    status: 'Completed',
    summary: {
      en: 'Cleared over 600 kg of plastic waste and planted 150 native coastal trees with partner youth clubs.',
      si: 'තරුණ සමාජ සමඟ එක්ව ප්ලාස්ටික් අපද්‍රව්‍ය කිලෝග්‍රෑම් 600+ ක් ඉවත් කර වෙරළබඩ පැළ 150ක් රෝපණය කරන ලදී.',
    },
  },
  {
    id: 'evt-6',
    title: {
      en: 'Founders & Mentors Fireside Evening',
      si: 'නිර්මාතෘවරුන් සහ උපදේශකයින් සමඟ සුහද සැඳෑව',
    },
    category: 'Community',
    categoryLabel: { en: 'Community', si: 'ප්‍රජාව' },
    date: 'Sep 29, 2026',
    time: '6:00 PM – 8:30 PM',
    location: { en: 'YA Rooftop Lounge', si: 'YA උඩුමහල් ශාලාව' },
    spots: { en: '85 attendees', si: 'සහභාගිවූවන් 85ක්' },
    status: 'Completed',
    summary: {
      en: 'An intimate evening of storytelling, networking, and Q&A between senior alumni and new members.',
      si: 'ජ්‍යෙෂ්ඨ සාමාජිකයින් සහ නව සාමාජිකයින් අතර අත්දැකීම් බෙදාගැනීමේ සහ සුහද කතාබහේ සැඳෑවක්.',
    },
  },
];

export const EXECUTIVE_COMMITTEE = [
  {
    name: { en: 'Kasun Perera', si: 'කසුන් පෙරේරා' },
    role: { en: 'President', si: 'සභාපති' },
    bio: {
      en: 'Software architect & youth mentor passionate about civic leadership and tech education.',
      si: 'සමාජ නායකත්වය සහ තාක්ෂණික අධ්‍යාපනය පිළිබඳ උනන්දුවක් දක්වන මෘදුකාංග ඉංජිනේරුවරයෙකි.',
    },
    initials: 'KP',
    color: 'bg-slate-900 text-white',
  },
  {
    name: { en: 'Dilshan Fernando', si: 'දිල්ෂාන් ප්‍රනාන්දු' },
    role: { en: 'General Secretary', si: 'ප්‍රධාන ලේකම්' },
    bio: {
      en: "Operations lead coordinating YA's 24 annual programs, partnerships, and member onboarding.",
      si: 'YA හි වාර්ෂික වැඩසටහන් 24, හවුල්කාරිත්වයන් සහ නව සාමාජිකයින් බඳවාගැනීම් සම්බන්ධීකරණය කරයි.',
    },
    initials: 'DF',
    color: 'bg-blue-600 text-white',
  },
  {
    name: { en: 'Amila Jayawardena', si: 'අමිල ජයවර්ධන' },
    role: { en: 'Treasurer', si: 'භාණ්ඩාගාරික' },
    bio: {
      en: 'Chartered accountant ensuring transparent stewardship of charity funds and sponsorships.',
      si: 'පුණ්‍ය අරමුදල් සහ අනුග්‍රාහකත්වයන්ගේ විනිවිදභාවය සහතික කරන වරලත් ගණකාධිකාරීවරයෙකි.',
    },
    initials: 'AJ',
    color: 'bg-emerald-600 text-white',
  },
  {
    name: { en: 'Nadeesha Silva', si: 'නදීෂා සිල්වා' },
    role: { en: 'Director of Community & Sports', si: 'ප්‍රජා සහ ක්‍රීඩා අධ්‍යක්ෂ' },
    bio: {
      en: 'Former national youth athlete organizing sports leagues and rural outreach drives.',
      si: 'ක්‍රීඩා තරඟාවලි සහ ග්‍රාමීය ප්‍රජා සත්කාර වැඩසටහන් සංවිධානය කරන හිටපු ජාතික තරුණ ක්‍රීඩිකාවකි.',
    },
    initials: 'NS',
    color: 'bg-amber-600 text-white',
  },
];

export const TESTIMONIALS = [
  {
    quote: {
      en: 'Joining YA in my first year at university completely changed my network. I found mentors who helped me land my first engineering role and lifelong friends.',
      si: 'විශ්වවිද්‍යාලයේ පළමු වසරේදීම YA හා එක්වීම මගේ සම්බන්ධතා ජාලය සම්පූර්ණයෙන්ම වෙනස් කළා. මගේ පළමු රැකියාව සොයා ගැනීමට උදව් කළ උපදේශකයින් සහ ජීවිත කාලයටම මිතුරන් මට හමුවුණා.',
    },
    author: { en: 'Tharindu Wickramasinghe', si: 'තරිඳු වික්‍රමසිංහ' },
    role: { en: 'Member since 2022', si: '2022 සිට සාමාජික' },
  },
  {
    quote: {
      en: "What sets this association apart is action. We don't just talk about community service—every single month we're out there building, teaching, and supporting.",
      si: 'මේ සංගමය සුවිශේෂී වන්නේ ක්‍රියාවෙන්. අපි ප්‍රජා සේවය ගැන කතා කරනවා පමණක් නොවෙයි—සෑම මසකම අපි එළියට බැස සමාජයට උදව් කරනවා.',
    },
    author: { en: 'Ishara De Silva', si: 'ඉෂාරා ද සිල්වා' },
    role: { en: 'Project Lead, Education Drive', si: 'ව්‍යාපෘති නායිකා, අධ්‍යාපන වැඩසටහන' },
  },
];

export const INTEREST_OPTIONS = {
  en: [
    'Leadership & Mentorship',
    'Community Service & Charity',
    'Sports & Fitness',
    'Tech & Career Networking',
  ],
  si: [
    'නායකත්වය සහ මගපෙන්වීම',
    'ප්‍රජා සේවය සහ පුණ්‍ය කටයුතු',
    'ක්‍රීඩා සහ යෝග්‍යතාවය',
    'තාක්ෂණ සහ වෘත්තීය ජාලකරණය',
  ],
};
