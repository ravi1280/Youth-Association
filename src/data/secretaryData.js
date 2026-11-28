export const INITIAL_MEETINGS = [
  {
    id: 'MTG-01',
    title: {
      en: 'December Executive Committee Meeting',
      si: 'දෙසැම්බර් විධායක කමිටු රැස්වීම',
    },
    date: '2026-12-05',
    time: '6:30 PM',
    venue: { en: 'YA Boardroom, Colombo 07', si: 'YA රැස්වීම් ශාලාව, කොළඹ 07' },
    agenda: {
      en: 'Finalize Youth Leadership Summit speakers, catering, and volunteer rosters.',
      si: 'තරුණ නායකත්ව සමුළුවේ කථිකයන්, සංග්‍රහ සහ ස්වේච්ඡා කණ්ඩායම් තීරණය කිරීම.',
    },
    minutesFiled: false,
  },
  {
    id: 'MTG-02',
    title: {
      en: 'Annual General Meeting (AGM) Prep Briefing',
      si: 'වාර්ෂික මහා සභා රැස්වීමේ පෙර සූදානම් හමුව',
    },
    date: '2026-12-19',
    time: '5:00 PM',
    venue: { en: 'Online (Zoom)', si: 'මාර්ගගතව (Zoom)' },
    agenda: {
      en: 'Review annual report draft, audited accounts, and constitutional updates.',
      si: 'වාර්ෂික වාර්තාව, විගණන ගිණුම් සහ ව්‍යවස්ථා සංශෝධන සමාලෝචනය කිරීම.',
    },
    minutesFiled: false,
  },
  {
    id: 'MTG-03',
    title: {
      en: 'November General Committee Review',
      si: 'නොවැම්බර් මහා කමිටු සමාලෝචනය',
    },
    date: '2026-11-15',
    time: '6:00 PM',
    venue: { en: 'YA Community Center', si: 'YA ප්‍රජා මධ්‍යස්ථානය' },
    agenda: {
      en: 'Reviewed Coastal Clean-Up impact report and Q4 charity budget.',
      si: 'වෙරළ පිරිසිදු කිරීමේ වාර්තාව සහ සිව්වන කාර්තුවේ අයවැය සමාලෝචනය.',
    },
    minutesFiled: true,
  },
];

export const MEMBER_DIRECTORY = [
  {
    id: 'YA-001',
    name: { en: 'Kasun Perera', si: 'කසුන් පෙරේරා' },
    role: { en: 'President', si: 'සභාපති' },
    email: 'kasun.p@youth-association.org',
    phone: '+94 77 210 3400',
    status: 'Active',
  },
  {
    id: 'YA-002',
    name: { en: 'Dilshan Fernando', si: 'දිල්ෂාන් ප්‍රනාන්දු' },
    role: { en: 'General Secretary', si: 'ප්‍රධාන ලේකම්' },
    email: 'dilshan.f@youth-association.org',
    phone: '+94 77 315 8820',
    status: 'Active',
  },
  {
    id: 'YA-003',
    name: { en: 'Amila Jayawardena', si: 'අමිල ජයවර්ධන' },
    role: { en: 'Treasurer', si: 'භාණ්ඩාගාරික' },
    email: 'amila.j@youth-association.org',
    phone: '+94 71 450 9120',
    status: 'Active',
  },
  {
    id: 'YA-004',
    name: { en: 'Nadeesha Silva', si: 'නදීෂා සිල්වා' },
    role: { en: 'Director of Community & Sports', si: 'ප්‍රජා සහ ක්‍රීඩා අධ්‍යක්ෂ' },
    email: 'nadeesha.s@youth-association.org',
    phone: '+94 76 890 1122',
    status: 'Active',
  },
  {
    id: 'YA-005',
    name: { en: 'Tharindu Wickramasinghe', si: 'තරිඳු වික්‍රමසිංහ' },
    role: { en: 'Tech & Mentorship Lead', si: 'තාක්ෂණ සහ මගපෙන්වීම් නායක' },
    email: 'tharindu.w@example.com',
    phone: '+94 77 554 3311',
    status: 'Active',
  },
  {
    id: 'YA-006',
    name: { en: 'Ishara De Silva', si: 'ඉෂාරා ද සිල්වා' },
    role: { en: 'Education Drive Lead', si: 'අධ්‍යාපන ව්‍යාපෘති නායිකා' },
    email: 'ishara.d@example.com',
    phone: '+94 71 667 4400',
    status: 'Active',
  },
];

export const INITIAL_CIRCULARS = [
  {
    id: 'CIR-401',
    date: '2026-11-27',
    recipient: { en: 'All Active Members', si: 'සියලුම සක්‍රීය සාමාජිකයින්' },
    subject: {
      en: 'Official Notice: Youth Leadership Summit Volunteer Call',
      si: 'නිල නිවේදනය: තරුණ නායකත්ව සමුළු ස්වේච්ඡා කැඳවීම',
    },
    status: 'dispatched',
  },
  {
    id: 'CIR-402',
    date: '2026-11-22',
    recipient: { en: 'CR&FC Sports Management', si: 'CR&FC ක්‍රීඩා කළමනාකරණය' },
    subject: {
      en: 'Ground Reservation Confirmation — Dec 21 Sports Cup',
      si: 'ක්‍රීඩාංගණ වෙන් කිරීමේ තහවුරු කිරීම — දෙසැම්බර් 21',
    },
    status: 'dispatched',
  },
  {
    id: 'CIR-403',
    date: '2026-11-28',
    recipient: { en: 'National Blood Transfusion Service', si: 'ජාතික රුධිර පාරවිලයන සේවය' },
    subject: {
      en: 'Partnership Letter: January 10 Blood Donation Camp',
      si: 'හවුල්කාරිත්ව ලිපිය: ජනවාරි 10 ලේ දන්දීමේ කඳවුර',
    },
    status: 'draft',
  },
];

