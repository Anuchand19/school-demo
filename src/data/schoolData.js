// R.J SCHOOL — Institutional Configuration & Content Data Model

export const SCHOOL_CONFIG = {
  name: "R.J",
  shortName: "R.J",
  fullName: "R.J Matriculation Higher Secondary School",
  tagline: "Excellence Through Education",
  subtagline: "An education built around curiosity, character and the confidence to explore what comes next.",
  logo: "/rj-logo.png",
  location: "Coimbatore, Tamil Nadu, India",
  locationBadge: "Coimbatore, Tamil Nadu",
  estYear: "2007",
  cityCountry: "Coimbatore, India",
  locationFull: "Coimbatore, Tamil Nadu, India",
  fullAddress: "15, Villankurichi Road, Vilankurichi, Coimbatore, Tamil Nadu 641035",
  phone: "+91 422 266 8806",
  phoneAlt: "+91 98422 54362",
  email: "rjms_cbe@yahoo.com",
  admissionsEmail: "rjms_cbe@yahoo.com",
  website: "",
  established: "2007",
  board: "Tamil Nadu State Board",
  classesOffered: "Pre-KG to Std XII",
  management: "Private Unaided (Recognised)",
  medium: "English",
  hours: "Monday – Saturday 9:30 AM – 5:00 PM · Sunday Closed",
  isDemoNotice: "R.J School · Excellence Through Education",
  philosophy: "Learning should give students the confidence to ask better questions, explore their interests and contribute meaningfully to the world around them.",
  stats: [
    { value: "2007", label: "ESTABLISHED", sub: "Private, recognised Matriculation school" },
    { value: "Pre-KG–XII", label: "CLASSES", sub: "Pre-Primary to Std XII" },
    { value: "State Board", label: "AFFILIATION", sub: "Tamil Nadu Board of Secondary Education" }
  ]
};

// Re-export as SCHOOL_INFO for backward compatibility
export const SCHOOL_INFO = SCHOOL_CONFIG;

// 5 Institutional Values for About Page
export const INSTITUTIONAL_VALUES = [
  {
    id: "curiosity",
    name: "Curiosity",
    short: "01",
    tagline: "Learning starts with wondering why.",
    description: "Students are encouraged to explore their interests, ask thoughtful questions and see learning as an ongoing adventure of discovery.",
    quote: "Questions are the beginning of all meaningful learning."
  },
  {
    id: "character",
    name: "Character",
    short: "02",
    tagline: "Doing the right thing when nobody is looking.",
    description: "Integrity, kindness and accountability form the foundation of how our students treat one another and interact with the wider world.",
    quote: "Character is built through everyday decisions and habits."
  },
  {
    id: "respect",
    name: "Respect",
    short: "03",
    tagline: "Valuing different perspectives, backgrounds and experiences.",
    description: "We listen generously, communicate with empathy and celebrate the diverse viewpoints and traditions within our school community.",
    quote: "Respect begins with the humility to listen carefully to others."
  },
  {
    id: "courage",
    name: "Courage",
    short: "04",
    tagline: "Trying new things and learning from mistakes.",
    description: "Growth requires stepping into unfamiliar territory, testing new ideas, asking for help, and treating setbacks as necessary steps forward.",
    quote: "The courage to try is where genuine confidence is formed."
  },
  {
    id: "community",
    name: "Community",
    short: "05",
    tagline: "Growing together and supporting one another.",
    description: "A school thrives when students, educators and families collaborate with mutual trust, shared responsibility and genuine care.",
    quote: "We learn best in a community where everyone belongs."
  }
];

