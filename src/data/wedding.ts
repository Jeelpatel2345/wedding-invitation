import { CoupleProfile, GalleryImage, VenueInfo, WeddingSettings } from '../types/wedding';

export const DEFAULT_WEDDING_SETTINGS: WeddingSettings = {
  project_name_en: 'Shubh Vivah',
  project_name_gu: 'શુભ વિવાહ',
  groom_name_en: 'Aman',
  groom_name_gu: 'અમન',
  bride_name_en: 'Mirali',
  bride_name_gu: 'મિરાલી',
  // Primary confirmed date from user specification: 28 January 2027 (festivities start 10:30 AM IST)
  main_date_iso: '2027-01-28T10:30:00+05:30',
  display_date_en: '28 January 2027',
  display_date_gu: '૨૮ જાન્યુઆરી ૨૦૨૭',
  hindu_tithi_en: 'Samvat 2083, Posh Vad 6/8 • Wedding Ceremonies: 28–29 Jan 2027',
  hindu_tithi_gu: 'સંવત ૨૦૮૩, પોષ વદ • શુભ પ્રસંગો: તા. ૨૮–૨૯/૧/૨૦૨૭',
  invitation_heading_gu: '॥ મંગળ પરિણય ॥',
  invitation_heading_en: '|| Mangal Parinay ||',
  invitation_salutation_gu: 'સ્નેહી સ્વજન શ્રી,',
  invitation_salutation_en: 'Dear Beloved Family & Friends,',
  invitation_body_gu:
    'સહર્ષ ખુશાલી સાથે જણાવવાનું કે કુળદેવી શ્રી ઉમિયા માતાજીની અસીમ કૃપાથી તથા શ્રીનાથજી બાવાની અમી દ્રષ્ટીથી હજુ ગઈ કાલ સુધી અમારે આંગણે રાસ રમતી સ્નેહ અને સ્મિત રેલાવતી અમારી લાડલીનું કન્યાદાન દેવાનો અમર અવસર આવ્યો છે.\n\nતો શ્રીમતિ ઉષાબેન તથા શ્રી રમેશભાઈ સવઘુભાઈ દેપાણીની સુપુત્રી ચિ. મિરાલીના શુભ લગ્ન તાલાલા (ગીર) નિવાસી શ્રીમતિ પ્રજ્ઞાબેન તથા શ્રી મોહનભાઈ કુંરજીભાઈ બાણુંગારીયાના સુપુત્ર ચિ. અમન સાથે સંવત ૨૦૮૩ ના પોષ વદ ને શુક્રવાર તા. ૨૯/૧/૨૦૨૭ ના દિવસે તોરણ નિર્ધારેલ છે.\n\nતો આ અમૂલ્ય અવસરે મહેંકતી પળોને વધુ મહેકાવા ને નવદંપતિને આર્શિવાદ આપવા આપને સહપરિવાર પધારવા અમારૂ ભાવભર્યું આમંત્રણ છે.',
  invitation_body_en:
    'With immense joy and gratitude, by the boundless grace of Kuldevi Shri Umiya Mataji and the loving blessings of Shri Nathji Bava, the auspicious occasion has arrived for the Kanyadan of our beloved daughter, who until yesterday danced Raas in our courtyard, spreading love and smiles.\n\nThe auspicious wedding of Chi. Mirali (beloved daughter of Smt. Ushaben & Shri Rameshbhai Depani) with Chi. Aman (beloved son of Smt. Pragnaben & Shri Mohanbhai Banugariya, residents of Talala Gir) is gracefully scheduled with ceremonies on 28–29 January 2027 (Samvat 2083).\n\nTo brighten these cherished moments and shower your heartfelt blessings upon the newlywed couple, we warmly invite you along with your entire family.',
  kalarav_verse_gu:
    'પધારજો પ્રેમથી, માણજો ઉમંગથી અવસર ઉજવવો છે હૃદયના રંગથી તો જરૂરથી પધારજો આંગણે',
  kalarav_verse_en:
    'Grace us with love and celebrate with joy; we wish to celebrate this occasion with the colours of our heart, so do bless our courtyard with your presence.',
  kalarav_author_gu: 'દર્શી',
  kalarav_author_en: 'Darshi',
  khushi_verse_gu:
    'દેપાણી પરિવારમાં આવ્યો આજ અમારી બેનનો રૂડો અવસર સમયની ઘડી છે ન્યારી,\nમાં ઉમિયાની કૃપા છે પ્યારી અતિ આનંદ છે અમને અમો રાહ જોઈ રહ્યા છીએ તમારી,\nપછી કરોને અમારા દીદીના લગ્નમાં આવવાની તૈયારી.',
  khushi_verse_en:
    'Today a joyous occasion for our sister has arrived in the Depani family — how special is this moment in time! Maa Umiya’s grace is dear to us; filled with delight, we eagerly await your arrival — so prepare to join us at our Didi’s wedding!',
  khushi_author_gu: 'આરવ',
  khushi_author_en: 'Aarav',
  host_address_gu: 'મું. મેસવાણ, તા. કેશોદ, જી. જુનાગઢ',
  host_address_en: 'At Mesvan, Taluka Keshod, District Junagadh, Gujarat',
  firms: [
    {
      name_gu: 'ક્રિષ્ના મારબલ કેશોદ',
      name_en: 'Krishna Marble, Keshod',
      location_gu: 'વેરાવળ રોડ',
      location_en: 'Veraval Road',
    },
    {
      name_gu: 'ખુશાલ પ્લાસ્ટિક',
      name_en: 'Khushal Plastic',
      location_gu: 'અમદાવાદ',
      location_en: 'Ahmedabad',
    },
    {
      name_gu: 'કે-વિન પલ ટેક',
      name_en: 'K-Vin Pal Tech',
      location_gu: 'અમદાવાદ',
      location_en: 'Ahmedabad',
    },
  ],
};

