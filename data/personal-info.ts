import { PersonalInfo } from '@/types';

export const personalInfo: PersonalInfo = {
  id: 1,
  name: 'Luc Nguemoue',
  title: 'Développeur Web Full Stack',
  description: "Développeur passionné spécialisé en développement web full stack avec une expertise en PHP, JavaScript et les technologies modernes. Fort de plusieurs années d'expérience, je crée des solutions web performantes et évolutives.",
  email: 'lucchuala@gmail.com',
  phone: '+237 699 568 073',
  whatsapp: '+237 699 568 073',
  location: 'Nkolbisson, Yaoundé',
  country: 'Cameroun',
  profileImage: '/assets/img/profile.jpeg',
  linkedinUrl: 'https://www.linkedin.com/in/nguemoue',
  githubUrl: 'https://www.github.com/Nguemoue',
};

export const socialLinks = [
  {
    name: 'LinkedIn',
    url: personalInfo.linkedinUrl,
    icon: 'linkedin',
  },
  {
    name: 'GitHub',
    url: personalInfo.githubUrl,
    icon: 'github',
  },
  {
    name: 'Email',
    url: `mailto:${personalInfo.email}`,
    icon: 'mail',
  },
  {
    name: 'WhatsApp',
    url: `https://wa.me/${personalInfo.whatsapp?.replace(/\s+/g, '')}`,
    icon: 'message-circle',
  },
];
