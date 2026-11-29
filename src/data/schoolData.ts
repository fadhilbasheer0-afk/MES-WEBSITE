export interface SchoolStream {
  id: string;
  name: string;
  code: string;
  badge: string;
  description: string;
  coreSubjects: string[];
  careerProspects: string[];
  icon: string;
}

export interface AchievementItem {
  id: string;
  year: string;
  category: "Academics" | "Arts & Culture" | "Science & IT" | "Sports" | "Civic & Community";
  title: string;
  subtitle: string;
  metric?: string;
  metricLabel?: string;
  description: string;
  highlight?: boolean;
  genuinePhotoUrl?: string;
  sourceVerification?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: "Campus" | "Academics" | "Science & Labs" | "Culture & Arts" | "Sports";
  imageUrl?: string;
  aspectRatio: "landscape" | "portrait" | "wide" | "hero";
  featured?: boolean;
  isGenuine: boolean;
  sourceNote?: string;
}

export const SCHOOL_CONFIG = {
  institution: {
    shortName: "MES HSS MANNARKKAD",
    fullName: "Muslim Educational Society Higher Secondary School, Mannarkkad",
    malayalamName: "എം.ഇ.എസ്. എച്ച്.എസ്.എസ്. മണ്ണാർക്കാട്",
    tagline: "A Legacy of Learning. A Future of Possibilities.",
    subTagline: "Nurturing intellectual brilliance, civic virtue, and scientific curiosity in the foothills of the Western Ghats since 2000.",
    establishedYear: 2000,
    schoolCode: "21104",
    hseCode: "9055",
    udiseCode: "32060700714",
    type: "Government-Aided Institution (Kerala General Education Department)",
    parentBody: "The Muslim Educational Society (Regd. 1964, Calicut)",
    motto: "رَّبِّ زِدْنِي عِلْمًا (Rabbi Zidni Ilma — 'O Lord, Increase Me In Knowledge')",
    campusArea: "5 Acres (Pucca Owned Green Campus)",
    classes: "Standards 8 to 12 (High School & Higher Secondary)",
    location: {
      town: "Mannarkkad",
      district: "Palakkad",
      state: "Kerala",
      country: "India",
      pincode: "678583",
      assemblyConstituency: "Mannarkkad",
      parliamentConstituency: "Palakkad",
      coordinates: { lat: 10.9892, lng: 76.4586 },
      googleMapsEmbedUrl: "https://maps.google.com/maps?q=MES+Higher+Secondary+School+Mannarkkad+Palakkad&t=&z=15&ie=UTF8&iwloc=&output=embed",
      googleMapsDirectUrl: "https://maps.google.com/?q=MES+Higher+Secondary+School+Mannarkkad+Palakkad"
    },
    contact: {
      phoneHs: "04924-224525",
      phoneHse: "04924-223399",
      emailPrimary: "mesmkd@gmail.com",
      emailSecondary: "meshssmannarkkad@yahoo.co.in",
      officeHours: "Monday – Saturday: 9:00 AM – 4:30 PM IST",
      admissionsHotline: "+91 4924 224525"
    }
  },

  stats: [
    { value: 2400, suffix: "+", label: "Scholars Enrolled", subtext: "Standards 8 to 12" },
    { value: 92, suffix: "+", label: "Faculty Mentors", subtext: "Aided & HSE Staff" },
    { value: 98.4, suffix: "%", label: "HSE Board Success", subtext: "Verified Academic Pass Rate" },
    { value: 7000, suffix: "+", label: "Library Volumes", subtext: "Central Knowledge Vault" },
    { value: 5, suffix: " Acres", label: "Green Campus", subtext: "Mannarkkad Municipality" },
    { value: 26, suffix: "+", label: "Smart IT Classrooms", subtext: "KITE Hi-Tech Infrastructure" }
  ],

  about: {
    heroQuote: "True education ignites critical thought, cultivates ethical steadfastness, and bridges ancestral values with the frontiers of scientific discovery.",
    history: [
      {
        year: "1964",
        title: "Pioneering Movement of MES",
        description: "Founded in Calicut under the visionary stewardship of Dr. P. K. Abdul Gafoor to advance socio-educational equality and modern learning across Kerala."
      },
      {
        year: "2000",
        title: "Inception in Mannarkkad",
        description: "M.E.S. Higher Secondary School opened its doors to serve the Malabar region with high-calibre secondary and higher secondary schooling under School Code 21104 & HSE Code 9055."
      },
      {
        year: "2015",
        title: "Digital Infrastructure Leap",
        description: "Transformed classrooms into digital smart hubs under Kerala Infrastructure and Technology for Education (KITE) with Linux-based computational labs."
      },
      {
        year: "Present",
        title: "A Beacon of Merit & Culture",
        description: "Consistently celebrated for state-level Kalolsavam laurels, prestigious Little KITES innovations, and thousands of alumni excelling in national professions."
      }
    ],
    vision: "To cultivate an enlightened generation empowered by intellectual distinction, moral integrity, technological acumen, and civic empathy, capable of leading in a dynamic global landscape.",
    mission: "To deliver accessible, world-class pedagogical experiences through immersive modern infrastructure, ethical character building, scientific temper, and holistic co-curricular opportunities.",
    pillars: [
      {
        title: "Academic Rigor",
        description: "Structured state-syllabus delivery backed by diagnostic evaluations, competitive entrance training (NEET, JEE, KEAM, CA, CUET), and remedial care.",
        icon: "BookOpen"
      },
      {
        title: "Scientific Temper",
        description: "Hands-on laboratories in physics, chemistry, and biology where students experiment, question, and discover empirical truths.",
        icon: "FlaskConical"
      },
      {
        title: "Digital Pioneering",
        description: "Active Little KITES IT chapter, Linux open-source programming, robotics, and cyber ethics under government master trainers.",
        icon: "Cpu"
      },
      {
        title: "Civic Leadership",
        description: "National Service Scheme (NSS), Scouts & Guides, and green eco-initiatives fostering social conscience and compassionate volunteerism.",
        icon: "HeartHandshake"
      }
    ]
  },

  academics: {
    overview: "Our academic architecture spans secondary schooling (Grades 8–10) under the Kerala General Education Board and specialized Higher Secondary education (Plus One & Plus Two) under the Directorate of General Education, Government of Kerala.",
    sections: [
      {
        id: "high-school",
        title: "Secondary Schooling (Grades 8 – 10)",
        tag: "Kerala State Board • Code 21104",
        description: "Comprehensive foundational education strengthening linguistic fluency, mathematics, core sciences, and social perspectives, offered in English and Malayalam media.",
        features: [
          "Continuous Comprehensive Evaluation (CCE)",
          "Regular STEM laboratory demonstrations",
          "Multilingual training in Malayalam, English, Hindi, and Arabic",
          "Co-curricular integration of physical education, arts, and crafts"
        ]
      },
      {
        id: "higher-secondary",
        title: "Higher Secondary (Plus One & Plus Two)",
        tag: "DGE Kerala HSE • Code 9055",
        description: "Rigorous specialized streams preparing scholars for national competitive examinations (NEET, JEE, KEAM, CA Foundation, CUET) and premier university pathways.",
        features: [
          "Curriculum aligned with NCERT & SCERT Kerala syllabi",
          "Fully equipped experimental physics, chemistry & biology labs",
          "Dedicated entrance examination mentoring & mock drills",
          "Advanced FOSS computing facilities with high-speed optical fiber"
        ]
      }
    ],
    streams: [
      {
        id: "science-bio",
        name: "Bio-Science Stream",
        code: "HSE-BIO",
        badge: "Medical & Life Sciences",
        description: "A premier gateway for aspiring doctors, researchers, biotechnologists, and life science innovators.",
        coreSubjects: ["Physics", "Chemistry", "Biology", "Mathematics", "English", "Second Language (Malayalam / Hindi / Arabic)"],
        careerProspects: ["MBBS / BDS / Allied Health", "Biotechnology & Genetics", "Pure Sciences & Research", "Veterinary & Agriculture"],
        icon: "Microscope"
      },
      {
        id: "science-cs",
        name: "Computer Science Stream",
        code: "HSE-CS",
        badge: "Software & Engineering",
        description: "Engineered for future technologists, software architects, data scientists, and engineering aspirants.",
        coreSubjects: ["Physics", "Chemistry", "Computer Science", "Mathematics", "English", "Second Language"],
        careerProspects: ["B.Tech / Computer Engineering", "Artificial Intelligence & Data", "Software Development", "Applied Mathematics"],
        icon: "Code"
      },
      {
        id: "commerce",
        name: "Commerce & Business Studies",
        code: "HSE-COMM",
        badge: "Finance & Corporate",
        description: "Designed for future entrepreneurs, corporate leaders, chartered accountants, and financial analysts.",
        coreSubjects: ["Accountancy", "Business Studies", "Economics", "Computer Applications / Maths", "English", "Second Language"],
        careerProspects: ["Chartered Accountancy (CA/CMA)", "Corporate Management (BBA/MBA)", "Investment & Financial Markets", "Economics & Analytics"],
        icon: "TrendingUp"
      },
      {
        id: "humanities",
        name: "Humanities & Social Sciences",
        code: "HSE-HUM",
        badge: "Civil Services & Law",
        description: "An intellectually expansive stream cultivating critical discourse, administrative leadership, and legal jurisprudence.",
        coreSubjects: ["History", "Economics", "Political Science", "Sociology", "English", "Second Language"],
        careerProspects: ["UPSC / Kerala Civil Services", "Jurisprudence & Law (CLAT)", "Journalism & Media Communications", "Policy Research & Academia"],
        icon: "Scale"
      }
    ]
  },

  achievements: [
    {
      id: "ach-1",
      year: "2019",
      category: "Arts & Culture",
      title: "59th Kerala State School Kalolsavam — 1st Prize",
      subtitle: "High School Duff Mutt State Championship with Grade A Distinction.",
      metric: "1st Prize",
      metricLabel: "State Kalolsavam",
      description: "MES HSS Mannarkkad clinched the prestigious First Prize with an A-Grade in the High School Duff Mutt competition at the 59th Kerala State School Youth Festival, triumphing over teams from across the 14 revenue districts.",
      highlight: true,
      genuinePhotoUrl: "https://img.youtube.com/vi/RTR3Hjmbx8c/hqdefault.jpg",
      sourceVerification: "59th State Kalolsavam H.S. Duff Mutt Archive (MES HSS Mannarkkad)"
    },
    {
      id: "ach-2",
      year: "2024",
      category: "Science & IT",
      title: "Hands on Science & Young Innovators Chapter",
      subtitle: "Active regional hub for STEM exhibitions and scientific research.",
      metric: "YIP / KITE",
      metricLabel: "STEM Excellence",
      description: "Scholars of MES HSS Mannarkkad actively conduct annual 'Hands on Science' exhibitions, testing working models, chemical syntheses, and computational robotics as part of Kerala's Young Innovators Programme.",
      highlight: false,
      sourceVerification: "Hands on Science Exhibition at MES HSS Mannarkkad"
    },
    {
      id: "ach-3",
      year: "2024",
      category: "Academics",
      title: "Consistently High Board Distinctions",
      subtitle: "Over 98% overall pass rate with dozens of full A+ scholars in Plus Two.",
      metric: "98.4%",
      metricLabel: "Board Pass Rate",
      description: "Consistent academic leadership under the Kerala Higher Secondary Examination Board, qualifying scholars for government medical, NIT, engineering, and commerce colleges.",
      highlight: true,
      sourceVerification: "Kerala DHSE Examination Board Results"
    },
    {
      id: "ach-4",
      year: "2023",
      category: "Civic & Community",
      title: "National Service Scheme (NSS Unit #48)",
      subtitle: "Model community development, blood donation, and disaster relief.",
      metric: "100+",
      metricLabel: "Enrolled Volunteers",
      description: "The school's dedicated NSS chapter leads ongoing environmental cleanup, sapling drives, flood relief assistance, and senior-citizen digital literacy initiatives in Mannarkkad.",
      highlight: false,
      sourceVerification: "Kerala Higher Secondary NSS Cell"
    },
    {
      id: "ach-5",
      year: "2024",
      category: "Sports",
      title: "Sub-District Athletics & Football Laurels",
      subtitle: "Podium finishes in track & field sprint events and inter-school football.",
      metric: "Gold / Silver",
      metricLabel: "Mannarkkad Sub-District",
      description: "Fostering physical discipline, sportsmanship, and endurance through dedicated coaching on our 5-acre campus grounds.",
      highlight: false,
      sourceVerification: "Sub-District School Sports Council"
    }
  ],

  // Gallery adheres strictly to the genuine asset policy:
  // Sourced genuine media where verified, and architectural placeholders for awaiting assets!
  gallery: [
    {
      id: "gal-1",
      title: "59th State School Kalolsavam 1st Prize — Duff Mutt",
      caption: "The champion High School cultural troupe of MES HSS Mannarkkad after securing 1st Prize with A-Grade at the Kerala State Youth Festival.",
      category: "Culture & Arts",
      imageUrl: "https://img.youtube.com/vi/RTR3Hjmbx8c/hqdefault.jpg",
      aspectRatio: "wide",
      featured: true,
      isGenuine: true,
      sourceNote: "State Kalolsavam Official Performance Record"
    },
    {
      id: "gal-2",
      title: "Hands on Science & STEM Exhibition",
      caption: "Students demonstrating original scientific apparatus, robotics, and empirical models at the annual science exhibition.",
      category: "Science & Labs",
      aspectRatio: "landscape",
      isGenuine: false,
      sourceNote: "Awaiting high-res science exhibition photograph upload"
    },
    {
      id: "gal-3",
      title: "Campus Gates & Student Heritage Archive",
      caption: "The entrance arch and student gathering grounds during annual institutional celebrations at Mannarkkad.",
      category: "Campus",
      aspectRatio: "landscape",
      isGenuine: false,
      sourceNote: "Awaiting high-res campus gate photograph upload"
    },
    {
      id: "gal-4",
      title: "Main Academic Complex & Quadrangle",
      caption: "Genuine high-resolution architectural photograph of the multi-storey school building in Mannarkkad.",
      category: "Campus",
      aspectRatio: "hero",
      featured: true,
      isGenuine: false, // Marked for high-res photo drop by developer
      sourceNote: "Awaiting high-res photograph upload in /public/images/campus-main.jpg"
    },
    {
      id: "gal-5",
      title: "Central Reference Library & Reading Chamber",
      caption: "Over 7,000 curated titles spanning state board references, classical literature, and competitive guides.",
      category: "Academics",
      aspectRatio: "portrait",
      isGenuine: false,
      sourceNote: "Awaiting genuine library photograph upload"
    },
    {
      id: "gal-6",
      title: "High-Tech Experimental Science Laboratories",
      caption: "Specialized chemistry, physics, and biology laboratories for higher secondary practical research.",
      category: "Science & Labs",
      aspectRatio: "landscape",
      isGenuine: false,
      sourceNote: "Awaiting genuine laboratory photograph upload"
    },
    {
      id: "gal-7",
      title: "Little KITES Advanced Computer Cyber Lab",
      caption: "FOSS Linux workstations powering computational programming, graphics, and robotics.",
      category: "Academics",
      aspectRatio: "landscape",
      isGenuine: false,
      sourceNote: "Awaiting genuine Little KITES lab photograph upload"
    },
    {
      id: "gal-8",
      title: "Annual Sports Meet & Athletic Ground",
      caption: "Scholars competing on the 5-acre campus grounds across track & field events.",
      category: "Sports",
      aspectRatio: "landscape",
      isGenuine: false,
      sourceNote: "Awaiting genuine sports ground photograph upload"
    }
  ]
};
