const API_URL = "http://192.168.31.30:5000";

let alarmTime = "";
let alarmSound = null;
let isAlarmRinging = false;
let autoStopTimer = null;
let activeNotification = null;
let lastAlarmMinute = "";

/* ================= LANGUAGE DATA ================= */

const LANG = {
    english: {
        title: "⏰ Smart Alarm Assistant",
        subtitle: "Your daily wake-up partner",

        navHome: "Home",
        navAlarm: "Alarm",
        navPlanner: "Planner",
        navSleep: "Sleep",
        navProfile: "Profile",
        navSettings: "Settings",

        dashboard: "🏠 Dashboard",
        alarmSetup: "⏰ Alarm Setup",
        planner: "📚 Daily Planner",
        sleepTracker: "😴 Sleep Tracker",
        profile: "👤 Profile",
        settings: "⚙️ Settings",

        nextAlarm: "Next Alarm",
        user: "👤 User",
        importantEvent: "📅 Important Event",
        mainGoal: "🎯 Main Goal",
        sleep: "Sleep",
        streak: "🔥 Streak",
        progress: "📊 Progress",
        countdown: "📘 Event Countdown",
        badge: "🏆 Badge",
        sleepScore: "😴 Sleep Score",
        motivation: "✨ Motivation",
        weeklyReport: "📅 Weekly Report",
        achievement: "🏅 Achievement Level",
        monthlyAnalytics: "📈 Monthly Analytics",

        darkMode: "Dark Mode",
        toggleDark: "Toggle Dark Mode",
        notifications: "🔔 Notifications",
        alarmSound: "🎵 Alarm Sound",
        alarmVolume: "🔊 Alarm Volume",
        language: "🌍 Language",
        allowNotifications: "Allow Notifications",
        testSound: "Test Alarm Sound",

        wakeUpTime: "Wake-up Time",
        todayMainGoal: "Today's Main Goal",
        task1Label: "Task 1",
        task2Label: "Task 2",
        task3Label: "Task 3",
        completed: "Completed",
        sleepTime: "Sleep Time",
        eventDate: "Event Date",
        sleepTip: "Sleep Tip",
        sleepTipText: "Try to sleep around 7–8 hours daily.",

        name: "Name",
        userType: "User Type",
        courseRole: "Course / Work Role",
        collegeCompany: "College / Company",
        gender: "Gender",
        saveProfile: "Save Profile",

        alarmRinging: "🔊 Alarm Ringing...",
        wakeUp: "WAKE UP",
        alarmStopped: "Alarm stopped automatically",
        notificationText: "Wake up! Your alarm is ringing.",
        welcome: "Welcome, ",
        notSet: "Not Set",
        notAdded: "Not Added",
        noGoal: "No Goal",
        setAlarm: "Set Smart Alarm",
        setNewAlarm: "Set New Alarm",
        alarmSetFor: "Alarm set for",
        selectAlarm: "Please select alarm time",

        days: "Days",
        daysLeft: "Days Left",
        today: "Today",
        datePassed: "Date Passed",
        studyDays: "Study Days",
        sleepScoreText: "Sleep Score",
        beginner: "Beginner Learner",
        improving: "Improving Learner",
        consistent: "Consistent User",
        topPerformer: "Top Performer",
        taskMaster: "Task Master",
        noBadge: "No Badge",
        updateStreak: "Update Streak",
        progressCompleted: "Completed",
        completeOneTask: "Complete at least one task to update streak",
        streakUpdated: "Streak updated!",
        profileSaved: "Profile Saved Successfully",

        placeholderEvent: "Example: Exam, Meeting, Interview, Client Call",
        placeholderGoal: "Example: Study, Office Work, Business Plan, Exercise",
        placeholderTask1: "Enter task 1",
        placeholderTask2: "Enter task 2",
        placeholderTask3: "Enter task 3",
        placeholderName: "Enter your name",
        placeholderCourse: "Example: Student, Employee, Business Owner",
        placeholderCollege: "Enter your college or company",

        optionOn: "ON",
        optionOff: "OFF",
        optionClassic: "Classic Bell",
        optionSchool: "School Bell",
        optionNature: "Nature Sound",
        optionMotivation: "Motivation Sound",
        optionEmergency: "Emergency Sound",
        optionStudent: "👩‍🎓 Student",
        optionWorking: "👨‍💼 Working Person",
        optionBusiness: "👨‍💻 Business Person",
        optionGeneral: "🏠 General User",
        optionMale: "Male",
        optionFemale: "Female",
        optionOther: "Other",

        excellentSleep: "Excellent Sleep",
        goodSleep: "Good Sleep",
        averageSleep: "Average Sleep",
        improveSleep: "Improve Sleep",
        sleptFor: "You slept for",
        hours: "hours",
        requiredSleep: "Required sleep is 8 hours"
    },

    telugu: {
        title: "⏰ స్మార్ట్ అలారం అసిస్టెంట్",
        subtitle: "మీ రోజువారీ మేల్కొలుపు సహాయకుడు",
        navHome: "హోమ్",
        navAlarm: "అలారం",
        navPlanner: "ప్లానర్",
        navSleep: "నిద్ర",
        navProfile: "ప్రొఫైల్",
        navSettings: "సెట్టింగ్స్",
        dashboard: "🏠 డ్యాష్‌బోర్డ్",
        alarmSetup: "⏰ అలారం సెటప్",
        planner: "📚 డైలీ ప్లానర్",
        sleepTracker: "😴 నిద్ర ట్రాకర్",
        profile: "👤 ప్రొఫైల్",
        settings: "⚙️ సెట్టింగ్స్",
        nextAlarm: "తదుపరి అలారం",
        user: "👤 యూజర్",
        importantEvent: "📅 ముఖ్యమైన ఈవెంట్",
        mainGoal: "🎯 ప్రధాన లక్ష్యం",
        sleep: "నిద్ర",
        streak: "🔥 స్ట్రీక్",
        progress: "📊 పురోగతి",
        countdown: "📘 ఈవెంట్ కౌంట్‌డౌన్",
        badge: "🏆 బ్యాడ్జ్",
        sleepScore: "😴 నిద్ర స్కోర్",
        motivation: "✨ ప్రేరణ",
        weeklyReport: "📅 వారపు రిపోర్ట్",
        achievement: "🏅 సాధన స్థాయి",
        monthlyAnalytics: "📈 నెలవారీ విశ్లేషణ",
        darkMode: "డార్క్ మోడ్",
        toggleDark: "డార్క్ మోడ్ మార్చు",
        notifications: "🔔 నోటిఫికేషన్స్",
        alarmSound: "🎵 అలారం శబ్దం",
        alarmVolume: "🔊 అలారం వాల్యూమ్",
        language: "🌍 భాష",
        allowNotifications: "నోటిఫికేషన్స్ అనుమతించండి",
        testSound: "అలారం శబ్దాన్ని పరీక్షించండి",
        wakeUpTime: "మేల్కొనే సమయం",
        todayMainGoal: "ఈరోజు ప్రధాన లక్ష్యం",
        task1Label: "పని 1",
        task2Label: "పని 2",
        task3Label: "పని 3",
        completed: "పూర్తయింది",
        sleepTime: "నిద్ర సమయం",
        eventDate: "ఈవెంట్ తేదీ",
        sleepTip: "నిద్ర చిట్కా",
        sleepTipText: "రోజూ 7–8 గంటలు నిద్రపోవడానికి ప్రయత్నించండి.",
        name: "పేరు",
        userType: "యూజర్ రకం",
        courseRole: "కోర్స్ / పని పాత్ర",
        collegeCompany: "కాలేజ్ / కంపెనీ",
        gender: "లింగం",
        saveProfile: "ప్రొఫైల్ సేవ్ చేయండి",
        alarmRinging: "🔊 అలారం మోగుతోంది...",
        wakeUp: "లేవండి",
        alarmStopped: "అలారం ఆటోమేటిక్‌గా ఆగిపోయింది",
        notificationText: "లేవండి! మీ అలారం మోగుతోంది.",
        welcome: "స్వాగతం, ",
        notSet: "సెట్ చేయలేదు",
        notAdded: "జోడించలేదు",
        noGoal: "లక్ష్యం లేదు",
        setAlarm: "స్మార్ట్ అలారం సెట్ చేయండి",
        setNewAlarm: "కొత్త అలారం సెట్ చేయండి",
        alarmSetFor: "అలారం సెట్ చేసిన సమయం",
        selectAlarm: "దయచేసి అలారం సమయం ఎంచుకోండి",
        days: "రోజులు",
        daysLeft: "రోజులు మిగిలి ఉన్నాయి",
        today: "ఈరోజు",
        datePassed: "తేదీ ముగిసింది",
        studyDays: "చదువు రోజులు",
        sleepScoreText: "నిద్ర స్కోర్",
        beginner: "ప్రారంభ విద్యార్థి",
        improving: "మెరుగవుతున్న విద్యార్థి",
        consistent: "నిరంతర వినియోగదారు",
        topPerformer: "టాప్ పర్ఫార్మర్",
        taskMaster: "పని మాస్టర్",
        noBadge: "బ్యాడ్జ్ లేదు",
        updateStreak: "స్ట్రీక్ అప్‌డేట్ చేయండి",
        progressCompleted: "పూర్తయింది",
        completeOneTask: "స్ట్రీక్ అప్‌డేట్ చేయడానికి కనీసం ఒక పని పూర్తి చేయండి",
        streakUpdated: "స్ట్రీక్ అప్‌డేట్ అయింది!",
        profileSaved: "ప్రొఫైల్ విజయవంతంగా సేవ్ అయింది",
        placeholderEvent: "ఉదాహరణ: పరీక్ష, మీటింగ్, ఇంటర్వ్యూ, కాల్",
        placeholderGoal: "ఉదాహరణ: చదువు, ఆఫీస్ పని, బిజినెస్ ప్లాన్, వ్యాయామం",
        placeholderTask1: "పని 1 నమోదు చేయండి",
        placeholderTask2: "పని 2 నమోదు చేయండి",
        placeholderTask3: "పని 3 నమోదు చేయండి",
        placeholderName: "మీ పేరు నమోదు చేయండి",
        placeholderCourse: "ఉదాహరణ: విద్యార్థి, ఉద్యోగి, బిజినెస్ ఓనర్",
        placeholderCollege: "మీ కాలేజ్ లేదా కంపెనీ నమోదు చేయండి",
        optionOn: "ఆన్",
        optionOff: "ఆఫ్",
        optionClassic: "సాధారణ బెల్",
        optionSchool: "స్కూల్ బెల్",
        optionNature: "ప్రకృతి శబ్దం",
        optionMotivation: "ప్రేరణ శబ్దం",
        optionEmergency: "అత్యవసర శబ్దం",
        optionStudent: "👩‍🎓 విద్యార్థి",
        optionWorking: "👨‍💼 ఉద్యోగి",
        optionBusiness: "👨‍💻 బిజినెస్ వ్యక్తి",
        optionGeneral: "🏠 సాధారణ యూజర్",
        optionMale: "పురుషుడు",
        optionFemale: "స్త్రీ",
        optionOther: "ఇతరులు",
        excellentSleep: "అద్భుతమైన నిద్ర",
        goodSleep: "మంచి నిద్ర",
        averageSleep: "సగటు నిద్ర",
        improveSleep: "నిద్రను మెరుగుపరచండి",
        sleptFor: "మీరు నిద్రపోయిన సమయం",
        hours: "గంటలు",
        requiredSleep: "అవసరమైన నిద్ర 8 గంటలు"
    },

    hindi: {
        title: "⏰ स्मार्ट अलार्म असिस्टेंट",
        subtitle: "आपका दैनिक उठने का साथी",
        navHome: "होम",
        navAlarm: "अलार्म",
        navPlanner: "प्लानर",
        navSleep: "नींद",
        navProfile: "प्रोफाइल",
        navSettings: "सेटिंग्स",
        dashboard: "🏠 डैशबोर्ड",
        alarmSetup: "⏰ अलार्म सेटअप",
        planner: "📚 डेली प्लानर",
        sleepTracker: "😴 स्लीप ट्रैकर",
        profile: "👤 प्रोफाइल",
        settings: "⚙️ सेटिंग्स",
        nextAlarm: "अगला अलार्म",
        user: "👤 यूज़र",
        importantEvent: "📅 महत्वपूर्ण इवेंट",
        mainGoal: "🎯 मुख्य लक्ष्य",
        sleep: "नींद",
        streak: "🔥 स्ट्रीक",
        progress: "📊 प्रगति",
        countdown: "📘 इवेंट काउंटडाउन",
        badge: "🏆 बैज",
        sleepScore: "😴 स्लीप स्कोर",
        motivation: "✨ प्रेरणा",
        weeklyReport: "📅 साप्ताहिक रिपोर्ट",
        achievement: "🏅 उपलब्धि स्तर",
        monthlyAnalytics: "📈 मासिक विश्लेषण",
        darkMode: "डार्क मोड",
        toggleDark: "डार्क मोड बदलें",
        notifications: "🔔 नोटिफिकेशन",
        alarmSound: "🎵 अलार्म साउंड",
        alarmVolume: "🔊 अलार्म वॉल्यूम",
        language: "🌍 भाषा",
        allowNotifications: "नोटिफिकेशन अनुमति दें",
        testSound: "अलार्म साउंड टेस्ट करें",
        wakeUpTime: "जागने का समय",
        todayMainGoal: "आज का मुख्य लक्ष्य",
        task1Label: "कार्य 1",
        task2Label: "कार्य 2",
        task3Label: "कार्य 3",
        completed: "पूरा हुआ",
        sleepTime: "सोने का समय",
        eventDate: "इवेंट तारीख",
        sleepTip: "नींद सुझाव",
        sleepTipText: "रोज़ 7–8 घंटे सोने की कोशिश करें।",
        name: "नाम",
        userType: "यूज़र प्रकार",
        courseRole: "कोर्स / काम की भूमिका",
        collegeCompany: "कॉलेज / कंपनी",
        gender: "लिंग",
        saveProfile: "प्रोफाइल सेव करें",
        alarmRinging: "🔊 अलार्म बज रहा है...",
        wakeUp: "उठिए",
        alarmStopped: "अलार्म अपने आप बंद हो गया",
        notificationText: "उठिए! आपका अलार्म बज रहा है।",
        welcome: "स्वागत है, ",
        notSet: "सेट नहीं",
        notAdded: "जोड़ा नहीं गया",
        noGoal: "कोई लक्ष्य नहीं",
        setAlarm: "स्मार्ट अलार्म सेट करें",
        setNewAlarm: "नया अलार्म सेट करें",
        alarmSetFor: "अलार्म सेट हुआ",
        selectAlarm: "कृपया अलार्म समय चुनें",
        days: "दिन",
        daysLeft: "दिन बचे हैं",
        today: "आज",
        datePassed: "तारीख निकल गई",
        studyDays: "स्टडी डेज़",
        sleepScoreText: "स्लीप स्कोर",
        beginner: "शुरुआती विद्यार्थी",
        improving: "सुधरता विद्यार्थी",
        consistent: "नियमित यूज़र",
        topPerformer: "टॉप परफॉर्मर",
        taskMaster: "टास्क मास्टर",
        noBadge: "कोई बैज नहीं",
        updateStreak: "स्ट्रीक अपडेट करें",
        progressCompleted: "पूरा हुआ",
        completeOneTask: "स्ट्रीक अपडेट करने के लिए कम से कम एक कार्य पूरा करें",
        streakUpdated: "स्ट्रीक अपडेट हो गई!",
        profileSaved: "प्रोफाइल सफलतापूर्वक सेव हुआ",
        placeholderEvent: "उदाहरण: परीक्षा, मीटिंग, इंटरव्यू, कॉल",
        placeholderGoal: "उदाहरण: पढ़ाई, ऑफिस काम, बिजनेस प्लान, व्यायाम",
        placeholderTask1: "कार्य 1 दर्ज करें",
        placeholderTask2: "कार्य 2 दर्ज करें",
        placeholderTask3: "कार्य 3 दर्ज करें",
        placeholderName: "अपना नाम दर्ज करें",
        placeholderCourse: "उदाहरण: विद्यार्थी, कर्मचारी, बिजनेस ओनर",
        placeholderCollege: "अपना कॉलेज या कंपनी दर्ज करें",
        optionOn: "ऑन",
        optionOff: "ऑफ",
        optionClassic: "क्लासिक बेल",
        optionSchool: "स्कूल बेल",
        optionNature: "नेचर साउंड",
        optionMotivation: "मोटिवेशन साउंड",
        optionEmergency: "इमरजेंसी साउंड",
        optionStudent: "👩‍🎓 विद्यार्थी",
        optionWorking: "👨‍💼 नौकरी करने वाला",
        optionBusiness: "👨‍💻 बिजनेस व्यक्ति",
        optionGeneral: "🏠 सामान्य यूज़र",
        optionMale: "पुरुष",
        optionFemale: "महिला",
        optionOther: "अन्य",
        excellentSleep: "बेहतरीन नींद",
        goodSleep: "अच्छी नींद",
        averageSleep: "सामान्य नींद",
        improveSleep: "नींद सुधारें",
        sleptFor: "आप सोए",
        hours: "घंटे",
        requiredSleep: "जरूरी नींद 8 घंटे है"
    },

    tamil: {
        title: "⏰ ஸ்மார்ட் அலாரம் அசிஸ்டெண்ட்",
        subtitle: "உங்கள் தினசரி எழுச்சி உதவியாளர்",
        navHome: "முகப்பு",
        navAlarm: "அலாரம்",
        navPlanner: "திட்டம்",
        navSleep: "தூக்கம்",
        navProfile: "சுயவிவரம்",
        navSettings: "அமைப்புகள்",
        dashboard: "🏠 டாஷ்போர்டு",
        alarmSetup: "⏰ அலாரம் அமைப்பு",
        planner: "📚 தினசரி திட்டம்",
        sleepTracker: "😴 தூக்க கண்காணிப்பு",
        profile: "👤 சுயவிவரம்",
        settings: "⚙️ அமைப்புகள்",
        nextAlarm: "அடுத்த அலாரம்",
        user: "👤 பயனர்",
        importantEvent: "📅 முக்கிய நிகழ்வு",
        mainGoal: "🎯 முக்கிய இலக்கு",
        sleep: "தூக்கம்",
        streak: "🔥 தொடர்ச்சி",
        progress: "📊 முன்னேற்றம்",
        countdown: "📘 நிகழ்வு கவுண்ட்டவுன்",
        badge: "🏆 பேட்ஜ்",
        sleepScore: "😴 தூக்க மதிப்பெண்",
        motivation: "✨ ஊக்கம்",
        weeklyReport: "📅 வார அறிக்கை",
        achievement: "🏅 சாதனை நிலை",
        monthlyAnalytics: "📈 மாத பகுப்பாய்வு",
        darkMode: "டார்க் மோடு",
        toggleDark: "டார்க் மோடு மாற்று",
        notifications: "🔔 அறிவிப்புகள்",
        alarmSound: "🎵 அலாரம் ஒலி",
        alarmVolume: "🔊 அலாரம் ஒலி அளவு",
        language: "🌍 மொழி",
        allowNotifications: "அறிவிப்புகளை அனுமதி",
        testSound: "அலாரம் ஒலியை சோதிக்கவும்",
        wakeUpTime: "எழும் நேரம்",
        todayMainGoal: "இன்றைய முக்கிய இலக்கு",
        task1Label: "பணி 1",
        task2Label: "பணி 2",
        task3Label: "பணி 3",
        completed: "முடிந்தது",
        sleepTime: "தூங்கும் நேரம்",
        eventDate: "நிகழ்வு தேதி",
        sleepTip: "தூக்க குறிப்பு",
        sleepTipText: "தினமும் 7–8 மணி நேரம் தூங்க முயற்சி செய்யுங்கள்.",
        name: "பெயர்",
        userType: "பயனர் வகை",
        courseRole: "பாடநெறி / வேலை பங்கு",
        collegeCompany: "கல்லூரி / நிறுவனம்",
        gender: "பாலினம்",
        saveProfile: "சுயவிவரம் சேமிக்கவும்",
        alarmRinging: "🔊 அலாரம் ஒலிக்கிறது...",
        wakeUp: "எழுந்திருங்கள்",
        alarmStopped: "அலாரம் தானாக நிறுத்தப்பட்டது",
        notificationText: "எழுந்திருங்கள்! உங்கள் அலாரம் ஒலிக்கிறது.",
        welcome: "வரவேற்கிறோம், ",
        notSet: "அமைக்கப்படவில்லை",
        notAdded: "சேர்க்கப்படவில்லை",
        noGoal: "இலக்கு இல்லை",
        setAlarm: "ஸ்மார்ட் அலாரம் அமைக்கவும்",
        setNewAlarm: "புதிய அலாரம் அமைக்கவும்",
        alarmSetFor: "அலாரம் அமைக்கப்பட்டது",
        selectAlarm: "அலாரம் நேரத்தை தேர்வு செய்யவும்",
        days: "நாட்கள்",
        daysLeft: "நாட்கள் மீதம்",
        today: "இன்று",
        datePassed: "தேதி கடந்துவிட்டது",
        studyDays: "படிப்பு நாட்கள்",
        sleepScoreText: "தூக்க மதிப்பெண்",
        beginner: "தொடக்க கற்றவர்",
        improving: "மேம்படும் கற்றவர்",
        consistent: "தொடர்ச்சியான பயனர்",
        topPerformer: "சிறந்த செயல்பாட்டாளர்",
        taskMaster: "பணி மாஸ்டர்",
        noBadge: "பேட்ஜ் இல்லை",
        updateStreak: "தொடர்ச்சியை புதுப்பிக்கவும்",
        progressCompleted: "முடிந்தது",
        completeOneTask: "தொடர்ச்சியை புதுப்பிக்க குறைந்தது ஒரு பணியை முடிக்கவும்",
        streakUpdated: "தொடர்ச்சி புதுப்பிக்கப்பட்டது!",
        profileSaved: "சுயவிவரம் வெற்றிகரமாக சேமிக்கப்பட்டது",
        placeholderEvent: "உதாரணம்: தேர்வு, மீட்டிங், நேர்காணல்",
        placeholderGoal: "உதாரணம்: படிப்பு, அலுவலக வேலை, உடற்பயிற்சி",
        placeholderTask1: "பணி 1 உள்ளிடவும்",
        placeholderTask2: "பணி 2 உள்ளிடவும்",
        placeholderTask3: "பணி 3 உள்ளிடவும்",
        placeholderName: "உங்கள் பெயரை உள்ளிடவும்",
        placeholderCourse: "எடுத்துக்காட்டு: மாணவர்",
        placeholderCollege: "கல்லூரி பெயரை உள்ளிடவும்",
        optionOn: "ஆன்",
        optionOff: "ஆஃப்",
        optionClassic: "கிளாசிக் பெல்",
        optionSchool: "பள்ளி பெல்",
        optionNature: "இயற்கை ஒலி",
        optionMotivation: "ஊக்க ஒலி",
        optionEmergency: "அவசர ஒலி",
        optionStudent: "👩‍🎓 மாணவர்",
        optionWorking: "👨‍💼 வேலை செய்பவர்",
        optionBusiness: "👨‍💻 வணிக நபர்",
        optionGeneral: "🏠 பொதுப் பயனர்",
        optionMale: "ஆண்",
        optionFemale: "பெண்",
        optionOther: "மற்றவை",
        excellentSleep: "சிறந்த தூக்கம்",
        goodSleep: "நல்ல தூக்கம்",
        averageSleep: "சராசரி தூக்கம்",
        improveSleep: "தூக்கத்தை மேம்படுத்தவும்",
        sleptFor: "நீங்கள் தூங்கியது",
        hours: "மணி நேரம்",
        requiredSleep: "தேவையான தூக்கம் 8 மணி நேரம்"
    },

    kannada: {
        title: "⏰ ಸ್ಮಾರ್ಟ್ ಅಲಾರಂ ಅಸಿಸ್ಟೆಂಟ್",
        subtitle: "ನಿಮ್ಮ ದಿನನಿತ್ಯದ ಎಚ್ಚರಿಕೆ ಸಹಾಯಕ",
        navHome: "ಹೋಮ್",
        navAlarm: "ಅಲಾರಂ",
        navPlanner: "ಯೋಜನೆ",
        navSleep: "ನಿದ್ರೆ",
        navProfile: "ಪ್ರೊಫೈಲ್",
        navSettings: "ಸೆಟ್ಟಿಂಗ್ಸ್",
        dashboard: "🏠 ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        alarmSetup: "⏰ ಅಲಾರಂ ಸೆಟಪ್",
        planner: "📚 ದೈನಂದಿನ ಯೋಜನೆ",
        sleepTracker: "😴 ನಿದ್ರೆ ಟ್ರ್ಯಾಕರ್",
        profile: "👤 ಪ್ರೊಫೈಲ್",
        settings: "⚙️ ಸೆಟ್ಟಿಂಗ್ಸ್",
        nextAlarm: "ಮುಂದಿನ ಅಲಾರಂ",
        user: "👤 ಬಳಕೆದಾರ",
        importantEvent: "📅 ಮುಖ್ಯ ಘಟನೆ",
        mainGoal: "🎯 ಮುಖ್ಯ ಗುರಿ",
        sleep: "ನಿದ್ರೆ",
        streak: "🔥 ಸ್ಟ್ರೀಕ್",
        progress: "📊 ಪ್ರಗತಿ",
        countdown: "📘 ಘಟನೆ ಕೌಂಟ್‌ಡೌನ್",
        badge: "🏆 ಬ್ಯಾಡ್ಜ್",
        sleepScore: "😴 ನಿದ್ರೆ ಸ್ಕೋರ್",
        motivation: "✨ ಪ್ರೇರಣೆ",
        weeklyReport: "📅 ವಾರದ ವರದಿ",
        achievement: "🏅 ಸಾಧನೆ ಮಟ್ಟ",
        monthlyAnalytics: "📈 ಮಾಸಿಕ ವಿಶ್ಲೇಷಣೆ",
        darkMode: "ಡಾರ್ಕ್ ಮೋಡ್",
        toggleDark: "ಡಾರ್ಕ್ ಮೋಡ್ ಬದಲಿಸಿ",
        notifications: "🔔 ಸೂಚನೆಗಳು",
        alarmSound: "🎵 ಅಲಾರಂ ಶಬ್ದ",
        alarmVolume: "🔊 ಅಲಾರಂ ವಾಲ್ಯೂಮ್",
        language: "🌍 ಭಾಷೆ",
        allowNotifications: "ಸೂಚನೆಗಳನ್ನು ಅನುಮತಿಸಿ",
        testSound: "ಅಲಾರಂ ಶಬ್ದ ಪರೀಕ್ಷಿಸಿ",
        wakeUpTime: "ಎಚ್ಚರಗೊಳ್ಳುವ ಸಮಯ",
        todayMainGoal: "ಇಂದಿನ ಮುಖ್ಯ ಗುರಿ",
        task1Label: "ಕೆಲಸ 1",
        task2Label: "ಕೆಲಸ 2",
        task3Label: "ಕೆಲಸ 3",
        completed: "ಪೂರ್ಣಗೊಂಡಿದೆ",
        sleepTime: "ನಿದ್ರೆ ಸಮಯ",
        eventDate: "ಘಟನೆ ದಿನಾಂಕ",
        sleepTip: "ನಿದ್ರೆ ಸಲಹೆ",
        sleepTipText: "ಪ್ರತಿದಿನ 7–8 ಗಂಟೆಗಳು ನಿದ್ರೆ ಮಾಡಲು ಪ್ರಯತ್ನಿಸಿ.",
        name: "ಹೆಸರು",
        userType: "ಬಳಕೆದಾರರ ಪ್ರಕಾರ",
        courseRole: "ಕೋರ್ಸ್ / ಕೆಲಸದ ಪಾತ್ರ",
        collegeCompany: "ಕಾಲೇಜು / ಕಂಪನಿ",
        gender: "ಲಿಂಗ",
        saveProfile: "ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ",
        alarmRinging: "🔊 ಅಲಾರಂ ಮೊಳಗುತ್ತಿದೆ...",
        wakeUp: "ಎಚ್ಚರಗೊಳ್ಳಿ",
        alarmStopped: "ಅಲಾರಂ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿಂತಿದೆ",
        notificationText: "ಎಚ್ಚರಗೊಳ್ಳಿ! ನಿಮ್ಮ ಅಲಾರಂ ಮೊಳಗುತ್ತಿದೆ.",
        welcome: "ಸ್ವಾಗತ, ",
        notSet: "ಸೆಟ್ ಮಾಡಿಲ್ಲ",
        notAdded: "ಸೇರಿಸಲಾಗಿಲ್ಲ",
        noGoal: "ಗುರಿ ಇಲ್ಲ",
        setAlarm: "ಸ್ಮಾರ್ಟ್ ಅಲಾರಂ ಹೊಂದಿಸಿ",
        setNewAlarm: "ಹೊಸ ಅಲಾರಂ ಹೊಂದಿಸಿ",
        alarmSetFor: "ಅಲಾರಂ ಹೊಂದಿಸಲಾಗಿದೆ",
        selectAlarm: "ದಯವಿಟ್ಟು ಅಲಾರಂ ಸಮಯ ಆಯ್ಕೆಮಾಡಿ",
        days: "ದಿನಗಳು",
        daysLeft: "ದಿನಗಳು ಉಳಿದಿವೆ",
        today: "ಇಂದು",
        datePassed: "ದಿನಾಂಕ ಕಳೆದಿದೆ",
        studyDays: "ಓದು ದಿನಗಳು",
        sleepScoreText: "ನಿದ್ರೆ ಸ್ಕೋರ್",
        beginner: "ಆರಂಭಿಕ ಕಲಿಯುವವರು",
        improving: "ಸುಧಾರಿಸುತ್ತಿರುವ ಕಲಿಯುವವರು",
        consistent: "ನಿರಂತರ ಬಳಕೆದಾರ",
        topPerformer: "ಟಾಪ್ ಪರ್ಫಾರ್ಮರ್",
        taskMaster: "ಕೆಲಸ ಮಾಸ್ಟರ್",
        noBadge: "ಬ್ಯಾಡ್ಜ್ ಇಲ್ಲ",
        updateStreak: "ಸ್ಟ್ರೀಕ್ ಅಪ್ಡೇಟ್ ಮಾಡಿ",
        progressCompleted: "ಪೂರ್ಣಗೊಂಡಿದೆ",
        completeOneTask: "ಸ್ಟ್ರೀಕ್ ಅಪ್ಡೇಟ್ ಮಾಡಲು ಕನಿಷ್ಠ ಒಂದು ಕೆಲಸ ಪೂರ್ಣಗೊಳಿಸಿ",
        streakUpdated: "ಸ್ಟ್ರೀಕ್ ಅಪ್ಡೇಟ್ ಆಯಿತು!",
        profileSaved: "ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ",
        placeholderEvent: "ಉದಾಹರಣೆ: ಪರೀಕ್ಷೆ, ಮೀಟಿಂಗ್, ಸಂದರ್ಶನ",
        placeholderGoal: "ಉದಾಹರಣೆ: ಓದು, ಆಫೀಸ್ ಕೆಲಸ, ವ್ಯಾಯಾಮ",
        placeholderTask1: "ಕೆಲಸ 1 ನಮೂದಿಸಿ",
        placeholderTask2: "ಕೆಲಸ 2 ನಮೂದಿಸಿ",
        placeholderTask3: "ಕೆಲಸ 3 ನಮೂದಿಸಿ",
        placeholderName: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        placeholderCourse: "ಉದಾಹರಣೆ: ವಿದ್ಯಾರ್ಥಿ",
        placeholderCollege: "ಕಾಲೇಜಿನ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        optionOn: "ಆನ್",
        optionOff: "ಆಫ್",
        optionClassic: "ಕ್ಲಾಸಿಕ್ ಬೆಲ್",
        optionSchool: "ಸ್ಕೂಲ್ ಬೆಲ್",
        optionNature: "ಪ್ರಕೃತಿ ಶಬ್ದ",
        optionMotivation: "ಪ್ರೇರಣೆ ಶಬ್ದ",
        optionEmergency: "ತುರ್ತು ಶಬ್ದ",
        optionStudent: "👩‍🎓 ವಿದ್ಯಾರ್ಥಿ",
        optionWorking: "👨‍💼 ಉದ್ಯೋಗಿ",
        optionBusiness: "👨‍💻 ವ್ಯಾಪಾರ ವ್ಯಕ್ತಿ",
        optionGeneral: "🏠 ಸಾಮಾನ್ಯ ಬಳಕೆದಾರ",
        optionMale: "ಪುರುಷ",
        optionFemale: "ಮಹಿಳೆ",
        optionOther: "ಇತರೆ",
        excellentSleep: "ಅತ್ಯುತ್ತಮ ನಿದ್ರೆ",
        goodSleep: "ಉತ್ತಮ ನಿದ್ರೆ",
        averageSleep: "ಸರಾಸರಿ ನಿದ್ರೆ",
        improveSleep: "ನಿದ್ರೆ ಸುಧಾರಿಸಿ",
        sleptFor: "ನೀವು ನಿದ್ರೆ ಮಾಡಿದ ಸಮಯ",
        hours: "ಗಂಟೆಗಳು",
        requiredSleep: "ಅವಶ್ಯಕ ನಿದ್ರೆ 8 ಗಂಟೆಗಳು"
    },

    malayalam: {
        title: "⏰ സ്മാർട്ട് അലാറം അസിസ്റ്റന്റ് ",
        subtitle: "നിങ്ങളുടെ ദൈനംദിന ഉണർവ് സഹായി",
        navHome: "ഹോം",
        navAlarm: "അലാറം",
        navPlanner: "പ്ലാനർ",
        navSleep: "ഉറക്കം",
        navProfile: "പ്രൊഫൈൽ",
        navSettings: "സെറ്റിംഗ്സ്",
        dashboard: "🏠 ഡാഷ്ബോർഡ്",
        alarmSetup: "⏰ അലാറം സെറ്റപ്പ്",
        planner: "📚 ഡെയിലി പ്ലാനർ",
        sleepTracker: "😴 ഉറക്ക ട്രാക്കർ",
        profile: "👤 പ്രൊഫൈൽ",
        settings: "⚙️ സെറ്റിംഗ്സ്",
        nextAlarm: "അടുത്ത അലാറം",
        user: "👤 ഉപയോക്താവ്",
        importantEvent: "📅 പ്രധാന ഇവന്റ്",
        mainGoal: "🎯 പ്രധാന ലക്ഷ്യം",
        sleep: "ഉറക്കം",
        streak: "🔥 സ്ട്രീക്ക്",
        progress: "📊 പുരോഗതി",
        countdown: "📘 ഇവന്റ് കൗണ്ട്ഡൗൺ",
        badge: "🏆 ബാഡ്ജ്",
        sleepScore: "😴 ഉറക്ക സ്കോർ",
        motivation: "✨ പ്രചോദനം",
        weeklyReport: "📅 ആഴ്ച റിപ്പോർട്ട്",
        achievement: "🏅 നേട്ട നില",
        monthlyAnalytics: "📈 മാസ വിശകലനം",
        darkMode: "ഡാർക്ക് മോഡ്",
        toggleDark: "ഡാർക്ക് മോഡ് മാറ്റുക",
        notifications: "🔔 അറിയിപ്പുകൾ",
        alarmSound: "🎵 അലാറം ശബ്ദം",
        alarmVolume: "🔊 അലാറം വോള്യം",
        language: "🌍 ഭാഷ",
        allowNotifications: "അറിയിപ്പുകൾ അനുവദിക്കുക",
        testSound: "അലാറം ശബ്ദം പരിശോധിക്കുക",
        wakeUpTime: "എഴുന്നേൽക്കുന്ന സമയം",
        todayMainGoal: "ഇന്നത്തെ പ്രധാന ലക്ഷ്യം",
        task1Label: "ജോലി 1",
        task2Label: "ജോലി 2",
        task3Label: "ജോലി 3",
        completed: "പൂർത്തിയായി",
        sleepTime: "ഉറങ്ങുന്ന സമയം",
        eventDate: "ഇവന്റ് തീയതി",
        sleepTip: "ഉറക്ക കുറിപ്പ്",
        sleepTipText: "പ്രതിദിനം 7–8 മണിക്കൂർ ഉറങ്ങാൻ ശ്രമിക്കുക.",
        name: "പേര്",
        userType: "ഉപയോക്തൃ തരം",
        courseRole: "കോഴ്‌സ് / ജോലി",
        collegeCompany: "കോളേജ് / കമ്പനി",
        gender: "ലിംഗം",
        saveProfile: "പ്രൊഫൈൽ സേവ് ചെയ്യുക",
        alarmRinging: "🔊 അലാറം മുഴങ്ങുന്നു...",
        wakeUp: "എഴുന്നേൽക്കൂ",
        alarmStopped: "അലാറം സ്വയമേവ നിർത്തി",
        notificationText: "എഴുന്നേൽക്കൂ! നിങ്ങളുടെ അലാറം മുഴങ്ങുന്നു.",
        welcome: "സ്വാഗതം, ",
        notSet: "സെറ്റ് ചെയ്തിട്ടില്ല",
        notAdded: "ചേർത്തിട്ടില്ല",
        noGoal: "ലക്ഷ്യം ഇല്ല",
        setAlarm: "സ്മാർട്ട് അലാറം സജ്ജമാക്കുക",
        setNewAlarm: "പുതിയ അലാറം സജ്ജമാക്കുക",
        alarmSetFor: "അലാറം സജ്ജമാക്കി",
        selectAlarm: "ദയവായി അലാറം സമയം തിരഞ്ഞെടുക്കുക",
        days: "ദിവസങ്ങൾ",
        daysLeft: "ദിവസങ്ങൾ ബാക്കി",
        today: "ഇന്ന്",
        datePassed: "തീയതി കഴിഞ്ഞു",
        studyDays: "പഠന ദിവസങ്ങൾ",
        sleepScoreText: "ഉറക്ക സ്കോർ",
        beginner: "തുടക്ക പഠിതാവ്",
        improving: "മെച്ചപ്പെടുന്ന പഠിതാവ്",
        consistent: "സ്ഥിരം ഉപയോക്താവ്",
        topPerformer: "മികച്ച പ്രകടനം",
        taskMaster: "ജോലി മാസ്റ്റർ",
        noBadge: "ബാഡ്ജ് ഇല്ല",
        updateStreak: "സ്ട്രീക്ക് അപ്ഡേറ്റ് ചെയ്യുക",
        progressCompleted: "പൂർത്തിയായി",
        completeOneTask: "സ്ട്രീക്ക് അപ്ഡേറ്റ് ചെയ്യാൻ കുറഞ്ഞത് ഒരു ജോലി പൂർത്തിയാക്കുക",
        streakUpdated: "സ്ട്രീക്ക് അപ്ഡേറ്റ് ചെയ്തു!",
        profileSaved: "പ്രൊഫൈൽ വിജയകരമായി സേവ് ചെയ്തു",
        placeholderEvent: "ഉദാഹരണം: പരീക്ഷ, മീറ്റിംഗ്, ഇന്റർവ്യൂ",
        placeholderGoal: "ഉദാഹരണം: പഠനം, ഓഫീസ് ജോലി, വ്യായാമം",
        placeholderTask1: "ജോലി 1 നൽകുക",
        placeholderTask2: "ജോലി 2 നൽകുക",
        placeholderTask3: "ജോലി 3 നൽകുക",
        placeholderName: "നിങ്ങളുടെ പേര് നൽകുക",
        placeholderCourse: "ഉദാഹരണം: വിദ്യാർത്ഥി",
        placeholderCollege: "കോളേജിന്റെ പേര് നൽകുക",
        optionOn: "ഓൺ",
        optionOff: "ഓഫ്",
        optionClassic: "ക്ലാസിക് ബെൽ",
        optionSchool: "സ്കൂൾ ബെൽ",
        optionNature: "പ്രകൃതി ശബ്ദം",
        optionMotivation: "പ്രചോദന ശബ്ദം",
        optionEmergency: "അടിയന്തര ശബ്ദം",
        optionStudent: "👩‍🎓 വിദ്യാർത്ഥി",
        optionWorking: "👨‍💼 ജോലി ചെയ്യുന്നവർ",
        optionBusiness: "👨‍💻 ബിസിനസ് വ്യക്തി",
        optionGeneral: "🏠 സാധാരണ ഉപയോക്താവ്",
        optionMale: "പുരുഷൻ",
        optionFemale: "സ്ത്രീ",
        optionOther: "മറ്റുള്ളവ",
        excellentSleep: "മികച്ച ഉറക്കം",
        goodSleep: "നല്ല ഉറക്കം",
        averageSleep: "ശരാശരി ഉറക്കം",
        improveSleep: "ഉറക്കം മെച്ചപ്പെടുത്തുക",
        sleptFor: "നിങ്ങൾ ഉറങ്ങിയ സമയം",
        hours: "മണിക്കൂർ",
        requiredSleep: "ആവശ്യമായ ഉറക്കം 8 മണിക്കൂർ"
    },

    bengali: {
        title: "⏰ স্মার্ট অ্যালার্ম সহকারী",
        subtitle: "আপনার দৈনিক জাগার সহায়ক",
        navHome: "হোম",
        navAlarm: "অ্যালার্ম",
        navPlanner: "প্ল্যানার",
        navSleep: "ঘুম",
        navProfile: "প্রোফাইল",
        navSettings: "সেটিংস",
        dashboard: "🏠 ড্যাশবোর্ড",
        alarmSetup: "⏰ অ্যালার্ম সেটআপ",
        planner: "📚 ডেইলি প্ল্যানার",
        sleepTracker: "😴 স্লিপ ট্র্যাকার",
        profile: "👤 প্রোফাইল",
        settings: "⚙️ সেটিংস",
        nextAlarm: "পরবর্তী অ্যালার্ম",
        user: "👤 ব্যবহারকারী",
        importantEvent: "📅 গুরুত্বপূর্ণ ইভেন্ট",
        mainGoal: "🎯 প্রধান লক্ষ্য",
        sleep: "ঘুম",
        streak: "🔥 স্ট্রিক",
        progress: "📊 অগ্রগতি",
        countdown: "📘 ইভেন্ট কাউন্টডাউন",
        badge: "🏆 ব্যাজ",
        sleepScore: "😴 ঘুম স্কোর",
        motivation: "✨ অনুপ্রেরণা",
        weeklyReport: "📅 সাপ্তাহিক রিপোর্ট",
        achievement: "🏅 অর্জনের স্তর",
        monthlyAnalytics: "📈 মাসিক বিশ্লেষণ",
        darkMode: "ডার্ক মোড",
        toggleDark: "ডার্ক মোড পরিবর্তন করুন",
        notifications: "🔔 নোটিফিকেশন",
        alarmSound: "🎵 অ্যালার্ম সাউন্ড",
        alarmVolume: "🔊 অ্যালার্ম ভলিউম",
        language: "🌍 ভাষা",
        allowNotifications: "নোটিফিকেশন অনুমতি দিন",
        testSound: "অ্যালার্ম সাউন্ড টেস্ট করুন",
        wakeUpTime: "জাগার সময়",
        todayMainGoal: "আজকের প্রধান লক্ষ্য",
        task1Label: "কাজ 1",
        task2Label: "কাজ 2",
        task3Label: "কাজ 3",
        completed: "সম্পন্ন",
        sleepTime: "ঘুমানোর সময়",
        eventDate: "ইভেন্ট তারিখ",
        sleepTip: "ঘুমের টিপ",
        sleepTipText: "প্রতিদিন 7–8 ঘণ্টা ঘুমানোর চেষ্টা করুন।",
        name: "নাম",
        userType: "ব্যবহারকারীর ধরন",
        courseRole: "কোর্স / কাজের ভূমিকা",
        collegeCompany: "কলেজ / কোম্পানি",
        gender: "লিঙ্গ",
        saveProfile: "প্রোফাইল সংরক্ষণ করুন",
        alarmRinging: "🔊 অ্যালার্ম বাজছে...",
        wakeUp: "জেগে উঠুন",
        alarmStopped: "অ্যালার্ম স্বয়ংক্রিয়ভাবে বন্ধ হয়েছে",
        notificationText: "জেগে উঠুন! আপনার অ্যালার্ম বাজছে।",
        welcome: "স্বাগতম, ",
        notSet: "সেট করা হয়নি",
        notAdded: "যোগ করা হয়নি",
        noGoal: "কোনো লক্ষ্য নেই",
        setAlarm: "স্মার্ট অ্যালার্ম সেট করুন",
        setNewAlarm: "নতুন অ্যালার্ম সেট করুন",
        alarmSetFor: "অ্যালার্ম সেট হয়েছে",
        selectAlarm: "দয়া করে অ্যালার্ম সময় নির্বাচন করুন",
        days: "দিন",
        daysLeft: "দিন বাকি",
        today: "আজ",
        datePassed: "তারিখ পেরিয়ে গেছে",
        studyDays: "পড়ার দিন",
        sleepScoreText: "ঘুম স্কোর",
        beginner: "প্রাথমিক শিক্ষার্থী",
        improving: "উন্নতিশীল শিক্ষার্থী",
        consistent: "নিয়মিত ব্যবহারকারী",
        topPerformer: "সেরা পারফর্মার",
        taskMaster: "কাজ মাস্টার",
        noBadge: "কোনো ব্যাজ নেই",
        updateStreak: "স্ট্রিক আপডেট করুন",
        progressCompleted: "সম্পন্ন",
        completeOneTask: "স্ট্রিক আপডেট করতে কমপক্ষে একটি কাজ সম্পন্ন করুন",
        streakUpdated: "স্ট্রিক আপডেট হয়েছে!",
        profileSaved: "প্রোফাইল সফলভাবে সংরক্ষিত হয়েছে",
        placeholderEvent: "উদাহরণ: পরীক্ষা, মিটিং, ইন্টারভিউ",
        placeholderGoal: "উদাহরণ: পড়াশোনা, অফিস কাজ, ব্যায়াম",
        placeholderTask1: "কাজ 1 লিখুন",
        placeholderTask2: "কাজ 2 লিখুন",
        placeholderTask3: "কাজ 3 লিখুন",
        placeholderName: "আপনার নাম লিখুন",
        placeholderCourse: "উদাহরণ: ছাত্র",
        placeholderCollege: "কলেজের নাম লিখুন",
        optionOn: "অন",
        optionOff: "অফ",
        optionClassic: "ক্লাসিক বেল",
        optionSchool: "স্কুল বেল",
        optionNature: "প্রকৃতির শব্দ",
        optionMotivation: "মোটিভেশন শব্দ",
        optionEmergency: "ইমার্জেন্সি শব্দ",
        optionStudent: "👩‍🎓 ছাত্র",
        optionWorking: "👨‍💼 কর্মজীবী ব্যক্তি",
        optionBusiness: "👨‍💻 ব্যবসায়ী",
        optionGeneral: "🏠 সাধারণ ব্যবহারকারী",
        optionMale: "পুরুষ",
        optionFemale: "মহিলা",
        optionOther: "অন্যান্য",
        excellentSleep: "চমৎকার ঘুম",
        goodSleep: "ভালো ঘুম",
        averageSleep: "গড় ঘুম",
        improveSleep: "ঘুম উন্নত করুন",
        sleptFor: "আপনি ঘুমিয়েছেন",
        hours: "ঘণ্টা",
        requiredSleep: "প্রয়োজনীয় ঘুম 8 ঘণ্টা"
    },

    marathi: {
        title: "⏰ स्मार्ट अलार्म असिस्टेंट",
        subtitle: "तुमचा दैनिक उठण्याचा साथी",
        navHome: "होम",
        navAlarm: "अलार्म",
        navPlanner: "प्लॅनर",
        navSleep: "झोप",
        navProfile: "प्रोफाइल",
        navSettings: "सेटिंग्स",
        dashboard: "🏠 डॅशबोर्ड",
        alarmSetup: "⏰ अलार्म सेटअप",
        planner: "📚 डेली प्लॅनर",
        sleepTracker: "😴 झोप ट्रॅकर",
        profile: "👤 प्रोफाइल",
        settings: "⚙️ सेटिंग्स",
        nextAlarm: "पुढील अलार्म",
        user: "👤 वापरकर्ता",
        importantEvent: "📅 महत्त्वाचा इव्हेंट",
        mainGoal: "🎯 मुख्य लक्ष्य",
        sleep: "झोप",
        streak: "🔥 स्ट्रीक",
        progress: "📊 प्रगती",
        countdown: "📘 इव्हेंट काउंटडाउन",
        badge: "🏆 बॅज",
        sleepScore: "😴 झोप स्कोर",
        motivation: "✨ प्रेरणा",
        weeklyReport: "📅 साप्ताहिक रिपोर्ट",
        achievement: "🏅 उपलब्धी स्तर",
        monthlyAnalytics: "📈 मासिक विश्लेषण",
        darkMode: "डार्क मोड",
        toggleDark: "डार्क मोड बदला",
        notifications: "🔔 नोटिफिकेशन्स",
        alarmSound: "🎵 अलार्म आवाज",
        alarmVolume: "🔊 अलार्म व्हॉल्यूम",
        language: "🌍 भाषा",
        allowNotifications: "नोटिफिकेशन्सला परवानगी द्या",
        testSound: "अलार्म आवाज तपासा",
        wakeUpTime: "उठण्याची वेळ",
        todayMainGoal: "आजचे मुख्य लक्ष्य",
        task1Label: "काम 1",
        task2Label: "काम 2",
        task3Label: "काम 3",
        completed: "पूर्ण झाले",
        sleepTime: "झोपेची वेळ",
        eventDate: "इव्हेंट तारीख",
        sleepTip: "झोप टिप",
        sleepTipText: "दररोज 7–8 तास झोपण्याचा प्रयत्न करा.",
        name: "नाव",
        userType: "वापरकर्ता प्रकार",
        courseRole: "कोर्स / कामाची भूमिका",
        collegeCompany: "कॉलेज / कंपनी",
        gender: "लिंग",
        saveProfile: "प्रोफाइल सेव्ह करा",
        alarmRinging: "🔊 अलार्म वाजत आहे...",
        wakeUp: "उठा",
        alarmStopped: "अलार्म आपोआप बंद झाला",
        notificationText: "उठा! तुमचा अलार्म वाजत आहे.",
        welcome: "स्वागत आहे, ",
        notSet: "सेट केलेले नाही",
        notAdded: "जोडलेले नाही",
        noGoal: "लक्ष्य नाही",
        setAlarm: "स्मार्ट अलार्म सेट करा",
        setNewAlarm: "नवीन अलार्म सेट करा",
        alarmSetFor: "अलार्म सेट झाला",
        selectAlarm: "कृपया अलार्म वेळ निवडा",
        days: "दिवस",
        daysLeft: "दिवस बाकी",
        today: "आज",
        datePassed: "तारीख निघून गेली",
        studyDays: "अभ्यासाचे दिवस",
        sleepScoreText: "झोप स्कोर",
        beginner: "सुरुवातीचा विद्यार्थी",
        improving: "सुधारणारा विद्यार्थी",
        consistent: "नियमित वापरकर्ता",
        topPerformer: "टॉप परफॉर्मर",
        taskMaster: "काम मास्टर",
        noBadge: "बॅज नाही",
        updateStreak: "स्ट्रीक अपडेट करा",
        progressCompleted: "पूर्ण झाले",
        completeOneTask: "स्ट्रीक अपडेट करण्यासाठी किमान एक काम पूर्ण करा",
        streakUpdated: "स्ट्रीक अपडेट झाली!",
        profileSaved: "प्रोफाइल यशस्वीरित्या सेव्ह झाले",
        placeholderEvent: "उदाहरण: परीक्षा, मीटिंग, इंटरव्ह्यू",
        placeholderGoal: "उदाहरण: अभ्यास, ऑफिस काम, व्यायाम",
        placeholderTask1: "काम 1 टाका",
        placeholderTask2: "काम 2 टाका",
        placeholderTask3: "काम 3 टाका",
        placeholderName: "तुमचे नाव टाका",
        placeholderCourse: "उदाहरण: विद्यार्थी",
        placeholderCollege: "कॉलेजचे नाव टाका",
        optionOn: "ऑन",
        optionOff: "ऑफ",
        optionClassic: "क्लासिक बेल",
        optionSchool: "स्कूल बेल",
        optionNature: "निसर्ग आवाज",
        optionMotivation: "प्रेरणा आवाज",
        optionEmergency: "इमर्जन्सी आवाज",
        optionStudent: "👩‍🎓 विद्यार्थी",
        optionWorking: "👨‍💼 नोकरी करणारा",
        optionBusiness: "👨‍💻 व्यवसाय करणारा",
        optionGeneral: "🏠 सामान्य वापरकर्ता",
        optionMale: "पुरुष",
        optionFemale: "महिला",
        optionOther: "इतर",
        excellentSleep: "उत्तम झोप",
        goodSleep: "चांगली झोप",
        averageSleep: "सामान्य झोप",
        improveSleep: "झोप सुधारावी",
        sleptFor: "तुम्ही झोपलात",
        hours: "तास",
        requiredSleep: "आवश्यक झोप 8 तास आहे"
    }
};

