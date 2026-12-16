import portraitOriginal from '../assets/portrait.png';
import portraitCutout from '../assets/portrait-cutout.png';
import heroCreamImg from '../assets/dung-hero-cream.jpg';
import heroCrimsonImg from '../assets/dung-hero-crimson.jpg';
import studioWorkImg from '../assets/dung-studio-work.jpg';
import visionaryFinaleImg from '../assets/dung-visionary-finale.jpg';

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  items: string[];
  accentNote: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  domainTag: string;
  highlights: {
    label: string;
    detail: string;
    stack?: string[];
  }[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  theme: 'crimson' | 'cream' | 'oxblood';
  link?: {
    label: string;
    url: string;
    type: 'live' | 'github';
  };
  techStack: string[];
  summary: string;
  features: string[];
  architectureHighlights: {
    label: string;
    value: string;
  }[];
  mockupType: 'acbt' | 'musicticket' | 'hr';
}

export const PROFILE = {
  fullName: 'LÒ VĂN DŨNG',
  shortName: 'Dũng Lò',
  title: 'Software Developer',
  tagline: 'Fullstack • Hệ thống dữ liệu tập trung • Web doanh nghiệp thực chiến',
  phone: '0898 801 468',
  phoneHref: 'tel:0898801468',
  email: 'dungviet461@gmail.com',
  emailHref: 'mailto:dungviet461@gmail.com',
  githubDisplay: 'github.com/Dung028',
  githubUrl: 'https://github.com/Dung028',
  location: 'Bắc Từ Liêm, Hà Nội',
  avatar: portraitOriginal,
  avatarCutout: portraitCutout,
  heroCream: heroCreamImg,
  heroCrimson: heroCrimsonImg,
  studioWork: studioWorkImg,
  visionaryFinale: visionaryFinaleImg,
  objective:
    'Lập trình viên phần mềm có kinh nghiệm thực tế trong việc xây dựng hệ thống web tập trung hóa dữ liệu (Golang, Node.js, ReactJS, PostgreSQL), phát triển ứng dụng web fullstack (Next.js, Java Spring Boot, Angular) và triển khai website doanh nghiệp vận hành thực tế. Mong muốn vận dụng tư duy logic cùng kinh nghiệm giải quyết bài toán thực tế để xây dựng các sản phẩm phần mềm ổn định, hiệu năng cao, hướng tới mục tiêu trở thành một lập trình viên chuyên nghiệp và toàn diện.',
};

