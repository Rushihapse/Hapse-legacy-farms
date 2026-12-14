const cropCalendar = 'https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf#page=6';

export const products = [
  {
    slug: 'sugarcane', category: 'sugar', image: '/sugarcane.webp',
    name: { en: 'Sugarcane', mr: 'ऊस' },
    description: {
      en: 'Sugarcane is grown for the sweet juice in its stalks. In Maharashtra, farmers plant it in the Adsali, preseasonal, and Suru seasons.',
      mr: 'उसाच्या कांड्यात गोड रस असतो. महाराष्ट्रात आडसाली, पूर्वहंगामी आणि सुरू अशा तीन हंगामांत उसाची लागवड करतात.',
    },
    season: { en: 'Harvest timing depends on the planting season, variety, and maturity of the cane.', mr: 'उसाची तोडणी कधी होईल, हे लागवडीचा हंगाम, वाण आणि ऊस किती पिकला आहे यावर ठरतं.' },
    uses: { en: 'Fresh cane juice and processing into jaggery or sugar.', mr: 'रस काढण्यासाठी, गूळ बनवण्यासाठी आणि साखर तयार करण्यासाठी.' },
    buying: { en: 'Tell us whether you need cane for juice or processing, the quantity, and your preferred date.', mr: 'रसासाठी ऊस हवा की प्रक्रियेसाठी, किती हवा आणि कधी हवा, ते सांगा.' },
    source: 'https://niam.res.in/sites/default/files/pdfs/PPVFRA.pdf#page=45',
  },
  {
    slug: 'wheat', category: 'grains', image: '/wheat.webp',
    name: { en: 'Wheat', mr: 'गहू' },
    description: {
      en: 'Wheat is a rabi grain. The kernels are milled into atta for chapatis and can also be cracked to make dalia.',
      mr: 'गहू हे रब्बीचं पीक आहे. गहू दळून पोळ्यांसाठी कणीक करतात. भरडून त्याचा दलियाही करतात.',
    },
    season: { en: 'Usually sown in the cooler months and harvested toward the end of the rabi season.', mr: 'थंडीच्या दिवसांत गव्हाची पेरणी करतात. रब्बी हंगाम संपत येताना कापणी होते.' },
    uses: { en: 'Whole grain for milling into atta or making cracked wheat.', mr: 'पोळ्यांसाठी कणीक आणि दलियासाठी भरड गहू.' },
    buying: { en: 'Tell us the quantity of whole grain you need and when you plan to collect it.', mr: 'दळण्यासाठी किती गहू हवा आणि तो कधी घेऊन जायचा आहे, ते सांगा.' },
    source: cropCalendar,
  },
  {
    slug: 'soybean', category: 'legumes', image: '/soybean.webp',
    name: { en: 'Soybean', mr: 'सोयाबीन' },
    description: {
      en: 'Soybean is a monsoon-season legume grown for its beans. It is an important oilseed crop in Maharashtra.',
      mr: 'सोयाबीन हे खरीपातलं शेंगवर्गीय पीक आहे. महाराष्ट्रात तेलबियांच्या पिकांमध्ये सोयाबीनला महत्त्वाचं स्थान आहे.',
    },
    season: { en: 'Commonly sown with the monsoon and harvested when the crop matures and its pods dry.', mr: 'पाऊस पडल्यावर साधारणपणे पेरणी करतात. पीक पिकलं आणि शेंगा वाळल्या की काढणी करतात.' },
    uses: { en: 'Edible oil, soy foods such as tofu, and meal for animal feed after oil extraction.', mr: 'खाद्यतेल, टोफूसारखे पदार्थ आणि तेल काढल्यावर पशुखाद्यासाठी वापरली जाणारी पेंड.' },
    buying: { en: 'Mention the quantity and whether you need beans for oil extraction or another use.', mr: 'किती सोयाबीन हवं आणि ते तेल काढण्यासाठी हवं की दुसऱ्या कामासाठी, ते सांगा.' },
    source: cropCalendar,
  },
  {
    slug: 'jowar', category: 'grains', image: '/jowar.webp',
    name: { en: 'Jowar (Sorghum)', mr: 'ज्वारी' },
    description: {
      en: 'Jowar is a familiar grain in Maharashtra. Its flour is used for bhakri, and the crop is also grown for fodder.',
      mr: 'ज्वारी हे महाराष्ट्रातलं ओळखीचं धान्य. तिच्या पिठाची भाकरी करतात. जनावरांच्या चाऱ्यासाठीही ज्वारी घेतात.',
    },
    season: { en: 'Grown in both the kharif and rabi seasons in Maharashtra.', mr: 'महाराष्ट्रात खरीप आणि रब्बी अशा दोन्ही हंगामांत ज्वारी घेतात.' },
    uses: { en: 'Grain for bhakri flour and, depending on the crop, stalks for fodder.', mr: 'भाकरीसाठी दाण्यांचं पीठ करतात. पिकानुसार कडबा जनावरांच्या चाऱ्यासाठी वापरतात.' },
    buying: { en: 'Tell us if you want grain for milling or are asking about fodder.', mr: 'भाकरीच्या पिठासाठी ज्वारी हवी की चाऱ्यासाठी कडबा हवा, ते कळवा.' },
    source: 'https://www.icar.org.in/index.php/hi/node/17272',
  },
  {
    slug: 'onion', category: 'vegetables', image: '/onion.webp',
    name: { en: 'Onion', mr: 'कांदा' },
    description: {
      en: 'Onions are used fresh in salads and cooked into gravies and everyday meals. The harvest season and handling affect how well the bulbs keep.',
      mr: 'कांदा कोशिंबिरीत कच्चा खातात आणि भाजी-आमटीतही घालतात. कांदा किती दिवस टिकेल, हे हंगाम आणि काढणीनंतर तो कसा हाताळला यावर ठरतं.',
    },
    season: { en: 'Maharashtra grows kharif, late kharif, and rabi onion crops.', mr: 'महाराष्ट्रात खरीप, उशिरा खरीप आणि रब्बी या हंगामांत कांदा घेतात.' },
    uses: { en: 'Salads, gravies, chutneys, and other everyday cooking.', mr: 'कोशिंबीर, भाजी, आमटी आणि चटणी यांसाठी.' },
    buying: { en: 'Mention your preferred bulb size, quantity, and whether the onions are for immediate use or storage.', mr: 'कांदा किती हवा, लहान की मोठा हवा आणि लगेच वापरायचा की साठवायचा, ते सांगा.' },
    source: 'https://www.manage.gov.in/publications/eBooks/Good%20Agricultural%20Practices%20in%20Onion%20and%20Garlic.pdf#page=16',
  },
  {
    slug: 'garlic', category: 'vegetables', image: '/garlic.webp',
    name: { en: 'Garlic', mr: 'लसूण' },
    description: {
      en: 'A garlic bulb is made up of individual cloves. Those cloves give chutneys, vegetable dishes, and tempering their distinctive aroma.',
      mr: 'लसणाच्या गड्ड्यात वेगवेगळ्या पाकळ्या असतात. चटणी, भाजी आणि फोडणीला या पाकळ्यांचा खमंग वास येतो.',
    },
    season: { en: 'Garlic is planted mainly in the rabi season, though some regions also grow it in kharif.', mr: 'लसणाची लागवड मुख्यतः रब्बीत करतात. काही भागांत तो खरीपातही घेतात.' },
    uses: { en: 'Tempering dals, making chutneys, and seasoning curries and pickles.', mr: 'आमटीला फोडणी देण्यासाठी, चटणी, भाजी आणि लोणच्यासाठी.' },
    buying: { en: 'Tell us how much you need and ask which bulb sizes are available.', mr: 'किती लसूण हवा ते सांगा. कोणत्या आकाराचे गड्डे मिळतील, तेही विचारा.' },
    source: 'https://dogr.res.in/index.php/component/content/article/garlicagropedia',
  },
  {
    slug: 'peanuts', category: 'legumes', image: '/peanuts.webp',
    name: { en: 'Groundnut (Peanuts)', mr: 'भुईमूग (शेंगदाणे)' },
    description: {
      en: 'Groundnut pods develop below the soil. The kernels are used in cooking, eaten roasted, and pressed for oil.',
      mr: 'भुईमुगाच्या शेंगा जमिनीखाली वाढतात. त्यातले दाणे भाजून खातात, स्वयंपाकात घालतात आणि त्यांचं तेलही काढतात.',
    },
    season: { en: 'Grown in kharif and also in irrigated growing windows in parts of Maharashtra.', mr: 'भुईमूग खरीपात घेतात. महाराष्ट्रात काही भागांत पाण्याची सोय असेल तर इतर हंगामांतही घेतात.' },
    uses: { en: 'Roasted snacks, chutneys, peanut powder for cooking, and groundnut oil.', mr: 'भाजून खाण्यासाठी, चटणी, दाण्याचं कूट आणि शेंगदाण्याचं तेल यांसाठी.' },
    buying: { en: 'Let us know whether you are looking for pods or shelled kernels and how much you need.', mr: 'शेंगा हव्यात की सोललेले दाणे, आणि किती हवेत, ते कळवा.' },
    source: 'https://icar-iigr.org.in/wp-content/uploads/2026/01/Draft-Bulian-30-09-2024.pdf#page=34',
  },
  {
    slug: 'tur', category: 'legumes', image: '/tur.webp',
    name: { en: 'Tur (Pigeon Pea)', mr: 'तूर' },
    description: {
      en: 'Tur is a pulse grown for its seeds. The dried grain is split to make tur dal, a staple for varan and amti.',
      mr: 'तुरीच्या शेंगांत दाणे येतात. वाळलेले दाणे भरडून तूरडाळ करतात. वरण आणि आमटीसाठी ही डाळ घराघरांत वापरतात.',
    },
    season: { en: 'Usually sown in kharif. Harvest timing varies with the variety and when the pods mature.', mr: 'तुरीची पेरणी बहुतेक खरीपात करतात. वाण आणि शेंगा पिकण्याच्या वेळेनुसार काढणी ठरते.' },
    uses: { en: 'Split tur dal for varan, amti, and other dal preparations.', mr: 'वरण, आमटी आणि डाळीचे इतर पदार्थ करण्यासाठी.' },
    buying: { en: 'Tell us the quantity you need and ask about the form currently available.', mr: 'किती तूर हवी ते सांगा. सध्या अख्खी तूर मिळेल की डाळ, ते आधी विचारा.' },
    source: cropCalendar,
  },
];