export const DEFAULT_COUPLE_PROFILES: CoupleProfile[] = [
  {
    id: 'groom-aman',
    role: 'groom',
    name_en: 'Aman',
    name_gu: 'ચિ. અમન',
    title_en: 'The Groom',
    title_gu: 'વરરાજા',
    parents_en: 'Son of Smt. Pragnaben & Shri Mohanbhai Banugariya',
    parents_gu: 'શ્રીમતિ પ્રજ્ઞાબેન તથા શ્રી મોહનભાઈ બાણુંગારીયાના સુપુત્ર',
    hometown_en: 'Talala (Gir), Gujarat',
    hometown_gu: 'તાલાલા (ગીર)',
    bio_en:
      'Stepping into a lifelong journey of companionship, respect, and warmth with the blessings of elders and loved ones.',
    bio_gu:
      'વડીલો અને સ્નેહીજનોના આશીર્વાદ સાથે જીવનની નવી સફરમાં પ્રેમ, સન્માન અને સહજીવનના પગલે.',
    image_url: '/images/couple-roses.jpg',
  },
  {
    id: 'bride-mirali',
    role: 'bride',
    name_en: 'Mirali',
    name_gu: 'ચિ. મિરાલી',
    title_en: 'The Bride',
    title_gu: 'કન્યા',
    parents_en: 'Daughter of Smt. Ushaben & Shri Rameshbhai Depani',
    parents_gu: 'શ્રીમતિ ઉષાબેન તથા શ્રી રમેશભાઈ દેપાણીની સુપુત્રી',
    hometown_en: 'Mesvan (Keshod), Junagadh',
    hometown_gu: 'મેસવાણ (તા. કેશોદ), જી. જુનાગઢ',
    bio_en:
      'Cherished daughter of the Depani family, stepping from a courtyard filled with laughter into a new home of love and togetherness.',
    bio_gu:
      'દેપાણી પરિવારની લાડલી દીકરી, જે સ્નેહ અને સ્મિતથી છલકાતા આંગણેથી નવા જીવનની મંગળ યાત્રાએ પ્રયાણ કરી રહી છે.',
    image_url: '/images/couple-heritage.jpg',
  },
];

export const DEFAULT_VENUE: VenueInfo = {
  id: 'main-venue',
  name_gu: 'શ્રી કડવા પટેલ સમાજ, તાલાલા',
  name_en: 'Shree Kadva Patel Samaj, Talala',
  address_gu: 'શ્રી કડવા પટેલ સમાજ, તાલાલા (ગીર), ગુજરાત (આમંત્રણ પત્રિકા મુજબ — અંતિમ પુષ્ટિ આધારિત)',
  address_en: 'Shree Kadva Patel Samaj, Talala (Gir), Gujarat (per handwritten card — subject to final confirmation)',
  city_gu: 'તાલાલા (ગીર)',
  city_en: 'Talala (Gir)',
  area_gu: 'તાલાલા (ગીર), જિલ્લો ગીર સોમનાથ',
  area_en: 'Talala (Gir), Gir Somnath District',
  description_gu:
    'આમંત્રણ પત્રિકામાં દર્શાવેલ શુભ લગ્ન સ્થળ. અંતિમ સ્થળ અથવા સમય અંગે કોઈ ફેરફાર હશે તો અહીં અપડેટ કરવામાં આવશે.',
  description_en:
    'Wedding venue as noted on the family invitation card. Any final venue or direction updates from the families will appear here.',
  maps_query: 'Shree Kadva Patel Samaj, Talala, Gujarat',
  latitude: 21.0485,
  longitude: 70.5316,
  is_confirmed: false,
};

// Strictly 3 selected couple photographs as requested by the user
export const DEFAULT_GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'photo-1',
    title_en: 'Royal Heritage Portrait',
    title_gu: 'શાહી પરંપરાગત છબી',
    category: 'couple',
    image_url: '/images/couple-heritage.jpg',
    caption_en: 'Aman & Mirali — Framed in golden hour light',
    caption_gu: 'અમન અને મિરાલી — સોનેરી સંધ્યાના અજવાળે',
    sort_order: 1,
  },
  {
    id: 'photo-2',
    title_en: 'Blooms of Togetherness',
    title_gu: 'પ્રેમ અને પુષ્પોનો સંગમ',
    category: 'couple',
    image_url: '/images/couple-roses.jpg',
    caption_en: 'With roses, smiles, and blessings for forever',
    caption_gu: 'ગુલાબની સુગંધ અને સંગાથની મધુર પળો',
    sort_order: 2,
  },
  {
    id: 'photo-3',
    title_en: 'Seaside Horizon',
    title_gu: 'સાગર કિનારે સંગાથ',
    category: 'memories',
    image_url: '/images/couple-beach.jpg',
    caption_en: 'Walking hand in hand into a shared future',
    caption_gu: 'હાથમાં હાથ પરોવી જીવનસફરની શરૂઆત',
    sort_order: 3,
  },
];
