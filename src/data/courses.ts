import type { Course, Milestone, ScenarioConfig, FacilitatorStats, GovernmentStats } from '@/types';

export const courses: Course[] = [
  {
    id: 'understanding-money',
    title: 'Understanding Money',
    titleTranslations: {
      assamese: 'টকাৰ বোজা',
      bengali: 'টাকা বোঝা',
      hindi: 'पैसे को समझें',
      english: 'Understanding Money'
    },
    description: 'Learn the basics of money, its value, and how to use it wisely in daily life.',
    descriptionTranslations: {
      assamese: 'টকাৰ মৌলিক কথা, ইয়াৰ মূল্য আৰু দৈনন্দিন জীৱনত কেনেকৈ ব্যৱহাৰ কৰিব শিকক।',
      bengali: 'টাকার basics, এর মূল্য এবং দৈনন্দিন জীবনে কীভাবে ব্যবহার করতে হয় তা শিখুন।',
      hindi: 'पैसे की मूल बातें, इसका मूल्य और दैनिक जीवन में इसे कैसे समझदारी से इस्तेमाल करें।',
      english: 'Learn the basics of money, its value, and how to use it wisely in daily life.'
    },
    thumbnail: '💰',
    totalDuration: 45,
    difficulty: 'beginner',
    modules: [
      {
        id: 'what-is-money',
        title: 'What is Money?',
        titleTranslations: {
          assamese: 'টকা কি?',
          bengali: 'টাকা কি?',
          hindi: 'पैसा क्या है?',
          english: 'What is Money?'
        },
        duration: 15,
        isCompleted: false,
        content: [
          {
            id: 'intro',
            type: 'text',
            content: 'Money is a tool that helps us exchange goods and services. It comes in different forms - coins, notes, and digital money.'
          },
          {
            id: 'value',
            type: 'text',
            content: 'The value of money is not in having it, but in how we use it to improve our lives and our community.'
          }
        ]
      },
      {
        id: 'earning-money',
        title: 'Earning Money',
        titleTranslations: {
          assamese: 'টকা উপাৰ্জন',
          bengali: 'টাকা উপার্জন',
          hindi: 'पैसा कमाना',
          english: 'Earning Money'
        },
        duration: 15,
        isCompleted: false,
        content: []
      },
      {
        id: 'using-money',
        title: 'Using Money Wisely',
        titleTranslations: {
          assamese: 'বুদ্ধিমানৰে টকা ব্যৱহাৰ',
          bengali: 'বুদ্ধিমানের সাথে টাকা ব্যবহার',
          hindi: 'समझदारी से पैसा खर्च करना',
          english: 'Using Money Wisely'
        },
        duration: 15,
        isCompleted: false,
        content: []
      }
    ]
  },
  {
    id: 'saving-vs-investing',
    title: 'Saving vs Investing',
    titleTranslations: {
      assamese: 'সঞ্চয় বনাম বিনিয়োগ',
      bengali: 'সঞ্চয় বনাম বিনিয়োগ',
      hindi: 'बचत बनाम निवेश',
      english: 'Saving vs Investing'
    },
    description: 'Understand the difference between saving for short-term needs and investing for long-term goals.',
    descriptionTranslations: {
      assamese: 'চমু ম্যাদৰ প্ৰয়োজনৰ বাবে সঞ্চয় আৰু দীঘলীয়া লক্ষ্যৰ বাবে বিনিয়োগৰ পাৰ্থক্য বুজক।',
      bengali: 'স্বল্পমেয়াদী প্রয়োজনের জন্য সঞ্চয় এবং দীর্ঘমেয়াদী লক্ষ্যের জন্য বিনিয়োগের পার্থক্য বোঝা।',
      hindi: 'अल्पकालिक जरूरतों के लिए बचत और दीर्घकालिक लक्ष्यों के लिए निवेश के बीच अंतर समझें।',
      english: 'Understand the difference between saving for short-term needs and investing for long-term goals.'
    },
    thumbnail: '🏦',
    totalDuration: 60,
    difficulty: 'beginner',
    modules: [
      {
        id: 'what-is-saving',
        title: 'What is Saving?',
        titleTranslations: {
          assamese: 'সঞ্চয় কি?',
          bengali: 'সঞ্চয় কি?',
          hindi: 'बचत क्या है?',
          english: 'What is Saving?'
        },
        duration: 20,
        isCompleted: false,
        content: []
      },
      {
        id: 'what-is-investing',
        title: 'What is Investing?',
        titleTranslations: {
          assamese: 'বিনিয়োগ কি?',
          bengali: 'বিনিয়োগ কি?',
          hindi: 'निवेश क्या है?',
          english: 'What is Investing?'
        },
        duration: 20,
        isCompleted: false,
        content: []
      },
      {
        id: 'when-to-save',
        title: 'When to Save, When to Invest',
        titleTranslations: {
          assamese: 'কেতিয়া সঞ্চয়, কেতিয়া বিনিয়োগ',
          bengali: 'কখন সঞ্চয়, কখন বিনিয়োগ',
          hindi: 'कब बचत, कब निवेश',
          english: 'When to Save, When to Invest'
        },
        duration: 20,
        isCompleted: false,
        content: []
      }
    ]
  },
  {
    id: 'risk-awareness',
    title: 'Risk Awareness',
    titleTranslations: {
      assamese: 'জোখমৰ সচেতনতা',
      bengali: 'ঝুঁকি সচেতনতা',
      hindi: 'जोखम जागरूकता',
      english: 'Risk Awareness'
    },
    description: 'Learn about financial risks, fraud prevention, and how to protect your hard-earned money.',
    descriptionTranslations: {
      assamese: 'আৰ্থিক জোখম, প্রতাৰণা প্রতিৰোধ আৰু কিদৰে আপোনাৰ উপাৰ্জন ৰক্ষা কৰিব শিকক।',
      bengali: 'আর্থিক ঝুঁকি, প্রতারণা প্রতিরোধ এবং কীভাবে আপনার উপার্জন রক্ষা করতে হয় তা শিখুন।',
      hindi: 'वित्तीय जोखम, धोखाधड़ी से बचाव और अपनी कमाई को कैसे सुरक्षित रखें।',
      english: 'Learn about financial risks, fraud prevention, and how to protect your hard-earned money.'
    },
    thumbnail: '🛡️',
    totalDuration: 50,
    difficulty: 'intermediate',
    modules: [
      {
        id: 'common-scams',
        title: 'Common Financial Scams',
        titleTranslations: {
          assamese: 'সাধাৰণ আৰ্থিক প্রতাৰণা',
          bengali: 'সাধারণ আর্থিক প্রতারণা',
          hindi: 'आम वित्तीय धोखाधड़ी',
          english: 'Common Financial Scams'
        },
        duration: 15,
        isCompleted: false,
        content: []
      },
      {
        id: 'protect-yourself',
        title: 'How to Protect Yourself',
        titleTranslations: {
          assamese: 'নিজক কিদৰে সুৰক্ষিত ৰাখিব',
          bengali: 'নিজেকে কীভাবে সুরক্ষিত রাখবেন',
          hindi: 'खुद को कैसे सुरक्षित रखें',
          english: 'How to Protect Yourself'
        },
        duration: 20,
        isCompleted: false,
        content: []
      },
      {
        id: 'safe-practices',
        title: 'Safe Money Practices',
        titleTranslations: {
          assamese: 'সুৰক্ষিত টকাৰ চৰ্ত',
          bengali: 'নিরাপদ টাকার অনুশীলন',
          hindi: 'सुरक्षित पैसे के तरीके',
          english: 'Safe Money Practices'
        },
        duration: 15,
        isCompleted: false,
        content: []
      }
    ]
  },
  {
    id: 'budgeting-basics',
    title: 'Budgeting Basics',
    titleTranslations: {
      assamese: 'বাজেটৰ মৌলিক কথা',
      bengali: 'বাজেটের মৌলিক বিষয়',
      hindi: 'बजट की मूल बातें',
      english: 'Budgeting Basics'
    },
    description: 'Create a simple budget to manage your income and expenses effectively.',
    descriptionTranslations: {
      assamese: 'আপোনাৰ আয় আৰু খৰচ কাৰ্যকৰীভাৱে পৰিচালনা কৰিবলৈ এটা সহজ বাজেট তৈয়াৰ কৰক।',
      bengali: 'আপনার আয় এবং ব্যয় কার্যকরভাবে পরিচালনার জন্য একটি সহজ বাজেট তৈরি করুন।',
      hindi: 'अपनी आय और व्यय को प्रभावी ढंग से प्रबंधित करने के लिए एक सरल बजट बनाएं।',
      english: 'Create a simple budget to manage your income and expenses effectively.'
    },
    thumbnail: '📊',
    totalDuration: 40,
    difficulty: 'beginner',
    modules: [
      {
        id: 'income-expenses',
        title: 'Understanding Income & Expenses',
        titleTranslations: {
          assamese: 'আয় আৰু খৰচ বোজা',
          bengali: 'আয় এবং ব্যয় বোঝা',
          hindi: 'आय और व्यय समझें',
          english: 'Understanding Income & Expenses'
        },
        duration: 15,
        isCompleted: false,
        content: []
      },
      {
        id: 'creating-budget',
        title: 'Creating Your Budget',
        titleTranslations: {
          assamese: 'আপোনাৰ বাজেট তৈয়াৰ কৰা',
          bengali: 'আপনার বাজেট তৈরি করা',
          hindi: 'अपना बजट बनाना',
          english: 'Creating Your Budget'
        },
        duration: 15,
        isCompleted: false,
        content: []
      },
      {
        id: 'sticking-budget',
        title: 'Sticking to Your Budget',
        titleTranslations: {
          assamese: 'বাজেটত থকা',
          bengali: 'বাজেটে থাকা',
          hindi: 'बजट पर कायम रहना',
          english: 'Sticking to Your Budget'
        },
        duration: 10,
        isCompleted: false,
        content: []
      }
    ]
  }
];