/* ================= LANGUAGE HELPERS ================= */

function getLanguage() {
    return localStorage.getItem("languageSetting") || "english";
}

function tr(key) {
    const lang = getLanguage();
    return (LANG[lang] && LANG[lang][key]) || LANG.english[key] || key;
}

function getSpeechLang() {
    const lang = getLanguage();

    if (lang === "telugu") return "te-IN";
    if (lang === "hindi") return "hi-IN";
    if (lang === "tamil") return "ta-IN";
    if (lang === "kannada") return "kn-IN";
    if (lang === "malayalam") return "ml-IN";
    if (lang === "bengali") return "bn-IN";
    if (lang === "marathi") return "mr-IN";

    return "en-US";
}

function getLanguageLetterFromName(userName) {
    const lang = getLanguage();
    const first = userName ? userName.charAt(0).toUpperCase() : "U";

    const letters = {
        english: {
            A:"A", B:"B", C:"C", D:"D", E:"E", F:"F", G:"G", H:"H", I:"I", J:"J", K:"K", L:"L", M:"M",
            N:"N", O:"O", P:"P", Q:"Q", R:"R", S:"S", T:"T", U:"U", V:"V", W:"W", X:"X", Y:"Y", Z:"Z"
        },
        telugu: {
            A:"అ", B:"బ", C:"క", D:"డ", E:"ఎ", F:"ఫ", G:"గ", H:"హ", I:"ఇ", J:"జ", K:"క", L:"ల", M:"మ",
            N:"న", O:"ఒ", P:"ప", Q:"క", R:"ర", S:"స", T:"ట", U:"ఉ", V:"వ", W:"వ", X:"క్స్", Y:"య", Z:"జ"
        },
        hindi: {
            A:"अ", B:"ब", C:"क", D:"ड", E:"ए", F:"फ", G:"ग", H:"ह", I:"इ", J:"ज", K:"क", L:"ल", M:"म",
            N:"न", O:"ओ", P:"प", Q:"क", R:"र", S:"स", T:"ट", U:"उ", V:"व", W:"व", X:"क्स", Y:"य", Z:"ज"
        },
        tamil: {
            A:"அ", B:"ப", C:"க", D:"ட", E:"எ", F:"ஃப", G:"க", H:"ஹ", I:"இ", J:"ஜ", K:"க", L:"ல", M:"ம",
            N:"ந", O:"ஒ", P:"ப", Q:"க", R:"ர", S:"ஸ", T:"ட", U:"உ", V:"வ", W:"வ", X:"க்ஸ்", Y:"ய", Z:"ஜ"
        },
        kannada: {
            A:"ಅ", B:"ಬ", C:"ಕ", D:"ಡ", E:"ಎ", F:"ಫ", G:"ಗ", H:"ಹ", I:"ಇ", J:"ಜ", K:"ಕ", L:"ಲ", M:"ಮ",
            N:"ನ", O:"ಒ", P:"ಪ", Q:"ಕ", R:"ರ", S:"ಸ", T:"ಟ", U:"ಉ", V:"ವ", W:"ವ", X:"ಕ್ಸ್", Y:"ಯ", Z:"ಜ"
        },
        malayalam: {
            A:"അ", B:"ബ", C:"ക", D:"ഡ", E:"എ", F:"ഫ", G:"ഗ", H:"ഹ", I:"ഇ", J:"ജ", K:"ക", L:"ല", M:"മ",
            N:"ന", O:"ഒ", P:"പ", Q:"ക", R:"ര", S:"സ", T:"ട", U:"ഉ", V:"വ", W:"വ", X:"ക്സ്", Y:"യ", Z:"സ"
        },
        bengali: {
            A:"অ", B:"ব", C:"ক", D:"ড", E:"এ", F:"ফ", G:"গ", H:"হ", I:"ই", J:"জ", K:"ক", L:"ল", M:"ম",
            N:"ন", O:"ও", P:"প", Q:"ক", R:"র", S:"স", T:"ট", U:"উ", V:"ভ", W:"ও", X:"ক্স", Y:"য", Z:"জ"
        },
        marathi: {
            A:"अ", B:"ब", C:"क", D:"ड", E:"ए", F:"फ", G:"ग", H:"ह", I:"इ", J:"ज", K:"क", L:"ल", M:"म",
            N:"न", O:"ओ", P:"प", Q:"क", R:"र", S:"स", T:"ट", U:"उ", V:"व", W:"व", X:"क्स", Y:"य", Z:"ज"
        }
    };

    return letters[lang]?.[first] || first;
}

