import heroAsset from "@/assets/mosque-arches.jpg.asset.json";
import logoAsset from "@/assets/lover-of-deen-logo-hd.png.asset.json";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/mission", label: "Vision and Mission" },
  { to: "/programs", label: "Courses and Programmes" },
  { to: "/activities", label: "Activities and Achievements" },
  { to: "/team", label: "Our Team and Leadership" },
  { to: "/gallery", label: "Media Gallery" },
  { to: "/news", label: "News and Announcements" },
  { to: "/contact", label: "Contact Us" },
  { to: "/donate", label: "Donations and Support" },
] as const;

/** Default content for every editable section. The admin panel overrides any of it. */
export const defaults = {
  settings: {
    logo: logoAsset.url,
    siteName: "Lover of Deen",
    subtitle: "Institution Online",
    tagline: "Knowledge | Character | A Brighter Tomorrow",
    footerText: "Supporting accessible Islamic learning through programmes, resources and community service.",
    email: "loverofdeeninstiononline56@gmail.com",
    phone: "+91 85009 11812",
    whatsapp: "918500911812",
    social: "Instagram · Facebook · YouTube",
  },
  home: {
    heroImage: heroAsset.url,
    bismillah: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    eyebrow: "Knowledge · Character · A Brighter Tomorrow",
    heroTitle: "Learn, Grow and Strengthen Your Deen",
    heroText: "Lover of Deen Institution Online aims to make Islamic learning more accessible through educational programmes, practical guidance and useful learning resources.",
    primaryButton: "Explore Our Programmes",
    secondaryButton: "Support Our Work",
    stats: [
      { number: "5", label: "Years of Service" },
      { number: "1,000+", label: "Students Reached" },
      { number: "15+", label: "Programmes & Workshops" },
      { number: "100+", label: "Q&A Group Members" },
    ],
    welcomeTitle: "Serving the Ummah for five years, Alhamdulillah",
    welcomeText: "Lover of Deen Institution Online delivers Islamic courses, workshops, educational activities and online awareness programmes for learners, parents and families. Our focus is authentic knowledge, beautiful character and practical guidance for everyday life.",
    valuesTitle: "Rooted in the Qur’an and Sunnah",
    programmesTitle: "Begin Your Journey of Learning",
    newsTitle: "Latest News and Announcements",
    supportTitle: "Help us keep Islamic learning accessible",
    supportText: "Your support helps us run courses, prepare learning materials and reach more students. Sadaqah Jariyah that continues to benefit, in sha Allah.",
    contactTitle: "Have a question?",
    contactText: "Enquire about upcoming courses or ask us anything — we’re happy to help.",
  },
  about: {
    title: "Who We Are",
    intro: "An online Islamic institution devoted to knowledge, character and a brighter tomorrow.",
    paragraphs: [
      { text: "Lover of Deen Institution Online has been serving the community for five years, Alhamdulillah. During this time, the institution has delivered Islamic courses, workshops, educational activities and online awareness programmes, reaching more than 1,000 students." },
      { text: "We serve learners and prospective students, parents and families, and community members who wish to learn, grow and strengthen their Deen." },
      { text: "Our approach is clear, structured and welcoming: authentic teaching from the Qur’an and Sunnah, delivered with respect and care, alongside workshops with teachers and Islamic scholars." },
    ],
  },
  mission: {
    intro: "Making Islamic learning accessible through programmes, resources and community service.",
    mission: "To make Islamic learning more accessible through educational programmes, practical guidance and useful learning resources.",
    vision: "A community grounded in knowledge and character, building a brighter tomorrow upon the Deen.",
    values: [
      { name: "Sincerity", text: "Seeking knowledge and serving purely for the sake of Allah." },
      { name: "Knowledge", text: "Authentic, structured learning rooted in the Qur’an and Sunnah." },
      { name: "Character", text: "Nurturing akhlaq that reflects the beauty of the Deen." },
      { name: "Service", text: "Making Islamic learning accessible to every learner." },
      { name: "Trust", text: "Honesty and transparency in all that we do." },
    ],
  },
  programmes: {
    intro: "Structured Islamic learning for every stage — schedules and fees available on enquiry.",
    groups: [
      { name: "Qur’an and Islamic Learning", items: [
        { title: "Tajweed & Nazirah Course", summary: "Learn correct Qur’an recitation with the rules of Tajweed in focused online batches.", audience: "Beginners and improving reciters", format: "Online · 30 days", fee: "Contact us" },
        { title: "Qur’an with Translation", summary: "Understand the meaning of the Qur’an alongside its recitation.", audience: "Learners of all levels", format: "Online · 2 months", fee: "Contact us" },
        { title: "Juz 30 Memorisation", summary: "A guided programme to memorise Juz ‘Amma with steady revision.", audience: "Learners wishing to memorise", format: "6 months", fee: "Contact us" },
        { title: "Lover of Deen Course", summary: "Our signature course covering core Islamic knowledge and character.", audience: "Adults and young learners", format: "4 months", fee: "Contact us" },
      ] },
      { name: "Salah and Practical Education", items: [
        { title: "Namaz Training Course", summary: "Practical learning about prayer — its steps, meaning and regularity.", audience: "Children and adults", format: "Contact us for details", fee: "Contact us" },
        { title: "Daily Salah Guidance", summary: "Daily sessions supporting learners to establish their prayer.", audience: "All learners", format: "1 month", fee: "Contact us" },
        { title: "School-Based Namaz Training", summary: "Training courses delivered in schools for students.", audience: "School students", format: "In person", fee: "Contact us" },
      ] },
      { name: "Workshops and Special Programmes", items: [
        { title: "Nikah Course", summary: "Educational guidance about Nikah and building a home upon the Deen.", audience: "Adults", format: "Contact us for details", fee: "Contact us" },
        { title: "Seerat-un-Nabi ﷺ Workshop", summary: "A three-day journey through the life of the Prophet ﷺ.", audience: "All ages", format: "3 days", fee: "Contact us" },
        { title: "Ramadan Programmes", summary: "Special programmes conducted with respected Ulama during Ramadan.", audience: "Community", format: "Seasonal", fee: "Contact us" },
        { title: "Lifestyle & Online Workshops", summary: "Everyday life explored through guidance from Islamic scholars.", audience: "Community", format: "Online", fee: "Contact us" },
      ] },
    ],
  },
  activities: {
    intro: "Alhamdulillah, more than 1,000 students reached through courses, workshops and online programmes.",
    items: [
      { title: "Tajweed & Nazirah batches", description: "30-day online batches, 30+ students", image: "" },
      { title: "Qur’an with Translation", description: "Two-month programme, 15+ students", image: "" },
      { title: "Juz 30 Memorisation", description: "Six-month programme, 20+ students", image: "" },
      { title: "Namaz Training", description: "One-year programme and two years of school-based training", image: "" },
      { title: "Seerat-un-Nabi ﷺ Workshop", description: "Three-day programme", image: "" },
      { title: "Ramadan Programmes", description: "Conducted with respected Ulama", image: "" },
      { title: "Dars on Instagram", description: "Islamic lessons shared online", image: "" },
      { title: "Daily Awareness Posts", description: "Two years of daily Islamic content", image: "" },
      { title: "Islamic Q&A Groups", description: "100+ participants over 1–1.5 years", image: "" },
    ],
  },
  team: {
    intro: "Dedicated teachers and scholars serving the Deen.",
    members: [
      { name: "[Name to be confirmed]", role: "Founder", bio: "", photo: "" },
      { name: "[Name to be confirmed]", role: "Head Teacher", bio: "", photo: "" },
      { name: "[Name to be confirmed]", role: "Tajweed Instructor", bio: "", photo: "" },
      { name: "[Name to be confirmed]", role: "Programme Coordinator", bio: "", photo: "" },
    ],
  },
  gallery: {
    intro: "Moments from our programmes, workshops and events.",
    photos: [{ image: "", caption: "Photo coming soon" }],
  },
  news: {
    intro: "Reflections, announcements and programme updates.",
    posts: [
      { title: "The Etiquette of Reciting the Qur’an", category: "Qur’an", date: "Coming soon", text: "", image: "" },
      { title: "Building Consistency in Salah", category: "Salah", date: "Coming soon", text: "", image: "" },
      { title: "Lessons from the Seerah for Daily Life", category: "Seerah", date: "Coming soon", text: "", image: "" },
      { title: "New Tajweed & Nazirah Batch Opening", category: "Announcement", date: "Admissions open", text: "A fresh 30-day online Tajweed batch begins soon, in sha Allah. Sisters and brothers of all ages are welcome. Enquire on WhatsApp to reserve your seat.", image: "" },
      { title: "Juz 30 Memorisation Programme", category: "Hifz", date: "Enrolling now", text: "Memorise Juz ʿAmma with correct Tajweed over six months, with daily revision and caring teachers.", image: "" },
      { title: "Ramadan Preparation Series", category: "Ramadan", date: "Before Ramadan", text: "Short daily lessons on the virtues, fiqh and spirit of Ramadan so we enter the blessed month ready.", image: "" },
      { title: "Learn Namaz the Sunnah Way", category: "Salah", date: "Ongoing", text: "Step-by-step Salah training for children and adults, from wudu to the final salam.", image: "" },
      { title: "Islamic Q&A Group", category: "Community", date: "Ongoing", text: "Join our moderated Q&A group to ask questions and learn from respected Ulama.", image: "" },
      { title: "Seerat-un-Nabi ﷺ Workshop", category: "Seerah", date: "Coming soon", text: "A three-day workshop on the life of the Prophet ﷺ and lessons for our families today.", image: "" },
    ],
  },
  contact: {
    intro: "Enquire about upcoming courses, volunteering or anything else.",
  },
  donate: {
    intro: "Your support helps the institution continue its educational work.",
    needs: [{ text: "Running courses and workshops" }, { text: "Preparing learning materials" }, { text: "Reaching more students online" }],
    boxTitle: "Give your Sadaqah & Donations",
    boxText: "Send your donation by UPI using GPay, PhonePe, Paytm or any UPI app. May Allah accept it from you.",
    upiNumber: "7981590010",
    upiId: "",
    payeeName: "Lover of Deen Institution Online",
    quote: "“The best of people are those who are most beneficial to people.” — Prophet Muhammad ﷺ",
    amounts: ["500", "1000", "2500", "5000"],
    causes: [
      { amount: "₹500", text: "Covers one student's monthly class fee" },
      { amount: "₹1,000", text: "Provides books and learning materials for a student" },
      { amount: "₹2,500", text: "Runs a free online workshop for 25 students" },
      { amount: "₹5,000", text: "Supports a month of teaching for one class" },
    ],
    monthlyNote: "Want to give a little every month? Tell us on WhatsApp and we will set it up with you.",
    bankName: "",
    bankAccount: "",
    bankIfsc: "",
    bankBranch: "",
  },
};

export type Content = typeof defaults;
export type ContentKey = keyof Content;

export const sectionLabels: Record<ContentKey, string> = {
  settings: "Logo, Contact & Footer",
  home: "Home Page",
  about: "About Us",
  mission: "Vision and Mission",
  programmes: "Courses and Programmes",
  activities: "Activities and Achievements",
  team: "Our Team and Leadership",
  gallery: "Media Gallery",
  news: "News and Announcements",
  contact: "Contact Us",
  donate: "Donations and Support",
};