// Three Core Pillars for Homepage
export const PILLARS = [
  {
    number: "01",
    title: "CURIOSITY",
    subtitle: "Inquiry without boundaries",
    description: "Questions are the beginning of meaningful learning. Students are encouraged to investigate, experiment and look beyond the obvious.",
    image: "/images/maps/rj-maps-classroom.jpg"
  },
  {
    number: "02",
    title: "CHARACTER",
    subtitle: "Ethical agency & empathy",
    description: "Learning is also about how we treat others, respond to challenges and contribute to the communities around us.",
    image: "/images/maps/rj-maps-sports-day.jpg"
  },
  {
    number: "03",
    title: "CAPABILITY",
    subtitle: "Turning ideas into action",
    description: "Students develop the knowledge, skills and confidence to turn ideas into action across academic disciplines and real-world challenges.",
    image: "/images/maps/rj-maps-stage-event.jpg"
  }
];

// Academics Stages (The 4 V4 Learning Stages)
export const ACADEMIC_DIVISIONS = [
  {
    id: "early-years",
    title: "EARLY YEARS",
    navLabel: "EARLY YEARS",
    subtitle: "Curiosity, Movement & Discovery",
    ageRange: "Ages 3 – 5",
    grades: "Pre-KG – UKG",
    focus: "Play, Language, Early numeracy, Social development, Creative exploration",
    description: "The early years are built around curiosity, movement, conversation and discovery.",
    learningApproach: "Children learn through structured play, storytelling, sensory exploration and hands-on investigation. Educators foster natural curiosity and early language development in warm, welcoming classrooms.",
    coreSubjects: [
      "Early Literacy & Storytelling",
      "Foundational Numeracy & Patterning",
      "Sensory & Nature Exploration",
      "Creative Arts & Music",
      "Social-Emotional Development",
      "Physical Movement & Motor Skills"
    ],
    activities: [
      "Play-based discovery in the school grounds",
      "Sensory water and sand investigation",
      "Collaborative block and model building",
      "Daily circle reflection and expressive arts"
    ],
    environment: "Bright classrooms with child-height materials, dedicated outdoor play spaces, and cozy reading corners.",
    image: "/images/maps/rj-maps-classroom.jpg"
  },
  {
    id: "primary",
    title: "PRIMARY",
    navLabel: "PRIMARY",
    subtitle: "Foundational Mastery & Broad Inquiry",
    ageRange: "Ages 6 – 10",
    grades: "Std I – V",
    focus: "Literacy, Numeracy, Science, Languages, Arts, Physical education",
    description: "Students develop strong foundations while beginning to make connections across different areas of learning.",
    learningApproach: "Curiosity is channeled into structured inquiry. Students build solid mathematical reasoning, reading fluency, scientific inquiry habits, and expressive communication through project work and collaborative investigations.",
    coreSubjects: [
      "English Language & Literature",
      "Tamil Language",
      "Conceptual Mathematics",
      "Inquiry Science & Nature Studies",
      "Social Studies & General Awareness",
      "Visual Arts, Music & Physical Education"
    ],
    activities: [
      "Hands-on science activities",
      "Creative writing and storytelling workshops",
      "Reading and library time",
      "Games and physical education"
    ],
    environment: "Light-filled classrooms with writeable surfaces, class mini-libraries, and immediate access to outdoor green courtyards.",
    image: "/images/maps/rj-maps-playground-aerial.png"
  },
  {
    id: "middle-school",
    title: "MIDDLE SCHOOL",
    navLabel: "MIDDLE SCHOOL",
    subtitle: "Ownership, Research & Problem Solving",
    ageRange: "Ages 11 – 13",
    grades: "Std VI – VIII",
    focus: "Independent learning, Research, Problem solving, Collaboration, Technology, Creative expression",
    description: "Students begin taking greater ownership of their learning and exploring more complex questions.",
    learningApproach: "Subject specialists guide students through laboratory sciences, analytical reading, historical research, and computational thinking, helping young people develop independent work habits and personal voice.",
    coreSubjects: [
      "Integrated Sciences (Physics, Chemistry, Biology)",
      "Algebra, Geometry & Applied Mathematics",
      "English & Tamil Literature",
      "History, Civics & Geography",
      "Computer Science",
      "Arts, Music & Physical Education"
    ],
    activities: [
      "Science and mathematics clubs",
      "Debate and elocution",
      "Music, dance and drama",
      "Athletics and team games"
    ],
    environment: "Science and computer laboratories, design and activity rooms, collaborative study spaces, and quiet reading areas.",
    image: "/images/maps/rj-maps-pavilion-playground.jpg"
  },
  {
    id: "secondary",
    title: "SECONDARY & HIGHER SECONDARY",
    navLabel: "SECONDARY",
    subtitle: "Depth, Independence & Perspective",
    ageRange: "Ages 14 – 18",
    grades: "Std IX – XII",
    focus: "Matriculation & Higher Secondary, Research, Career exploration, Leadership",
    description: "Std IX–X follow the Matriculation curriculum and Std XI–XII the Higher Secondary curriculum of the Tamil Nadu State Board.",
    learningApproach: "Seminars, advanced subject coursework, independent study, and career guidance prepare students for the board examinations and for higher studies.",
    coreSubjects: [
      "Advanced Mathematics & Statistics",
      "Physics, Chemistry, Biology",
      "Computer Science",
      "Commerce, Accountancy & Economics",
      "English & Tamil Literature",
      "Social Science & General Studies"
    ],
    activities: [
      "Student council and leadership roles",
      "Community and environmental activities",
      "Sports and cultural events",
      "Career guidance for higher studies"
    ],
    environment: "Seminar rooms, quiet study areas, science and computer laboratories, and a college and career guidance corner.",
    image: "/images/maps/rj-maps-stage-dance.jpg"
  }
];