function translateUserText(text) {
    if (!text) return tr("notAdded");

    const lang = getLanguage();
    const key = text.toLowerCase().trim();

    const dictionary = {
        science: {
            telugu: "సైన్స్",
            hindi: "विज्ञान",
            tamil: "அறிவியல்",
            kannada: "ವಿಜ್ಞಾನ",
            malayalam: "ശാസ്ത്രം",
            bengali: "বিজ্ঞান",
            marathi: "विज्ञान"
        },
        physics: {
            telugu: "ఫిజిక్స్",
            hindi: "भौतिकी",
            tamil: "இயற்பியல்",
            kannada: "ಭೌತಶಾಸ್ತ್ರ",
            malayalam: "ഭൗതികശാസ്ത്രം",
            bengali: "পদার্থবিদ্যা",
            marathi: "भौतिकशास्त्र"
        },
        exam: {
            telugu: "పరీక్ష",
            hindi: "परीक्षा",
            tamil: "தேர்வு",
            kannada: "ಪರೀಕ್ಷೆ",
            malayalam: "പരീക്ഷ",
            bengali: "পরীক্ষা",
            marathi: "परीक्षा"
        },
        meeting: {
            telugu: "మీటింగ్",
            hindi: "मीटिंग",
            tamil: "சந்திப்பு",
            kannada: "ಸಭೆ",
            malayalam: "മീറ്റിംഗ്",
            bengali: "মিটিং",
            marathi: "मीटिंग"
        },
        study: {
            telugu: "చదువు",
            hindi: "पढ़ाई",
            tamil: "படிப்பு",
            kannada: "ಓದು",
            malayalam: "പഠനം",
            bengali: "পড়াশোনা",
            marathi: "अभ्यास"
        }
    };

    return dictionary[key]?.[lang] || text;
}

