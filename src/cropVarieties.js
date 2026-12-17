const wheat = 'https://mpkv.ac.in/Uploads/Research/04%20-%20Wheat_20250822024052.pdf';
const sorghum = 'https://mpkv.ac.in/Uploads/Research/45.%20AICRP%20on%20Sorghum_20250926041532.pdf#page=3';
const alliums = 'https://www.dogr.res.in/index.php/abi?layout=edit';

export const varietyGuides = {
  jowar: {
    aliases: ['Solapuri jowar', 'Solapur jowar', 'Solapuri jawar', 'सोलापुरी ज्वारी', 'सोलापूर ज्वारी'],
    farmNote: {
      en: 'We grow Solapuri jowar at Hapse Legacy Farms. If you need a particular cultivar, ask us which variety the current lot came from.',
      mr: 'आमच्या शेतात सोलापुरी ज्वारी घेतो. एखादं ठरावीक वाण हवं असेल, तर सध्याचा माल कोणत्या वाणाचा आहे, ते आम्हाला विचारा.',
    },
    groups: [
      { names: { en: 'M-35-1, Phule Chitra, Phule Suchitra', mr: 'M-35-1, फुले चित्रा, फुले सुचित्रा' },
        note: { en: 'MPKV lists these rabi sorghum varieties for medium soils.', mr: 'मध्यम जमिनीसाठी महात्मा फुले कृषी विद्यापीठाच्या यादीत ही रब्बी ज्वारीची वाणं आहेत.' }, source: sorghum },
      { names: { en: 'Phule Vasudha, Phule Revati, Phule Anuradha, Phule Yashomati', mr: 'फुले वसुधा, फुले रेवती, फुले अनुराधा, फुले यशोमती' },
        note: { en: 'MPKV lists Vasudha for deep soils, Revati for irrigated deep soils, and Anuradha and Yashomati for shallow soils.', mr: 'विद्यापीठाच्या यादीत खोल जमिनीसाठी वसुधा, बागायती खोल जमिनीसाठी रेवती आणि उथळ जमिनीसाठी अनुराधा व यशोमती दिली आहेत.' }, source: sorghum },
      { names: { en: 'CSV 22R, CSV 18R, PKV Kranti', mr: 'CSV 22R, CSV 18R, पीकेव्ही क्रांती' },
        note: { en: 'These appear in rabi sorghum demonstrations from the Solapur centre.', mr: 'सोलापूर केंद्राच्या रब्बी ज्वारीच्या प्रात्यक्षिकांत या वाणांची नोंद आहे.' },
        source: 'https://www.millets.res.in/aicsip10/reports/6_FLD_rabi_report.pdf#page=3' },
    ],
  },
  wheat: {
    aliases: ['ghahu', 'gahu', 'gehun', 'गेहूं'],
    groups: [
      { names: { en: 'Trimbak (NIAW-301), Tapovan (NIAW-917)', mr: 'त्र्यंबक (NIAW-301), तपोवन (NIAW-917)' },
        note: { en: 'MPKV recommends these for timely irrigated sowing. Ask which wheat variety is available if you are buying grain for atta.', mr: 'बागायती गव्हाची वेळेवर पेरणी करण्यासाठी विद्यापीठाने ही वाणं सुचवली आहेत. कणकेसाठी गहू घेताना कोणतं वाण आहे ते विचारा.' },
        source: 'https://mpkv.ac.in/Uploads/Weather/Dhule%20English%2015.11.2022_20221115045429.pdf#page=2' },
      { names: { en: 'Netravati (NIAW-1415)', mr: 'नेत्रावती (NIAW-1415)' },
        note: { en: 'Another variety documented by MPKV’s wheat research programme in Maharashtra.', mr: 'महाराष्ट्रातल्या विद्यापीठाच्या गहू संशोधन कार्यक्रमात या वाणाचीही नोंद आहे.' },
        source: 'https://mpkv.ac.in/Uploads/Research/15.%20AICRP%20on%20Wheat_20250926040426.pdf#page=4' },
      { names: { en: 'Godavari (NIDW-295), Panchavati (NIDW-15)', mr: 'गोदावरी (NIDW-295), पंचवटी (NIDW-15)' },
        note: { en: 'Both are durum wheat. MPKV describes Godavari for processing and Panchavati as suitable for macaroni under its varietal profile.', mr: 'ही दोन्ही ड्युरम गव्हाची वाणं आहेत. विद्यापीठाच्या माहितीनुसार गोदावरी प्रक्रियेसाठी, तर पंचवटी मॅकरोनी बनवण्यासाठी उपयोगी आहे.' }, source: wheat },
    ],
  },
  sugarcane: {
    aliases: ['sugar cane', 'us', 'ऊसाचे वाण', 'उसाचे वाण'],
    groups: [
      { names: { en: 'Co 86032, CoM 0265 (Phule 265), CoC 671', mr: 'Co 86032, CoM 0265 (फुले २६५), CoC 671' },
        note: { en: 'Established cane cultivars in the Vasantdada Sugar Institute register. Ask for the cane variety if buying for juice or processing.', mr: 'वसंतदादा शुगर इन्स्टिट्यूटच्या यादीत ही उसाची प्रचलित वाणं आहेत. रसासाठी किंवा प्रक्रियेसाठी ऊस घेताना वाण विचारून घ्या.' }, source: 'https://www.vsisugar.com/sugarcane_breeding/varities.php' },
      { names: { en: 'VSI 12121 (VSI 08005), CoVSI 18121, VSI 434, CoVSI 03102, MS 10001', mr: 'VSI 12121 (VSI 08005), CoVSI 18121, VSI 434, CoVSI 03102, MS 10001' },
        note: { en: 'Other documented cane choices. VSI describes VSI 12121 as a mid-late maturing cultivar. How long a crop takes depends on both the cultivar and planting window.', mr: 'ही आणखी काही नोंद असलेली वाणं आहेत. संस्थेच्या माहितीनुसार VSI 12121 मध्यम ते उशिरा पक्व होतो. उसाला किती वेळ लागेल, हे वाण आणि लागवडीच्या हंगामावरही ठरतं.' }, source: 'https://www.vsisugar.com/sugarcane_breeding/sugarcane_breed_achievement.php' },
    ],
  },
  soybean: {
    aliases: ['soya bean', 'soyabean', 'soya'],
    groups: [
      { names: { en: 'Phule Sangam (KDS 726), Phule Kimaya (KDS 753)', mr: 'फुले संगम (KDS 726), फुले किमया (KDS 753)' },
        note: { en: 'These are soybean varieties documented by MPKV’s oilseed programme.', mr: 'ही दोन्ही सोयाबीनची वाणं महात्मा फुले कृषी विद्यापीठाच्या तेलबिया संशोधनात नोंदवली आहेत.' }, source: 'https://mpkv.ac.in/Uploads/Research/08-%20Oilseeds_20250822024330.pdf#page=21' },
      { names: { en: 'MAUS-162, MAUS-612, MAUS-725, Phule Durva, PDKV Yellow Gold, PDKV Amba', mr: 'MAUS-162, MAUS-612, MAUS-725, फुले दुर्वा, पीडीकेव्ही यलो गोल्ड, पीडीकेव्ही अंबा' },
        note: { en: 'ICAR lists these in its Maharashtra kharif guidance. Buyers can ask for the variety and whether the lot is intended for oil extraction or another use.', mr: 'महाराष्ट्रासाठीच्या खरीप मार्गदर्शनात आयसीएआरने ही वाणं दिली आहेत. माल तेलासाठी हवा की दुसऱ्या कामासाठी, हे सांगून वाण विचारता येईल.' }, source: 'https://icar.gov.in/sites/default/files/Circulars/ICAR-En-Kharif-Agro-Advisories-for-Farmers-2025.pdf#page=163' },
    ],
  },
  onion: {
    aliases: ['kanda', 'red onion', 'white onion'],
    groups: [
      { names: { en: 'Bhima Red, Bhima Super, Bhima Dark Red', mr: 'भीमा रेड, भीमा सुपर, भीमा डार्क रेड' },
        note: { en: 'Red onion varieties documented for kharif. ICAR-DOGR also lists some for late kharif.', mr: 'खरीपासाठी नोंद असलेली ही लाल कांद्याची वाणं आहेत. यांपैकी काही वाणं उशिरा खरीपासाठीही दिली आहेत.' }, source: alliums },
      { names: { en: 'Bhima Kiran, Bhima Shakti, Bhima Light Red, Bhima Shweta, Bhima Safed', mr: 'भीमा किरण, भीमा शक्ती, भीमा लाइट रेड, भीमा श्वेता, भीमा सफेद' },
        note: { en: 'Kiran and Light Red are light-red types. Shweta and Safed are white-onion varieties. Ask about the harvest lot and storage suitability if you plan to store the onions.', mr: 'किरण आणि लाइट रेड हे फिकट लाल कांदे आहेत. श्वेता आणि सफेद ही पांढऱ्या कांद्याची वाणं आहेत. कांदा साठवायचा असेल तर तो कोणत्या हंगामातला आहे आणि साठवणीला चालेल का, ते विचारा.' }, source: alliums },
    ],
  },
  garlic: {
    aliases: ['lasun', 'lahsun'],
    groups: [
      { names: { en: 'Bhima Omkar, Bhima Purple', mr: 'भीमा ओंकार, भीमा पर्पल' },
        note: { en: 'ICAR-DOGR describes Omkar as a white-bulbed type and Purple as a type with purple colouration. Ask about actual bulb size and whether you want whole bulbs.', mr: 'आयसीएआरच्या माहितीनुसार ओंकारचे गड्डे पांढरे असतात, तर पर्पल वाणाला जांभळट छटा असते. अख्खे गड्डे हवेत का आणि कोणत्या आकाराचे हवेत, ते सांगा.' }, source: 'https://ns.dogr.res.in/index.php/research/varieties-developed?layout=edit' },
      { names: { en: 'Godavari, Shweta, Phule Baswant, Phule Nilima, Agrifound White (G-41)', mr: 'गोदावरी, श्वेता, फुले बसवंत, फुले नीलिमा, अ‍ॅग्रीफाउंड व्हाइट (G-41)' },
        note: { en: 'These additional garlic varieties are listed for Maharashtra in the ICAR-DOGR production bulletin.', mr: 'महाराष्ट्रासाठी आयसीएआरच्या लसूण उत्पादन माहितीपत्रकात ही वाणंही दिली आहेत.' },
        source: 'https://ns.dogr.res.in/images/TechnicalBulletin/OnionProdTechTSP.pdf#page=56' },
    ],
  },
  peanuts: {
    aliases: ['ground nut', 'bhuimug', 'shengdane', 'शेंगदाणा'],
    groups: [
      { names: { en: 'Phule Bharathi (JL 776), KDG 128, KDG 123, GJG 32, Konkan Bhu Ratna, AK 335', mr: 'फुले भारती (JL 776), KDG 128, KDG 123, GJG 32, कोकण भू रत्न, AK 335' },
        note: { en: 'ICAR-IIGR lists these among the kharif choices for Maharashtra.', mr: 'महाराष्ट्रात खरीपात घेता येणाऱ्या वाणांमध्ये आयसीएआरच्या भुईमूग संशोधन संस्थेने ही वाणं दिली आहेत.' },
        source: 'https://icar-iigr.org.in/wp-content/uploads/2026/01/Draft-Bulian-30-09-2024.pdf#page=34' },
      { names: { en: 'Phule Unnati (RHRG 6083), Dh 257, TAG-73', mr: 'फुले उन्नती (RHRG 6083), Dh 257, TAG-73' },
        note: { en: 'The same guide lists these for rabi or summer. Phule Unnati also appears in its kharif list.', mr: 'ही वाणं रब्बी किंवा उन्हाळी हंगामासाठी दिली आहेत. फुले उन्नतीचं नाव खरीपाच्या यादीतही आहे.' },
        source: 'https://icar-iigr.org.in/wp-content/uploads/2026/01/Draft-Bulian-30-09-2024.pdf#page=34' },
    ],
  },
  tur: {
    aliases: ['toor', 'arhar', 'tur dal', 'toor dal', 'तूरडाळ', 'तुर'],
    groups: [
      { names: { en: 'Phule Rajeshwari, Phule Trupti, PDKV Ashlesha, Renuka', mr: 'फुले राजेश्वरी, फुले तृप्ती, पीडीकेव्ही आश्लेषा, रेणुका' },
        note: { en: 'These appear in the Mohol, Solapur advisory. MPKV describes Phule Rajeshwari as an early-maturing variety.', mr: 'मोहोळ, सोलापूरच्या मार्गदर्शनात ही वाणं दिली आहेत. विद्यापीठाच्या माहितीनुसार फुले राजेश्वरी लवकर पक्व होते.' },
        source: 'https://mpkv.ac.in/Uploads/Research/07%20-%20Pulses_20241016022245.pdf#page=9' },
      { names: { en: 'BSMR-736, BSMR-853, BDN-711, BDN-716, Godavari, Bhima', mr: 'BSMR-736, BSMR-853, BDN-711, BDN-716, गोदावरी, भीमा' },
        note: { en: 'Additional varieties listed by the Mohol advisory. If buying grain, ask which variety or form is available, such as whole tur or split dal.', mr: 'मोहोळच्या मार्गदर्शनात ही वाणंही आहेत. खरेदी करताना कोणतं वाण मिळेल आणि माल अख्खी तूर आहे की तूरडाळ, ते विचारा.' },
        source: 'https://mpkv.ac.in/Uploads/Weather/Solapur%20English%2028.06.2024_20240629090222.pdf#page=2' },
    ],
  },
};