// Academic Philosophy / "How We Teach" - 4 Editorial Blocks (ASK, EXPLORE, CREATE, REFLECT)
export const ACADEMIC_PHILOSOPHY_BLOCKS = [
  {
    id: "ask",
    step: "01",
    title: "ASK",
    headline: "Students begin with questions.",
    description: "Every meaningful inquiry begins with curiosity. Students are taught to look beneath the surface, question initial assumptions, and formulate problems clearly before jumping to answers."
  },
  {
    id: "explore",
    step: "02",
    title: "EXPLORE",
    headline: "They investigate ideas through different perspectives.",
    description: "Students gather evidence, test ideas against data, examine multiple viewpoints, and read widely to build deep conceptual understanding across disciplines."
  },
  {
    id: "create",
    step: "03",
    title: "CREATE",
    headline: "They apply knowledge through projects and experiences.",
    description: "Knowledge becomes real when put into practice. Students design prototypes, write papers, create artwork, conduct experiments, and collaborate on shared solutions."
  },
  {
    id: "reflect",
    step: "04",
    title: "REFLECT",
    headline: "They consider what they learned and where it can take them next.",
    description: "Learning is completed through thoughtful reflection. Students assess what worked, analyze setbacks, recognize their growth, and connect their learning to the wider community."
  }
];

