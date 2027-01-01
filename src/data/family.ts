import { FamilyGroupKey, FamilyMember } from '../types/wedding';

export interface FamilyGroupMeta {
  key: FamilyGroupKey;
  title_gu: string;
  title_en: string;
  subtitle_gu: string;
  subtitle_en: string;
}

export const FAMILY_GROUPS: FamilyGroupMeta[] = [
  {
    key: 'bride_parents',
    title_gu: 'કન્યાના માતા-પિતા (દેપાણી પરિવાર)',
    title_en: "Bride's Parents (Depani Family)",
    subtitle_gu: 'ચિ. મિરાલીના માતા-પિતા',
    subtitle_en: 'Parents of Chi. Mirali',
  },
  {
    key: 'groom_parents',
    title_gu: 'વરરાજાના માતા-પિતા (બાણુંગારીયા પરિવાર)',
    title_en: "Groom's Parents (Banugariya Family)",
    subtitle_gu: 'તાલાલા (ગીર) નિવાસી — ચિ. અમનના માતા-પિતા',
    subtitle_en: 'Residents of Talala (Gir) — Parents of Chi. Aman',
  },
  {
    key: 'snehadhin_elders',
    title_gu: 'સ્નેહાધીન — વડીલશ્રીઓ',
    title_en: 'Snehadhin — Family Elders',
    subtitle_gu: 'દેપાણી પરિવારના પૂજ્ય વડીલો અને આશીર્વાદદાતાઓ',
    subtitle_en: 'Respected elders of the Depani family',
  },
  {
    key: 'snehadhin_members',
    title_gu: 'સ્નેહાધીન — પરિવારજનો',
    title_en: 'Snehadhin — Family Members',
    subtitle_gu: 'દેપાણી પરિવારના સ્નેહીજનો',
    subtitle_en: 'Beloved members of the Depani family',
  },
  {
    key: 'jamai_paksh',
    title_gu: 'જમાઈ પક્ષ',
    title_en: 'Jamai Paksh',
    subtitle_gu: 'પરિવારના સ્નેહી જમાઈશ્રીઓ',
    subtitle_en: 'Sons-in-law & Brothers-in-law',
  },
  {
    key: 'fui_paksh',
    title_gu: 'ફુઈ પક્ષ',
    title_en: 'Fui Paksh',
    subtitle_gu: 'આદરણીય ફુઈબા પરિવાર',
    subtitle_en: 'Paternal Aunts',
  },
  {
    key: 'mosal_paksh',
    title_gu: 'મોસાળ પક્ષ',
    title_en: 'Mosal Paksh',
    subtitle_gu: 'દલસાણીયા પરિવાર (મામા પક્ષ)',
    subtitle_en: 'Maternal Uncle’s Family (Dalsaniya Family)',
  },
  {
    key: 'darshanabhilashi',
    title_gu: 'દર્શનાભિલાષી',
    title_en: 'Darshanabhilashi',
    subtitle_gu: 'આપના આગમનની ઉત્સુકતાથી રાહ જોતા પરિવારના બાળકો',
    subtitle_en: 'Younger generation eagerly awaiting your presence',
  },
  {
    key: 'avsar_angnu',
    title_gu: 'અવસરનું આંગણું (નિમંત્રક)',
    title_en: 'Avsar Nu Aangnu (Wedding Hosts)',
    subtitle_gu: 'મું. મેસવાણ, તા. કેશોદ, જી. જુનાગઢ',
    subtitle_en: 'At Mesvan, Taluka Keshod, District Junagadh',
  },
];