/* ================= PAGE NAVIGATION ================= */

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const page = document.getElementById(pageId);
    if (page) page.classList.add("active");

    applyLanguage();
}

/* ================= APPLY LANGUAGE ================= */

function applyLanguage() {
    const headerTitle = document.querySelector(".app-header h1");
    const headerSub = document.querySelector(".app-header p");

    if (headerTitle) headerTitle.innerText = tr("title");
    if (headerSub) headerSub.innerText = tr("subtitle");

    const pageTitles = {
        homePage: "dashboard",
        alarmPage: "alarmSetup",
        studyPage: "planner",
        sleepPage: "sleepTracker",
        profilePage: "profile",
        settingsPage: "settings"
    };

    Object.keys(pageTitles).forEach(id => {
        const title = document.querySelector(`#${id} h2`);
        if (title) title.innerText = tr(pageTitles[id]);
    });

    const dashTitles = document.querySelectorAll(".dash-card h3");
    const dashKeys = [
        "nextAlarm", "user", "importantEvent", "mainGoal", "sleep",
        "streak", "progress", "countdown", "badge", "sleepScore"
    ];

    dashKeys.forEach((key, i) => {
        if (dashTitles[i]) dashTitles[i].innerText = tr(key);
    });

    const quoteTitles = document.querySelectorAll(".quote-card h3");
    const quoteKeys = ["motivation", "weeklyReport", "achievement", "monthlyAnalytics"];

    quoteKeys.forEach((key, i) => {
        if (quoteTitles[i]) quoteTitles[i].innerText = tr(key);
    });

    const alarmLabels = document.querySelectorAll("#alarmPage label");
    if (alarmLabels[0]) alarmLabels[0].innerText = tr("wakeUpTime");
    if (alarmLabels[1]) alarmLabels[1].innerText = tr("importantEvent");
    if (alarmLabels[2]) alarmLabels[2].innerText = tr("eventDate");

    const studyLabels = document.querySelectorAll("#studyPage label");
    if (studyLabels[0]) studyLabels[0].innerText = tr("todayMainGoal");
    if (studyLabels[1]) studyLabels[1].innerText = tr("task1Label");
    if (studyLabels[2]) studyLabels[2].lastChild.textContent = " " + tr("completed");
    if (studyLabels[3]) studyLabels[3].innerText = tr("task2Label");
    if (studyLabels[4]) studyLabels[4].lastChild.textContent = " " + tr("completed");
    if (studyLabels[5]) studyLabels[5].innerText = tr("task3Label");
    if (studyLabels[6]) studyLabels[6].lastChild.textContent = " " + tr("completed");

    const updateStreakBtn = document.querySelector("#studyPage .main-btn");
    if (updateStreakBtn) updateStreakBtn.innerText = tr("updateStreak");

    const sleepLabels = document.querySelectorAll("#sleepPage label");
    if (sleepLabels[0]) sleepLabels[0].innerText = tr("sleepTime");
    if (sleepLabels[1]) sleepLabels[1].innerText = tr("wakeUpTime");

    const sleepTipTitle = document.querySelector("#sleepPage .quote-card h3");
    const sleepTipText = document.querySelector("#sleepPage .quote-card p");
    if (sleepTipTitle) sleepTipTitle.innerText = tr("sleepTip");
    if (sleepTipText) sleepTipText.innerText = tr("sleepTipText");

    const profileLabels = document.querySelectorAll("#profilePage label");
    if (profileLabels[0]) profileLabels[0].innerText = tr("name");
    if (profileLabels[1]) profileLabels[1].innerText = tr("userType");
    if (profileLabels[2]) profileLabels[2].innerText = tr("courseRole");
    if (profileLabels[3]) profileLabels[3].innerText = tr("collegeCompany");
    if (profileLabels[4]) profileLabels[4].innerText = tr("gender");

    const saveProfileBtn = document.querySelector("#profilePage button");
    if (saveProfileBtn) saveProfileBtn.innerText = tr("saveProfile");

    const settingsLabels = document.querySelectorAll("#settingsPage label");
    if (settingsLabels[0]) settingsLabels[0].innerText = tr("darkMode");
    if (settingsLabels[1]) settingsLabels[1].innerText = tr("notifications");
    if (settingsLabels[2]) settingsLabels[2].innerText = tr("alarmSound");
    if (settingsLabels[3]) settingsLabels[3].innerText = tr("alarmVolume");
    if (settingsLabels[4]) settingsLabels[4].innerText = tr("language");

    const darkBtn = document.querySelector("#settingsPage .card button");
    if (darkBtn) darkBtn.innerText = tr("toggleDark");

    const setAlarmBtn = document.querySelector("#alarmPage .main-btn");
    if (setAlarmBtn) setAlarmBtn.innerText = tr("setAlarm");

    const resetBtn = document.querySelector("#alarmPage .reset-btn");
    if (resetBtn) resetBtn.innerText = tr("setNewAlarm");

    const allowBtn = document.getElementById("allowNotificationBtn");
    if (allowBtn) allowBtn.innerText = tr("allowNotifications");

    const testBtn = document.getElementById("testSoundBtn");
    if (testBtn) testBtn.innerText = tr("testSound");

    const navSpans = document.querySelectorAll(".bottom-nav button span");
    const navKeys = ["navHome", "navAlarm", "navPlanner", "navSleep", "navProfile", "navSettings"];

    navKeys.forEach((key, i) => {
        if (navSpans[i]) navSpans[i].innerText = tr(key);
    });

    updatePlaceholders();
    updateSelectOptions();
    updateProfileDisplay();
}