// Campus Areas (6 Purpose-Built Zones)
export const CAMPUS_AREAS = [
  {
    id: "classrooms",
    tag: "LEARNING SPACES",
    title: "THE CLASSROOMS",
    description: "Bright, flexible spaces designed for discussion and focused study, with adaptable furniture for both collaborative teamwork and independent study.",
    caption: "Classroom · R.J School",
    image: "/images/maps/rj-maps-classroom.jpg"
  },
  {
    id: "library",
    tag: "KNOWLEDGE HUB",
    title: "THE LIBRARY & STUDY AREAS",
    description: "A quiet heart of the school with a library, reading areas and study zones, where students browse books and read in calm corners.",
    caption: "Library & Study Areas · R.J School",
    image: "/images/maps/rj-maps-classroom.jpg"
  },
  {
    id: "science-tech",
    tag: "CAMPUS ARCHITECTURE",
    title: "MAIN ACADEMIC BUILDING",
    description: "The multi-storey main building, with classrooms, science and computer laboratories, and the school office.",
    caption: "Main Academic Building & Facilities · R.J School",
    image: "/images/maps/rj-maps-building-exterior.jpg"
  },
  {
    id: "arts",
    tag: "CREATIVE & PERFORMING ARTS",
    title: "STAGE & CULTURAL VENUE",
    description: "The school stage for Annual Day, music, dance and drama — where students perform for parents and the school community.",
    caption: "Cultural Performing Stage & Festivities",
    image: "/images/maps/rj-maps-stage-dance.jpg"
  },
  {
    id: "sport",
    tag: "STUDENT LIFE",
    title: "STUDENT RECREATION & COMMUNITY",
    description: "High-quality open spaces and facilities supporting vibrant school life, physical activities, and student camaraderie.",
    caption: "Student Community & School Spirit",
    image: "/images/maps/rj-maps-sports-day.jpg"
  },
  {
    id: "outdoors",
    tag: "CAMPUS GROUNDS",
    title: "ENTRANCE & OUTDOOR SPACES",
    description: "Open courtyards, trees and gardens where students and families are welcomed each morning under our iconic entrance arch.",
    caption: "Campus Entrance & Green Environs",
    image: "/images/maps/rj-maps-entrance-gate.jpg"
  }
];

// Alias for backwards compatibility
export const CAMPUS_TOUR_SECTIONS = CAMPUS_AREAS;

// Student Life Six Core Categories
export const STUDENT_LIFE_DOMAINS = [
  {
    id: "sport",
    title: "SPORT & SCHOOL LIFE",
    label: "Student Spirit & Physical Wellbeing",
    subcategories: "Athletics · Physical Fitness · Team Activities · Sportsmanship",
    description: "Joyful celebrations, physical vitality, and teamwork fostering healthy habits and camaraderie across the school grounds.",
    image: "/images/maps/rj-maps-sports-day.jpg"
  },
  {
    id: "arts",
    title: "PERFORMING ARTS",
    label: "Cultural & Stage Productions",
    subcategories: "Music · Dance · Drama · Annual Day Festivities",
    description: "Dedicated stage performance spaces give students avenues to showcase artistic talent, drama, musical choreography, and stage presence.",
    image: "/images/maps/rj-maps-stage-dance.jpg"
  },
  {
    id: "clubs",
    title: "STUDENT SOCIETIES",
    label: "Academic Recognition & Projects",
    subcategories: "Science · Reading · Debate · Creative Clubs",
    description: "Student societies and academic forums recognising student milestones and intellectual dedication.",
    image: "/images/maps/rj-maps-stage-event.jpg"
  },
  {
    id: "leadership",
    title: "LEADERSHIP & FORUMS",
    label: "Student Voice & Presentations",
    subcategories: "Student Council · Peer Mentoring · Presentations",
    description: "Through collaborative seminars and lecture presentations, students build the poise and clarity to express ideas with confidence.",
    image: "/images/maps/rj-maps-stage-event.jpg"
  },
  {
    id: "community",
    title: "COMMUNITY",
    label: "Faculty Mentorship & Family Partnerships",
    subcategories: "Mentorship · Community Celebrations · Parent Dialogues",
    description: "Engaged mentorship between experienced educators, caring staff, and families supporting every student's learning journey.",
    image: "/images/maps/rj-maps-pavilion-playground.jpg"
  },
  {
    id: "trips",
    title: "CAMPUS TRADITIONS",
    label: "Festivals & Outdoor Gatherings",
    subcategories: "Campus Walkthroughs · Special Assemblies · Celebrations",
    description: "Memorable school traditions, annual assemblies, and gatherings under our welcoming campus arch in Coimbatore.",
    image: "/images/maps/rj-maps-entrance-gate.jpg"
  }
];

