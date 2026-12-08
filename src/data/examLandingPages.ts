export interface ExamLandingConfig {
  slugPath: string; // e.g. '/rpsc-2nd-grade-arts-mock-test.html'
  examName: string; // matches MockTest.exam
  shortLabelHi: string;
  shortLabelEn: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  h1Hi: string;
  h1En: string;
  introHi: string;
  introEn: string;
  patternRows: Array<{ label: string; detail: string }>;
  faqs: Array<{ qHi: string; aHi: string; qEn: string; aEn: string }>;
  relatedPostSlugs: string[];
}

export const EXAM_LANDING_PAGES: ExamLandingConfig[] = [
  {
    slugPath: '/rpsc-2nd-grade-arts-mock-test.html',
    examName: 'RPSC 2nd Grade Teacher (Arts & SST)',
    shortLabelHi: 'RPSC 2nd Grade (Arts & SST)',
    shortLabelEn: 'RPSC 2nd Grade (Arts & SST)',
    seoTitle: 'RPSC 2nd Grade Arts & SST Free Mock Test 2026 | Janz Education',
    seoDescription:
      'Attempt topic-wise RPSC 2nd Grade Teacher (Arts & SST) mock tests for Paper-1 Rajasthan GK, Psychology, History, Geography, Polity, Economics, Sociology & Hindi.',
    keywords:
      'RPSC 2nd Grade Mock Test, 2nd Grade Arts SST Online Test, RPSC Senior Teacher Paper 1 GK MCQ, 2nd Grade Hindi Geography History Polity Quiz',
    h1Hi: 'RPSC 2nd Grade Teacher (Arts & SST) — विषय-वार व टॉपिक-वार मॉक टेस्ट 2026',
    h1En: 'RPSC 2nd Grade Teacher (Arts & SST) — Subject & Topic-Wise Mock Tests 2026',
    introHi:
      'राजस्थान लोक सेवा आयोग (RPSC) वरिष्ठ अध्यापक (2nd Grade — सामाजिक विज्ञान / Arts व हिंदी) परीक्षा के आधिकारिक सिलेबस और -1/3 नेगेटिव मार्किंग पैटर्न पर आधारित प्रमाणित ऑनलाइन मॉक टेस्ट सीरीज़। हर विषय में पहला टॉपिक टेस्ट बिना लॉगिन के फ्री उपलब्ध है।',
    introEn:
      'Practice official-pattern RPSC Senior Teacher Grade-II (Arts, SST & Hindi) online mock tests with -1/3 negative marking, live CBT timers, and detailed explanations. The first topic test in every subject is free without login.',
    patternRows: [
      { label: 'Paper-1 (GK & Psychology)', detail: '100 प्रश्न · 200 अंक · 2 घंटे (राजस्थान GK, करंट अफेयर्स, विश्व/भारत GK व शिक्षा मनोविज्ञान)' },
      { label: 'Paper-2 (SST / Arts Subject)', detail: '150 प्रश्न · 300 अंक · 2 घंटे 30 मिनट (इतिहास, भूगोल, राजनीति विज्ञान, अर्थशास्त्र, समाजशास्त्र, शिक्षण विधियाँ)' },
      { label: 'नेगेटिव मार्किंग (RPSC)', detail: 'प्रत्येक गलत उत्तर पर 1/3 (-0.33) अंक कटौती' },
      { label: 'न्यूनतम उत्तीर्णांक', detail: 'सामान्य वर्ग हेतु प्रत्येक पेपर में न्यूनतम 40% (आरक्षित वर्ग में नियमानुसार छूट)' },
    ],
    faqs: [
      {
        qHi: 'RPSC 2nd Grade SST (Arts) में कौन-कौन से विषय शामिल हैं?',
        aHi: 'Paper-2 (Social Science / SST) में इतिहास, भूगोल, अर्थशास्त्र, राजनीति विज्ञान, समाजशास्त्र, लोक प्रशासन, दर्शनशास्त्र और सामाजिक विज्ञान की शिक्षण विधियाँ शामिल होती हैं।',
        qEn: 'Which subjects are included in RPSC 2nd Grade SST (Arts)?',
        aEn: 'Paper-2 covers History, Geography, Economics, Political Science, Sociology, Public Administration, Philosophy, and SST Teaching Methods.',
      },
      {
        qHi: 'क्या 2nd Grade Teacher परीक्षा में नेगेटिव मार्किंग होती है?',
        aHi: 'हाँ, RPSC 2nd Grade परीक्षा के दोनों पेपरों में प्रत्येक गलत उत्तर के लिए 1/3 (0.33) अंक की नकारात्मक अंकन (Negative Marking) होती है।',
        qEn: 'Is there negative marking in RPSC 2nd Grade exam?',
        aEn: 'Yes, RPSC enforces 1/3 (-0.33) negative marking for every wrong answer in both Paper-1 and Paper-2.',
      },
      {
        qHi: 'क्या Janz Education पर 2nd Grade के टॉपिक-वार टेस्ट फ्री हैं?',
        aHi: 'हाँ, हर विषय श्रेणी का पहला टॉपिक टेस्ट बिना लॉगिन के पूरी तरह फ्री है और बाकी सभी टॉपिक टेस्ट फ्री स्टूडेंट लॉगिन करते ही अनलॉक हो जाते हैं।',
        qEn: 'Are 2nd Grade topic-wise mock tests free on Janz Education?',
        aEn: 'Yes. The first topic test in every subject is open without login, and signing in with a free student account unlocks all remaining topic tests.',
      },
    ],
    relatedPostSlugs: [
      'rpsc-2nd-grade-teacher-arts-sst-syllabus-exam-pattern',
      'first-update',
    ],
  },
  {
    slugPath: '/reet-mock-test.html',
    examName: 'REET (Level 1 & 2 — Arts / SST)',
    shortLabelHi: 'REET Level 1 & 2 (SST)',
    shortLabelEn: 'REET Level 1 & 2 (SST)',
    seoTitle: 'REET 2026 Free Online Mock Test – Level 1 & 2 CDP, SST | Janz Education',
    seoDescription:
      'Practice REET 2026 Level 1 & Level 2 free online mock tests for Child Development & Pedagogy (CDP), RTE-2009, NEP-2020, Rajasthan GK, and Social Studies (SST).',
    keywords:
      'REET Mock Test 2026, REET Level 2 SST Quiz, REET CDP Pedagogy MCQ, RTE 2009 NCF 2005 Questions, Rajasthan Eligibility Exam for Teachers',
    h1Hi: 'REET 2026 (Level 1 & Level 2 — Arts / SST) फ्री ऑनलाइन मॉक टेस्ट सीरीज़',
    h1En: 'REET 2026 (Level 1 & Level 2 — Arts / SST) Free Online Mock Test Series',
    introHi:
      'राजस्थान अध्यापक पात्रता परीक्षा (REET Level-1 व Level-2 SST) के लिए बाल विकास एवं शिक्षाशास्त्र (CDP), RTE-2009, NCF-2005, NEP-2020 और सामाजिक अध्ययन के वेरिफाइड टॉपिक-वार मॉक टेस्ट।',
    introEn:
      'Prepare for REET Level 1 and Level 2 (SST) with topic-wise verified mock tests covering Child Development & Pedagogy, RTE-2009, NEP-2020, and Rajasthan Social Studies.',
    patternRows: [
      { label: 'कुल प्रश्न व अंक', detail: '150 बहुविकल्पीय प्रश्न · 150 अंक · समय 2 घंटे 30 मिनट' },
      { label: 'नेगेटिव मार्किंग', detail: 'REET पात्रता परीक्षा में कोई नेगेटिव मार्किंग नहीं (0 Negative Marking)' },
      { label: 'Level-2 (SST) विषय', detail: 'बाल विकास (30), भाषा-I (30), भाषा-II (30), सामाजिक अध्ययन SST (60)' },
      { label: 'प्रमाण-पत्र वैधता', detail: 'REET पात्रता प्रमाण-पत्र आजीवन (Lifetime) वैध रहता है' },
    ],
    faqs: [
      {
        qHi: 'क्या REET पात्रता परीक्षा में नेगेटिव मार्किंग होती है?',
        aHi: 'नहीं, REET पात्रता परीक्षा में नेगेटिव मार्किंग नहीं होती है। हालांकि REET मुख्य परीक्षा (तृतीय श्रेणी शिक्षक भर्ती) में 1/3 नेगेटिव मार्किंग लागू होती है।',
        qEn: 'Is there negative marking in REET eligibility exam?',
        aEn: 'No, there is zero negative marking in the REET eligibility exam (while 1/3 negative marking applies to the subsequent Grade-III Mains recruitment exam).',
      },
      {
        qHi: 'REET पास करने के लिए कितने न्यूनतम अंक चाहिए?',
        aHi: 'सामान्य वर्ग के लिए 60% (90/150 अंक) तथा राजस्थान के आरक्षित वर्गों के लिए राज्य सरकार के नियमानुसार 55% से 36% तक छूट मिलती है।',
        qEn: 'What are the qualifying marks for REET?',
        aEn: 'General category candidates require 60% (90 out of 150 marks), with category-wise relaxations as per Rajasthan government norms.',
      },
      {
        qHi: 'REET CDP में किन टॉपिक्स से सबसे अधिक प्रश्न आते हैं?',
        aHi: 'जीन पियाजे, वाइगोत्स्की, कोहलबर्ग, अधिगम अक्षमताएँ (डिस्लेक्सिया आदि), RTE-2009, NCF-2005, NEP-2020 और मूल्यांकन (CCE) से सर्वाधिक प्रश्न पूछे जाते हैं।',
        qEn: 'Which topics carry maximum weightage in REET CDP?',
        aEn: 'Piaget, Vygotsky, Kohlberg, learning disabilities, RTE-2009, NCF-2005, NEP-2020, and Continuous & Comprehensive Evaluation (CCE) carry the highest weightage.',
      },
    ],
    relatedPostSlugs: [
      'reet-2026-syllabus-exam-pattern-level-1-2',
      'rpsc-2nd-grade-teacher-arts-sst-syllabus-exam-pattern',
    ],
  },
  {
    slugPath: '/rajasthan-lab-assistant-mock-test.html',
    examName: 'Rajasthan Lab Assistant',
    shortLabelHi: 'Rajasthan Lab Assistant',
    shortLabelEn: 'Rajasthan Lab Assistant',
    seoTitle: 'Rajasthan Lab Assistant Mock Test 2026 – 41 Districts GK & Science | Janz Education',
    seoDescription:
      'Practice RSMSSB Rajasthan Lab Assistant 2026 mock tests with updated 41 districts Rajasthan GK, Physics, Chemistry, and Biology NCERT 11th-12th MCQs.',
    keywords:
      'Rajasthan Lab Assistant Mock Test 2026, RSMSSB Lab Assistant Science Quiz, Rajasthan 41 Districts GK MCQ, Lab Assistant Free Test Series',
    h1Hi: 'राजस्थान लैब असिस्टेंट 2026 — नए 41 जिलों का जीके व साइंस मॉक टेस्ट',
    h1En: 'Rajasthan Lab Assistant 2026 — Updated 41-District GK & Science Mock Tests',
    introHi:
      'RSMSSB प्रयोगशाला सहायक (Lab Assistant Science, Geography & Home Science) परीक्षा के लिए राजस्थान के नवीनतम 41 जिलों के अनुसार भूगोल-इतिहास तथा NCERT 11वीं-12वीं फिजिक्स, केमिस्ट्री व बायोलॉजी के सटीक मॉक टेस्ट।',
    introEn:
      'Attempt RSMSSB Lab Assistant mock tests built around Rajasthan’s updated 41-district GK pattern and NCERT Class 11–12 Physics, Chemistry, and Biology syllabus.',
    patternRows: [
      { label: 'Paper-1 (सामान्य ज्ञान)', detail: '100 प्रश्न · 200 अंक · 2 घंटे (राजस्थान का भूगोल, इतिहास, कला-संस्कृति, करंट जीके)' },
      { label: 'Paper-2 (विज्ञान / मुख्य विषय)', detail: '100 प्रश्न · 200 अंक · 2 घंटे (NCERT 11th-12th Physics, Chemistry, Biology)' },
      { label: 'नेगेटिव मार्किंग', detail: 'प्रत्येक गलत उत्तर पर 1/3 (-0.33) अंक कटौती' },
      { label: 'न्यूनतम योग्यता', detail: 'दोनों पेपरों में न्यूनतम 40% अंक अनिवार्य' },
    ],
    faqs: [
      {
        qHi: 'क्या राजस्थान लैब असिस्टेंट 2026 में नए 41 जिलों के अनुसार प्रश्न पूछे जाएंगे?',
        aHi: 'हाँ, राजस्थान के भूगोल, खनिज, नदियों, अभयारण्यों और स्थापत्य से जुड़े प्रश्नों में नवीनतम प्रशासनिक जिलों (41 जिले व 7 संभाग) का ज्ञान अत्यंत आवश्यक है।',
        qEn: 'Will Rajasthan Lab Assistant 2026 follow the 41-district pattern?',
        aEn: 'Yes, updated administrative boundaries across Rajasthan’s 41 districts and 7 divisions are essential for geography, history, and art-culture questions.',
      },
      {
        qHi: 'Lab Assistant Science पेपर के लिए कौन-सी किताबें सबसे अच्छी हैं?',
        aHi: 'Paper-2 (भौतिकी, रसायन और जीव विज्ञान) के लिए NCERT कक्षा 11वीं व 12वीं की पाठ्यपुस्तकें सबसे प्रामाणिक स्रोत हैं।',
        qEn: 'Which books are best for Lab Assistant Science Paper-2?',
        aEn: 'NCERT Class 11 and Class 12 Physics, Chemistry, and Biology textbooks are the primary authoritative syllabus source.',
      },
      {
        qHi: 'Lab Assistant के मॉक टेस्ट में नेगेटिव मार्किंग कैसे काम करती है?',
        aHi: 'हमारे CBT टेस्ट प्लेयर में RSMSSB के अनुसार -1/3 नेगेटिव मार्किंग पहले से सेट है, ताकि आप असली परीक्षा जैसा नेट स्कोर देख सकें।',
        qEn: 'Does the Lab Assistant test player include -1/3 negative marking?',
        aEn: 'Yes, our CBT player pre-configures RSMSSB’s -1/3 negative marking so your net score reflects actual exam conditions.',
      },
    ],
    relatedPostSlugs: ['first-update', 'ruhs-paramedical-nursing-syllabus'],
  },
  {
    slugPath: '/bstc-pre-deled-mock-test.html',
    examName: 'BSTC / Pre D.El.Ed',
    shortLabelHi: 'BSTC / Pre D.El.Ed',
    shortLabelEn: 'BSTC / Pre D.El.Ed',
    seoTitle: 'BSTC / Pre D.El.Ed 2026 Free Mock Test – Rajasthan GK & Aptitude | Janz Education',
    seoDescription:
      'Attempt free Rajasthan BSTC (Pre D.El.Ed) 2026 online mock tests covering Rajasthan GK, Teaching Aptitude (शिक्षण अभिरुचि), and instant analysis.',
    keywords:
      'BSTC Mock Test 2026, Pre D.El.Ed Free Online Test, BSTC Rajasthan GK Questions, BSTC Shikshan Abhiruchi MCQ',
    h1Hi: 'BSTC / Pre D.El.Ed 2026 — राजस्थान जीके व शिक्षण अभिरुचि मॉक टेस्ट',
    h1En: 'BSTC / Pre D.El.Ed 2026 — Rajasthan GK & Teaching Aptitude Mock Tests',
    introHi:
      'राजस्थान प्री डी.एल.एड. (BSTC 2026) प्रवेश परीक्षा में 450+ अंक लक्ष्य करने वाले छात्रों के लिए राजस्थान सामान्य ज्ञान और शिक्षण अभिरुचि के प्रमाणित ऑनलाइन प्रैक्टिस सेट।',
    introEn:
      'Practice high-scoring Rajasthan GK and Teaching Aptitude (Shikshan Abhiruchi) mock tests designed for Rajasthan BSTC / Pre D.El.Ed 2026 entrance aspirants.',
    patternRows: [
      { label: 'कुल प्रश्न व अंक', detail: '200 प्रश्न · 600 अंक (प्रत्येक प्रश्न 3 अंक का) · समय 3 घंटे' },
      { label: 'नेगेटिव मार्किंग', detail: 'कोई नेगेटिव मार्किंग नहीं (0 Negative Marking)' },
      { label: 'चार प्रमुख खंड', detail: 'मानसिक योग्यता (50), राजस्थान सामान्य ज्ञान (50), शिक्षण अभिरुचि (50), भाषा English+Hindi/Sanskrit (50)' },
      { label: 'लक्ष्य स्कोर (सरकारी कॉलेज)', detail: 'अच्छी रैंक व डाइट (DIET) कॉलेज के लिए 420–460+ अंक सुरक्षित माने जाते हैं' },
    ],
    faqs: [
      {
        qHi: 'क्या BSTC (Pre D.El.Ed) परीक्षा में नेगेटिव मार्किंग होती है?',
        aHi: 'नहीं, BSTC परीक्षा में कोई नेगेटिव मार्किंग नहीं होती, इसलिए विद्यार्थियों को सभी 200 प्रश्न हल करने चाहिए।',
        qEn: 'Is there negative marking in Rajasthan BSTC exam?',
        aEn: 'No, there is zero negative marking in BSTC / Pre D.El.Ed, so students should attempt all 200 questions.',
      },
      {
        qHi: 'BSTC में सबसे जल्दी स्कोर किस विषय से बढ़ता है?',
        aHi: 'शिक्षण अभिरुचि (50 प्रश्न = 150 अंक) और राजस्थान सामान्य ज्ञान (50 प्रश्न = 150 अंक) नियमित मॉक टेस्ट अभ्यास से सबसे तेज़ी से स्कोर बढ़ाते हैं।',
        qEn: 'Which sections boost BSTC scores fastest?',
        aEn: 'Teaching Aptitude (150 marks) and Rajasthan General Knowledge (150 marks) offer the fastest score gains through structured MCQ practice.',
      },
      {
        qHi: 'BSTC के लिए न्यूनतम शैक्षणिक योग्यता क्या है?',
        aHi: 'किसी मान्यता प्राप्त बोर्ड (RBSE/CBSE) से 12वीं कक्षा उत्तीर्ण होना आवश्यक है (सामान्य वर्ग 50%, आरक्षित वर्ग 45%)।',
        qEn: 'What is the eligibility for BSTC / Pre D.El.Ed?',
        aEn: 'Candidates must have passed Class 12th from a recognized board (50% for General and 45% for reserved categories).',
      },
    ],
    relatedPostSlugs: ['bstc-pre-deled-2026-syllabus-exam-pattern', 'first-update'],
  },
  {
    slugPath: '/ruhs-mmu-bsc-nursing-mock-test.html',
    examName: 'RUHS & MMU B.Sc Nursing',
    shortLabelHi: 'RUHS & MMU Nursing',
    shortLabelEn: 'RUHS & MMU B.Sc Nursing',
    seoTitle: 'RUHS & MMU B.Sc Nursing Entrance Mock Test 2026 (NCERT 12th) | Janz Education',
    seoDescription:
      'Practice free RUHS & MMU Jodhpur B.Sc Nursing 2026 entrance mock tests based strictly on NCERT Class 12th Biology, Chemistry, and Physics.',
    keywords:
      'RUHS BSc Nursing Mock Test 2026, MMU ET Nursing Practice Test, NCERT 12th Biology Chemistry Nursing MCQ, Rajasthan Nursing Entrance Quiz',
    h1Hi: 'RUHS व MMU B.Sc Nursing 2026 — NCERT 12th प्रवेश परीक्षा मॉक टेस्ट',
    h1En: 'RUHS & MMU B.Sc Nursing 2026 — NCERT Class 12th Entrance Mock Tests',
    introHi:
      'राजस्थान स्वास्थ्य विज्ञान विश्वविद्यालय (RUHS) और मारवाड़ मेडिकल यूनिवर्सिटी (MMU ET, जोधपुर) B.Sc Nursing व पैरामेडिकल प्रवेश परीक्षा के लिए NCERT कक्षा 12वीं आधारित प्रमाणित बायोलॉजी व केमिस्ट्री मॉक टेस्ट।',
    introEn:
      'Attempt NCERT Class 12th Biology and Chemistry mock tests tailored specifically for RUHS and Marwar Medical University (MMU ET) B.Sc Nursing entrance exams.',
    patternRows: [
      { label: 'कुल प्रश्न व अंक', detail: '100 प्रश्न · 100 अंक · अवधि 2 घंटे (बिना नेगेटिव मार्किंग)' },
      { label: 'विषयवार प्रश्न वितरण', detail: 'Biology (34 प्रश्न), Chemistry (33 प्रश्न), Physics (33 प्रश्न)' },
      { label: 'आधिकारिक पाठ्यक्रम', detail: 'पूर्णतः NCERT / RBSE कक्षा 12वीं (PCB) पर आधारित' },
      { label: 'प्रश्नपत्र माध्यम', detail: 'द्विभाषी (हिंदी और अंग्रेजी दोनों में)' },
    ],
    faqs: [
      {
        qHi: 'क्या RUHS और MMU B.Sc Nursing दोनों में NCERT कक्षा 12वीं से प्रश्न आते हैं?',
        aHi: 'हाँ, RUHS और MMU ET दोनों नर्सिंग प्रवेश परीक्षाओं का सिलेबस मुख्य रूप से NCERT/RBSE कक्षा 12वीं के फिजिक्स, केमिस्ट्री और बायोलॉजी पर आधारित होता है।',
        qEn: 'Do both RUHS and MMU B.Sc Nursing follow NCERT Class 12th syllabus?',
        aEn: 'Yes, both entrance examinations draw directly from NCERT/RBSE Class 12th Physics, Chemistry, and Biology.',
      },
      {
        qHi: 'क्या RUHS / MMU B.Sc Nursing प्रवेश परीक्षा में नेगेटिव मार्किंग है?',
        aHi: 'नहीं, इस प्रवेश परीक्षा में कोई नेगेटिव मार्किंग नहीं होती। प्रत्येक सही उत्तर पर 1 अंक मिलता है।',
        qEn: 'Is there negative marking in RUHS or MMU B.Sc Nursing entrance?',
        aEn: 'No, there is zero negative marking; every correct response awards +1 mark.',
      },
      {
        qHi: 'सरकारी नर्सिंग कॉलेज (SMS जयपुर / SNMC जोधपुर) के लिए कितने अंक चाहिए?',
        aHi: 'शीर्ष सरकारी नर्सिंग कॉलेजों में चयन के लिए सामान्यतः 75 से 85+ अंक (100 में से) एक सुरक्षित स्कोर माना जाता है।',
        qEn: 'What is a safe score for top government nursing colleges?',
        aEn: 'Scoring 75–85+ out of 100 is generally considered competitive for premier government B.Sc Nursing colleges.',
      },
    ],
    relatedPostSlugs: [
      'mmu-et-2026-syllabus-and-exam-pattern',
      'ruhs-paramedical-nursing-syllabus',
    ],
  },
  {
    slugPath: '/rbse-12th-mock-test.html',
    examName: 'RBSE Class 12th (Arts & Science)',
    shortLabelHi: 'RBSE Class 12th Board',
    shortLabelEn: 'RBSE Class 12th Board',
    seoTitle: 'RBSE Class 12th Arts & Science Online MCQ Mock Test 2026 | Janz Education',
    seoDescription:
      'Practice chapter-wise NCERT Class 12th History and Political Science objective MCQ mock tests for Rajasthan Board (RBSE) 2026 exams.',
    keywords:
      'RBSE 12th Mock Test 2026, RBSE 12th Arts History Political Science MCQ, Rajasthan Board Objective Questions Hindi',
    h1Hi: 'RBSE कक्षा 12वीं बोर्ड परीक्षा 2026 — NCERT वस्तुनिष्ठ (MCQ) मॉक टेस्ट',
    h1En: 'RBSE Class 12th Board Exam 2026 — NCERT Objective MCQ Mock Tests',
    introHi:
      'राजस्थान माध्यमिक शिक्षा बोर्ड (RBSE अजमेर) कक्षा 12वीं कला वर्ग (इतिहास व राजनीति विज्ञान) के विद्यार्थियों के लिए NCERT पाठ्यपुस्तकों पर आधारित अध्याय-वार वस्तुनिष्ठ मॉक टेस्ट।',
    introEn:
      'Sharpen your Rajasthan Board (RBSE) Class 12th Arts preparation with NCERT-based objective MCQ tests in History and Political Science.',
    patternRows: [
      { label: 'पाठ्यक्रम आधार', detail: 'RBSE द्वारा निर्धारित NCERT कक्षा 12वीं की मानक पाठ्यपुस्तकें' },
      { label: 'वस्तुनिष्ठ व अतिलघु प्रश्न', detail: 'बोर्ड पेपर के खंड-अ में वस्तुनिष्ठ MCQ से पूरे अंक अर्जित किए जा सकते हैं' },
      { label: 'न्यूनतम उत्तीर्णांक', detail: 'प्रत्येक विषय में थ्योरी व सत्रांक मिलाकर 33% (थ्योरी 80 में न्यूनतम 13 अंक)' },
      { label: 'प्रमुख लाभ', detail: 'बोर्ड परीक्षा के साथ-साथ CUET, BSTC व आगे की प्रतियोगी परीक्षाओं की मजबूत नींव' },
    ],
    faqs: [
      {
        qHi: 'RBSE 12वीं बोर्ड में 80 अंक के थ्योरी पेपर में पास होने के लिए कितने अंक चाहिए?',
        aHi: '20 सत्रांक (Sessional) पूरे मिलने की स्थिति में 80 अंकों के थ्योरी पेपर में कम से कम 13 अंक लाकर कुल 33/100 अंक से छात्र उत्तीर्ण हो जाता है।',
        qEn: 'What are the passing marks in RBSE 12th 80-mark theory paper?',
        aEn: 'With 20/20 internal sessional marks, scoring at least 13/80 in theory gives the required 33/100 aggregate passing score.',
      },
      {
        qHi: 'क्या ये 12वीं Arts के MCQ टेस्ट CUET व 2nd Grade में भी काम आते हैं?',
        aHi: 'बिल्कुल, क्योंकि NCERT कक्षा 12वीं इतिहास और राजनीति विज्ञान CUET, BSTC और RPSC परीक्षाओं का सीधा आधार हैं।',
        qEn: 'Do these Class 12th Arts MCQs also help with CUET and competitive exams?',
        aEn: 'Yes, NCERT Class 12th History and Political Science form the core foundation for CUET, BSTC, and RPSC exams.',
      },
      {
        qHi: 'क्या टेस्ट के बाद सही उत्तर की व्याख्या भी मिलती है?',
        aHi: 'हाँ, टेस्ट सबमिट करते ही हर प्रश्न का सही उत्तर और सरल हिंदी व्याख्या तुरंत दिख जाती है।',
        qEn: 'Are explanations shown after submitting the test?',
        aEn: 'Yes, detailed Hindi explanations for every question appear immediately on the scorecard screen.',
      },
    ],
    relatedPostSlugs: [
      'rbse-board-result-2026',
      'rbse-board-result-class-10-8-5-direct-link',
    ],
  },
];

export const EXAM_LANDING_BY_PATH = new Map<string, ExamLandingConfig>(
  EXAM_LANDING_PAGES.map((p) => [p.slugPath.toLowerCase(), p])
);

export const EXAM_LANDING_BY_NAME = new Map<string, ExamLandingConfig>(
  EXAM_LANDING_PAGES.map((p) => [p.examName.toLowerCase(), p])
);
