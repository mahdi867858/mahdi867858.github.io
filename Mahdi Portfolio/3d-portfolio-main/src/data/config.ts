const config = {
  title: "Mumshad Chowdhury Mahdi | Computer Science & Engineering Student",
  description: {
    long: "Portfolio of Mumshad Chowdhury Mahdi (Mahdi), a 4th-year Computer Science & Engineering student at Leading University, Sylhet, Bangladesh, interested in Artificial Intelligence, Data Science, Cybersecurity, and Software Development.",
    short:
      "Passionate Computer Science & Engineering student at Leading University interested in AI, Data Science, Cybersecurity, and Software Development.",
  },
  keywords: [
    "Mumshad Chowdhury Mahdi",
    "Mahdi",
    "Leading University",
    "Sylhet",
    "Bangladesh",
    "Computer Science & Engineering",
    "CSE Student",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
    "Cybersecurity",
    "BornoCompiler",
    "Imposter Game",
    "Supabase",
    "Java 24",
    "Portfolio",
  ],
  author: "Mumshad Chowdhury Mahdi",
  preferredName: "Mahdi",
  shortName: "Mahdi",
  firstName: "Mumshad",
  middleName: "Chowdhury",
  lastName: "Mahdi",
  professionalTitle: "Computer Science & Engineering Student",
  university: "Leading University",
  department: "Computer Science & Engineering",
  location: "Sylhet, Bangladesh",
  tagline:
    "Passionate about Artificial Intelligence, Data Science, Cybersecurity, Software Development, and building practical solutions to real-world problems.",
  introParagraphs: [
    "I am a passionate Computer Science and Engineering student interested in Artificial Intelligence, Data Science, Cybersecurity, Software Development, and technological innovation.",
    "I enjoy building software projects, exploring emerging technologies, and developing practical solutions to real-world problems.",
    "My long-term ambition is to pursue postgraduate studies in Scotland and build a successful career in the technology industry.",
  ],
  email: "mumshadchowdhurymahdi@gmail.com",
  phone: "+8801861376811",
  contactPreference: "Email and LinkedIn / GitHub",
  site: "https://mahdi867858.github.io",

  githubUsername: "mahdi867858",
  githubRepo: "",

  profileImage: "/assets/profile/mahdi-portrait.png",
  expectedPortraitPath: "public/assets/profile/mahdi-portrait.png",

  // Place your CV PDF at public/Mumshad_Chowdhury_Mahdi_CV.pdf and set cvAvailable to true
  cvPath: "/Mumshad_Chowdhury_Mahdi_CV.pdf",
  cvAvailable: false,
  expectedCvPath: "public/Mumshad_Chowdhury_Mahdi_CV.pdf",

  get ogImg() {
    return this.site + "/assets/profile/mahdi-portrait.png";
  },

  social: {
    github: "https://github.com/mahdi867858",
    linkedin: "https://www.linkedin.com/in/mumshad-chowdhury-mahdi-72ba55362/",
    facebook: "https://www.facebook.com/mumsad.chowdhury",
    instagram: "",
  },
};

export { config };
