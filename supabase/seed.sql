-- Seed initial verified wedding data for Shubh Vivah — Aman & Mirali
-- Remember to insert your Supabase Auth admin email into public.admin_users:
-- INSERT INTO public.admin_users (email, full_name) VALUES ('your-admin-email@example.com', 'Family Admin');

INSERT INTO public.venues (
  id, name_gu, name_en, address_gu, address_en, city_gu, city_en,
  area_gu, area_en, description_gu, description_en, maps_query, latitude, longitude, is_confirmed
) VALUES (
  'main-venue',
  'શ્રી કડવા પટેલ સમાજ, તાલાલા',
  'Shree Kadva Patel Samaj, Talala',
  'શ્રી કડવા પટેલ સમાજ, તાલાલા (ગીર), ગુજરાત',
  'Shree Kadva Patel Samaj, Talala (Gir), Gujarat',
  'તાલાલા (ગીર)',
  'Talala (Gir)',
  'તાલાલા (ગીર), જિલ્લો ગીર સોમનાથ',
  'Talala (Gir), Gir Somnath District',
  'આમંત્રણ પત્રિકામાં દર્શાવેલ શુભ લગ્ન સ્થળ.',
  'Wedding venue as noted on the family invitation card.',
  'Shree Kadva Patel Samaj, Talala, Gujarat',
  21.0485,
  70.5316,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.couple_details (
  id, role, name_en, name_gu, title_en, title_gu, parents_en, parents_gu,
  hometown_en, hometown_gu, bio_en, bio_gu, image_url
) VALUES
(
  'groom-aman', 'groom', 'Aman', 'ચિ. અમન', 'The Groom', 'વરરાજા',
  'Son of Smt. Pragnaben & Shri Mohanbhai Banugariya',
  'શ્રીમતિ પ્રજ્ઞાબેન તથા શ્રી મોહનભાઈ બાણુંગારીયાના સુપુત્ર',
  'Talala (Gir), Gujarat', 'તાલાલા (ગીર)',
  'Stepping into a lifelong journey of companionship, respect, and warmth with the blessings of elders and loved ones.',
  'વડીલો અને સ્નેહીજનોના આશીર્વાદ સાથે જીવનની નવી સફરમાં પ્રેમ, સન્માન અને સહજીવનના પગલે.',
  '/images/couple-roses.jpg'
),
(
  'bride-mirali', 'bride', 'Mirali', 'ચિ. મિરાલી', 'The Bride', 'કન્યા',
  'Daughter of Smt. Ushaben & Shri Rameshbhai Depani',
  'શ્રીમતિ ઉષાબેન તથા શ્રી રમેશભાઈ દેપાણીની સુપુત્રી',
  'Mesvan (Keshod), Junagadh', 'મેસવાણ (તા. કેશોદ), જી. જુનાગઢ',
  'Cherished daughter of the Depani family, stepping from a courtyard filled with laughter into a new home of love and togetherness.',
  'દેપાણી પરિવારની લાડલી દીકરી, જે સ્નેહ અને સ્મિતથી છલકાતા આંગણેથી નવા જીવનની મંગળ યાત્રાએ પ્રયાણ કરી રહી છે.',
  '/images/couple-heritage.jpg'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.wedding_events (
  id, venue_id, sort_order, title_gu, title_en, date_display_gu, date_display_en,
  day_gu, day_en, time_gu, time_en, venue_gu, venue_en,
  description_gu, description_en, theme, calendar_start_iso, calendar_end_iso
) VALUES
(
  'mandap-muhurat', 'main-venue', 1, 'મંડપ મુહુર્ત', 'Mandap Muhurat',
  'તા. ૨૮/૦૧/૨૦૨૭', '28 January 2027', 'ગુરુવાર', 'Thursday',
  'સવારે ૧૦:૩૦ કલાકે', '10:30 AM',
  'અવસરનું આંગણું / નિર્ધારિત સ્થળ', 'Family Courtyard / Designated Venue',
  'કુળદેવી શ્રી ઉમિયા માતાજી અને શ્રી ગણેશજીના આશીર્વાદ સાથે મંગળ લગ્ન મંડપનું શુભ મુહૂર્ત.',
  'Sacred inauguration of the wedding pavilion invoking Lord Ganesha and Kuldevi Maa Umiya.',
  'mandap', '20270128T103000', '20270128T113000'
),
(
  'mameru', 'main-venue', 2, 'મામેરૂ', 'Mameru',
  'તા. ૨૮/૦૧/૨૦૨૭', '28 January 2027', 'ગુરુવાર', 'Thursday',
  'સવારે ૧૧:૦૦ કલાકે', '11:00 AM',
  'અવસરનું આંગણું / નિર્ધારિત સ્થળ', 'Family Courtyard / Designated Venue',
  'મોસાળ પક્ષ તરફથી પ્રેમ, પરંપરા અને શુભાશિષના પ્રતીક રૂપે ભવ્ય મામેરાનું સ્વાગત.',
  'Traditional Gujarati Mameru ceremony welcoming the maternal uncle’s family.',
  'mameru', '20270128T110000', '20270128T123000'
),
(
  'dandiya-ras', 'main-venue', 3, 'દાંડીયા રાસ', 'Dandiya Ras',
  'તા. ૨૮/૦૧/૨૦૨૭', '28 January 2027', 'ગુરુવાર', 'Thursday',
  'રાત્રે ૯:૦૦ કલાકે', '9:00 PM',
  'શુભ લગ્ન સ્થળ — તાલાલા (ગીર)', 'Wedding Venue — Talala (Gir)',
  'પરિવાર અને સ્નેહીજનો સાથે સંગીત, ગરબા અને દાંડીયા રાસની ઉમંગભરી સાંજ.',
  'An evening of Garba, folk music, and Dandiya Ras celebrations.',
  'dandiya', '20270128T210000', '20270128T233000'
),
(
  'jan-aagman', 'main-venue', 4, 'જાન આગમન', 'Jan Aagman',
  'તા. ૨૯/૦૧/૨૦૨૭', '29 January 2027', 'શુક્રવાર', 'Friday',
  'સવારે ૮:૦૦ કલાકે', '8:00 AM',
  'શ્રી કડવા પટેલ સમાજ, તાલાલા (ગીર)', 'Shree Kadva Patel Samaj, Talala (Gir)',
  'વાજતે-ગાજતે વરરાજા ચિ. અમનની જાનનું ભવ્ય આગમન અને ઉષ્માભર્યું સ્વાગત.',
  'Grand arrival of the groom’s wedding procession (Baraat) and traditional welcome.',
  'baraat', '20270129T080000', '20270129T093000'
),
(
  'hast-melap', 'main-venue', 5, 'હસ્ત મેળાપ', 'Hast Melap',
  'તા. ૨૯/૦૧/૨૦૨૭', '29 January 2027', 'શુક્રવાર', 'Friday',
  'સવારે શુભ ચોઘડીયે', 'Morning (Auspicious Choghadiya)',
  'શ્રી કડવા પટેલ સમાજ, તાલાલા (ગીર)', 'Shree Kadva Patel Samaj, Talala (Gir)',
  'વેદોક્ત મંત્રોચ્ચાર અને વડીલોના આશીર્વાદ સાથે અમન અને મિરાલીનો પવિત્ર હસ્ત મેળાપ.',
  'Sacred wedding ceremony uniting Aman and Mirali amidst Vedic chants and blessings.',
  'wedding', '20270129T093000', '20270129T120000'
),
(
  'sneha-bhojan', 'main-venue', 6, 'સ્નેહ ભોજન', 'Sneha Bhojan',
  'તા. ૨૯/૦૧/૨૦૨૭', '29 January 2027', 'શુક્રવાર', 'Friday',
  'બપોરે ૧૨:૦૦ કલાકે', '12:00 PM',
  'શ્રી કડવા પટેલ સમાજ, તાલાલા (ગીર)', 'Shree Kadva Patel Samaj, Talala (Gir)',
  'સહપરિવાર પ્રેમ અને આતિથ્ય ભાવથી પીરસાતો પરંપરાગત મંગળ સ્નેહ ભોજન પ્રસાદ.',
  'Traditional wedding feast served with love and warm hospitality.',
  'feast', '20270129T120000', '20270129T143000'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.gallery_images (
  id, title_en, title_gu, category, image_url, caption_en, caption_gu, sort_order
) VALUES
('photo-1', 'Royal Heritage Portrait', 'શાહી પરંપરાગત છબી', 'couple', '/images/couple-heritage.jpg', 'Aman & Mirali — Framed in golden hour light', 'અમન અને મિરાલી — સોનેરી સંધ્યાના અજવાળે', 1),
('photo-2', 'Blooms of Togetherness', 'પ્રેમ અને પુષ્પોનો સંગમ', 'couple', '/images/couple-roses.jpg', 'With roses, smiles, and blessings for forever', 'ગુલાબની સુગંધ અને સંગાથની મધુર પળો', 2),
('photo-3', 'Seaside Horizon', 'સાગર કિનારે સંગાથ', 'memories', '/images/couple-beach.jpg', 'Walking hand in hand into a shared future', 'હાથમાં હાથ પરોવી જીવનસફરની શરૂઆત', 3)
ON CONFLICT (id) DO NOTHING;