// Complete family roster faithfully extracted from Handwritten Image 1 & Image 2
export const DEFAULT_FAMILY_MEMBERS: FamilyMember[] = [
  // Bride's Parents
  {
    id: 'bp-1',
    group_key: 'bride_parents',
    name_gu: 'શ્રીમતિ ઉષાબેન તથા શ્રી રમેશભાઈ સવઘુભાઈ દેપાણી',
    name_en: 'Smt. Ushaben & Shri Rameshbhai Savghubhai Depani',
    relation_gu: 'કન્યાના માતા-પિતા',
    relation_en: "Bride's Parents",
    sort_order: 1,
  },

  // Groom's Parents
  {
    id: 'gp-1',
    group_key: 'groom_parents',
    name_gu: 'શ્રીમતિ પ્રજ્ઞાબેન તથા શ્રી મોહનભાઈ કુંરજીભાઈ બાણુંગારીયા',
    name_en: 'Smt. Pragnaben & Shri Mohanbhai Kurjibhai Banugariya',
    relation_gu: 'વરરાજાના માતા-પિતા (તાલાલા ગીર)',
    relation_en: "Groom's Parents (Talala Gir)",
    sort_order: 1,
  },

  // Snehadhin - Elders (Upper block of Image 1, paired left & middle columns)
  {
    id: 'se-1',
    group_key: 'snehadhin_elders',
    name_gu: 'સ્વ. સવઘુભાઈ નરશીભાઈ દેપાણી',
    name_en: 'Late Savghubhai Narshibhai Depani',
    spouse_gu: 'ગં.સ્વ. જયાબેન સવઘુભાઈ દેપાણી',
    spouse_en: 'Gan.Swa. Jayaben Savghubhai Depani',
    sort_order: 1,
  },
  {
    id: 'se-2',
    group_key: 'snehadhin_elders',
    name_gu: 'સ્વ. શિવજીભાઈ / રવજીભાઈ નરશીભાઈ દેપાણી',
    name_en: 'Late Shivjibhai / Ravjibhai Narshibhai Depani',
    spouse_gu: 'ગં.સ્વ. જ્યોત્સનાબેન શિવજીભાઈ દેપાણી',
    spouse_en: 'Gan.Swa. Jyotsnaben Shivjibhai Depani',
    sort_order: 2,
  },
  {
    id: 'se-3',
    group_key: 'snehadhin_elders',
    name_gu: 'શ્રી ડાંકરશીભાઈ / ઠાકરશીભાઈ નરશીભાઈ દેપાણી',
    name_en: 'Shri Dankarshibhai / Thakarshibhai Narshibhai Depani',
    spouse_gu: 'અ.સૌ. વિજયાબેન ડાંકરશીભાઈ દેપાણી',
    spouse_en: 'A.Sau. Vijayaben Dankarshibhai Depani',
    sort_order: 3,
  },
  {
    id: 'se-4',
    group_key: 'snehadhin_elders',
    name_gu: 'શ્રી જમનાદાસ નરશીભાઈ દેપાણી',
    name_en: 'Shri Jamnadas Narshibhai Depani',
    spouse_gu: 'અ.સૌ. શોભનાબેન જમનાદાસ દેપાણી',
    spouse_en: 'A.Sau. Shobhanaben Jamnadas Depani',
    sort_order: 4,
  },
  {
    id: 'se-5',
    group_key: 'snehadhin_elders',
    name_gu: 'શ્રી ગોરધનભાઈ નરશીભાઈ દેપાણી',
    name_en: 'Shri Gordhanbhai Narshibhai Depani',
    spouse_gu: 'અ.સૌ. મુક્તાબેન ગોરધનભાઈ દેપાણી',
    spouse_en: 'A.Sau. Muktaben Gordhanbhai Depani',
    sort_order: 5,
  },

  // Snehadhin - Family Members (Lower block of Image 1, paired left & middle columns)
  {
    id: 'sm-1',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી ભુપતભાઈ સવઘુભાઈ દેપાણી',
    name_en: 'Shri Bhupatbhai Savghubhai Depani',
    spouse_gu: 'અ.સૌ. બિન્દુબેન ભુપતભાઈ દેપાણી',
    spouse_en: 'A.Sau. Binduben Bhupatbhai Depani',
    sort_order: 1,
  },
  {
    id: 'sm-2',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી ભરતભાઈ સવઘુભાઈ દેપાણી',
    name_en: 'Shri Bharatbhai Savghubhai Depani',
    spouse_gu: 'અ.સૌ. શર્મિષ્ઠાબેન ભરતભાઈ દેપાણી',
    spouse_en: 'A.Sau. Sharmishthaben Bharatbhai Depani',
    sort_order: 2,
  },
  {
    id: 'sm-3',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી પરેશભાઈ ગોરધનભાઈ દેપાણી',
    name_en: 'Shri Pareshbhai Gordhanbhai Depani',
    spouse_gu: 'અ.સૌ. મનીષાબેન પરેશભાઈ દેપાણી',
    spouse_en: 'A.Sau. Manishaben Pareshbhai Depani',
    sort_order: 3,
  },
  {
    id: 'sm-4',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી દિવ્યેશભાઈ ગોરધનભાઈ દેપાણી',
    name_en: 'Shri Divyeshbhai Gordhanbhai Depani',
    spouse_gu: 'અ.સૌ. વિજ્ઞાબેન દિવ્યેશભાઈ દેપાણી',
    spouse_en: 'A.Sau. Vignaben Divyeshbhai Depani',
    sort_order: 4,
  },
  {
    id: 'sm-5',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી અલ્પેશભાઈ ડાંકરશીભાઈ દેપાણી',
    name_en: 'Shri Alpeshbhai Dankarshibhai Depani',
    spouse_gu: 'અ.સૌ. ડીમ્પલબેન અલ્પેશભાઈ દેપાણી',
    spouse_en: 'A.Sau. Dimpalben Alpeshbhai Depani',
    sort_order: 5,
  },
  {
    id: 'sm-6',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી અમિતભાઈ જમનાદાસ દેપાણી',
    name_en: 'Shri Amitbhai Jamnadas Depani',
    spouse_gu: 'અ.સૌ. પ્રિયાબેન અમિતભાઈ દેપાણી',
    spouse_en: 'A.Sau. Priyaben Amitbhai Depani',
    sort_order: 6,
  },
  {
    id: 'sm-7',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી હર્ષકુમાર રમેશભાઈ દેપાણી',
    name_en: 'Shri Harshkumar Rameshbhai Depani',
    relation_gu: 'કન્યાના ભાઈ',
    relation_en: "Bride's Brother",
    sort_order: 7,
  },
  {
    id: 'sm-8',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી સર્જુકુમાર ભરતભાઈ દેપાણી',
    name_en: 'Shri Sarjukumar Bharatbhai Depani',
    sort_order: 8,
  },
  {
    id: 'sm-9',
    group_key: 'snehadhin_members',
    name_gu: 'શ્રી દર્શનકુમાર ભુપતભાઈ દેપાણી',
    name_en: 'Shri Darshankumar Bhupatbhai Depani',
    spouse_gu: 'અ.સૌ. નિરાલીબેન દર્શનકુમાર દેપાણી',
    spouse_en: 'A.Sau. Niraliben Darshankumar Depani',
    sort_order: 9,
  },

  // Jamai Paksh
  {
    id: 'jp-1',
    group_key: 'jamai_paksh',
    name_gu: 'શ્રી રાજુભાઈ કરમશીભાઈ ભાલોડીયા',
    name_en: 'Shri Rajubhai Karamshibhai Bhalodiya',
    sort_order: 1,
  },
  {
    id: 'jp-2',
    group_key: 'jamai_paksh',
    name_gu: 'શ્રી જગદીશભાઈ નથુભાઈ હેલચાડવ',
    name_en: 'Shri Jagdishbhai Nathubhai Helchadav',
    sort_order: 2,
  },
  {
    id: 'jp-3',
    group_key: 'jamai_paksh',
    name_gu: 'શ્રી પરેશભાઈ અમૃતભાઈ કણસાગરા',
    name_en: 'Shri Pareshbhai Amrutbhai Kansagara',
    sort_order: 3,
  },

  // Fui Paksh
  {
    id: 'fp-1',
    group_key: 'fui_paksh',
    name_gu: 'સ્વ. રીટાબેન રાજુભાઈ ભાલોડીયા',
    name_en: 'Late Ritaben Rajubhai Bhalodiya',
    sort_order: 1,
  },
  {
    id: 'fp-2',
    group_key: 'fui_paksh',
    name_gu: 'અ.સૌ. રેખાબેન જગદીશભાઈ હેલચાડવ',
    name_en: 'A.Sau. Rekhaben Jagdishbhai Helchadav',
    sort_order: 2,
  },
  {
    id: 'fp-3',
    group_key: 'fui_paksh',
    name_gu: 'અ.સૌ. ઉષાબેન પરેશભાઈ કણસાગરા',
    name_en: 'A.Sau. Ushaben Pareshbhai Kansagara',
    sort_order: 3,
  },

  // Mosal Paksh
  {
    id: 'mp-1',
    group_key: 'mosal_paksh',
    name_gu: 'શ્રી રાજુભાઈ ભુવનભાઈ દલસાણીયા',
    name_en: 'Shri Rajubhai Bhuvanbhai Dalsaniya',
    sort_order: 1,
  },
  {
    id: 'mp-2',
    group_key: 'mosal_paksh',
    name_gu: 'શ્રી મહેશભાઈ ભુવનભાઈ દલસાણીયા',
    name_en: 'Shri Maheshbhai Bhuvanbhai Dalsaniya',
    sort_order: 2,
  },
  {
    id: 'mp-3',
    group_key: 'mosal_paksh',
    name_gu: 'શ્રી હર્ષકુમાર રાજુભાઈ દલસાણીયા',
    name_en: 'Shri Harshkumar Rajubhai Dalsaniya',
    sort_order: 3,
  },
  {
    id: 'mp-4',
    group_key: 'mosal_paksh',
    name_gu: 'અ.સૌ. રેખાબેન રાજુભાઈ દલસાણીયા',
    name_en: 'A.Sau. Rekhaben Rajubhai Dalsaniya',
    sort_order: 4,
  },

  // Darshanabhilashi (from Image 2)
  {
    id: 'da-1',
    group_key: 'darshanabhilashi',
    name_gu: 'શ્રી શુભમ કુમાર દિવ્યેશભાઈ દેપાણી',
    name_en: 'Shri Shubhamkumar Divyeshbhai Depani',
    sort_order: 1,
  },
  {
    id: 'da-2',
    group_key: 'darshanabhilashi',
    name_gu: 'શ્રી વ્રજ કુમાર પરેશભાઈ દેપાણી',
    name_en: 'Shri Vrajkumar Pareshbhai Depani',
    sort_order: 2,
  },
  {
    id: 'da-3',
    group_key: 'darshanabhilashi',
    name_gu: 'કું. હેતવીબેન પરેશભાઈ દેપાણી',
    name_en: 'Ku. Hetviben Pareshbhai Depani',
    sort_order: 3,
  },
  {
    id: 'da-4',
    group_key: 'darshanabhilashi',
    name_gu: 'કું. દેવાબેન અલ્પેશભાઈ દેપાણી',
    name_en: 'Ku. Devaben Alpeshbhai Depani',
    sort_order: 4,
  },
  {
    id: 'da-5',
    group_key: 'darshanabhilashi',
    name_gu: 'કું. પ્રિન્સાબેન ભરતભાઈ દેપાણી',
    name_en: 'Ku. Prinsaben Bharatbhai Depani',
    sort_order: 5,
  },
  {
    id: 'da-6',
    group_key: 'darshanabhilashi',
    name_gu: 'કું. સાચીબેન અમિતભાઈ દેપાણી',
    name_en: 'Ku. Sachiben Amitbhai Depani',
    sort_order: 6,
  },

  // Avsar Nu Aangnu (Hosts)
  {
    id: 'aa-1',
    group_key: 'avsar_angnu',
    name_gu: 'શ્રી રમેશભાઈ સવઘુભાઈ દેપાણી',
    name_en: 'Shri Rameshbhai Savghubhai Depani',
    relation_gu: 'કન્યાના પિતા',
    relation_en: "Bride's Father",
    sort_order: 1,
  },
  {
    id: 'aa-2',
    group_key: 'avsar_angnu',
    name_gu: 'અ.સૌ. ઉષાબેન રમેશભાઈ દેપાણી',
    name_en: 'A.Sau. Ushaben Rameshbhai Depani',
    relation_gu: 'કન્યાના માતા',
    relation_en: "Bride's Mother",
    sort_order: 2,
  },
  {
    id: 'aa-3',
    group_key: 'avsar_angnu',
    name_gu: 'શ્રી હર્ષકુમાર રમેશભાઈ દેપાણી',
    name_en: 'Shri Harshkumar Rameshbhai Depani',
    relation_gu: 'કન્યાના ભાઈ',
    relation_en: "Bride's Brother",
    sort_order: 3,
  },
];