function updatePlaceholders() {
    if (document.getElementById("examName"))
        document.getElementById("examName").placeholder = tr("placeholderEvent");

    if (document.getElementById("studyGoal"))
        document.getElementById("studyGoal").placeholder = tr("placeholderGoal");

    if (document.getElementById("task1"))
        document.getElementById("task1").placeholder = tr("placeholderTask1");

    if (document.getElementById("task2"))
        document.getElementById("task2").placeholder = tr("placeholderTask2");

    if (document.getElementById("task3"))
        document.getElementById("task3").placeholder = tr("placeholderTask3");

    if (document.getElementById("userName"))
        document.getElementById("userName").placeholder = tr("placeholderName");

    if (document.getElementById("courseName"))
        document.getElementById("courseName").placeholder = tr("placeholderCourse");

    if (document.getElementById("collegeName"))
        document.getElementById("collegeName").placeholder = tr("placeholderCollege");
}

function updateSelectOptions() {
    setOptionText("notificationSetting", "on", tr("optionOn"));
    setOptionText("notificationSetting", "off", tr("optionOff"));

    setOptionText("alarmSoundType", "classic", tr("optionClassic"));
    setOptionText("alarmSoundType", "school", tr("optionSchool"));
    setOptionText("alarmSoundType", "nature", tr("optionNature"));
    setOptionText("alarmSoundType", "motivation", tr("optionMotivation"));
    setOptionText("alarmSoundType", "emergency", tr("optionEmergency"));

    setOptionText("userType", "student", tr("optionStudent"));
    setOptionText("userType", "working", tr("optionWorking"));
    setOptionText("userType", "business", tr("optionBusiness"));
    setOptionText("userType", "general", tr("optionGeneral"));

    setOptionText("gender", "male", tr("optionMale"));
    setOptionText("gender", "female", tr("optionFemale"));
    setOptionText("gender", "other", tr("optionOther"));
}