// Student Life Institutional Events
export const STUDENT_EVENTS = [
  {
    date: "ANNUAL DAY",
    title: "ANNUAL DAY & STAGE PERFORMANCE",
    category: "Cultural Performance",
    description: "An evening of student music, dance and drama on the main campus stage, performed for parents and the school community.",
    image: "/images/maps/rj-maps-stage-dance.jpg"
  },
  {
    date: "VIJAYADASHAMI",
    title: "PRE-KG ADMISSIONS OPEN",
    category: "Admissions",
    description: "Pre-KG admissions open around Vijayadashami each year — the school's traditional start for its youngest learners.",
    image: "/images/maps/rj-maps-entrance-gate.jpg"
  },
  {
    date: "THROUGH THE YEAR",
    title: "STUDENT TALENT COMPETITIONS",
    category: "Cultural & Academic",
    description: "Talent competitions and cultural contests where students perform and compete before the school community.",
    image: "/images/maps/rj-maps-stage-event.jpg"
  },
  {
    date: "2026 – 27",
    title: "TWENTY YEARS OF R.J",
    category: "School Milestone",
    description: "Founded in 2007, R.J marked its 20th year in 2026 — two decades of schooling in Vilankurichi, Coimbatore.",
    image: "/images/maps/rj-maps-building-exterior.jpg"
  }
];

// Admissions 4-Step Roadmap
export const ADMISSIONS_4_STEPS = [
  {
    step: "01",
    title: "ENQUIRE",
    description: "Reach out to learn more about the school and ask any initial questions."
  },
  {
    step: "02",
    title: "VISIT",
    description: "Tour the campus, see classrooms in action, and speak with our educators about your child's learning journey."
  },
  {
    step: "03",
    title: "APPLY",
    description: "Complete the online application form and submit supporting academic records and documentation."
  },
  {
    step: "04",
    title: "JOIN",
    description: "Receive an admissions decision, attend family orientation, and prepare for your child's first day at school."
  }
];

// Admissions Required Documents Checklist
export const REQUIRED_DOCUMENTS_LIST = [
  "Copy of Student's Official Birth Certificate or Passport",
  "Academic Transcripts or Progress Reports from the previous two years",
  "Completed Teacher Recommendation or Evaluation Form",
  "Medical and Immunization History summary signed by a physician",
  "Recent passport-sized photographs of student and parents / guardians"
];

// Admissions Demo FAQs
export const ADMISSIONS_FAQS = [
  {
    q: "What ages do you accept?",
    a: "We welcome students from Pre-KG through Std XII: Early Years (Pre-KG–UKG), Primary (Std I–V), Middle School (Std VI–VIII), and Secondary & Higher Secondary (Std IX–XII)."
  },
  {
    q: "Can we visit the campus before applying?",
    a: "Yes, we encourage campus tours so families can see the school in person, observe classrooms in session, and meet our teachers."
  },
  {
    q: "What does the admissions process look like?",
    a: "It includes an initial inquiry, campus visit, application submission and a friendly interaction to understand your child's learning style."
  },
  {
    q: "When should we apply?",
    a: "Pre-KG admissions open around Vijayadashami each year. For other classes, please contact the school office on 0422 266 8806 or write to rjms_cbe@yahoo.com to check seat availability."
  }
];

// School Community & Faculty Leadership
// School leadership: verified names only — founder (memorial plaque + the
// school's own admissions reel), principal (UDISE+ records), secretary
// (Chrysalis news report). No correspondent or vice-principal name was found.
// Photos: only the founder has a real image (taken from the school's own
// admissions reel); the others use monogram tiles until real photos are supplied.
export const SCHOOL_LEADERSHIP = [
  {
    name: "R. Jayalakshmi",
    role: "Founder",
    initials: "RJ",
    image: "/images/leadership/rj-founder-jayalakshmi.jpg",
    bio: "Founded R.J Matriculation Higher Secondary School in Vilankurichi in 2007."
  },
  {
    name: "Nirmala N",
    role: "Principal",
    initials: "NN",
    image: null,
    bio: "Heads the school, guiding learning and daily life from Pre-KG to Std XII."
  },
  {
    name: "R. Anilkumar",
    role: "School Secretary",
    initials: "RA",
    image: null,
    bio: "School Secretary, supporting the administration and everyday running of the school."
  }
];