export const milestones: Milestone[] = [
  {
    id: 'start',
    title: 'Started Learning',
    titleTranslations: {
      assamese: 'শিক্ষা আৰম্ভ কৰা',
      bengali: 'শেখা শুরু',
      hindi: 'सीखना शुरू किया',
      english: 'Started Learning'
    },
    icon: '🌱',
    isCompleted: true,
    isCurrent: false,
    date: new Date('2024-01-15')
  },
  {
    id: 'first-course',
    title: 'First Course Completed',
    titleTranslations: {
      assamese: 'প্ৰথম পাঠ্যক্ৰম সম্পূৰ্ণ',
      bengali: 'প্রথম কোর্স সম্পূর্ণ',
      hindi: 'पहला कोर्स पूरा किया',
      english: 'First Course Completed'
    },
    icon: '🎯',
    isCompleted: true,
    isCurrent: false,
    date: new Date('2024-01-20')
  },
  {
    id: 'budgeting',
    title: 'Budgeting Basics Completed',
    titleTranslations: {
      assamese: 'বাজেটৰ মৌলিক কথা সম্পূৰ্ণ',
      bengali: 'বাজেটের মৌলিক বিষয় সম্পূর্ণ',
      hindi: 'बजट की मूल बातें पूरी',
      english: 'Budgeting Basics Completed'
    },
    icon: '💡',
    isCompleted: true,
    isCurrent: false,
    date: new Date('2024-01-25')
  },
  {
    id: 'saving',
    title: 'Saving Goal Set',
    titleTranslations: {
      assamese: 'সঞ্চয়ৰ লক্ষ্য নিৰ্ধাৰণ',
      bengali: 'সঞ্চয়ের লক্ষ্য নির্ধারণ',
      hindi: 'बचत का लक्ष्य निर्धारित',
      english: 'Saving Goal Set'
    },
    icon: '🏆',
    isCompleted: false,
    isCurrent: true
  },
  {
    id: 'expert',
    title: 'Financial Literacy Achieved',
    titleTranslations: {
      assamese: 'আৰ্থিক সাক্ষৰতা অৰ্জন',
      bengali: 'আর্থিক সাক্ষরতা অর্জন',
      hindi: 'वित्तीय साक्षरता प्राप्त',
      english: 'Financial Literacy Achieved'
    },
    icon: '🎓',
    isCompleted: false,
    isCurrent: false
  }
];

