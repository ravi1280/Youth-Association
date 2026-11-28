export const INITIAL_TRANSACTIONS = [
  {
    id: 'TXN-1042',
    date: '2026-11-26',
    title: {
      en: 'Annual Summit Sponsorship — TechCorp',
      si: 'වාර්ෂික සමුළු අනුග්‍රාහකත්වය — TechCorp',
    },
    category: { en: 'Sponsorship', si: 'අනුග්‍රාහකත්වය' },
    type: 'income',
    amount: 75000,
    status: 'Completed',
  },
  {
    id: 'TXN-1041',
    date: '2026-11-24',
    title: {
      en: 'Auditorium Advance Payment',
      si: 'ශ්‍රවණාගාර අත්තිකාරම් ගෙවීම',
    },
    category: { en: 'Events', si: 'ඉසව්' },
    type: 'expense',
    amount: 25000,
    status: 'Completed',
  },
  {
    id: 'TXN-1040',
    date: '2026-11-20',
    title: {
      en: 'November Member Subscriptions (18 Members)',
      si: 'නොවැම්බර් සාමාජික ගාස්තු (සාමාජිකයින් 18)',
    },
    category: { en: 'Member Dues', si: 'සාමාජික ගාස්තු' },
    type: 'income',
    amount: 18000,
    status: 'Completed',
  },
  {
    id: 'TXN-1039',
    date: '2026-11-16',
    title: {
      en: 'Sports Cup Jerseys & Equipment',
      si: 'ක්‍රීඩා කුසලාන ජර්සි සහ උපකරණ',
    },
    category: { en: 'Sports', si: 'ක්‍රීඩා' },
    type: 'expense',
    amount: 16200,
    status: 'Completed',
  },
  {
    id: 'TXN-1038',
    date: '2026-11-10',
    title: {
      en: 'Community Book Drive Cash Donations',
      si: 'පොත් බෙදාදීමේ වැඩසටහන් මුදල් පරිත්‍යාග',
    },
    category: { en: 'Donations', si: 'පරිත්‍යාග' },
    type: 'income',
    amount: 32500,
    status: 'Completed',
  },
];

export const INITIAL_MEMBER_DUES = [
  {
    id: 'MEM-01',
    name: { en: 'Kasun Perera', si: 'කසුන් පෙරේරා' },
    role: { en: 'President', si: 'සභාපති' },
    month: 'Nov 2026',
    amount: 1000,
    paid: true,
  },
  {
    id: 'MEM-02',
    name: { en: 'Dilshan Fernando', si: 'දිල්ෂාන් ප්‍රනාන්දු' },
    role: { en: 'General Secretary', si: 'ප්‍රධාන ලේකම්' },
    month: 'Nov 2026',
    amount: 1000,
    paid: true,
  },
  {
    id: 'MEM-03',
    name: { en: 'Tharindu Wickramasinghe', si: 'තරිඳු වික්‍රමසිංහ' },
    role: { en: 'Member', si: 'සාමාජික' },
    month: 'Nov 2026',
    amount: 1000,
    paid: false,
  },
  {
    id: 'MEM-04',
    name: { en: 'Ishara De Silva', si: 'ඉෂාරා ද සිල්වා' },
    role: { en: 'Project Lead', si: 'ව්‍යාපෘති නායිකා' },
    month: 'Nov 2026',
    amount: 1000,
    paid: true,
  },
  {
    id: 'MEM-05',
    name: { en: 'Kavinda Rajapaksa', si: 'කවිඳු රාජපක්ෂ' },
    role: { en: 'Member', si: 'සාමාජික' },
    month: 'Nov 2026',
    amount: 1000,
    paid: false,
  },
  {
    id: 'MEM-06',
    name: { en: 'Nadeesha Silva', si: 'නදීෂා සිල්වා' },
    role: { en: 'Director of Sports', si: 'ක්‍රීඩා අධ්‍යක්ෂ' },
    month: 'Nov 2026',
    amount: 1000,
    paid: false,
  },
];

export const PROJECT_BUDGETS = [
  {
    id: 'BDG-1',
    project: {
      en: 'Annual Youth Leadership Summit',
      si: 'වාර්ෂික තරුණ නායකත්ව සමුළුව',
    },
    allocated: 150000,
    spent: 62000,
  },
  {
    id: 'BDG-2',
    project: {
      en: 'YA Champions Sports & Unity Cup',
      si: 'YA ශූරයන්ගේ ක්‍රීඩා කුසලානය',
    },
    allocated: 90000,
    spent: 41200,
  },
  {
    id: 'BDG-3',
    project: {
      en: 'Winter Blood & Book Drive',
      si: 'ප්‍රජා ලේ දන්දීම සහ පොත් බෙදාදීම',
    },
    allocated: 80000,
    spent: 18500,
  },
  {
    id: 'BDG-4',
    project: {
      en: 'Tech & Startup Career Bootcamp',
      si: 'තාක්ෂණ සහ වෘත්තීය පුහුණු කඳවුර',
    },
    allocated: 60000,
    spent: 12000,
  },
];

export const INITIAL_EXPENSE_REQUESTS = [
  {
    id: 'REQ-21',
    requester: { en: 'Dilshan Fernando', si: 'දිල්ෂාන් ප්‍රනාන්දු' },
    item: {
      en: 'Printing Summit Badges & Banners',
      si: 'සමුළු හැඳුනුම්පත් සහ බැනර් මුද්‍රණය',
    },
    amount: 14500,
    date: '2026-11-27',
    status: 'pending',
  },
  {
    id: 'REQ-22',
    requester: { en: 'Nadeesha Silva', si: 'නදීෂා සිල්වා' },
    item: {
      en: 'First-Aid Kit & Refreshments for Sports Cup',
      si: 'ක්‍රීඩා උළෙල සඳහා ප්‍රථමාධාර සහ සංග්‍රහ',
    },
    amount: 9800,
    date: '2026-11-28',
    status: 'pending',
  },
  {
    id: 'REQ-23',
    requester: { en: 'Ishara De Silva', si: 'ඉෂාරා ද සිල්වා' },
    item: {
      en: 'Stationery Packs for Rural School Drive',
      si: 'ග්‍රාමීය පාසල් සඳහා ලිපිද්‍රව්‍ය කට්ටල',
    },
    amount: 22000,
    date: '2026-11-28',
    status: 'pending',
  },
];

