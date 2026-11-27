// ══════════════════════════════════════════════════════════
//  data.js — RLE Group member data
//
//  Each member now has a `pages` array.  Every page becomes
//  one physical sheet in the dossier (flipped like a book).
//
//  pages[0] is always the COVER (name + role + photo).
//  pages[1..n] are the interior sections from the Details file.
//
//  page shape:
//  {
//    label : string,          // tab / page-turn label
//    title : string,          // section heading printed on page
//    body  : string,          // paragraph text (pre-line)
//    list  : string[] | null, // bullet items (optional)
//  }
// ══════════════════════════════════════════════════════════

const MEMBERS = [

  // ── 01 · Jasmine Aeon I. Alfelor ─────────────────────────
  {
    id:        'mb-01',
    caseNum:   'CASE #RLE-001',
    name:      'Jasmine Aeon I. Alfelor',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Art & Crafts', 'Photography', 'Business (Aeon Buds)', 'Farming', 'Mountain Climbing', 'Social Media'],
    links: [
      { label: '📷 Instagram (Personal)', url: 'https://www.instagram.com/jaso.soja_' },
      { label: '🌸 Instagram (Aeon Buds)', url: 'https://www.instagram.com/aeonbuds' },
    ],
    mainPhoto: 'assets/members/01/main.jpg',
    gallery:   [
      'assets/members/01/photo1.jpg',
      'assets/members/01/photo2.jpg',
      'assets/members/01/photo3.jpg',
      'assets/members/01/photo4.jpg',
      'assets/members/01/photo5.jpg',
      'assets/members/01/photo6.jpg',
      'assets/members/01/photo7.jpg',
    ],
    bgGrad:  ['#3a2535', '#5e3a56'],
    initial: 'JA',
    pos: { top: '4%', left: '5%' },
    rot: -4,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'Born and raised in Tigaon, Camarines Sur. Eldest daughter in the family. Free spirit, nature lover, and artist at heart. I love everything in between — the outdoors, the people, and the moments that make life vivid.',
        list:  null,
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'To feel. I am a free-spirited individual who is not afraid to explore, error, and pursue opportunities beyond my imagination — and I want it to stay that way. I want to travel as much as I can while balancing my academics. However, I pray that I remain grounded, humble, and aware of my limitations. I understand that freedom comes with responsibility, and that growth requires mistakes. My goal is to become independent without losing my values and to succeed without forgetting where I started.',
        list:  null,
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  '"Treat others how you want to be treated" — with equality and equity. Rich or poor, sick or healthy, kind or difficult, everyone deserves equal and fair care and respect. As a future nurse, I want to give my best without discrimination and remember that "every individual passerby has their own life just as vivid and complex as yours." — Brent Faiyaz (originally coined by John Koenig)',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'I use gadgets and technology every single day. They have my trust and reliance. Technology makes my life easier, keeps me in the loop with what\'s happening around the world, and — most importantly — helps me retain little pieces of life through photography.',
        list:  ['Academic works', 'Business Management', 'Communication', 'Music and Instrument', 'Home Appliances'],
      },
      {
        label: 'Hobbies & Talents',
        title: 'Hobbies & Talents',
        body:  'I love sunshine, open spaces, and pretty much anything that brings me closer to nature. I\'m also big on art — I appreciate it in all its forms. I run my own business, Aeon Buds — Faux Flowers, which has been going strong since late February this year. Photography and Social Media tie all these interests together: my way of freezing moments I can always look back on.',
        list:  ['Farming — getting my hands dirty', 'Conquering mountains and camping', 'Exploring rivers, falls, and sea', 'Tactile and analog crafting', 'Collecting (Stickers, Photographs, Drawings, Tattoos)', 'Photography & Social Media'],
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'Technology is pretty much my go-to when it comes to school. From working on assignments and keeping my files in check to submitting requirements, these apps make the student grind a little easier. More than just making things convenient, they\'ve taught me how to work smarter, manage my responsibilities, and make the most out of the resources I have.',
        list:  ['Google Classroom', 'Google Docs', 'Google Drive', 'Microsoft Word', 'Gmail', 'CamScanner'],
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'I want to build a career in nursing without putting the rest of my dreams on hold. I aspire to become a competent and compassionate nurse. I also want to become more tech-savvy, especially when it comes to digital note-taking and properly organizing files. Outside studies, I want to explore digital marketing, content creation, and product photography to help grow Aeon Buds. Someday, I also dream of building more businesses, working side by side, and learning how to use technology to manage and grow our ventures.\n\nBeyond my career and businesses, I dream of traveling, conquering the Swiss Alps by 2030, backpacking, experiencing van life, learning how to surf, and eventually living somewhere close to the islands. More than achieving personal success, I want to support my family and share the blessings that come along the way.',
        list:  null,
      },
    ],
  },

  // ── 02 · Mark Jonas Aballa Bañaga ────────────────────────
  {
    id:        'mb-02',
    caseNum:   'CASE #RLE-002',
    name:      'Mark Jonas A. Bañaga',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Basketball', 'Badminton', 'Billiards', 'Cooking', 'Music & Instruments', 'Singing'],
    links:     [],
    mainPhoto: 'assets/members/02/main.jpg',
    gallery:   [
      'assets/members/02/photo1.jpg',
      'assets/members/02/photo2.jpg',
      'assets/members/02/photo3.jpg',
      'assets/members/02/photo4.jpg',
      'assets/members/02/photo5.jpg',
      'assets/members/02/photo6.jpg',
      'assets/members/02/photo7.jpg',
    ],
    bgGrad:  ['#1a3540', '#25556a'],
    initial: 'MJ',
    pos: { top: '3%', left: '28%' },
    rot: 3,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'From Nabua, Camarines Sur. In my own perspective, I am a really kind, caring, and friendly person. I spend most of my time exploring and learning about almost everything. I believe that valuing all the daily experiences and lessons that we encounter will shape our genuine personality that will help us build the future we have always wanted.',
        list:  ['Playing basketball, badminton, and billiards', 'Watching documentaries and movies', 'Listening to pop and classical music', 'Spending time with my loved ones', 'Eating', 'Using social media'],
      },
      {
        label: 'Talents',
        title: 'Talents',
        body:  'I enjoy cooking and trying out new dishes. As a part of the CSPC Marching Band, I love playing musical instruments and performing in parades, exhibitions, and concerts. Singing is also one of my talents sometimes. These are some of my talents, and I know that I find love in doing these things.',
        list:  null,
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'Every student has goals and dreams they want to achieve in life. As a student, I have personal, academic, and future goals that motivate me to work hard and become a better person. I know that achieving my dreams will not always be easy, but I believe that with determination, patience, and hard work, I can make them come true.\n\nMy personal goal is to become a responsible, confident, and independent person. My academic goal is to finish my studies and earn honors. For my future, I dream of having a successful career and a better life — to find a good job, support my family, and achieve financial stability.',
        list:  null,
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  'My healthcare philosophy is to provide equal care, kindness, respect, and understanding to every person. I believe that healthcare is not only about treating illnesses but also about helping people feel safe, comfortable, and supported. Every patient deserves proper care regardless of their age, background, or condition.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'Technology plays an important role in my daily life. I use it to communicate with my family, friends, and classmates through social media and messaging applications. It also helps me with my studies by allowing me to search for information, watch educational videos, and complete my assignments. Technology makes my life easier and helps me save time. However, I also understand the importance of using it responsibly and wisely.',
        list:  null,
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'My learning journey as a student is full of experiences, challenges, and lessons. Throughout my studies, I participate in different school activities, complete assignments, and work on various projects. These experiences help me improve my knowledge, skills, and confidence. I also use technology to organize my files, research information, and complete my school requirements. Every activity and project teaches me something valuable.',
        list:  null,
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'Professional development is important because it helps me prepare for my future career. As a student, my goal is to gain more knowledge, improve my skills, and become a responsible and dedicated professional. I want to develop good communication skills, teamwork, patience, confidence, and problem-solving abilities. Since I am interested in pursuing the healthcare field, I also want to improve my ability to care for patients with kindness, compassion, and respect.',
        list:  null,
      },
    ],
  },

  // ── 03 · Ynajasiah M. Bermal ─────────────────────────────
  {
    id:        'mb-03',
    caseNum:   'CASE #RLE-003',
    name:      'Ynajasiah M. Bermal',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Guitar & Singing', 'Digital Designing', 'Crafts & Events', 'Volunteering (Red Cross)', 'Photography', 'Cooking'],
    links:     [],
    mainPhoto: 'assets/members/03/main.jpg',
    gallery:   [
      'assets/members/03/photo1.jpg',
      'assets/members/03/photo2.jpg',
      'assets/members/03/photo3.jpg',
      'assets/members/03/photo4.jpg',
      'assets/members/03/photo5.jpg',
      'assets/members/03/photo6.jpg',
      'assets/members/03/photo7.jpg',
    ],
    bgGrad:  ['#1f3a20', '#305a32'],
    initial: 'YB',
    pos: { top: '5%', left: '52%' },
    rot: -2,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'From Zone 5, Agos, Polangui, Albay. Born in Polangui, I am the eldest child in our family. I grew up in Cavite, but eventually my family moved back to Bicol. I consider myself a jack of all trades, master of none — I have different hobbies and interests I enjoy exploring. I may not excel in just one particular thing, but I believe each hobby and experience contributes to who I am today.\n\nProverbs 3:5–6 — "Trust in the Lord with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths."',
        list:  ['Singing and playing the guitar', 'Making crafts and handmade creations', 'Digital designing and event designing', 'Planting and gardening', 'Taking care of different animals on our farm', 'Cooking and selling homemade products', 'Photography', 'Swimming and surfing', 'Volunteering — Red Cross and community activities'],
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'I have many goals and dreams I want to achieve. I know that not everything may happen exactly as I imagine, and I understand that some dreams may take longer or lead me in a different direction. However, I believe that what matters most is having the courage to pursue them, making the most of every opportunity, and appreciating the lessons along the way.',
        list:  ['Become an independent, confident, and brave woman', 'Give myself time to explore and discover new things', 'Try new experiences and continuously develop different skills', 'Enjoy life to the fullest and appreciate little things', 'Give back to my loved ones', 'Serve, help, and extend kindness to people in need'],
      },
      {
        label: 'Academic Goals',
        title: 'Academic Goals',
        body:  'My main academic goal is to finish my Bachelor of Science in Nursing degree, obtain my desired professional licenses, and hopefully pursue medical school if circumstances allow. I know that this journey will not always be easy, but I want to become someone who is not only academically prepared but also competent and compassionate.',
        list:  ['Improve confidence in clinical situations', 'Develop a strong sense of empathy while remaining professional', 'Enhance nursing skills for safe, proper, quality care', 'Improve academically — understand, not just memorize', 'Gain more knowledge and practical experience'],
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  'I believe that healthcare is more than just treating illnesses, giving medications, or performing nursing procedures. It is about understanding people, showing compassion, respecting their differences, and making them feel valued and cared for. For me, every person deserves proper and quality healthcare regardless of their background, financial situation, or circumstances.\n\nI aspire to become a nurse who is not only knowledgeable and skilled but also compassionate, approachable, patient, and understanding — someone patients feel comfortable with and who listens without judgment.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'Technology plays an important role in my daily life, especially as a college student taking up Nursing. I use different devices and applications depending on my needs.',
        list:  ['Smartphone — communication, browsing, photos, reminders', 'Tablet — e-books, lecture notes, organizing files', 'Laptop — research, documents, assignments, online classes', 'Printer — reviewers, modules, handouts, creative materials', 'Canva, CapCut, Pinterest (Creative)', 'Spotify, YouTube, TikTok, Netflix (Entertainment)'],
      },
      {
        label: 'Hobbies & Talents',
        title: 'Hobbies & Talents',
        body:  'I enjoy different activities that allow me to explore, express myself, and appreciate the things I love. Technology also helps me explore — through YouTube and Pinterest I learn new techniques for guitar, cooking, crafts, and designing. Canva helps with digital designs; CapCut for videos. Among all my interests, volunteering holds a special place in my heart. It is one of my advocacies and a way of showing compassion, kindness, and service to others.',
        list:  ['Watching movies and series', 'Playing guitar and singing', 'Visiting beaches and swimming', 'Making crafts and handmade decorations', 'Digital designing and event design', 'Planting and caring for farm animals', 'Cooking and selling homemade products', 'Photography', 'Volunteering and community activities'],
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'Being a nursing student has taught me that becoming a healthcare professional requires more than just academic knowledge and clinical skills. There are moments when I feel overwhelmed, tired, and unsure of myself, but these experiences have helped me become more patient, responsible, resourceful, and adaptable.',
        list:  ['Maternal and Newborn Care — delivery assistance & newborn assessment', 'Group and Classroom Activities — discussions, reporting, teamwork', 'Research Activities — reviewing literature, analyzing data', 'Return Demonstrations — practicing nursing procedures and confidence'],
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'As someone who has always been curious and enjoys exploring my potential, I believe my nursing journey is an opportunity to grow not only as a student but as a person. I want to become more confident in handling different situations, improve my clinical skills, and continue my passion for volunteering.\n\nI may still be uncertain about where my future will lead me — whether in nursing, medicine, community service, or emergency response — but I want to prepare myself for every opportunity that comes my way.',
        list:  ['Clinical Skills and Competence', 'Critical Thinking and Decision-Making', 'Communication Skills', 'Empathy and Emotional Intelligence', 'Time Management and Organization', 'Leadership and Teamwork'],
      },
    ],
  },

  // ── 04 · Shri Maryji B. Embestro ─────────────────────────
  {
    id:        'mb-04',
    caseNum:   'CASE #RLE-004',
    name:      'Shri Maryji B. Embestro',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Leadership (SK Official)', 'Makeup & Beauty', 'Dancing', 'Choreography', 'Travel', 'Directing'],
    links:     [],
    mainPhoto: 'assets/members/04/main.jpg',
    gallery:   [
      'assets/members/04/photo1.jpg',
      'assets/members/04/photo2.jpg',
      'assets/members/04/photo3.jpg',
      'assets/members/04/photo4.jpg',
      'assets/members/04/photo5.jpg',
      'assets/members/04/photo6.jpg',
      'assets/members/04/photo7.jpg',
    ],
    bgGrad:  ['#3a1a20', '#5a2832'],
    initial: 'SE',
    pos: { top: '3%', left: '76%' },
    rot: 4,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'Known as "Shi" or "Bhabha." From Nabua, Camarines Sur. As the eldest daughter, I strive to be a good role model for my siblings while working toward becoming a compassionate healthcare professional. My family and loved ones inspire me to dream big.\n\nMy hobbies — watching K-Dramas, makeup, dancing, and traveling in nature — bring me peace and joy. I was drawn to nursing by my grandmother\'s example, and this portfolio reflects my journey, growth, and aspirations.\n\n"Everything happens for a reason."',
        list:  ['Watching K-drama', 'Choreography', 'Dancing', 'Directing', 'Traveling'],
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'My goals are to live a happy, meaningful life, heal from my past, and grow into a confident woman who makes my family proud. Academically, I am determined to finish my nursing degree on time, earn Latin honors, and pass the board exam to become a Registered Nurse.\n\nProfessionally, I dream of specializing in Obstetrics and Gynecology, working abroad to gain experience and serve more people, and building a stable life while making a difference in healthcare.',
        list:  null,
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  'I believe every person deserves dignity, respect, and compassionate care, and that accessible, quality healthcare is essential for all. Guided by my core values of compassion, integrity, respect, empathy, and lifelong learning, I strive to treat everyone with kindness and understanding.\n\nInspired by my experience caring for my grandmother, I hold close to the belief that healthcare means holistic care — not just curing illness. Knowledge combined with genuine love and service brings true healing. My goal is to always serve with empathy, excellence, and care.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'I use my phone and iPad to stay connected with family, friends, teachers, and classmates. Technology also supports my studies — through Google Classroom, Google Meet, and Docs I have easy access to educational material. AI helps me understand lessons better and improve my work. Used responsibly, these digital tools make my daily life more connected, organized, and productive.',
        list:  ['Messenger', 'Instagram', 'Facebook', 'Google Classroom', 'Google Meet', 'Google Docs'],
      },
      {
        label: 'Hobbies & Skills',
        title: 'Hobbies & Skills',
        body:  'I have developed strong leadership skills through years of service — leading school tasks, serving as an officer in a local community organization, and now as an SK official in our barangay. I gained experiences that taught me teamwork, listening, and dedicated service. Technology also supports my interests through Bilibili, YouTube, and social media — I learn makeup, dance, travel inspiration, and craft-making, while connecting with like-minded people.',
        list:  ['Leadership', 'Makeup', 'Dancing', 'Travel', 'Crafts'],
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'Technology is essential to my learning journey as a nursing student. Google Classroom, Docs, and Drive help me manage schoolwork and collaborate efficiently. Word supports my reports and care plans, Gmail keeps communication open, and CamScanner digitizes documents easily. These tools keep my studies organized, accessible, and productive.',
        list:  ['Google Classroom', 'Google Docs', 'Google Drive', 'Microsoft Word', 'Gmail', 'CamScanner'],
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'As a student nurse, I have gained valuable insights during my hospital duties that confirmed my passion for this profession and my desire to specialize in caring for women, mothers, and children. My goal is to become a licensed nurse specializing in Obstetrics and Gynecology, with hopes of working abroad someday to grow professionally and support both my family and underserved communities. I am committed to strengthening my clinical, communication, and technical skills, as well as developing important personal qualities. Being a nurse is a lifelong journey and my purpose is to make a meaningful difference in people\'s lives.',
        list:  null,
      },
    ],
  },

  // ── 05 · Jasmine Rose V. Hertez ──────────────────────────
  {
    id:        'mb-05',
    caseNum:   'CASE #RLE-005',
    name:      'Jasmine Rose V. Hertez',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Writing', 'Painting', 'Online Gaming', 'Biking', 'Music Appreciation', 'Nature Appreciation'],
    links:     [],
    mainPhoto: 'assets/members/05/main.jpg',
    gallery:   [
      'assets/members/05/photo1.jpg',
      'assets/members/05/photo2.jpg',
      'assets/members/05/photo3.jpg',
      'assets/members/05/photo4.jpg',
      'assets/members/05/photo5.jpg',
      'assets/members/05/photo6.jpg',
      'assets/members/05/photo7.jpg',
    ],
    bgGrad:  ['#352518', '#503a24'],
    initial: 'JH',
    pos: { top: '36%', left: '12%' },
    rot: -5,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'From Sto. Niño, Bula, Camarines Sur. I am the eldest daughter in our family, and I would describe myself as an introvert who appreciates peace and quiet. I may be reserved around unfamiliar people, but I can be quite talkative and expressive when I\'m with people I feel comfortable around.\n\nI value understanding different perspectives and believe that everyone has something meaningful to share. I enjoy having time for myself, exploring my interests, and finding simple ways to express my thoughts and creativity. I love nature and appreciate the beauty of simple things — especially peaceful surroundings and scenic views.',
        list:  ['Listening to different genres of music', 'Writing to organize my thoughts and express myself', 'Painting simple scenery and exploring artistic ideas', 'Appreciating nature, scenic views, and peaceful surroundings', 'Playing online games during my free time', 'Going biking with friends', 'Appreciating different shades and aesthetics of purple'],
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'Being in nursing school has given me a clearer picture of the kind of person and healthcare professional I hope to become.',
        list:  ['Become more confident in communicating and expressing my thoughts', 'Improve my focus, discipline, and time management', 'Become more independent and responsible when handling challenges', 'Maintain a balance between academic responsibilities and personal well-being', 'Maintain satisfactory academic performance throughout nursing education', 'Strengthen my understanding of nursing concepts and healthcare principles', 'Aspire to specialize in Medical-Surgical Nursing'],
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  'I believe that quality healthcare begins with understanding the needs of each patient and treating them with kindness and respect. For me, nursing is not only about providing treatment but also about making patients feel heard, understood, and valued. I believe that every individual deserves equal attention and compassionate care, regardless of their circumstances.\n\nI also recognize the importance of teamwork, as good communication and cooperation among healthcare professionals contribute to better patient care. I value continuous learning because I know that providing proper care requires both knowledge and experience.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'Technology has become part of my everyday routine, helping me manage academic tasks, communicate with others, and enjoy my free time.',
        list:  ['Google Classroom (GClass)', 'Google Meet (GMeet)', 'Google Forms (GForms)', 'Google Docs (GDocs)', 'Wayground', 'Canva', 'AI tools', 'Messenger, Facebook, Instagram', 'TikTok, Shopee (leisure)'],
      },
      {
        label: 'Hobbies & Talents',
        title: 'Hobbies & Talents',
        body:  'Outside my academic responsibilities, I enjoy different activities that allow me to relax, have fun, and express my creativity. Writing and painting are two ways I express my creativity. Writing helps me organize my thoughts and communicate ideas, while painting allows me to express myself visually. Technology gives me more ways to explore and enjoy my interests — finding writing ideas, discovering painting references, and learning different creative techniques.',
        list:  ['Writing', 'Painting', 'Appreciating Nature', 'Playing Online Games', 'Biking with Friends', 'Listening to Music'],
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'My experience as a nursing student has been a combination of challenging lessons, memorable activities, and opportunities to learn new things. Through classroom discussions, laboratory activities, and hands-on experiences, I have gained a better understanding of what nursing truly involves.',
        list:  ['Health assessment and vital signs taking', 'Nursing return demonstrations', 'Maternal and newborn care activities', 'Drug studies and dosage calculations', 'Microbiology and parasitology activities', 'Research projects and class presentations', 'Group assignments and classroom discussions'],
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'I understand that becoming a nurse is a continuous process of learning, practice, and self-improvement. I am particularly interested in Medical-Surgical Nursing because it provides opportunities to care for patients experiencing different medical and surgical conditions.\n\nMy long-term goal is to become a registered nurse who is knowledgeable, competent, and compassionate — and to explore opportunities for further studies and professional growth.',
        list:  ['Clinical Competence', 'Critical Thinking', 'Communication Skills', 'Time Management', 'Teamwork and Collaboration', 'Adaptability', 'Continuous Learning'],
      },
    ],
  },

  // ── 06 · Ivy Jane V. Lequiron ────────────────────────────
  {
    id:        'mb-06',
    caseNum:   'CASE #RLE-006',
    name:      'Ivy Jane V. Lequiron',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Travel & Exploration', 'Motorcycle Riding', 'Cooking', 'Reading (Romance)', 'Communication', 'Adaptability'],
    links:     [],
    mainPhoto: 'assets/members/06/main.jpg',
    gallery:   [
      'assets/members/06/photo1.jpg',
      'assets/members/06/photo2.jpg',
      'assets/members/06/photo3.jpg',
      'assets/members/06/photo4.jpg',
      'assets/members/06/photo5.jpg',
      'assets/members/06/photo6.jpg',
    ],
    bgGrad:  ['#28183a', '#40255a'],
    initial: 'IL',
    pos: { top: '34%', left: '38%' },
    rot: 2,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'From San Pedro, San Pascual, Masbate. I am someone who loves travelling, meeting new people, and discovering different cultures and perspectives. I enjoy learning new things, especially through experiences, as I believe that every encounter and opportunity has something valuable to teach us. I also love looking at life from a positive perspective and appreciating the little things that make every experience meaningful.',
        list:  ['Reading books, especially romance stories', 'Watching romantic comedy movies', 'Travelling and discovering beautiful places', 'Visiting different cafés', 'Riding motorcycles and going on spontaneous trips', 'Cooking and trying different recipes', 'Meeting new people and making meaningful connections', 'Exploring different cultures and learning about other people\'s experiences'],
      },
      {
        label: 'Student Goals',
        title: 'Student Goals / Healthcare Philosophy',
        body:  'I believe that healthcare is more than just treating illnesses and providing medical assistance. It is also about giving comfort, support, and hope to people who need it. For me, every patient is unique and has different needs, experiences, and struggles. That is why healthcare should not only focus on a person\'s physical condition but also consider their emotional, mental, social, and spiritual well-being.\n\nFor me, being able to accompany and comfort someone during their most vulnerable moments is one of the privileges of becoming a nurse.',
        list:  null,
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  'I believe that healthcare is more than just providing treatment and assistance to people who are sick. It is also about becoming a source of support, comfort, and hope. Every person is unique, and each individual has different needs, experiences, and struggles. That is why I believe healthcare should always consider the person as a whole rather than focusing only on their illness or physical condition.\n\nI believe that being able to accompany, comfort, and help someone when they need it most is a privilege that comes with the nursing profession.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'Information Technology has become an important part of my everyday life. I use it in different ways, especially for communication, education, and accomplishing daily activities. It allows me to stay connected with people, access information, and make things more convenient. For me, Information Technology is more than just a tool we use every day — it has become an important part of how we communicate, learn, connect with others, and experience the world around us.',
        list:  ['Communication — keeping in touch with family despite the distance', 'Education — searching for information, studying lessons', 'Academic Activities — completing school requirements, online classes', 'Information and Learning — exploring different topics online', 'Daily Activities — making everyday tasks easier and faster'],
      },
      {
        label: 'Hobbies & Talents',
        title: 'Hobbies & Talents',
        body:  'I consider myself someone who enjoys communicating and connecting with other people. Technology makes it easier for me to enjoy my hobbies and discover new things. I also use technology as a way to take a break and recharge whenever I feel stressed or overwhelmed with my academic responsibilities.',
        list:  ['Travelling and exploring unfamiliar places', 'Riding motorcycles and going on road trips', 'Visiting different places and cafés', 'Watching romantic comedy movies', 'Listening to music', 'Reading books', 'Cooking different kinds of food'],
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'As a nursing student, I have experienced different learning activities that helped me understand more about the profession I have chosen. Throughout my studies, I have worked on various assignments, infographics, research tasks, and other academic requirements that allowed me to gain new knowledge and develop my skills.',
        list:  ['Academic Activities — completing assignments and written activities', 'Infographics and Creative Tasks', 'Research Activities — gathering reliable information', 'Technology-Assisted Learning', 'Personal Development — time management and responsibility'],
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'As a nursing student, I understand that becoming a good nurse requires continuous learning, patience, and dedication. I aspire to become a competent, reliable, and compassionate Registered Nurse who genuinely loves her profession and finds fulfillment in helping others.\n\nBeyond my professional goals, I also want to grow as an individual without losing the things that make me who I am. I still want to be adventurous, explore new places, meet different people, and appreciate the little things in life.',
        list:  ['Communication and critical thinking', 'Decision-making and adaptability', 'Providing holistic patient care', 'Time management', 'Confidence in handling different clinical situations'],
      },
    ],
  },

  // ── 07 · Kim Louise Sta. Ana Meliton ─────────────────────
  {
    id:        'mb-07',
    caseNum:   'CASE #RLE-007',
    name:      'Kim Louise S. Meliton',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Singing & Performing', 'Graphic Design', 'Cooking & Baking', 'Photography', 'Arts & Crafts', 'Hiking & Adventure'],
    links:     [],
    mainPhoto: 'assets/members/07/main.jpg',
    gallery:   [
      'assets/members/07/photo1.jpg',
      'assets/members/07/photo2.jpg',
      'assets/members/07/photo3.jpg',
      'assets/members/07/photo4.jpg',
      'assets/members/07/photo5.jpg',
      'assets/members/07/photo6.jpg',
      'assets/members/07/photo7.jpg',
    ],
    bgGrad:  ['#182538', '#254060'],
    initial: 'KM',
    pos: { top: '37%', left: '64%' },
    rot: -3,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'From Pili, Camarines Sur. I consider myself simple, approachable, and creative. I enjoy learning new things, exploring my interests, and taking opportunities that help me grow. I believe that every experience teaches me something valuable and brings me closer to becoming a better version of myself.\n\n"Always strive to reach your full potential."',
        list:  ['Singing and performing', 'Watching Korean dramas', 'Visiting cafés and exploring new places', 'Cooking and baking', 'Arts and crafts', 'Graphic designing and digital editing', 'Photography and decorating', 'Pickle Ball', 'Hiking, Nature Trips, Road Trips, Spontaneous Trips'],
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'I want to make the most of my college years by improving both my academic performance and personal abilities.\n\nMy goal is to graduate with a BSN degree, pass the Nursing Licensure Examination, and become a Registered Nurse. I also hope to work in a reputable hospital, gain international experience, and pursue further studies.',
        list:  ['Maintain good academic performance', 'Improve nursing knowledge and clinical skills', 'Build confidence in return demonstrations and clinical duties', 'Develop better time management and discipline', 'Attend seminars and learning activities', 'Become more independent and responsible'],
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  'I believe everyone deserves kindness and respect, regardless of their circumstances. I value honesty, humility, responsibility, and compassion. I also believe that every experience, including mistakes and challenges, is an opportunity to learn and improve.\n\nFor me, nursing goes beyond procedures and medical responsibilities. It is also about understanding patients, listening to their concerns, and making them feel valued. I want to become a nurse who provides care with compassion, patience, and competence — making a difference even through simple acts of kindness.\n\nMy Dream Career: Operating Room Nurse.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'Technology plays an important role in my daily life as a college student. I use my smartphone, laptop, and iPad for studying, communication, creative projects, and entertainment. I believe technology makes learning more convenient, but it should be used responsibly — managing distractions and checking the reliability of information.',
        list:  ['Academic: Microsoft Word, PowerPoint, Excel, Google Drive, Docs, Classroom', 'Communication: Messenger, Facebook, Instagram, Gmail, Google Meet', 'Creative: Canva, CapCut, Pinterest', 'Entertainment: Spotify, YouTube, TikTok, Netflix'],
      },
      {
        label: 'Hobbies & Talents',
        title: 'Hobbies & Talents',
        body:  'I enjoy creative designing, singing, cooking, and baking. I also value my abilities in problem-solving, organizing, and adapting to different situations. These interests help me develop creativity, patience, and resourcefulness.\n\nI also use digital tools such as Canva, Pinterest, and CapCut to explore ideas and develop my skills. Through these hobbies, I have learned to be more patient, creative, and open to new experiences.',
        list:  ['Designing & Photography', 'Cooking and baking', 'Making arts and crafts', 'Singing & performing', 'Hiking and adventure trips'],
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'My journey as a nursing student has introduced me to new lessons, academic challenges, group activities, and meaningful experiences. Through projects and classroom activities, I have developed my knowledge, creativity, teamwork, and confidence. Each experience continues to shape me both as a student and as an individual.',
        list:  null,
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'I understand that becoming a nurse requires continuous learning, practical experience, and dedication to patient care. I plan to attend nursing seminars, workshops, health education activities, and Basic Life Support training.\n\nMy goal is not only to become a Registered Nurse but also to be a healthcare professional who makes patients feel safe, respected, and cared for.',
        list:  ['Clinical skills and nursing procedures', 'Critical thinking and decision-making', 'Communication and interpersonal skills', 'Leadership and teamwork', 'Time management and discipline', 'Confidence and professionalism', 'Patient safety and advocacy'],
      },
    ],
  },

  // ── 08 · Monette Joyce M. Pedrasa ────────────────────────
  {
    id:        'mb-08',
    caseNum:   'CASE #RLE-008',
    name:      'Monette Joyce M. Pedrasa',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Reading (Fiction)', 'Swimming', 'Badminton', 'Online Gaming', 'Singing', 'Photography & Videography'],
    links:     [],
    mainPhoto: 'assets/members/08/main.jpg',
    gallery:   [
      'assets/members/08/photo1.jpg',
      'assets/members/08/photo2.jpg',
      'assets/members/08/photo3.jpg',
      'assets/members/08/photo4.jpg',
      'assets/members/08/photo5.jpg',
      'assets/members/08/photo6.jpg',
      'assets/members/08/photo7.jpg',
    ],
    bgGrad:  ['#382015', '#583020'],
    initial: 'MP',
    pos: { top: '65%', left: '22%' },
    rot: 4,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'From San Isidro, Iriga City. I am someone who holds a quiet but strong determination in my heart. I know that the road ahead may not always be easy, but I believe that with hard work, patience, and unwavering focus, I will get closer to reaching my dreams. I also love reading books, listening to music, and watching movies — playing badminton and online games in my spare time. Beyond these hobbies, I truly value my own peace in places where I feel calm and at ease.',
        list:  ['Reading books', 'Listening to music', 'Watching movies', 'Joyriding / Road trips', 'Swimming', 'Singing', 'Playing badminton', 'Playing online games', 'Visiting different places that give calmness and peace'],
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'As a nursing student, my goal is to truly grow in what I love to learn, and to build a strong foundation of knowledge and skills that I can one day apply with both confidence and compassion.',
        list:  ['Improve communication skills', 'Continuously improving my knowledge and skills', 'Balancing academic works and life', 'Learning not to rush in everything', 'Growing at my own pace', 'Setting clear boundaries and time management', 'Being consistent and motivated in academics', 'Being compassionate and providing confident care to my patients'],
      },
      {
        label: 'Long-Term Goals',
        title: 'Long-Term Goals',
        body:  'Surviving this course and eventually graduating would fulfill one of my biggest dreams. I also aim to pass the licensure examination on my first attempt and earn those initials "RN" after my name — because to me, they represent more than just a career. They stand for who I strive to be: someone capable, compassionate, and competent — hardworking and full of perseverance. I also look forward to a career that allows me to keep growing, learning, and improving every single day.',
        list:  null,
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  'I believe that life isn\'t about rushing to get what we want. It\'s about striving for our dreams with heart and learning the patience to wait for them. Because the best things in life don\'t come from rushing — they come from growing, believing, and trusting that everything happens exactly when it\'s meant to, just like the Bible verse Isaiah 60:22.\n\nTo me, nursing is more than a profession — it is a calling to walk beside others during their most vulnerable moments. My philosophy is rooted in patience, empathy, and continuous learning. I will care for my patients not just by treating their illnesses, but by seeing the whole person — their fears, their hopes, and their unique story.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'Digital communication plays an important role in my daily life — its main purpose is to keep me connected and close to the people I care about, regardless of distance. Through these platforms, I most often communicate with my family, close friends, and other people who are part of my daily life. Beyond personal connection, I also use it for academic purposes — to research and coordinate with classmates, receive updates, and collaborate on school requirements.',
        list:  null,
      },
      {
        label: 'Hobbies & Talents',
        title: 'Hobbies & Talents',
        body:  'I love watching movies, listening to music, reading fictional books, and taking pictures and videos. Technology makes these hobbies even better. Apps like Netflix let me enjoy my favorite films anytime, while the Jonaxx App gives me wonderful stories to read and escape my own reality. Technology also lets me easily capture, keep, and share photos and videos that I cherish.',
        list:  null,
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'I am preparing for my future in nursing by building strong knowledge, improving my clinical skills, and nurturing a caring heart. I study with purpose, learn from every experience, and stay dedicated to growing into a competent and compassionate nurse.\n\nI commit to growing and learning every day to become a better nurse. I promise to treat every patient with the utmost respect and genuine care. I will keep improving my knowledge and skills, because I believe that every person deserves not just proper treatment, but kindness, dignity, and heartfelt compassion.',
        list:  ['Communication Skills', 'Clinical Skills and Procedures', 'Improve Critical Thinking and Decision-Making', 'Confidence and Compassion in caring for patients', 'Life-long Learning'],
      },
    ],
  },

  // ── 09 · Jean Harn E. Quino ──────────────────────────────
  {
    id:        'mb-09',
    caseNum:   'CASE #RLE-009',
    name:      'Jean Harn E. Quino',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Digital Layout & Design', 'Music Appreciation', 'Nature Exploration', 'Café Hopping', 'Singing', 'Photography'],
    links:     [],
    mainPhoto: 'assets/members/09/main.jpg',
    gallery:   [
      'assets/members/09/photo1.jpg',
      'assets/members/09/photo2.jpg',
      'assets/members/09/photo3.jpg',
      'assets/members/09/photo4.jpg',
      'assets/members/09/photo5.jpg',
      'assets/members/09/photo6.jpg',
      'assets/members/09/photo7.jpg',
    ],
    bgGrad:  ['#183035', '#254a52'],
    initial: 'JQ',
    pos: { top: '63%', left: '48%' },
    rot: -4,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'From Polangui, Albay. I am the eldest child in our family. I enjoy discovering new things and exploring activities that allow me to see different perspectives, learn from experiences, and express myself. I am someone who enjoys exploring new ideas, gaining knowledge, and discovering things beyond my usual experiences.\n\n"Always curious, always learning, and always open to new experiences."',
        list:  ['Listening to music', 'Watching movies and different kinds of content', 'Going on walks or jogs', 'Spending quality time with family and friends', 'Visiting beaches and coastal areas', 'Exploring cafés and discovering new places', 'Trying activities outside my usual routine'],
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'I want to make the most of my college years, not just by focusing on my studies but also by enjoying life outside the classroom. My main goal is to finish my Bachelor of Science in Nursing degree and develop the knowledge and skills I need to become a good nurse.\n\nMy goal is to become a Registered Nurse by 2029 and pass the Philippine Nurses Licensure Examination.',
        list:  ['Become more independent, confident, and responsible', 'Make time for myself, my hobbies, and the people I love', 'Try new things, explore different places', 'Learn how to manage my finances', 'Give back to my family', 'Improve confidence in performing nursing procedures', 'Develop skills in proper patient care'],
      },
      {
        label: 'Dream Specialty',
        title: 'Dream Specialty: Pediatric Nursing',
        body:  'One of the specialties I would love to pursue is pediatric nursing because I have always loved being around children. I find joy in interacting with them, and I would love to be part of their care and recovery, especially during times when they need extra attention and support.\n\nAside from this, I would also like to gain experience in the healthcare field and eventually explore opportunities to work abroad. I want to travel, support my family, enjoy the things I worked hard for, and build a comfortable life.',
        list:  null,
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  'For me, healthcare is not just about treating illnesses or helping patients get better physically. It is also about understanding what they are going through, listening to their concerns, and making sure they feel respected and cared for. Every patient has a different experience, so I think it is important to treat everyone with kindness and without judgment.\n\nI hope to become a nurse who does not only focus on completing tasks but also makes patients feel heard, understood, and genuinely cared for.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'Technology has become part of my everyday routine, especially now that I am in college. I use different devices depending on what I need to do — for school, communication, or entertainment.',
        list:  ['Smartphone — communicating, school announcements, photos, browsing', 'iPad — reading PDFs, reviewing notes, taking notes, creating presentations', 'Google — academic references', 'YouTube — educational videos', 'Google Drive — storing and organizing files', 'Canva — creating presentations and layouts', 'Social media — communication, updates, entertainment'],
      },
      {
        label: 'Hobbies & Talents',
        title: 'Hobbies & Talents',
        body:  'I enjoy different activities that allow me to relax, express myself, and make the most of my free time. I enjoy creating layouts, exploring different visual designs, and experimenting with digital tools and editing applications. These activities allow me to explore my creativity and express my ideas through design. I also enjoy singing whenever I have free time.',
        list:  ['Visiting beaches and coastal areas', 'Exploring different places and discovering new cafés', 'Listening to music and watching movies', 'Going on walks or jogs', 'Spending quality time with family and friends', 'Singing whenever I have free time', 'Creating layouts and experimenting with digital designs'],
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'Being in nursing school has been a mix of fun experiences, stressful days, and valuable lessons. There are times when requirements pile up and lessons become challenging, but these experiences have helped me become more patient, organized, and responsible.',
        list:  ['Drug studies', 'Maternal and newborn care activities', 'Research activities', 'Class presentations', 'Portfolio projects', 'Group assignments and classroom activities'],
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'There are still many things I want to learn and improve throughout my nursing journey. In the future, I hope to become a licensed Registered Nurse, gain valuable experience, and explore opportunities to work abroad.\n\nMore than achieving my career goals, I hope to build a stable future for myself and my family. I know there is still a long way to go, but these goals motivate me to keep learning and working toward the future I want.',
        list:  ['Nursing procedures and clinical skills', 'Patient assessment', 'Critical thinking and decision-making', 'Communication skills', 'Confidence in handling different clinical situations', 'Proper patient care and interaction with healthcare professionals'],
      },
    ],
  },

  // ── 10 · Cess Victor Jose L. Requio ──────────────────────
  {
    id:        'mb-10',
    caseNum:   'CASE #RLE-010',
    name:      'Cess Victor Jose L. Requio',
    role:      'BSN 2nd Year · CSPC',
    skills:    ['Fingerboarding', 'Music & Band', 'Football', 'Hiking', 'Photography', 'Barista / Coffee'],
    links:     [],
    mainPhoto: 'assets/members/10/main.jpg',
    gallery:   [
      'assets/members/10/photo1.jpg',
      'assets/members/10/photo2.jpg',
      'assets/members/10/photo3.jpg',
      'assets/members/10/photo4.jpg',
      'assets/members/10/photo5.jpg',
      'assets/members/10/photo6.jpg',
      'assets/members/10/photo7.jpg',
    ],
    bgGrad:  ['#2a1838', '#422558'],
    initial: 'CR',
    pos: { top: '35%', left: '86%' },
    rot: 4,
    pages: [
      {
        label: 'About Me',
        title: 'About Me',
        body:  'Known as "Wapo." From San Juan, Baao, Camarines Sur. I enjoy fingerboarding, playing in a band, playing football, and hiking during my free time. I also work part-time as a barista at my cousin\'s coffee shop during holidays, balancing my hobbies, work, and studies.\n\n"Keep exploring, keep creating, and never stop growing."',
        list:  ['Fingerboarding', 'Playing football', 'Playing in a band', 'Hiking and exploring nature', 'Reading books', 'Playing musical instruments', 'Photography', 'Making coffee as a barista'],
      },
      {
        label: 'Student Goals',
        title: 'Student Goals',
        body:  'I want to make the most of my college years by improving my knowledge, strengthening my skills, and maintaining good academic performance without sacrificing my peace of mind.',
        list:  ['Manage academic stress', 'Maintain a healthy balance between studies and personal life', 'Improve my nursing knowledge and skills', 'Enjoy and make the most of my college journey'],
      },
      {
        label: 'Dream Career',
        title: 'Dream Career: Anesthesiology',
        body:  'My goal is to graduate with a Bachelor of Science in Nursing degree, become a Registered Nurse, gain professional experience, and eventually pursue my dream of becoming a medical doctor. I also hope to explore career opportunities abroad.\n\nI aspire to become a medical doctor specializing in anesthesiology. I want to begin by completing my nursing degree, becoming a Registered Nurse, and gaining clinical experience before pursuing medical school. I hope to build a career dedicated to saving lives and providing quality patient care.',
        list:  null,
      },
      {
        label: 'Healthcare Philosophy',
        title: 'Healthcare Philosophy',
        body:  '"No one can disturb my peace unless I allow myself to lose it."\n\nI believe in staying true to myself, respecting others, learning from mistakes, and never giving up on my dreams. I value growth, perseverance, patience, and self-improvement. I also believe that success means achieving my dreams, making my mother proud, and finding peace and happiness along the way.\n\nFor me, nursing is not just about treating illnesses but also about showing compassion, understanding, and dedication to every patient.',
        list:  null,
      },
      {
        label: 'IT in Daily Life',
        title: 'IT in Daily Life',
        body:  'Technology plays an important role in my everyday life as a college student. I use different digital applications to communicate, study, research, organize academic requirements, and stay connected with others. I believe technology makes communication and learning more convenient, but it should be used responsibly.',
        list:  ['Academic: Google Classroom, Microsoft Word', 'Communication: Facebook Messenger, Gmail, Instagram, Discord', 'Research and Productivity: Google Chrome', 'Entertainment and Creative: YouTube, Spotify, TikTok, Pinterest, CapCut'],
      },
      {
        label: 'Hobbies & Talents',
        title: 'Hobbies & Talents',
        body:  'My hobbies allow me to express my creativity, explore new experiences, and develop different skills outside academics. I enjoy fingerboarding, playing in a band, photography, reading books, and exploring nature through hiking. I also enjoy making coffee as a barista and playing musical instruments.\n\nThrough these activities, I have developed creativity, patience, coordination, teamwork, discipline, adaptability, and time management.',
        list:  null,
      },
      {
        label: 'Learning Journey',
        title: 'Learning Journey',
        body:  'My journey as a nursing student involves different academic activities, assignments, presentations, and practical experiences. Through creating nursing reviewers, I learned how to summarize lessons, organize important information, and prepare for examinations. Nursing return demonstrations also helped me develop my confidence, clinical skills, and ability to communicate with patients.',
        list:  ['Creating nursing reviewers', 'Nursing return demonstrations', 'Microsoft Word, PowerPoint, Canva for presentations', 'Research, communication, and critical-thinking activities'],
      },
      {
        label: 'Professional Dev.',
        title: 'Professional Development',
        body:  'My ultimate dream is to become a medical doctor specializing in anesthesiology. I want to begin by completing my Bachelor of Science in Nursing, becoming a Registered Nurse, and gaining clinical experience before pursuing medical school.\n\nLiving in the IT era has taught me that technology is more than just a tool for entertainment and communication. It is an important part of education, personal development, and healthcare.',
        list:  ['Clinical skills and patient assessment', 'Critical thinking and decision-making', 'Communication and teamwork', 'Leadership and professionalism', 'Digital documentation and computer literacy', 'Electronic Health Records (EHR) management', 'Familiarity with telehealth and digital healthcare'],
      },
    ],
  },
];

// ── Red string connections ──────────────────────────────────
const CONNECTIONS = [
  ['mb-01', 'mb-02'],
  ['mb-02', 'mb-03'],
  ['mb-03', 'mb-04'],
  ['mb-04', 'mb-07'],
  ['mb-04', 'mb-10'],
  ['mb-01', 'mb-05'],
  ['mb-02', 'mb-06'],
  ['mb-03', 'mb-06'],
  ['mb-03', 'mb-07'],
  ['mb-05', 'mb-06'],
  ['mb-06', 'mb-07'],
  ['mb-07', 'mb-10'],
  ['mb-05', 'mb-08'],
  ['mb-06', 'mb-08'],
  ['mb-06', 'mb-09'],
  ['mb-07', 'mb-09'],
  ['mb-08', 'mb-09'],
  ['mb-09', 'mb-10'],
  ['mb-02', 'mb-07'],   // cross connection
  ['mb-01', 'mb-06'],   // cross connection
];