export const LEADERSHIP_TEAM = [
  {
    name: "Our Teaching Faculty",
    role: "Teachers & Mentors, Pre-KG to Std XII",
    degrees: "Experienced Educators & Subject Specialists",
    quote: "Our goal is to nurture thoughtful, capable young people who are ready to make a positive contribution to the world.",
    bio: "The faculty at R.J bring together experienced educators committed to academic depth, character formation, and patient mentorship.",
    image: "/images/maps/rj-maps-pavilion-playground.jpg"
  },
  {
    name: "Secondary & Higher Secondary Teachers",
    role: "Std IX – XII Faculty",
    degrees: "Subject Specialists",
    quote: "Older students thrive when treated with intellectual respect and given real ownership of their learning.",
    bio: "Guiding students through the Matriculation and Higher Secondary curriculum, board examination preparation, and higher studies.",
    image: "/images/maps/rj-maps-classroom.jpg"
  },
  {
    name: "Primary & Early Years Teachers",
    role: "Pre-KG – Std V Faculty",
    degrees: "Early Childhood Specialists",
    quote: "Foundations matter. When young children feel secure and curious, their ability to learn expands exponentially.",
    bio: "Fostering literacy, inquiry, and project work across the foundational years.",
    image: "/images/maps/rj-maps-stage-event.jpg"
  },
  {
    name: "Student Life & Wellbeing",
    role: "Co-Curricular & Student Support",
    degrees: "Mentorship & Pastoral Care",
    quote: "Character is forged not in theory, but in how we play, collaborate, and support one another each day.",
    bio: "Supporting student spirit, cultural celebrations, sports, and community activities.",
    image: "/images/maps/rj-maps-sports-day.jpg"
  }
];

// Editorial News / Campus Dispatches
export const EDITORIAL_NEWS = [
  {
    id: "news-1",
    featured: true,
    date: "ANNUAL DAY",
    category: "CULTURAL CELEBRATION",
    title: "Annual Stage Performance Lights Up R.J Campus",
    summary: "Students across grades captivated parents and faculty with an evening of music, dance, and dramatic expression on the illuminated main stage.",
    image: "/images/maps/rj-maps-stage-dance.jpg"
  },
  {
    id: "news-2",
    featured: false,
    date: "ACADEMICS",
    category: "PRESENTATIONS",
    title: "Classroom Learning & Seminar Presentations",
    summary: "Inside our classrooms, where learners engage in lively dialogue, presentations, and collaborative academic discovery.",
    image: "/images/maps/rj-maps-classroom.jpg"
  },
  {
    id: "news-3",
    featured: false,
    date: "STUDENT HONOURS",
    category: "RECOGNITION",
    title: "Academic Recognition & Book Awards Assembly",
    summary: "Faculty and leadership recognize student dedication, scholarly achievements, and reading milestones during the term honours ceremony.",
    image: "/images/maps/rj-maps-stage-event.jpg"
  }
];

// Student Life Tabs on Homepage
export const STUDENT_LIFE_TABS = [
  {
    id: "sport",
    title: "COMMUNITY",
    label: "School Spirit, Friendship & Celebrations",
    image: "/images/maps/rj-maps-sports-day.jpg",
    description: "Students celebrating milestones, building lasting camaraderie, and thriving in an encouraging school environment."
  },
  {
    id: "art",
    title: "STAGE & ARTS",
    label: "Cultural Celebrations & Stage Productions",
    image: "/images/maps/rj-maps-stage-dance.jpg",
    description: "Spectacular stage performances, musical dramas, and festive celebrations under illuminated concert lighting."
  },
  {
    id: "clubs",
    title: "LEARNING SESSIONS",
    label: "Lectures, Seminars & Presentations",
    image: "/images/maps/rj-maps-classroom.jpg",
    description: "Interactive learning and collaborative academic seminars in our classrooms."
  },
  {
    id: "leadership",
    title: "ACHIEVEMENT",
    label: "Merit Recognition & Academic Honors",
    image: "/images/maps/rj-maps-stage-event.jpg",
    description: "Formal book prizes, academic honors, and teacher mentorship recognizing hard work and excellence."
  },
  {
    id: "community",
    title: "FESTIVALS",
    label: "Festivals & Evening Events",
    image: "/images/maps/rj-maps-entrance-gate.jpg",
    description: "Festive gatherings and celebrations on campus."
  }
];

