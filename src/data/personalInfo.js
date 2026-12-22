import MyPic from "../assets/img/IMG.JPG"
import MyCV from "../../public/SornRamyCV.pdf"

export const personalInfo = {
  name: "Sorn Ramy",
  role: "Full Stack Developer",
  tagline: "I build fast, elegant, and reliable web experiences.",
  location: "Phnom Penh, Cambodia",
  email: "sornramy168@gmail.com",
  phone: "+855 97 488 9005",
  resume: MyCV,
  avatar: MyPic,
  bio: [
    "I'm a full stack developer passionate about building products that feel effortless to use.",
    "I work across the stack — from crafting accessible React interfaces to designing resilient APIs and databases.",
    "When I'm not coding, I'm exploring design systems, open-source, and coffee.",
  ],
  socials: {
    github: "https://github.com/sornramy168",
    linkedin: "https://linkedin.com/in/sornramy",
    email: "mailto:sornramy@example.com",
    telegram: "https://t.me/sornramy",
  },
};

export default personalInfo;