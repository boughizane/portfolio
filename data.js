// ALL the text of the site lives in this file. Edit here, nothing else.
window.DATA = {
  draft: false,

  firstName: "Houssem",
  lastName: "Boughizen",
  initials: "HB",
  role: "Embedded systems & telecommunications student. PCB, web & app developer.",
  tagline: "I combine ESP32 programming, PCB design and software to build smart, real-world solutions.",

  photo: "assets/photo.png",
  robot: "assets/robot.png",    // shown under the cursor on your photo
  robotFit: { x: -40, y: -40, scale: 1 },  // robot.png is already fitted to photo.png
  cv: "assets/cv.pdf",          // note: the CV shows your phone number
  email: "hboughizane12345@gmail.com",
  links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/boughizen-houssem/" }],

  about: "I'm an engineering student at ESPRIM specializing in embedded systems and telecommunications. I build award-winning projects that join hardware and software, chair the IEEE Computer Society student branch chapter and co-founded NextVerse.",
  facts: [
    { label: "Based in", value: "Monastir, Tunisia" },
    { label: "Studies", value: "Embedded Systems & Telecommunications" },
    { label: "Awards", value: "1st and 2nd places in game, project and hackathon contests" }
  ],

  // the four groups match the four layers of the 3D stack, bottom to top
  skills: [
    { name: "PCB design", note: "Hardware, from schematic to manufacturing files.", items: ["Altium Designer", "Schematic capture", "PCB layout & routing", "Electronics"] },
    { name: "Embedded", note: "Firmware close to the metal.", items: ["ESP32", "Arduino", "Microcontrollers", "Sensors", "Embedded C/C++"] },
    { name: "Connectivity & data", note: "Devices that talk and remember.", items: ["Bluetooth", "IoT", "Wireless communication", "SQL", "Oracle Database"] },
    { name: "Programming", note: "Web and apps.", items: ["C/C++", "Python", "JavaScript", "React", "PHP", "HTML", "CSS", "SDL", "Qt"] }
  ],

  // color = card background, image = optional screenshot path
  projects: [
    { title: "WINO", details: ["Built by the NextVerse team as a complete driving-school platform: registration, theory, circuit, parking and simulations.", "The training car uses five distance sensors and a motion sensor to judge parking, and connects to the desktop app by Bluetooth.", "Arduino controls RFID access and smart gates. The app adds voice guidance, an AI coach, a chatbot and VR learning.", "Won 1st Place at the Bal des Projets competition. I also directed, filmed and edited the project trailer."], photos: ["assets/all/017.jpg", "assets/all/009.jpg", "assets/all/010.jpg", "assets/all/011.jpg", "assets/all/019.jpg", "assets/all/020.jpg", "assets/all/021.jpg", "assets/all/022.jpg", "assets/all/008.jpg", "assets/all/012.jpg", "assets/all/013.jpg", "assets/all/014.jpg", "assets/all/015.jpg", "assets/all/016.jpg", "assets/all/018.jpg", "assets/all/025.jpg", "assets/all/026.jpg", "assets/all/000.jpg", "assets/all/005.jpg", "assets/all/004.jpg", "assets/all/005.jpg", "assets/all/006.jpg", "assets/all/001.jpg"], kind: "1st Place, Bal des Projets", text: "An AI-powered smart driving-school platform: registration, theory, simulations and real parking training on a custom car.", stack: "Qt, C++, Arduino, Oracle Database, AI, VR", highlights: ["Five distance sensors and an MPU motion sensor", "RFID access, smart gates, IR sensors and LCD", "Bluetooth sync with the desktop app", "Voice guidance, AI coach and chatbot"], color: "#221a4d", video: "assets/video/wino.mp4",
      image: "assets/all/017.jpg", url: "", code: "" },
    { title: "Neuro", details: ["A futuristic 2D game about hope, chaos and the power of technology, written in C with SDL.", "Won 1st Place for Best Video Game and 2nd Place for Best Project at the Game Day competition, then 1st Place at the national event in Tunis.", "With NextVerse, I later led a workshop on C and SDL for IEEE, using Neuro as the example."], photos: ["assets/all/129.jpg", "assets/all/130.jpg", "assets/all/131.jpg", "assets/all/132.jpg", "assets/all/133.jpg", "assets/all/110.jpg", "assets/all/111.jpg", "assets/all/114.jpg", "assets/all/172.jpg", "assets/all/173.jpg", "assets/all/174.jpg", "assets/all/175.jpg", "assets/all/180.jpg", "assets/all/181.jpg", "assets/all/182.jpg", "assets/all/183.jpg", "assets/all/107.jpg", "assets/all/108.jpg", "assets/all/120.jpg", "assets/all/122.jpg"], kind: "1st Place, Bal des Projets & GD3", text: "A futuristic 2D game about hope, chaos and the power of technology.", stack: "C, SDL", highlights: ["1st Place, Best Video Game at ESPRIM", "2nd Place, Best Project at GD3", "1st Place at the national event in Tunis", "Taught in a C and SDL workshop with IEEE"], color: "#3b1d63", video: "assets/video/neuro.mp4",
      image: "assets/all/132.jpg", url: "", code: "" },
    { title: "SAVI", details: ["A smart water reservoir made for Tunisian homes, combining hardware, AI and a mobile app.", "It keeps drinking water safe, recycles grey water and shows savings and cost in real time.", "Our team NextVerse won 2nd place at the Hydro Hackathon."], photos: ["assets/all/096.jpg", "assets/all/091.jpg", "assets/all/092.jpg", "assets/all/093.jpg", "assets/all/094.jpg", "assets/all/090.jpg", "assets/all/082.jpg", "assets/all/075.jpg", "assets/all/083.jpg", "assets/all/087.jpg", "assets/all/095.jpg", "assets/all/097.jpg", "assets/all/154.jpg", "assets/all/155.jpg"], kind: "2nd Place, Hydro Hackathon", text: "A smart water reservoir for Tunisian homes, with its own mobile app.", stack: "Hardware + AI + mobile app", highlights: ["Keeps drinking water safe", "Recycles grey water", "Real-time view of savings and cost"], color: "#10466b", image: "assets/all/096.jpg", url: "", code: "" },
    { title: "Sign Language Translator", details: ["Built at MaraTech, a 42-hour national hackathon with more than 200 participants.", "Deaf users communicate in sign language, doctors answer in text, and the text is translated into sign language.", "A volunteering feature connects deaf people with volunteers who can help them in daily life."], photos: ["assets/all/069.jpg", "assets/all/065.jpg", "assets/all/066.jpg", "assets/all/067.jpg", "assets/all/068.jpg", "assets/all/061.jpg", "assets/all/062.jpg", "assets/all/063.jpg", "assets/all/064.jpg"], kind: "MaraTech, national hackathon", text: "Helps deaf people and doctors understand each other. Built in a 42-hour hackathon.", stack: "AI, sign language, web", highlights: ["Deaf users communicate in sign language", "Doctors answer in text", "Text is translated into sign language", "Volunteers can support deaf people"], color: "#5a2a1e", image: "assets/all/069.jpg", url: "", code: "" },
    { title: "Smart Waste Collection", details: ["ESP32 with ultrasonic, gas (MQ135, MQ2) and rain sensors, servo motors and a solar-powered battery supply.", "The software finds the bins that need collection, builds a daily route by priority, location, distance, time and fuel, shows it on a map and recalculates it when conditions change."], photos: [], kind: "IoT system", text: "Finds the bins that need collection and builds the daily route by priority, location, distance, time and fuel.", stack: "ESP32 + software", highlights: ["Ultrasonic, MQ135, MQ2 and rain sensors", "Servo motors", "Solar-powered battery supply", "Route shown on a map and recalculated"], color: "#14503a", image: "", url: "", code: "" },
    { title: "Door-Open Alarm", details: ["A delayed alarm for a door left open: reed contact, NE555 timer with an adjustable 5 to 30 second delay, transistor-driven buzzer, status LED and acknowledge button.", "Done in Altium Designer: schematic capture, ERC/DRC checks, PCB layout and manufacturing files."], photos: [], kind: "PCB design", text: "A delayed alarm that sounds when a door is left open.", stack: "Altium Designer", highlights: ["Reed contact and NE555 timer, 5 to 30 s delay", "Transistor-driven buzzer and status LED", "Schematic capture and ERC/DRC", "PCB layout and manufacturing files"], color: "#0d4a5c", image: "", url: "", code: "" },
    { title: "YallaBuy", details: ["A digital marketplace for the Tunisian market that helps small businesses sell online.", "Merchants can create and manage their own shop, with a simple and secure buying experience.", "Won 1st Place in the integrated web development project at the Bal des Projets."], photos: ["assets/all/148.jpg", "assets/all/147.jpg", "assets/all/003.jpg", "assets/all/002.jpg", "assets/all/007.jpg"], kind: "1st Place with WINO", text: "A digital marketplace that helps small and local businesses sell online.", stack: "Web platform, NextVerse team", highlights: ["Wide product range", "Secure digital commerce", "Simple and accessible web experience"], color: "#4a2140", video: "assets/video/yallabuy.mp4",
      image: "assets/all/148.jpg", url: "", code: "" }
  ],

  more: [
    { title: "Raskelni", details: ["A smart bin that turns plastic waste into educational objects for primary schools."], photos: ["assets/all/185.jpg", "assets/all/186.jpg", "assets/all/187.jpg"], text: "Smart bin that turns waste into educational objects for primary schools." },
    { title: "Sakani", details: ["A student housing platform: find housing, match with compatible roommates by lifestyle and interests, and understand living costs.", "Presented by team NextVerse at the WeHack hackathon organised by the IEEE FSM Student Branch."], photos: ["assets/all/055.jpg", "assets/all/054.jpg", "assets/all/056.jpg", "assets/all/058.jpg", "assets/all/053.jpg", "assets/all/057.jpg", "assets/all/059.jpg", "assets/all/060.jpg"], text: "Student housing and roommate matching. Team NextVerse at the WeHack hackathon." },
    { title: "IEEEXtreme 19.0", details: ["24 hours of non-stop coding with team NextVerse.", "Global rank 1991, 150th in Tunisia, with a score of 1091.1."], photos: ["assets/all/164.jpg", "assets/all/165.jpg", "assets/all/166.jpg", "assets/all/167.jpg"], text: "24-hour coding competition with Team NextVerse. 150th in Tunisia." },
    { title: "MaraTech Web Accessibility", details: ["A 42-hour hackathon at ESPRIT on accessible web solutions for real needs expressed by partner associations."], photos: ["assets/all/145.jpg"], text: "42-hour hackathon hosted by ESPRIT on accessible web design." },
    { title: "INSIGHT", details: ["The first edition of a cybersecurity hackathon organised with the IEEE ESPRIM Student Branch. I was part of the organising committee."], photos: ["assets/all/160.jpg", "assets/all/163.jpg", "assets/all/162.jpg", "assets/all/161.jpg"], text: "Launched the first edition of this cybersecurity hackathon with IEEE." }
  ],

  leadership: [
    { title: "IEEE Computer Society", text: "Chair, ESPRIM student branch chapter" },
    { title: "IEEE ESPRIM Student Branch", text: "HR Manager" },
    { title: "NextVerse", text: "Co-Founder" },
    { title: "CSTAM 3.0", text: "Ambassador and congress participant" },
    { title: "SPARC", text: "Local Ambassador" },
    { title: "AI for Humanity", text: "Organizing team, AI ideathon for healthcare" },
    { title: "C & SDL workshop", text: "Led with NextVerse for IEEE" },
    { title: "SDC 4.0, Greenovation, Forum Day", text: "Participant and IEEE stand team" }
  ],

  training: [
    { title: "Introduction to ReactJS", text: "GOMYCODE Summer Academy, July 2024" },
    { title: "Introduction to Web Development", text: "GOMYCODE Junior Tech Academy, June 2023" },
    { title: "Python & C development", text: "IEEE ESPRIT Student Branch, September 2024" },
    { title: "Arduino workshop", text: "ESPRIM-ROBOTS Club" },
    { title: "LinkedIn workshop", text: "IEEE ESPRIM Student Branch" }
  ],

  quote: { text: "I have found him to be highly intelligent, motivated, and quick to grasp complex cloud and cybersecurity concepts. He is proactive, detail-oriented, and eager to learn.", by: "Sawsen Haj Amor, mentor, LinkedIn recommendation" },

  languages: "French, English, German",

  // the "Moments" photos
  gallery: ["assets/moments/1.jpg", "assets/moments/2.jpg", "assets/moments/3.jpg", "assets/moments/4.jpg", "assets/moments/5.jpg", "assets/moments/6.jpg", "assets/moments/7.jpg"],

  education: [
    { tag: "Engineering studies", title: "Embedded Systems & Telecommunications", place: "ESPRIM, Monastir", years: "1st year", done: 0, total: 0 }
  ]
};