function setOptionText(selectId, value, text) {
    const select = document.getElementById(selectId);
    if (!select) return;

    const option = select.querySelector(`option[value="${value}"]`);
    if (option) option.innerText = text;
}

/* ================= SETTINGS ================= */

function saveSettings() {
    if (document.getElementById("notificationSetting")) {
        localStorage.setItem("notificationSetting", document.getElementById("notificationSetting").value);
    }

    if (document.getElementById("alarmSoundType")) {
        localStorage.setItem("alarmSoundType", document.getElementById("alarmSoundType").value);
    }

    if (document.getElementById("alarmVolume")) {
        localStorage.setItem("alarmVolume", document.getElementById("alarmVolume").value);
    }

    if (document.getElementById("languageSetting")) {
        localStorage.setItem("languageSetting", document.getElementById("languageSetting").value);
    }

    applyLanguage();
    updateDashboard();
}

function loadSettings() {
    if (document.getElementById("notificationSetting")) {
        document.getElementById("notificationSetting").value =
            localStorage.getItem("notificationSetting") || "on";
    }

    if (document.getElementById("alarmSoundType")) {
        document.getElementById("alarmSoundType").value =
            localStorage.getItem("alarmSoundType") || "classic";
    }

    if (document.getElementById("alarmVolume")) {
        document.getElementById("alarmVolume").value =
            localStorage.getItem("alarmVolume") || "1";
    }

    if (document.getElementById("languageSetting")) {
        document.getElementById("languageSetting").value =
            localStorage.getItem("languageSetting") || "english";
    }

    addSettingsButtons();
    applyLanguage();
}

function addSettingsButtons() {
    const notificationSelect = document.getElementById("notificationSetting");
    const soundSelect = document.getElementById("alarmSoundType");

    if (notificationSelect && !document.getElementById("allowNotificationBtn")) {
        const btn = document.createElement("button");
        btn.id = "allowNotificationBtn";
        btn.className = "main-btn";
        btn.innerText = tr("allowNotifications");
        btn.onclick = requestNotificationPermission;
        notificationSelect.insertAdjacentElement("afterend", btn);
    }

    if (soundSelect && !document.getElementById("testSoundBtn")) {
        const btn = document.createElement("button");
        btn.id = "testSoundBtn";
        btn.className = "main-btn";
        btn.innerText = tr("testSound");
        btn.onclick = testAlarmSound;
        soundSelect.insertAdjacentElement("afterend", btn);
    }
}

/* ================= NOTIFICATIONS ================= */

function requestNotificationPermission() {
    if (!("Notification" in window)) {
        alert("Notifications are not supported in this browser");
        return;
    }

    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            alert("✅ Notifications Allowed");
        } else {
            alert("❌ Notifications Blocked");
        }
    });
}

function showAlarmNotification() {
    const setting = localStorage.getItem("notificationSetting") || "on";

    if (setting === "off") return;

    if ("Notification" in window && Notification.permission === "granted") {
        activeNotification = new Notification(tr("title"), {
            body: tr("notificationText"),
            icon: "icons/icon-192.png"
        });
    }
}

function closeAlarmNotification() {
    if (activeNotification) {
        activeNotification.close();
        activeNotification = null;
    }
}

/* ================= ALARM SOUND ================= */

function getSelectedAlarmSound() {
    const soundType = localStorage.getItem("alarmSoundType") || "classic";

    if (soundType === "school") {
        return "https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg";
    }

    if (soundType === "nature") {
        return "https://actions.google.com/sounds/v1/nature/forest_ambience.ogg";
    }

    if (soundType === "motivation") {
        return "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
    }

    if (soundType === "emergency") {
        return "https://actions.google.com/sounds/v1/alarms/bugle_tune.ogg";
    }

    return "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg";
}

function testAlarmSound() {
    saveSettings();

    const testSound = new Audio(getSelectedAlarmSound());
    testSound.volume = Number(localStorage.getItem("alarmVolume")) || 1;

    testSound.play().catch(() => {
        alert("Click again. Browser needs permission to play sound.");
    });

    setTimeout(() => {
        testSound.pause();
        testSound.currentTime = 0;
    }, 5000);
}

/* ================= MOTIVATION ================= */

