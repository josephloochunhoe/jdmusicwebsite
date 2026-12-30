// One place for every phone number, message and outbound link on the site.
export const PHONE_DISPLAY = '017-437 0443';
export const PHONE_TEL = 'tel:+60174370443';
export const EMAIL = 'jdmusicacademy0320@gmail.com';
export const REGISTRATION_URL = 'https://app.aoneschools.com/public/school/U2FsdGVkX199XQhZvkiBsMOriWUIFAJsDxv0wNjtOi1dpgzrFQSLN%252FnTCm9fokJr/online-student-registration';

export const whatsappUrl = message => `https://wa.me/60174370443?text=${encodeURIComponent(message)}`;

const SIGN_OFF = '(Sent from the JD. Music Academy website)';

// Keep the same booking template for all trial buttons, prefilling the selected instrument.
export function trialUrl(instrument) {
  const instrumentName = { drum: 'Drums', vocal: 'Vocals' }[instrument] ||
    (instrument ? instrument[0].toUpperCase() + instrument.slice(1) : '');
  const lines = [
    'Hi! I’m interested in booking a trial lesson with JD.Music Academy.',
    '',
    'Student’s age:',
    instrumentName ? `Instrument: ${instrumentName}` : 'Instrument:',
    'Preferred studio (Kajang / Sri Hartamas / Online):',
    'Previous experience (if any):',
    '',
    '(Sent from the JD.Music Academy website)',
  ];
  return whatsappUrl(lines.join('\n'));
}

export const TRIAL_URL = trialUrl();
export const GENERAL_URL = whatsappUrl("Hi Jeevan! I was browsing your website and I'd love to get more details about your music lessons. Could you share more about available slots and programs?");
export const GROUP_GUITAR_URL = whatsappUrl('Hi Jeevan! I came from your website and I am interested in your group guitar lessons and I would like to ask more about it!');
export const PROGRAMMES_URL = whatsappUrl(`Hi Jeevan! I'm messaging you from the JD. Music Academy website.\nI'd like to ask about group lessons or a programme for our school / church / organisation.\n\nOrganisation: \nNumber of students: \nLocation: \n\n${SIGN_OFF}`);

export const SOCIALS = [
  { name: 'Instagram', handle: '@jd.musicclass', url: 'https://www.instagram.com/jd.musicclass' },
  { name: 'TikTok', handle: '@jd.musicclass', url: 'https://www.tiktok.com/@jd.musicclass' },
  { name: 'Facebook', handle: 'JD. Music Academy', url: 'https://www.facebook.com/share/1DTvbVk4Tu/' },
];