export const scenarios: ScenarioConfig[] = [
  {
    id: 'savings-goal',
    title: 'If I save ₹X every month...',
    titleTranslations: {
      assamese: 'যদি মই প্ৰতি মাহে ₹X সঞ্চয় কৰোঁ...',
      bengali: 'যদি আমি প্রতি মাসে ₹X সঞ্চয় করি...',
      hindi: 'अगर मैं हर महीने ₹X बचाऊं...',
      english: 'If I save ₹X every month...'
    },
    minValue: 100,
    maxValue: 5000,
    step: 100,
    defaultValue: 500,
    unit: '₹',
    visualOutcome: 'piggybank'
  },
  {
    id: 'education-goal',
    title: "Saving for child's education",
    titleTranslations: {
      assamese: 'সন্তানৰ শিক্ষাৰ বাবে সঞ্চয়',
      bengali: 'সন্তানের শিক্ষার জন্য সঞ্চয়',
      hindi: 'बच्चे की शिक्षा के लिए बचत',
      english: "Saving for child's education"
    },
    minValue: 1,
    maxValue: 20,
    step: 1,
    defaultValue: 5,
    unit: 'years',
    visualOutcome: 'education'
  },
  {
    id: 'home-goal',
    title: 'Building a home fund',
    titleTranslations: {
      assamese: 'ঘৰ নিৰ্মাণৰ তহবিল',
      bengali: 'বাড়ি তৈরির তহবিল',
      hindi: 'घर निर्माण कोष',
      english: 'Building a home fund'
    },
    minValue: 1000,
    maxValue: 50000,
    step: 1000,
    defaultValue: 5000,
    unit: '₹',
    visualOutcome: 'house'
  }
];