function getDailyMotivation() {
    const lang = getLanguage();
    const day = new Date().getDate();

    const messages = {
        english: [
            "Small steps every day create big success.",
            "Your effort today becomes your confidence tomorrow.",
            "Stay focused. One productive day can change your progress."
        ],
        telugu: [
            "ప్రతిరోజూ చిన్న ప్రయత్నం పెద్ద విజయానికి దారి తీస్తుంది.",
            "ఈరోజు కష్టం రేపటి విజయాన్ని ఇస్తుంది.",
            "నమ్మకంతో ప్రారంభించండి. మీరు సాధించగలరు."
        ],
        hindi: [
            "हर दिन छोटा प्रयास बड़ी सफलता देता है।",
            "आज की मेहनत कल का आत्मविश्वास बनती है।",
            "ध्यान से काम करें और अपना लक्ष्य पूरा करें।"
        ],
        tamil: [
            "ஒவ்வொரு நாளும் சிறிய முயற்சி பெரிய வெற்றியை தரும்.",
            "இன்றைய முயற்சி நாளைய நம்பிக்கையாகும்.",
            "கவனமாக தொடங்குங்கள், நீங்கள் முடியும்."
        ],
        kannada: [
            "ಪ್ರತಿದಿನದ ಸಣ್ಣ ಪ್ರಯತ್ನ ದೊಡ್ಡ ಯಶಸ್ಸಿಗೆ ದಾರಿ ಮಾಡುತ್ತದೆ.",
            "ಇಂದಿನ ಶ್ರಮ ನಾಳೆಯ ಆತ್ಮವಿಶ್ವಾಸವಾಗುತ್ತದೆ.",
            "ಗಮನದಿಂದ ಪ್ರಾರಂಭಿಸಿ, ನೀವು ಸಾಧಿಸಬಹುದು."
        ],
        malayalam: [
            "പ്രതിദിന ചെറിയ ശ്രമം വലിയ വിജയത്തിലേക്ക് നയിക്കും.",
            "ഇന്നത്തെ പരിശ്രമം നാളത്തെ ആത്മവിശ്വാസമാണ്.",
            "ശ്രദ്ധയോടെ തുടങ്ങൂ, നിങ്ങൾക്ക് കഴിയും."
        ],
        bengali: [
            "প্রতিদিন ছোট চেষ্টা বড় সাফল্য আনে।",
            "আজকের পরিশ্রম আগামীকালের আত্মবিশ্বাস।",
            "মনোযোগ দিয়ে শুরু করুন, আপনি পারবেন।"
        ],
        marathi: [
            "दररोजचा छोटा प्रयत्न मोठे यश देतो.",
            "आजची मेहनत उद्याचा आत्मविश्वास बनते.",
            "लक्ष केंद्रित करा, तुम्ही करू शकता."
        ]
    };

    const selectedMessages = messages[lang] || messages.english;
    return selectedMessages[day % selectedMessages.length];
}

/* ================= VOICE MESSAGE ================= */

function getVoiceMessage() {
    const lang = getLanguage();

    const voice = {
        english: {
            greeting: "Good morning",
            stopped: "Alarm stopped automatically",
            goal: "Today's main goal is",
            task1: "Task one is",
            task2: "Task two is",
            task3: "Task three is",
            motivation: "Start your day with confidence. You can do it."
        },
        telugu: {
            greeting: "శుభోదయం",
            stopped: "అలారం ఆటోమేటిక్‌గా ఆగిపోయింది",
            goal: "ఈరోజు ప్రధాన లక్ష్యం",
            task1: "పని ఒకటి",
            task2: "పని రెండు",
            task3: "పని మూడు",
            motivation: "నమ్మకంతో మీ రోజును ప్రారంభించండి. మీరు చేయగలరు."
        },
        hindi: {
            greeting: "सुप्रभात",
            stopped: "अलार्म अपने आप बंद हो गया",
            goal: "आज का मुख्य लक्ष्य है",
            task1: "कार्य एक है",
            task2: "कार्य दो है",
            task3: "कार्य तीन है",
            motivation: "आत्मविश्वास के साथ अपना दिन शुरू करें। आप कर सकते हैं।"
        },
        tamil: {
            greeting: "வணக்கம்",
            stopped: "அலாரம் தானாக நிறுத்தப்பட்டது",
            goal: "இன்றைய முக்கிய இலக்கு",
            task1: "பணி ஒன்று",
            task2: "பணி இரண்டு",
            task3: "பணி மூன்று",
            motivation: "நம்பிக்கையுடன் உங்கள் நாளை தொடங்குங்கள். உங்களால் முடியும்."
        },
        kannada: {
            greeting: "ನಮಸ್ಕಾರ",
            stopped: "ಅಲಾರಂ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿಂತಿದೆ",
            goal: "ಇಂದಿನ ಮುಖ್ಯ ಗುರಿ",
            task1: "ಕೆಲಸ ಒಂದು",
            task2: "ಕೆಲಸ ಎರಡು",
            task3: "ಕೆಲಸ ಮೂರು",
            motivation: "ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ನಿಮ್ಮ ದಿನವನ್ನು ಪ್ರಾರಂಭಿಸಿ. ನೀವು ಮಾಡಬಹುದು."
        },
        malayalam: {
            greeting: "നമസ്കാരം",
            stopped: "അലാറം സ്വയമേവ നിർത്തി",
            goal: "ഇന്നത്തെ പ്രധാന ലക്ഷ്യം",
            task1: "ജോലി ഒന്ന്",
            task2: "ജോലി രണ്ട്",
            task3: "ജോലി മൂന്ന്",
            motivation: "ആത്മവിശ്വാസത്തോടെ നിങ്ങളുടെ ദിവസം തുടങ്ങൂ. നിങ്ങൾക്ക് കഴിയും."
        },
        bengali: {
            greeting: "নমস্কার",
            stopped: "অ্যালার্ম স্বয়ংক্রিয়ভাবে বন্ধ হয়েছে",
            goal: "আজকের প্রধান লক্ষ্য",
            task1: "কাজ এক",
            task2: "কাজ দুই",
            task3: "কাজ তিন",
            motivation: "আত্মবিশ্বাস নিয়ে দিন শুরু করুন। আপনি পারবেন।"
        },
        marathi: {
            greeting: "नमस्कार",
            stopped: "अलार्म आपोआप बंद झाला",
            goal: "आजचे मुख्य लक्ष्य",
            task1: "काम एक",
            task2: "काम दोन",
            task3: "काम तीन",
            motivation: "आत्मविश्वासाने दिवस सुरू करा. तुम्ही करू शकता."
        }
    };

    return voice[lang] || voice.english;
}

/* ================= PROFILE ================= */

function updateProfileDisplay() {
    const userName = localStorage.getItem("userName") || "";
    const profileCircle = document.querySelector(".profile-circle");

    if (profileCircle) {
        profileCircle.innerText = userName
            ? getLanguageLetterFromName(userName)
            : getLanguageLetterFromName("User");
    }

    if (document.getElementById("homeUserName")) {
        document.getElementById("homeUserName").innerText =
            userName !== ""
                ? tr("welcome") + userName
                : tr("notSet");
    }
}

/* ================= DASHBOARD ================= */

function updateDashboard() {
    const examName = document.getElementById("examName")?.value || "";
    const studyGoal = document.getElementById("studyGoal")?.value || "";

    if (document.getElementById("homeAlarm")) {
        document.getElementById("homeAlarm").innerText =
            document.getElementById("alarmTime")?.value || tr("notSet");
    }

    if (document.getElementById("homeExam")) {
        document.getElementById("homeExam").innerText =
            examName ? translateUserText(examName) : tr("notAdded");
    }

    if (document.getElementById("homeGoal")) {
        document.getElementById("homeGoal").innerText =
            studyGoal ? translateUserText(studyGoal) : tr("noGoal");
    }

    if (document.getElementById("homeSleep")) {
        document.getElementById("homeSleep").innerText =
            document.getElementById("sleepTime")?.value || tr("notAdded");
    }

    if (document.getElementById("dailyMotivation")) {
        document.getElementById("dailyMotivation").innerText = getDailyMotivation();
    }

    const examDateValue = document.getElementById("examDate")?.value || "";
    let countdownText = tr("notAdded");

    if (examDateValue) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const examDate = new Date(examDateValue);
        examDate.setHours(0, 0, 0, 0);

        const diff = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));

        if (diff > 0) countdownText = diff + " " + tr("daysLeft");
        else if (diff === 0) countdownText = tr("today");
        else countdownText = tr("datePassed");
    }

    if (document.getElementById("homeExamCountdown")) {
        document.getElementById("homeExamCountdown").innerText = countdownText;
    }

    const streak = Number(localStorage.getItem("studyStreak")) || 0;
    const progress = Number(localStorage.getItem("studyProgress")) || 0;

    if (document.getElementById("homeStreak")) {
        document.getElementById("homeStreak").innerText = streak + " " + tr("days");
    }

    if (document.getElementById("homeProgress")) {
        document.getElementById("homeProgress").innerText = progress + "%";
    }

    let badge = tr("noBadge");

    if (progress >= 100) badge = "🏆 " + tr("taskMaster");
    else if (streak >= 30) badge = "🥇 Gold";
    else if (streak >= 7) badge = "🥈 Silver";
    else if (streak >= 3) badge = "🥉 Bronze";

    if (document.getElementById("homeBadge")) {
        document.getElementById("homeBadge").innerText = badge;
    }

    const sleepTime = document.getElementById("sleepTime")?.value || "";
    const wakeTime = document.getElementById("alarmTime")?.value || "";
    let sleepScoreText = tr("notAdded");

    if (sleepTime && wakeTime) {
        const sleptHours = calculateSleepHours(sleepTime, wakeTime);

        if (sleptHours >= 8) sleepScoreText = "100/100 " + tr("excellentSleep");
        else if (sleptHours >= 7) sleepScoreText = "85/100 " + tr("goodSleep");
        else if (sleptHours >= 6) sleepScoreText = "70/100 " + tr("averageSleep");
        else sleepScoreText = "50/100 " + tr("improveSleep");
    }

    if (document.getElementById("homeSleepScore")) {
        document.getElementById("homeSleepScore").innerText = sleepScoreText;
    }

    if (document.getElementById("weeklyReport")) {
        document.getElementById("weeklyReport").innerText =
            tr("streak") + ": " + streak + " " + tr("days") + "\n" +
            tr("progress") + ": " + progress + "%\n" +
            tr("badge") + ": " + badge;
    }

    if (document.getElementById("achievementLevel")) {
        document.getElementById("achievementLevel").innerText =
            progress >= 50 ? tr("improving") : tr("beginner");
    }

    if (document.getElementById("monthlyAnalytics")) {
        document.getElementById("monthlyAnalytics").innerText =
            tr("studyDays") + ": " + streak + "\n" +
            tr("progress") + ": " + progress + "%\n" +
            tr("sleepScoreText") + ": " + sleepScoreText;
    }

    updateProfileDisplay();
}

/* ================= ALARM ================= */

function setAlarm() {
    alarmTime = document.getElementById("alarmTime").value;

    if (alarmTime === "") {
        document.getElementById("message").innerHTML = tr("selectAlarm");
        return;
    }

    const alarmData = {
        alarmTime,
        examName: document.getElementById("examName").value.trim(),
        examDate: document.getElementById("examDate").value,
        studyGoal: document.getElementById("studyGoal").value.trim(),
        sleepTime: document.getElementById("sleepTime").value,
        task1: document.getElementById("task1").value.trim(),
        task2: document.getElementById("task2").value.trim(),
        task3: document.getElementById("task3").value.trim(),
        savedDate: new Date().toISOString().split("T")[0]
    };

    document.getElementById("message").innerHTML =
        "⏰ " + tr("alarmSetFor") + " " + alarmTime;

    fetch(API_URL + "/save-alarm", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(alarmData)
    })
    .then(response => response.json())
    .then(() => {
        loadSavedData();
        updateDashboard();
        showPage("homePage");
    })
    .catch(error => {
        console.log("Backend Error:", error);
    });
}

