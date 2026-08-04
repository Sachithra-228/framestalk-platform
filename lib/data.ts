import { BookOpen, Camera, Clapperboard, Film, GraduationCap, Mic2, ScanLine, Users } from "lucide-react";

export const features = [
  {
    icon: Mic2,
    title: "Expert Interviews",
    body: "Voice perspectives from experienced cinematographers and filmmakers."
  },
  {
    icon: BookOpen,
    title: "Research-Based Insights",
    body: "Visual explanations of cinematography theories and audience perception."
  },
  {
    icon: ScanLine,
    title: "Interactive Learning",
    body: "Experiment with framing, grid overlays, composition ratings, and visual balance."
  }
];

export const experts = [
  {
    name: "M.D. Mahindapala",
    role: "Cinematographer",
    category: "Cinematographers' Insights",
    topic: "Visual storytelling and framing decisions",
    bio: "A senior cinematography voice focused on how lensing, blocking, and frame hierarchy shape meaning.",
    image: "/images/cinematic-hero.png",
    points: ["Frame motivation", "Movement as emphasis", "Light as emotional architecture"]
  },
  {
    name: "Channa Deshapriya",
    role: "Cinematographer",
    category: "Cinematographers' Insights",
    topic: "Composition and audience perception",
    bio: "Explores how composition, contrast, and camera distance guide attention in narrative cinema.",
    image: "/images/cinematic-hero.png",
    points: ["Balance and unease", "Foreground storytelling", "Audience eye path"]
  },
  {
    name: "A film student panel",
    role: "Research Participants",
    category: "Film Students' Perspectives",
    topic: "How emerging filmmakers read visual grammar",
    bio: "A rotating student panel comparing academic theory with practical production decisions.",
    image: "/images/cinematic-hero.png",
    points: ["Visual literacy", "Shot critique", "Learning by comparison"]
  }
];

export const researchCards = [
  {
    title: "Gestalt Theory in Cinematography",
    icon: Camera,
    english: "Human viewers group visual patterns, infer balance, and read proximity, similarity, continuation, and figure-ground relationships inside a frame.",
    sinhala: "දර්ශකයන් රූප රාමුව තුළ ඇති රටා, සමතුලිතතාව, සමීපතාව සහ පසුබිම්-මුල් රූප සම්බන්ධතා අනුව අර්ථ නිර්මාණය කරයි.",
    stats: "72%",
    statLabel: "participants noticed balance shifts first"
  },
  {
    title: "Reception Theory",
    icon: Users,
    english: "Audience interpretation changes with memory, culture, cinematic literacy, genre expectations, and emotional context.",
    sinhala: "දර්ශක අර්ථකථනය මතකය, සංස්කෘතිය, සිනමා දැනුම, වර්ග අපේක්ෂා සහ හැඟීම් අනුව වෙනස් වේ.",
    stats: "4.3/5",
    statLabel: "mean comfort score across tests"
  }
];

export const resources = [
  { title: "Cinematography Guides", icon: Film, type: "Guide", meta: "Shot grammar, focal length, camera movement" },
  { title: "Camera Techniques", icon: Camera, type: "Technique", meta: "Exposure, blocking, motivated movement" },
  { title: "Composition Rules", icon: ScanLine, type: "Worksheet", meta: "Rule of thirds, symmetry, negative space" },
  { title: "Visual Storytelling", icon: Clapperboard, type: "Course", meta: "Scene intention, rhythm, visual causality" },
  { title: "Research Papers", icon: GraduationCap, type: "PDF", meta: "Audience perception and film analysis" }
];
