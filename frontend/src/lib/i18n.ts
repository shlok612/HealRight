import { LanguageCode } from '../types';

export const i18nTranslations: Record<LanguageCode, Record<string, string>> = {
  en: {
    app_title: "HealRight",
    tagline: "Don't just trust health information. Check the evidence.",
    disclaimer: "HealRight provides evidence-based health information and does not diagnose conditions, prescribe treatment, or replace professional medical advice.",
    nav_verify: "Verification Engine",
    nav_map: "Global Activity Map",
    nav_mil: "MIL Learning Hub",
    nav_sources: "Trusted Authorities",
    tab_text: "Text Claim",
    tab_article: "Full Text / Article",
    tab_url: "Analyze Web URL",
    tab_image: "Screenshot / Image OCR",
    btn_verify: "Verify Health Evidence",
    btn_analyzing: "Decomposing & Querying PubMed / Europe PMC...",
    seed_examples: "Popular Health Claims to Check Instantly:",
    verdict_label: "Controlled Verdict",
    risk_label: "Health Risk Classification",
    score_label: "Evidence Support Index",
    non_prob_note: "Non-Probabilistic Score: Represents qualitative literature alignment weight, not diagnostic probability.",
    tab_summary: "Evidence Summary",
    tab_graph: "Interactive Evidence Graph",
    tab_scoring: "Scoring Factors",
    tab_literature: "Retrieved Literature",
    tab_doctor_q: "Doctor Questions",
    map_title: "Global Health Misinformation Hotspots",
    map_desc: "Real-time activity distribution and country risk snapshots from demonstration dataset.",
    mil_title: "Media & Information Literacy (MIL) Hub",
    mil_desc: "Master critical health evaluation skills: spot clickbait, read preprints, and identify logical fallacies."
  },
  hi: {
    app_title: "हील्सराइट (HealRight)",
    tagline: "केवल स्वास्थ्य जानकारी पर आंख मूंदकर भरोसा न करें। साक्ष्यों की जांच करें।",
    disclaimer: "हील्सराइट साक्ष्य-आधारित स्वास्थ्य जानकारी प्रदान करता है और बीमारियों का निदान, उपचार या चिकित्सीय सलाह का स्थान नहीं लेता है।",
    nav_verify: "सत्यापन इंजन",
    nav_map: "वैश्विक मानचित्र",
    nav_mil: "एमआईएल शिक्षा केंद्र",
    nav_sources: "विश्वसनीय स्रोत",
    tab_text: "दावा दर्ज करें",
    tab_article: "पूरा लेख पढ़ें",
    tab_url: "यूआरएल विश्लेषण",
    tab_image: "स्क्रीनशॉट / इमेज ओसीआर",
    btn_verify: "स्वास्थ्य साक्ष्यों का सत्यापन करें",
    btn_analyzing: "विश्लेषण और पबमेड अनुसंधान खोज जारी...",
    seed_examples: "तुरंत जांचने के लिए प्रमुख स्वास्थ्य दावे:",
    verdict_label: "नियंत्रित निर्णय (Verdict)",
    risk_label: "स्वास्थ्य जोखिम स्तर",
    score_label: "साक्ष्य समर्थन स्कोर",
    non_prob_note: "गैर-संभाव्यता स्कोर: यह साहित्य के तालमेल का गुणात्मक मापदंड है, नैदानिक संभावना नहीं।",
    tab_summary: "साक्ष्य सारांश",
    tab_graph: "इंटरएक्टिव साक्ष्य ग्राफ",
    tab_scoring: "स्कोरिंग कारक",
    tab_literature: "प्राप्त चिकित्सा साहित्य",
    tab_doctor_q: "चिकित्सक प्रश्न",
    map_title: "वैश्विक स्वास्थ्य भ्रामक जानकारी मानचित्र",
    map_desc: "प्रदर्शन डेटासेट से वास्तविक समय गतिविधि और देश जोखिम स्नैपशॉट।",
    mil_title: "मीडिया और सूचना साक्षरता (MIL) केंद्र",
    mil_desc: "स्वास्थ्य संबंधी जानकारी का मूल्यांकन सीखें: क्लिकबेट पहचानें, प्रीप्रिंट समझें और तार्किक भ्रमों को पकड़ें।"
  },
  or: {
    app_title: "ହିଲ୍‌ରାଇଟ୍ (HealRight)",
    tagline: "କେବଳ ସ୍ୱାସ୍ଥ୍ୟ ସୂଚନା ଉପରେ ଅନ୍ଧଭାବେ ବିଶ୍ୱାସ କରନ୍ତୁ ନାହିଁ। ପ୍ରମାଣ ଯାଞ୍ଚ କରନ୍ତୁ।",
    disclaimer: "ହିଲ୍‌ରାଇଟ୍ ପ୍ରମାଣ-ଭିତ୍ତିକ ସ୍ୱାସ୍ଥ୍ୟ ସୂଚନା ପ୍ରଦାନ କରେ ଏବଂ ଡାକ୍ତରୀ ନିଦାନ, ଚିକିତ୍ସା କିମ୍ବା ପରାମର୍ଶର ସ୍ଥାନ ନିଏ ନାହିଁ।",
    nav_verify: "ଯାଞ୍ଚ ଇଞ୍ଜିନ୍",
    nav_map: "ବିଶ୍ୱ ମାନଚିତ୍ର",
    nav_mil: "ସାକ୍ଷରତା କେନ୍ଦ୍ର (MIL)",
    nav_sources: "ବିଶ୍ୱସ୍ତ ଉତ୍ସ",
    tab_text: "ଦାବି ଲେଖନ୍ତୁ",
    tab_article: "ସମ୍ପୂର୍ଣ୍ଣ ଲେଖା",
    tab_url: "ୟୁଆରଏଲ୍ ବିଶ୍ଳେଷଣ",
    tab_image: "ଫୋଟୋ / OCR ଯାଞ୍ଚ",
    btn_verify: "ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରମାଣ ଯାଞ୍ଚ କରନ୍ତୁ",
    btn_analyzing: "ଗବେଷଣା ପବମେଡ୍ ଯାଞ୍ଚ ଚାଲିଛି...",
    seed_examples: "ତୁରନ୍ତ ଯାଞ୍ଚ ପାଇଁ କିଛି ପ୍ରମୁଖ ଦାବି:",
    verdict_label: "ଯାଞ୍ଚ ନିଷ୍କର୍ଷ (Verdict)",
    risk_label: "ସ୍ୱାସ୍ଥ୍ୟ ଝୁଙ୍କି ସ୍ତର",
    score_label: "ପ୍ରମାଣ ସମର୍ଥନ ସ୍କୋର",
    non_prob_note: "ସ୍କୋର ସୂଚନା: ଏହା ସ୍ୱାସ୍ଥ୍ୟ ସାହିତ୍ୟର ଆଧାରିତ ମୂଲ୍ୟାଙ୍କନ, ଡାକ୍ତରୀ ନିଦାନ ନୁହେଁ।",
    tab_summary: "ସାରାଂଶ",
    tab_graph: "ଗ୍ରାଫ୍ ନକ୍ସା",
    tab_scoring: "ସ୍କୋର କାରକ",
    tab_literature: "ମେଡିକାଲ୍ ଗବେଷଣା",
    tab_doctor_q: "ଡାକ୍ତରଙ୍କ ପ୍ରଶ୍ନ",
    map_title: "ବିଶ୍ୱ ସ୍ୱାସ୍ଥ୍ୟ ମିଥ୍ୟା ସୂଚନା ମାନଚିତ୍ର",
    map_desc: "ଦେଶ ଭିତ୍ତିକ ସ୍ୱାସ୍ଥ୍ୟ ମିଥ୍ୟା ସୂଚନା ସ୍ଥିତି।",
    mil_title: "ସୂଚନା ସାକ୍ଷରତା (MIL) କେନ୍ଦ୍ର",
    mil_desc: "ସ୍ୱାସ୍ଥ୍ୟ ଖବରର ସତ୍ୟତା ଏବଂ ଗବେଷଣା ମୂଲ୍ୟାଙ୍କନ ଶିଖନ୍ତୁ।"
  }
};

export function detectLanguage(text: string): LanguageCode {
  // Simple Unicode script range check for Hindi (Devanagari) and Odia scripts
  const devanagariPattern = /[\u0900-\u097F]/;
  const odiaPattern = /[\u0B00-\u0B7F]/;

  if (devanagariPattern.test(text)) return 'hi';
  if (odiaPattern.test(text)) return 'or';
  return 'en';
}