setInterval(() => {
    const now = new Date();

    const currentTime =
        now.getHours().toString().padStart(2, "0") + ":" +
        now.getMinutes().toString().padStart(2, "0");

    if (currentTime === alarmTime && !isAlarmRinging && lastAlarmMinute !== currentTime) {
        lastAlarmMinute = currentTime;
        startAlarm();
    }
}, 1000);

function startAlarm() {
    isAlarmRinging = true;

    document.getElementById("message").innerHTML = tr("alarmRinging");
    document.getElementById("numberBox").style.display = "block";
    document.getElementById("randomNumber").innerHTML = tr("wakeUp");

    document.getElementById("voiceText").innerHTML = "";
    document.getElementById("voiceText").style.display = "none";

    showAlarmNotification();

    alarmSound = new Audio(getSelectedAlarmSound());
    alarmSound.volume = Number(localStorage.getItem("alarmVolume")) || 1;
    alarmSound.loop = true;

    alarmSound.play().catch(() => {
        alert("Browser blocked alarm sound. Go to Settings and click Test Alarm Sound once.");
    });

    autoStopTimer = setTimeout(() => {
        if (isAlarmRinging) {
            stopAlarm();
        }
    }, 15000);
}

function calculateSleepHours(sleepTime, wakeTime) {
    const sleep = new Date("2026-01-01 " + sleepTime);
    const wake = new Date("2026-01-01 " + wakeTime);

    if (wake <= sleep) {
        wake.setDate(wake.getDate() + 1);
    }

    return (wake - sleep) / (1000 * 60 * 60);
}

function calculateSleepQuality() {
    const sleepTime = document.getElementById("sleepTime").value;
    const wakeTime = document.getElementById("alarmTime").value;

    if (sleepTime === "" || wakeTime === "") {
        return {
            voice: tr("notAdded")
        };
    }

    const sleptHours = calculateSleepHours(sleepTime, wakeTime);
    let status = "";
    let tip = "";

    if (sleptHours >= 8) {
        status = tr("excellentSleep");
        tip = tr("sleepTipText");
    } else if (sleptHours >= 7) {
        status = tr("goodSleep");
        tip = tr("sleepTipText");
    } else if (sleptHours >= 6) {
        status = tr("averageSleep");
        tip = tr("sleepTipText");
    } else {
        status = tr("improveSleep");
        tip = tr("sleepTipText");
    }

    return {
        voice:
            tr("sleptFor") + " " +
            sleptHours.toFixed(1) + " " +
            tr("hours") + ". " +
            tr("requiredSleep") + ". " +
            status + ". " +
            tip
    };
}

function speakMessage(text) {
    window.speechSynthesis.cancel();

    setTimeout(() => {
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = getSpeechLang();
        speech.rate = 0.85;
        speech.pitch = 1;
        speech.volume = 1;

        const voices = window.speechSynthesis.getVoices();

        const voice = voices.find(v => v.lang === speech.lang) ||
                      voices.find(v => v.lang.startsWith(speech.lang.split("-")[0]));

        if (voice) {
            speech.voice = voice;
        }

        console.log("Speaking language:", speech.lang);
        console.log("Selected voice:", voice);

        window.speechSynthesis.speak(speech);
    }, 300);
}

function stopAlarm() {
    isAlarmRinging = false;

    clearTimeout(autoStopTimer);
    closeAlarmNotification();

    if (alarmSound) {
        alarmSound.pause();
        alarmSound.currentTime = 0;
        alarmSound.loop = false;
    }

    document.getElementById("numberBox").style.display = "none";

    const v = getVoiceMessage();

    const studyGoal =
        translateUserText(document.getElementById("studyGoal").value.trim()) ||
        tr("notAdded");

    const task1 =
        translateUserText(document.getElementById("task1").value.trim()) ||
        tr("notAdded");

    const task2 =
        translateUserText(document.getElementById("task2").value.trim()) ||
        tr("notAdded");

    const task3 =
        translateUserText(document.getElementById("task3").value.trim()) ||
        tr("notAdded");

    document.getElementById("message").innerHTML =
        "✅ " + v.greeting + "! " + v.stopped;

    const finalVoice =
        v.greeting + ". " +
        v.stopped + ". " +
        v.goal + " " + studyGoal + ". " +
        v.task1 + " " + task1 + ". " +
        v.task2 + " " + task2 + ". " +
        v.task3 + " " + task3 + ". " +
        calculateSleepQuality().voice + ". " +
        v.motivation;

    speakMessage(finalVoice);
    if (getLanguage() === "hindi") {

    const hindiVoiceText =
        "सुप्रभात। " +
        "अलार्म अपने आप बंद हो गया है। " +
        "आज का मुख्य लक्ष्य " + studyGoal + " है। " +
        "कार्य एक " + task1 + "। " +
        "कार्य दो " + task2 + "। " +
        "कार्य तीन " + task3 + "। " +
        calculateSleepQuality().voice + "। " +
        "आत्मविश्वास के साथ अपना दिन शुरू करें। आप कर सकते हैं।";

    speakMessage(hindiVoiceText);

} else {

    speakMessage(finalVoice);

}

    updateDashboard();
}

/* ================= DATABASE ================= */

function loadSavedData() {
    fetch(API_URL + "/get-alarm")
    .then(response => response.json())
    .then(data => {
        if (data.alarmTime) {
            document.getElementById("alarmTime").value = data.alarmTime;
            alarmTime = data.alarmTime;
        }

        if (data.examName) document.getElementById("examName").value = data.examName;
        if (data.examDate) document.getElementById("examDate").value = data.examDate;
        if (data.studyGoal) document.getElementById("studyGoal").value = data.studyGoal;
        if (data.sleepTime) document.getElementById("sleepTime").value = data.sleepTime;

        const todayDate = new Date().toISOString().split("T")[0];

        if (data.savedDate === todayDate) {
            if (data.task1) document.getElementById("task1").value = data.task1;
            if (data.task2) document.getElementById("task2").value = data.task2;
            if (data.task3) document.getElementById("task3").value = data.task3;
        } else {
            document.getElementById("task1").value = "";
            document.getElementById("task2").value = "";
            document.getElementById("task3").value = "";
        }

        updateDashboard();
        applyLanguage();
    })
    .catch(error => {
        console.log("Load Error:", error);
    });
}

function resetForNewAlarm() {
    alarmTime = "";
    isAlarmRinging = false;

    clearTimeout(autoStopTimer);
    closeAlarmNotification();
    window.speechSynthesis.cancel();

    if (alarmSound) {
        alarmSound.pause();
        alarmSound.currentTime = 0;
        alarmSound.loop = false;
    }

    const ids = [
        "alarmTime",
        "examName",
        "examDate",
        "studyGoal",
        "sleepTime",
        "task1",
        "task2",
        "task3"
    ];

    ids.forEach(id => {
        if (document.getElementById(id)) {
            document.getElementById(id).value = "";
        }
    });

    ["task1Done", "task2Done", "task3Done"].forEach(id => {
        if (document.getElementById(id)) {
            document.getElementById(id).checked = false;
        }
    });

    document.getElementById("message").innerHTML = "";
    document.getElementById("voiceText").innerHTML = "";
    document.getElementById("voiceText").style.display = "none";
    document.getElementById("numberBox").style.display = "none";

    updateStudyProgress();
    updateDashboard();
    showPage("alarmPage");
}

/* ================= PROFILE SAVE ================= */

function saveProfile() {
    const userName = document.getElementById("userName").value.trim();
    const userType = document.getElementById("userType").value;
    const courseName = document.getElementById("courseName").value.trim();
    const collegeName = document.getElementById("collegeName").value.trim();
    const gender = document.getElementById("gender")
        ? document.getElementById("gender").value
        : "";

    if (userName === "" || courseName === "" || collegeName === "") {
        alert("Please fill all profile details");
        return;
    }

    localStorage.setItem("userName", userName);
    localStorage.setItem("userType", userType);
    localStorage.setItem("courseName", courseName);
    localStorage.setItem("collegeName", collegeName);
    localStorage.setItem("gender", gender);

    updateProfileDisplay();

    alert("✅ " + tr("profileSaved"));

    fetch(API_URL + "/save-profile", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userName,
            userType,
            courseName,
            collegeName,
            gender
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Backend profile saved:", data);
    })
    .catch(error => {
        console.log("Profile save error:", error);
    });
}

function loadProfile() {
    const userName = localStorage.getItem("userName");
    const userType = localStorage.getItem("userType");
    const courseName = localStorage.getItem("courseName");
    const collegeName = localStorage.getItem("collegeName");
    const gender = localStorage.getItem("gender");

    if (userName && document.getElementById("userName"))
        document.getElementById("userName").value = userName;

    if (userType && document.getElementById("userType"))
        document.getElementById("userType").value = userType;

    if (courseName && document.getElementById("courseName"))
        document.getElementById("courseName").value = courseName;

    if (collegeName && document.getElementById("collegeName"))
        document.getElementById("collegeName").value = collegeName;

    if (gender && document.getElementById("gender"))
        document.getElementById("gender").value = gender;
}

/* ================= STUDY ================= */

function updateStudyProgress() {
    let completed = 0;

    if (document.getElementById("task1Done").checked) completed++;
    if (document.getElementById("task2Done").checked) completed++;
    if (document.getElementById("task3Done").checked) completed++;

    const progress = Math.round((completed / 3) * 100);

    if (document.getElementById("progressFill")) {
        document.getElementById("progressFill").style.width = progress + "%";
    }

    if (document.getElementById("progressText")) {
        document.getElementById("progressText").innerText =
            progress + "% " + tr("progressCompleted");
    }

    if (document.getElementById("homeProgress")) {
        document.getElementById("homeProgress").innerText = progress + "%";
    }

    localStorage.setItem("studyProgress", progress);
    updateDashboard();
}

function updateStudyStreak() {
    const completed =
        document.getElementById("task1Done").checked ||
        document.getElementById("task2Done").checked ||
        document.getElementById("task3Done").checked;

    if (!completed) {
        alert(tr("completeOneTask"));
        return;
    }

    const today = new Date().toISOString().split("T")[0];
    const lastDate = localStorage.getItem("lastStudyDate");
    let streak = Number(localStorage.getItem("studyStreak")) || 0;

    if (lastDate !== today) {
        streak++;
        localStorage.setItem("studyStreak", streak);
        localStorage.setItem("lastStudyDate", today);
    }

    if (document.getElementById("homeStreak")) {
        document.getElementById("homeStreak").innerText =
            streak + " " + tr("days");
    }

    updateDashboard();
    alert(tr("streakUpdated"));
}

/* ================= DARK MODE ================= */

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "on");
    } else {
        localStorage.setItem("darkMode", "off");
    }
}

/* ================= LOAD ================= */

window.onload = function () {
    loadSavedData();
    loadProfile();
    loadSettings();

    updateDashboard();
    updateProfileDisplay();
    applyLanguage();

    if (document.getElementById("voiceText")) {
        document.getElementById("voiceText").innerHTML = "";
        document.getElementById("voiceText").style.display = "none";
    }

    if (document.getElementById("homeStreak")) {
        document.getElementById("homeStreak").innerText =
            (localStorage.getItem("studyStreak") || 0) + " " + tr("days");
    }

    if (document.getElementById("homeProgress")) {
        document.getElementById("homeProgress").innerText =
            (localStorage.getItem("studyProgress") || 0) + "%";
    }

    if (document.getElementById("progressFill")) {
        document.getElementById("progressFill").style.width =
            (localStorage.getItem("studyProgress") || 0) + "%";
    }

    if (document.getElementById("progressText")) {
        document.getElementById("progressText").innerText =
            (localStorage.getItem("studyProgress") || 0) +
            "% " +
            tr("progressCompleted");
    }

    if (localStorage.getItem("darkMode") === "on") {
        document.body.classList.add("dark-mode");
    }

    showPage("homePage");
};

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
            .then(() => console.log("Service Worker Registered"))
            .catch(err => console.log(err));
    });
}