// Campus Asymmetric Grid for Homepage
export const CAMPUS_ASYMMETRIC_GRID = [
  {
    label: "LEARNING STUDIOS",
    size: "large",
    image: "/images/maps/rj-maps-classroom.jpg",
    caption: "Academic classrooms supporting interactive presentations and collaborative inquiry."
  },
  {
    label: "MAIN BUILDING",
    size: "small",
    image: "/images/maps/rj-maps-building-exterior.jpg",
    caption: "Multi-storey campus building housing smart learning facilities and administration."
  },
  {
    label: "COURTYARD & GATE",
    size: "small",
    image: "/images/maps/rj-maps-entrance-gate.jpg",
    caption: "Historic entrance gates and paved courtyards greeting students every morning."
  },
  {
    label: "CAMPUS ENTRANCE",
    size: "large",
    image: "/images/maps/rj-maps-entrance-gate.jpg",
    caption: "Iconic entrance archway with lush hedges and evergreen trees in Coimbatore."
  }
];

// DEDICATED SPORTS PROGRAM DATA
export const SPORTS_PROGRAM_DATA = {
  hero: {
    heading: "PLAY. PERFORM. EXCEL.",
    subheading: "Discover a culture of discipline, teamwork, confidence and sporting excellence.",
    tagline: "SPORTS AT R.J",
    image: "/images/sports/sports-hero.jpg"
  },
  introduction: {
    badge: "ATHLETIC PHILOSOPHY",
    heading: "MORE THAN A GAME",
    narrative: "At R.J, sport is an indispensable cornerstone of character formation. We believe physical education instills values that last a lifetime—teaching students how to lead under pressure, support teammates in moments of difficulty, and pursue mastery with humility.",
    image: "/images/sports/sports-intro.jpg",
    values: [
      { name: "Discipline", desc: "Consistency in training, respect for rules, and personal accountability." },
      { name: "Teamwork", desc: "Collaborative trust that places the group's success above personal glory." },
      { name: "Confidence", desc: "Self-assurance forged through rigorous preparation and overcoming challenges." },
      { name: "Leadership", desc: "Inspiring peers by example both on the pitch and in campus life." },
      { name: "Physical Fitness", desc: "Lifelong health, endurance, agility, and balanced physical wellbeing." },
      { name: "Competitive Spirit", desc: "Playing with passion, dignity, resilience, and gracious sportsmanship." }
    ]
  }
};

// 8 Official Sports Categories
export const SPORTS_CATEGORIES = [
  {
    id: "football",
    name: "Football",
    tagline: "Vision, Precision & Pitch Awareness",
    description: "Teamwork, stamina and ball skills on the school playground, coached by our physical education teachers.",
    image: "/images/sports/football.jpg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "cricket",
    name: "Cricket",
    tagline: "Tradition, Technique & Strategic Prowess",
    description: "Batting, bowling and fielding skills, practised on the school ground with classmates and friends.",
    image: "/images/sports/cricket.jpg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "basketball",
    name: "Basketball",
    tagline: "Agility, Speed & Transition Play",
    description: "Shooting, passing and teamwork on the school basketball court, for boys and girls.",
    image: "/images/sports/basketball.jpg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "volleyball",
    name: "Volleyball",
    tagline: "Coordination, Spiking & Defensive Grit",
    description: "Serving, spiking and court play, building coordination and teamwork across age groups.",
    image: "/images/sports/volleyball.jpg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "badminton",
    name: "Badminton",
    tagline: "Reflexes, Precision & Footwork Speed",
    description: "Reflexes, footwork and stroke play in the school's indoor sports area.",
    image: "/images/sports/badminton.jpg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "table-tennis",
    name: "Table Tennis",
    tagline: "Focus, Spin Dynamics & Rapid Reaction",
    description: "Spin, hand-eye coordination and rally play in the school's indoor sports area.",
    image: "/images/sports/table-tennis.jpg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "athletics",
    name: "Athletics",
    tagline: "Pace, Power & Competitive Endurance",
    description: "Sprints, middle-distance running, jumps and relays on the school playground.",
    image: "/images/sports/athletics.jpg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "games",
    name: "Games & Fitness",
    tagline: "Movement, Fitness & Play",
    description: "Daily games, fitness and physical education on the school playground, building healthy habits for life.",
    image: "/images/sports/athletics.jpg",
    season: "Through the year",
    grades: "Pre-KG–XII",
    teams: "School teams"
  }
];