export const facilitatorStats: FacilitatorStats = {
  totalSHGs: 24,
  womenTrained: 286,
  activeLearners: 156,
  completionRate: 68
};

export const governmentStats: GovernmentStats = {
  totalSHGsOnboarded: 1247,
  totalWomenTrained: 15234,
  programReach: 89,
  literacyImprovementIndex: 72,
  districtWiseData: [
    { district: 'Kamrup', shgsCount: 156, womenCount: 1892, completionRate: 75 },
    { district: 'Dibrugarh', shgsCount: 134, womenCount: 1623, completionRate: 68 },
    { district: 'Jorhat', shgsCount: 98, womenCount: 1187, completionRate: 71 },
    { district: 'Nagaon', shgsCount: 167, womenCount: 2012, completionRate: 64 },
    { district: 'Cachar', shgsCount: 89, womenCount: 1078, completionRate: 59 },
    { district: 'Sonitpur', shgsCount: 112, womenCount: 1356, completionRate: 73 },
    { district: 'Lakhimpur', shgsCount: 76, womenCount: 921, completionRate: 66 },
    { district: 'Sivasagar', shgsCount: 67, womenCount: 812, completionRate: 70 }
  ]
};

export const translations: Record<string, Record<string, string>> = {
  english: {
    welcome: 'Welcome',
    chooseLanguage: 'Choose Your Language',
    learner: 'I am an SHG Learner',
    facilitator: 'Facilitator',
    government: 'Government Official',
    name: 'Your Name',
    groupId: 'Group ID',
    continue: 'Continue',
    start: 'Start Learning',
    myLearning: 'My Learning Journey',
    progress: 'Progress',
    completed: 'Completed',
    modules: 'Modules',
    minutes: 'minutes',
    listen: 'Listen to this lesson',
    disclaimer: 'This platform is for financial education and skill awareness only.',
    noAdvice: 'This platform does not provide investment advice or facilitate transactions.',
    dashboard: 'Dashboard',
    courses: 'Courses',
    profile: 'Profile',
    logout: 'Logout',
    overallProgress: 'Overall Progress',
    continueLearning: 'Continue Learning',
    startCourse: 'Start Course',
    module: 'Module',
    of: 'of',
    previous: 'Previous',
    next: 'Next',
    totalSHGs: 'Total SHGs',
    womenTrained: 'Women Trained',
    activeLearners: 'Active Learners',
    completionRate: 'Completion Rate',
    programReach: 'Program Reach',
    literacyIndex: 'Literacy Improvement Index',
    district: 'District',
    selectRole: 'Select Your Role',
    enterDetails: 'Enter Your Details',
    welcomeBack: 'Welcome Back',
    yourProgress: 'Your Progress',
    save: 'Save',
    cancel: 'Cancel',
    settings: 'Settings',
    help: 'Help',
    contact: 'Contact Support',
    about: 'About',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use'
  },
  hindi: {
    welcome: 'स्वागत है',
    chooseLanguage: 'अपनी भाषा चुनें',
    learner: 'मैं SHG शिक्षार्थी हूं',
    facilitator: 'सुविधा प्रदाता',
    government: 'सरकारी अधिकारी',
    name: 'आपका नाम',
    groupId: 'समूह आईडी',
    continue: 'जारी रखें',
    start: 'सीखना शुरू करें',
    myLearning: 'मेरी सीखने की यात्रा',
    progress: 'प्रगति',
    completed: 'पूरा हुआ',
    modules: 'मॉड्यूल',
    minutes: 'मिनट',
    listen: 'इस पाठ को सुनें',
    disclaimer: 'यह प्लेटफॉर्म केवल वित्तीय शिक्षा और कौशल जागरूकता के लिए है।',
    noAdvice: 'यह प्लेटफॉर्म निवेश सलाह प्रदान नहीं करता है या लेनदेन की सुविधा नहीं देता है।',
    dashboard: 'डैशबोर्ड',
    courses: 'पाठ्यक्रम',
    profile: 'प्रोफाइल',
    logout: 'लॉगआउट',
    overallProgress: 'कुल प्रगति',
    continueLearning: 'सीखना जारी रखें',
    startCourse: 'पाठ्यक्रम शुरू करें',
    module: 'मॉड्यूल',
    of: 'का',
    previous: 'पिछला',
    next: 'अगला',
    totalSHGs: 'कुल SHG',
    womenTrained: 'प्रशिक्षित महिलाएं',
    activeLearners: 'सक्रिय शिक्षार्थी',
    completionRate: 'पूर्णता दर',
    programReach: 'कार्यक्रम पहुंच',
    literacyIndex: 'साक्षरता सुधार सूचकांक',
    district: 'जिला',
    selectRole: 'अपनी भूमिका चुनें',
    enterDetails: 'अपना विवरण दर्ज करें',
    welcomeBack: 'वापसी पर स्वागत',
    yourProgress: 'आपकी प्रगति',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    settings: 'सेटिंग्स',
    help: 'मदद',
    contact: 'सहायता से संपर्क करें',
    about: 'के बारे में',
    privacy: 'गोपनीयता नीति',
    terms: 'उपयोग की शर्तें'
  },
  assamese: {
    welcome: 'স্বাগতম',
    chooseLanguage: 'আপোনাৰ ভাষা বাছনি কৰক',
    learner: 'মই এজন SHG শিক্ষাৰ্থী',
    facilitator: 'সুবিধা প্ৰদানকাৰী',
    government: 'চৰকাৰী কৰ্মচাৰী',
    name: 'আপোনাৰ নাম',
    groupId: 'গোট আইডি',
    continue: 'অব্যাহত ৰাখক',
    start: 'শিক্ষা আৰম্ভ কৰক',
    myLearning: 'মোৰ শিক্ষা যাত্ৰা',
    progress: 'প্ৰগতি',
    completed: 'সম্পূৰ্ণ',
    modules: 'মডিউল',
    minutes: 'মিনিট',
    listen: 'এই পাঠ শুনক',
    disclaimer: 'এই প্লেটফৰ্ম কেৱল আৰ্থিক শিক্ষা আৰু দক্ষতা সচেতনতাৰ বাবে।',
    noAdvice: 'এই প্লেটফৰ্মে বিনিয়োগৰ পৰামৰ্শ প্ৰদান নকৰে বা লেনদেন সুবিধা নকৰে।',
    dashboard: 'ড্যাশবোৰ্ড',
    courses: 'পাঠ্যক্ৰম',
    profile: 'প্ৰফাইল',
    logout: 'লগআউট',
    overallProgress: 'সামগ্ৰিক প্ৰগতি',
    continueLearning: 'শিক্ষা অব্যাহত ৰাখক',
    startCourse: 'পাঠ্যক্ৰম আৰম্ভ কৰক',
    module: 'মডিউল',
    of: 'ৰ',
    previous: 'পিছৰ',
    next: 'পৰবৰ্তী',
    totalSHGs: 'মুঠ SHG',
    womenTrained: 'প্ৰশিক্ষিত মহিলা',
    activeLearners: 'সক্ৰিয় শিক্ষাৰ্থী',
    completionRate: 'সম্পূৰ্ণতাৰ হাৰ',
    programReach: 'কাৰ্যক্ৰমৰ পহঁচ',
    literacyIndex: 'সাক্ষৰতা উন্নতি সূচকাংক',
    district: 'জিলা',
    selectRole: 'আপোনাৰ ভূমিকা বাছনি কৰক',
    enterDetails: 'আপোনাৰ বিৱৰণ দিয়ক',
    welcomeBack: 'পুনৰ স্বাগতম',
    yourProgress: 'আপোনাৰ প্ৰগতি',
    save: 'সঞ্চয় কৰক',
    cancel: 'বাতিল কৰক',
    settings: 'ছেটিংছ',
    help: 'সহায়',
    contact: 'সহায়ৰ সৈতে যোগাযোগ কৰক',
    about: 'বিষয়ে',
    privacy: 'গোপনীয়তা নীতি',
    terms: 'ব্যৱহাৰৰ চৰ্ত'
  },
  bengali: {
    welcome: 'স্বাগতম',
    chooseLanguage: 'আপনার ভাষা নির্বাচন করুন',
    learner: 'আমি একজন SHG শিক্ষার্থী',
    facilitator: 'সুবিধা প্রদানকারী',
    government: 'সরকারি কর্মচারী',
    name: 'আপনার নাম',
    groupId: 'গ্রুপ আইডি',
    continue: 'চালিয়ে যান',
    start: 'শেখা শুরু করুন',
    myLearning: 'আমার শেখার যাত্রা',
    progress: 'অগ্রগতি',
    completed: 'সম্পূর্ণ',
    modules: 'মডিউল',
    minutes: 'মিনিট',
    listen: 'এই পাঠ শুনুন',
    disclaimer: 'এই প্ল্যাটফর্ম শুধুমাত্র আর্থিক শিক্ষা এবং দক্ষতা সচেতনতার জন্য।',
    noAdvice: 'এই প্ল্যাটফর্ম বিনিয়োগ পরামর্শ প্রদান করে না বা লেনদেন সুবিধা করে না।',
    dashboard: 'ড্যাশবোর্ড',
    courses: 'কোর্স',
    profile: 'প্রোফাইল',
    logout: 'লগআউট',
    overallProgress: 'সামগ্রিক অগ্রগতি',
    continueLearning: 'শেখা চালিয়ে যান',
    startCourse: 'কোর্স শুরু করুন',
    module: 'মডিউল',
    of: 'এর',
    previous: 'আগের',
    next: 'পরবর্তী',
    totalSHGs: 'মোট SHG',
    womenTrained: 'প্রশিক্ষিত মহিলা',
    activeLearners: 'সক্রিয় শিক্ষার্থী',
    completionRate: 'সম্পূর্ণতার হার',
    programReach: 'প্রোগ্রামের পৌঁছনো',
    literacyIndex: 'সাক্ষরতা উন্নতি সূচকাংক',
    district: 'জেলা',
    selectRole: 'আপনার ভূমিকা নির্বাচন করুন',
    enterDetails: 'আপনার বিবরণ লিখুন',
    welcomeBack: 'আবার স্বাগতম',
    yourProgress: 'আপনার অগ্রগতি',
    save: 'সংরক্ষণ করুন',
    cancel: 'বাতিল করুন',
    settings: 'সেটিংস',
    help: 'সাহায্য',
    contact: 'সহায়তার সাথে যোগাযোগ করুন',
    about: 'সম্পর্কে',
    privacy: 'গোপনীয়তা নীতি',
    terms: 'ব্যবহারের শর্তাবলী'
  }
};

export const getTranslation = (key: string, language: string): string => {
  const langTranslations = translations[language] || translations.english;
  return langTranslations[key] || translations.english[key] || key;
};