export const OBJECTIVE_PILLARS = [
  {
    index: '01',
    title: 'Hệ thống Dữ liệu Tập trung',
    desc: 'Chuẩn hóa quy trình vận hành phân mảnh thành nền tảng web thống nhất với Golang, Node.js, ReactJS và PostgreSQL.',
    metric: 'Golang • Node.js',
  },
  {
    index: '02',
    title: 'Fullstack Production Thực chiến',
    desc: 'Thiết kế từ API bảo mật Spring Boot / JWT / Redis đến giao diện Next.js, Angular tối ưu SEO và hiệu năng đa thiết bị.',
    metric: 'Next.js • Spring Boot',
  },
  {
    index: '03',
    title: 'Tư duy Nghiệp vụ & Dữ liệu',
    desc: 'Xuất phát điểm trực tiếp xử lý hàng nghìn đơn TMĐT mỗi ngày, thấu hiểu nỗi đau vận hành để viết phần mềm giải quyết đúng gốc rễ.',
    metric: '1,000+ đơn/ngày',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    code: '01 / LANG',
    title: 'Ngôn ngữ lập trình',
    subtitle: 'Nền tảng đa hệ sinh thái hiệu năng cao',
    items: ['Golang', 'Java (Java 21)', 'JavaScript / TypeScript', 'SQL'],
    accentNote: 'Strong typing & concurrency',
  },
  {
    id: 'frontend',
    code: '02 / UI & WEB',
    title: 'Frontend & Fullstack',
    subtitle: 'Giao diện tốc độ cao, chuẩn SEO & Responsive',
    items: ['Next.js', 'ReactJS', 'Angular', 'Tailwind CSS', 'HTML5 / CSS3'],
    accentNote: 'SSR, App Router & SPA',
  },
  {
    id: 'backend',
    code: '03 / CORE API',
    title: 'Backend & API',
    subtitle: 'Kiến trúc RESTful chuẩn xác và bảo mật',
    items: ['Golang', 'Node.js', 'Spring Boot 3.2', 'Spring Security', 'RESTful API', 'JWT'],
    accentNote: 'RBAC, Auth & Micro-modules',
  },
  {
    id: 'database',
    code: '04 / DATA',
    title: 'Database & Caching',
    subtitle: 'Lưu trữ toàn vẹn & tăng tốc truy vấn',
    items: ['PostgreSQL', 'MySQL', 'Redis'],
    accentNote: 'ACID & In-memory caching',
  },
  {
    id: 'devops',
    code: '05 / TOOLING',
    title: 'DevOps & Công cụ',
    subtitle: 'Quy trình đóng gói, kiểm thử & cộng tác',
    items: ['Docker', 'Git / GitHub', 'Postman', 'IntelliJ IDEA', 'VS Code'],
    accentNote: 'Containerization & CI workflow',
  },
  {
    id: 'integrations',
    code: '06 / BIZ & AI',
    title: 'Tích hợp & Khác',
    subtitle: 'Thanh toán trực tuyến, AI & đối soát dữ liệu',
    items: [
      'Cổng thanh toán (VNPay, ZaloPay, MoMo)',
      'Gemini AI API',
      'JUnit (Unit Test)',
      'Xử lý & đối soát dữ liệu Excel',
    ],
    accentNote: 'Payment gateways & AI integration',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'daiviet-dev',
    index: '01',
    role: 'Lập trình viên Hệ thống Nội bộ (Software Developer)',
    company: 'Công ty Đại Việt Food (Ăn cùng Bà Tuyết)',
    period: '05/2026 – Hiện tại',
    current: true,
    domainTag: 'INTERNAL PLATFORM & FULLSTACK',
    highlights: [
      {
        label: 'Xây dựng nền tảng dữ liệu tập trung',
        detail:
          'Sử dụng Golang phát triển hệ thống web nội bộ cho công ty, giúp chuẩn hóa và hệ thống hóa toàn bộ quy trình quản lý, khai thác dữ liệu trên một nền tảng duy nhất.',
        stack: ['Golang', 'System Architecture'],
      },
      {
        label: 'Phát triển công cụ tự động hóa nghiệp vụ',
        detail:
          'Sử dụng Node.js, ReactJS và PostgreSQL xây dựng các module web phục vụ đối soát dữ liệu lặp lại cho các phòng ban Kho, Kế toán và Hành chính Nhân sự (HCNS).',
        stack: ['Node.js', 'ReactJS', 'PostgreSQL'],
      },
      {
        label: 'Phân tích nghiệp vụ & Kiểm thử',
        detail:
          'Tiếp nhận và phân tích yêu cầu trực tiếp từ các phòng ban, thiết kế luồng dữ liệu, lập trình và kiểm thử chức năng trước khi đưa vào vận hành thực tế.',
        stack: ['BA', 'Data Flow', 'QA Testing'],
      },
      {
        label: 'Phát triển Web thương hiệu & Vận hành IT',
        detail:
          'Trực tiếp xây dựng và vận hành website chính thức acbt.vn (Next.js, PostgreSQL); quản lý mã nguồn qua GitHub và hỗ trợ xử lý sự cố kỹ thuật (IT Helpdesk) nội bộ.',
        stack: ['Next.js', 'PostgreSQL', 'GitHub', 'IT Helpdesk'],
      },
    ],
  },
  {
    id: 'daiviet-ops',
    index: '02',
    role: 'Nhân viên Phân tích & Vận hành Dữ liệu Sàn TMĐT',
    company: 'Ăn cùng Bà Tuyết (Công ty Đại Việt Food)',
    period: '01/2026 – 05/2026',
    current: false,
    domainTag: 'E-COMMERCE DATA & OPERATIONS',
    highlights: [
      {
        label: 'Xử lý & đối soát dữ liệu đơn hàng',
        detail:
          'Tổng hợp, làm sạch và đối soát dữ liệu vận hành quy mô hàng nghìn đơn hàng/ngày trên các sàn TMĐT (TikTok Shop, Shopee), đảm bảo tính chính xác xuyên suốt vòng đời đơn hàng.',
        stack: ['TikTok Shop', 'Shopee', '1,000+ Orders/Day'],
      },
      {
        label: 'Tối ưu hóa quy trình',
        detail:
          'Chuẩn hóa các biểu mẫu và công thức Excel phức tạp, rút ngắn thời gian tổng hợp báo cáo và phối hợp với đội vận hành để tối ưu khâu xử lý đơn.',
        stack: ['Excel Automation', 'Data Reconciliation'],
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'acbt',
    index: '01',
    title: 'Website Thương hiệu Ăn Cùng Bà Tuyết',
    subtitle: 'acbt.vn — Official Brand Platform',
    period: '2026',
    role: 'Fullstack Developer',
    theme: 'crimson',
    link: {
      label: 'Truy cập Live: acbt.vn',
      url: 'https://acbt.vn/',
      type: 'live',
    },
    techStack: ['Next.js', 'PostgreSQL', 'Tailwind CSS'],
    summary:
      'Website chính thức phục vụ truyền thông thương hiệu, minh bạch chất lượng sản phẩm và kết nối hệ thống đại lý/nhà phân phối toàn quốc.',
    features: [
      'Phát triển và triển khai website chính thức cho thương hiệu Ăn Cùng Bà Tuyết bằng Next.js và PostgreSQL, tối ưu SEO, tốc độ tải trang và giao diện hiển thị đa thiết bị (Responsive UI/UX).',
      'Xây dựng các phân hệ quản lý và hiển thị danh mục sản phẩm chủ lực, câu chuyện thương hiệu, tin tức báo chí và trang minh bạch quy trình sản xuất – chứng nhận chất lượng (ATVSTP, ISO 22000, bảo hiểm PVI).',
      'Thiết kế luồng tiếp nhận dữ liệu và kết nối trực tuyến lưu trữ trên PostgreSQL dành cho Đại lý / Nhà phân phối, đối tác truyền thông và hỗ trợ khách hàng.',
    ],
    architectureHighlights: [
      { label: 'Chứng nhận minh bạch', value: 'ATVSTP • ISO 22000 • PVI' },
      { label: 'Database Intake', value: 'PostgreSQL Direct Lead Flow' },
      { label: 'Rendering', value: 'Next.js SEO & Core Web Vitals' },
    ],
    mockupType: 'acbt',
  },
  {
    id: 'musicticket',
    index: '02',
    title: 'Hệ thống Quản lý & Đặt vé Sự kiện Âm nhạc',
    subtitle: 'Đồi Chill Tea House — MusicTicket',
    period: '11/2025 – 02/2026',
    role: 'Fullstack Developer',
    theme: 'cream',
    link: {
      label: 'GitHub: Dung028/musicticket',
      url: 'https://github.com/Dung028/musicticket',
      type: 'github',
    },
    techStack: [
      'Java 21',
      'Spring Boot 3.2',
      'MySQL',
      'Redis',
      'Docker',
      'Angular',
      'Tailwind CSS',
    ],
    summary:
      'Nền tảng đặt vé đêm nhạc đa hạng mức tích hợp thanh toán trực tuyến, QR check-in thời gian thực và gợi ý sự kiện cá nhân hóa bằng Gemini AI.',
    features: [
      'Thiết kế RESTful API với Spring Boot 3.2, xác thực/phân quyền bằng Spring Security & JWT; tích hợp Redis caching tối ưu tốc độ đặt vé và đóng gói triển khai bằng Docker.',
      'Xây dựng luồng đặt vé đa hạng mức, sinh mã QR check-in, áp dụng mã giảm giá và tích hợp thanh toán trực tuyến qua VNPay, ZaloPay, MoMo.',
      'Tích hợp gợi ý sự kiện thông minh (Content-based & Collaborative Filtering kết hợp Gemini AI API) và phát triển giao diện quản trị/đặt vé bằng Angular & Tailwind CSS, xuất báo cáo Excel/PDF.',
    ],
    architectureHighlights: [
      { label: 'Cổng thanh toán', value: 'VNPay • ZaloPay • MoMo' },
      { label: 'AI Recommendation', value: 'Hybrid Filtering + Gemini API' },
      { label: 'Performance', value: 'Redis Cache + Dockerized' },
    ],
    mockupType: 'musicticket',
  },
  {
    id: 'hrms',
    index: '03',
    title: 'Hệ thống Quản lý Nhân sự',
    subtitle: 'Enterprise RBAC Backend API',
    period: '07/2025 – 11/2025',
    role: 'Software Developer (Backend)',
    theme: 'oxblood',
    techStack: ['Java Spring Boot', 'MySQL', 'JWT', 'JUnit', 'Postman'],
    summary:
      'Hệ thống REST API quản trị hồ sơ nhân sự chuẩn mực với kiểm soát truy cập theo vai trò chặt chẽ và độ phủ kiểm thử tự động.',
    features: [
      'Xây dựng hệ thống API quản lý hồ sơ và danh sách nhân sự (CRUD) với phân quyền theo vai trò (Admin / User) qua JWT.',
      'Viết Unit Test bằng JUnit đảm bảo logic nghiệp vụ chính xác và kiểm thử toàn bộ endpoint bằng Postman.',
    ],
    architectureHighlights: [
      { label: 'Bảo mật API', value: 'JWT Role-Based (Admin / User)' },
      { label: 'Kiểm thử', value: 'JUnit Unit Test & Postman' },
      { label: 'Lưu trữ', value: 'MySQL Relational Schema' },
    ],
    mockupType: 'hr',
  },
];

export const EDUCATION_DATA = {
  period: '2022 – 2025',
  degree: 'Cử nhân Công nghệ Thông tin',
  school: 'Đại học Tài nguyên và Môi trường Hà Nội',
  gpa: '3.46',
  gpaScale: '4.0',
  certificate: {
    name: 'TOEIC 615',
    year: '2025',
    desc: 'Đọc hiểu tài liệu kỹ thuật tiếng Anh tốt',
  },
  activities: [
    {
      title: 'Đội Sinh viên Tình nguyện Khoa CNTT',
      org: 'Đại học Tài nguyên và Môi trường Hà Nội',
      desc: 'Thành viên tích cực tham gia các hoạt động cộng đồng, hỗ trợ kỹ thuật và gắn kết sinh viên khoa Công nghệ Thông tin.',
    },
    {
      title: 'Làm chủ Quy trình Lập trình AI-Augmented',
      org: 'Gemini, OpenClaw & Modern Dev Tools',
      desc: 'Ứng dụng thành thạo các công cụ AI (Gemini, OpenClaw...) để nghiên cứu kiến trúc mới, debug nhanh và tối ưu hiệu suất lập trình.',
    },
  ],
};