// Sports Achievements Statistics
export const SPORTS_ACHIEVEMENTS = [
  {
    value: "2007",
    number: 2007,
    suffix: "",
    label: "ESTABLISHED",
    description: "A private, recognised Matriculation school in Vilankurichi, Coimbatore, now in its 20th year."
  },
  {
    value: "70",
    number: 70,
    suffix: "",
    label: "CLASSROOMS",
    description: "Classrooms on campus, from Pre-KG to Std XII, as reported in UDISE+ 2025–26."
  },
  {
    value: "12",
    number: 12,
    suffix: "",
    label: "HIGHEST CLASS",
    description: "Std XII — classes run from Pre-Primary to Std XII under the Tamil Nadu State Board."
  },
  {
    value: "20",
    number: 20,
    suffix: "",
    label: "YEARS OF R.J",
    description: "Two decades of schooling in Coimbatore — the school marked its 20th year in 2026."
  }
];

// 6 Sporting Facilities
export const SPORTS_FACILITIES = [
  {
    id: "football-ground",
    title: "Football Ground",
    category: "Open Ground",
    specs: "Outdoor Ground",
    description: "The school playground, used for football, athletics and daily games and physical education.",
    image: "/images/sports/facility-football.jpg",
    badge: "OPEN GROUND"
  },
  {
    id: "basketball-court",
    title: "Basketball Court",
    category: "Outdoor & Indoor Courts",
    specs: "Outdoor & Indoor Courts",
    description: "The school basketball court, used for practice, physical education and inter-class games.",
    image: "/images/sports/facility-basketball.jpg",
    badge: "OUTDOOR COURT"
  },
  {
    id: "cricket-ground",
    title: "Cricket Ground",
    category: "Open Ground",
    specs: "Outdoor Ground",
    description: "Space on the school ground for cricket practice and friendly matches.",
    image: "/images/sports/facility-cricket.jpg",
    badge: "OPEN GROUND"
  },
  {
    id: "indoor-sports-hall",
    title: "Indoor Sports Pavilion",
    category: "Indoor Complex",
    specs: "Indoor Area",
    description: "The covered indoor sports area on campus, used for badminton, table tennis and indoor games.",
    image: "/images/sports/facility-indoor-hall.jpg",
    badge: "INDOOR AREA"
  },
  {
    id: "athletics-track",
    title: "Athletics Ground",
    category: "Track & Field",
    specs: "Outdoor Ground",
    description: "Running and athletics on the school playground, used for sports days and daily physical education.",
    image: "/images/sports/facility-track.jpg",
    badge: "OPEN GROUND"
  },
  {
    id: "playground",
    title: "Playground & Assembly Ground",
    category: "Outdoor Ground",
    specs: "Outdoor Ground",
    description: "The open playground and assembly ground at the heart of the campus, used for assemblies, games and school gatherings.",
    image: "/images/sports/facility-football.jpg",
    badge: "OUTDOOR GROUND"
  }
];

