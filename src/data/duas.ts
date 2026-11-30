import { DuaCategory, DuaItem } from '../types/islam';

export const DUA_CATEGORIES: DuaCategory[] = [
  'Waking & Sleeping',
  'Purity & Wudu',
  'Home & Family',
  'Mosque & Salah',
  'Food & Clothing',
  'Morning & Evening',
  'Travel & Work',
  'Hardship & Gratitude',
];

export const DAILY_DUAS: DuaItem[] = [
  {
    id: 'wake-up',
    title: 'Upon Waking Up',
    category: 'Waking & Sleeping',
    occasion: 'First words upon opening your eyes in the morning',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur.",
    translation:
      'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.',
    source: 'Sahih al-Bukhari',
    tags: ['morning', 'wake', 'sleep', 'gratitude'],
  },
  {
    id: 'before-sleep',
    title: 'Before Going to Sleep',
    category: 'Waking & Sleeping',
    occasion: 'When lying down on your right side to sleep',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'BismikAllahumma amutu wa ahya.',
    translation: 'In Your name, O Allah, I die and I live.',
    source: 'Sahih al-Bukhari',
    tags: ['night', 'sleep', 'bedtime'],
  },
  {
    id: 'enter-washroom',
    title: 'Before Entering the Washroom',
    category: 'Purity & Wudu',
    occasion: 'Just before stepping into the bathroom/restroom',
    arabic: 'بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    transliteration: "Bismillah, Allahumma inni a'udhu bika minal-khubuthi wal-khaba'ith.",
    translation:
      'In the name of Allah. O Allah, I seek refuge with You from all evil and evil beings.',
    source: 'Sahih al-Bukhari & Sahih Muslim',
    tags: ['bathroom', 'toilet', 'washroom', 'protection'],
  },
  {
    id: 'leave-washroom',
    title: 'After Leaving the Washroom',
    category: 'Purity & Wudu',
    occasion: 'Upon stepping out of the washroom',
    arabic: 'غُفْرَانَكَ',
    transliteration: 'Ghufranak.',
    translation: 'I seek Your forgiveness.',
    source: 'Sunan Abi Dawud & At-Tirmidhi',
    tags: ['bathroom', 'toilet', 'washroom', 'forgiveness'],
  },
  {
    id: 'before-wudu',
    title: 'Before Beginning Wudu',
    category: 'Purity & Wudu',
    occasion: 'When starting ablution before prayer',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah.',
    translation: 'In the name of Allah.',
    source: 'Sunan Abi Dawud & Ibn Majah',
    tags: ['wudu', 'ablution', 'purity'],
  },
  {
    id: 'after-wudu',
    title: 'After Completing Wudu',
    category: 'Purity & Wudu',
    occasion: 'Said after finishing ablution',
    arabic:
      'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
    transliteration:
      "Ash-hadu an la ilaha illAllahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh. Allahummaj-'alni minat-tawwabina waj-'alni minal-mutatahhirin.",
    translation:
      'I bear witness that none has the right to be worshipped except Allah alone without partner, and I bear witness that Muhammad is His servant and Messenger. O Allah, make me among those who turn to You in repentance and make me among those who purify themselves.',
    source: 'Sahih Muslim & At-Tirmidhi',
    tags: ['wudu', 'ablution', 'shahadah', 'purity'],
  },
  {
    id: 'leaving-home',
    title: 'When Leaving Home',
    category: 'Home & Family',
    occasion: 'Every time you step out the door for school, work, or errands',
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: "Bismillah, tawakkaltu 'alAllah, wa la hawla wa la quwwata illa billah.",
    translation:
      'In the name of Allah, I place my trust in Allah, and there is no might nor power except by Allah.',
    source: 'Sunan Abi Dawud & At-Tirmidhi',
    tags: ['home', 'leave', 'door', 'protection', 'tawakkul'],
  },
  {
    id: 'entering-home',
    title: 'When Entering Home',
    category: 'Home & Family',
    occasion: 'Upon returning home (followed by greeting family with Salam)',
    arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    transliteration:
      "Bismillahi walajna, wa bismillahi kharajna, wa 'alAllahi Rabbina tawakkalna.",
    translation:
      'In the name of Allah we enter, and in the name of Allah we leave, and upon Allah our Lord we place our trust.',
    source: 'Sunan Abi Dawud',
    tags: ['home', 'enter', 'family', 'blessing'],
  },
  {
    id: 'dua-parents',
    title: 'Dua for Parents',
    category: 'Home & Family',
    occasion: 'Praying for your mother and father every day',
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbir-hamhuma kama rabbayani saghira.',
    translation: 'My Lord, have mercy upon them as they brought me up when I was small.',
    source: 'Surah Al-Isra 17:24',
    tags: ['parents', 'family', 'mercy', 'mother', 'father'],
  },
  {
    id: 'rabbana-family',
    title: 'Dua for Righteous Family',
    category: 'Home & Family',
    occasion: 'Seeking peace and righteousness in spouse and children',
    arabic:
      'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    transliteration:
      "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj-'alna lil-muttaqina imama.",
    translation:
      'Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us an example for the righteous.',
    source: 'Surah Al-Furqan 25:74',
    tags: ['family', 'spouse', 'children', 'home'],
  },
  {
    id: 'enter-mosque',
    title: 'Entering the Masjid (Mosque)',
    category: 'Mosque & Salah',
    occasion: 'Entering with the right foot',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration: 'Allahummaf-tah li abwaba rahmatik.',
    translation: 'O Allah, open the doors of Your mercy for me.',
    source: 'Sahih Muslim',
    tags: ['masjid', 'mosque', 'prayer', 'salah'],
  },
  {
    id: 'leave-mosque',
    title: 'Leaving the Masjid (Mosque)',
    category: 'Mosque & Salah',
    occasion: 'Stepping out with the left foot after prayer',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    transliteration: "Allahumma inni as'aluka min fadlik.",
    translation: 'O Allah, I ask You from Your bounty.',
    source: 'Sahih Muslim',
    tags: ['masjid', 'mosque', 'bounty', 'salah'],
  },
  {
    id: 'after-adhan',
    title: 'After Hearing the Adhan',
    category: 'Mosque & Salah',
    occasion: 'After repeating the call to prayer and sending Salawat on the Prophet',
    arabic:
      'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
    transliteration:
      "Allahumma Rabba hadhihid-da'watit-tammah, was-salatil-qa'imah, ati Muhammadanil-wasilata wal-fadilah, wab'ath-hu maqaman mahmudanil-ladhi wa'adtah.",
    translation:
      'O Allah, Lord of this perfect call and established prayer, grant Muhammad the intercession and favor, and raise him to the honored station You have promised him.',
    source: 'Sahih al-Bukhari',
    tags: ['adhan', 'prayer', 'intercession'],
  },
  {
    id: 'after-salah-salam',
    title: 'Immediately After Salam in Salah',
    category: 'Mosque & Salah',
    occasion: 'Right after finishing each obligatory prayer (say Astaghfirullah 3x)',
    arabic:
      'أَسْتَغْفِرُ اللَّهَ (٣×) — اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration:
      "Astaghfirullah (3x). Allahumma Antas-Salamu wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram.",
    translation:
      'I seek the forgiveness of Allah (3 times). O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.',
    source: 'Sahih Muslim',
    tags: ['salah', 'prayer', 'istighfar', 'peace'],
  },
  {
    id: 'help-worship',
    title: 'Seeking Help in Remembrance & Worship',
    category: 'Mosque & Salah',
    occasion: 'Recommended at the end of Salah',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    transliteration: "Allahumma a'inni 'ala dhikrika, wa shukrika, wa husni 'ibadatik.",
    translation:
      'O Allah, help me to remember You, to thank You, and to worship You in the best manner.',
    source: 'Sunan Abi Dawud',
    tags: ['salah', 'worship', 'gratitude', 'dhikr'],
  },
  {
    id: 'before-eating',
    title: 'Before Eating or Drinking',
    category: 'Food & Clothing',
    occasion: 'At the start of every meal or drink',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah.',
    translation: 'In the name of Allah.',
    source: 'Sahih al-Bukhari & Sahih Muslim',
    tags: ['food', 'meal', 'eat', 'drink'],
  },
  {
    id: 'forgot-bismillah-eating',
    title: 'If You Forgot Bismillah Before Eating',
    category: 'Food & Clothing',
    occasion: 'When you remember partway through a meal',
    arabic: 'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ',
    transliteration: 'Bismillahi awwalahu wa akhirah.',
    translation: 'In the name of Allah at its beginning and at its end.',
    source: 'Sunan Abi Dawud & At-Tirmidhi',
    tags: ['food', 'meal', 'forgot', 'eat'],
  },
  {
    id: 'after-eating',
    title: 'After Finishing a Meal',
    category: 'Food & Clothing',
    occasion: 'Expressing gratitude after eating',
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration:
      "Alhamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.",
    translation:
      'All praise is for Allah who fed me this and provided it for me without any might or power from myself.',
    source: 'Sunan Abi Dawud & At-Tirmidhi',
    tags: ['food', 'meal', 'gratitude', 'rizq'],
  },
  {
    id: 'wearing-clothes',
    title: 'When Putting On Clothing',
    category: 'Food & Clothing',
    occasion: 'When getting dressed',
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration:
      'Alhamdu lillahil-ladhi kasani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.',
    translation:
      'All praise is for Allah who has clothed me with this and provided it for me without any might or power from myself.',
    source: 'Sunan Abi Dawud & At-Tirmidhi',
    tags: ['clothes', 'dressing', 'gratitude'],
  },
  {
    id: 'looking-mirror',
    title: 'When Looking in the Mirror',
    category: 'Food & Clothing',
    occasion: 'Asking Allah for noble character alongside outward appearance',
    arabic: 'اللَّهُمَّ كَمَا حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي',
    transliteration: 'Allahumma kama hassanta khalqi fahassin khuluqi.',
    translation:
      'O Allah, just as You have made my outward form beautiful, make my character beautiful as well.',
    source: 'Musnad Ahmad',
    tags: ['mirror', 'character', 'manners'],
  },
  {
    id: 'sayyid-istighfar',
    title: 'Sayyid al-Istighfar (Master Forgiveness Dua)',
    category: 'Morning & Evening',
    occasion: 'Recite once with conviction each morning and each evening',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration:
      "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya, wa abu'u bidhanbi faghfir li, fa-innahu la yaghfirudh-dhunuba illa Anta.",
    translation:
      'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.',
    source: 'Sahih al-Bukhari',
    recommendedCount: 1,
    tags: ['morning', 'evening', 'adhkar', 'forgiveness', 'istighfar'],
  },
  {
    id: 'morning-evening-protection',
    title: 'Protection from Harm (Morning & Evening)',
    category: 'Morning & Evening',
    occasion: 'Recite 3 times in the morning and 3 times in the evening',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      "Bismillahil-ladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa Huwas-Sami'ul-'Alim.",
    translation:
      'In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.',
    source: 'Sunan Abi Dawud & At-Tirmidhi',
    recommendedCount: 3,
    tags: ['morning', 'evening', 'adhkar', 'protection'],
  },
  {
    id: 'morning-knowledge-rizq',
    title: 'Knowledge, Halal Provision & Accepted Deeds',
    category: 'Morning & Evening',
    occasion: 'Recite after Fajr prayer to bless your entire day',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    transliteration:
      "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan.",
    translation:
      'O Allah, indeed I ask You for beneficial knowledge, pure (halal) provision, and deeds that are accepted.',
    source: 'Sunan Ibn Majah',
    recommendedCount: 1,
    tags: ['morning', 'fajr', 'work', 'study', 'knowledge', 'rizq'],
  },
  {
    id: 'hasbiyallah',
    title: 'Sufficiency in Allah (Morning & Evening)',
    category: 'Morning & Evening',
    occasion: 'Recite 7 times morning and evening when trusting Allah with all affairs',
    arabic: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    transliteration:
      "HasbiyAllahu la ilaha illa Huwa 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azim.",
    translation:
      'Allah is sufficient for me; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.',
    source: 'Surah At-Tawbah 9:129 & Sunan Abi Dawud',
    recommendedCount: 7,
    tags: ['morning', 'evening', 'tawakkul', 'trust', 'peace'],
  },
  {
    id: 'travel-vehicle',
    title: 'Boarding a Vehicle or Commuting',
    category: 'Travel & Work',
    occasion: 'When getting into a car, bus, train, or airplane',
    arabic:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    transliteration:
      "Subhanal-ladhi sakh-khara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun.",
    translation:
      'Glory be to Him who has subjected this to us, and we could never have it by our efforts. And surely, to our Lord we are returning.',
    source: 'Surah Az-Zukhruf 43:13-14 & Sahih Muslim',
    tags: ['travel', 'car', 'commute', 'journey'],
  },
  {
    id: 'increase-knowledge',
    title: 'Before Studying or Working',
    category: 'Travel & Work',
    occasion: 'Seeking clarity, wisdom, and growth in learning',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    transliteration: "Rabbi zidni 'ilma.",
    translation: 'My Lord, increase me in knowledge.',
    source: 'Surah Taha 20:114',
    tags: ['study', 'exam', 'work', 'knowledge'],
  },
  {
    id: 'relief-anxiety',
    title: 'Relief from Anxiety, Grief & Debt',
    category: 'Hardship & Gratitude',
    occasion: 'When feeling stressed, worried, unmotivated, or burdened by debt',
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    transliteration:
      "Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-bukhli wal-jubn, wa dala'id-dayni wa ghalabatir-rijal.",
    translation:
      'O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from stinginess and cowardice, and from being overwhelmed by debt and overpowered by others.',
    source: 'Sahih al-Bukhari',
    tags: ['anxiety', 'stress', 'sadness', 'debt', 'hardship'],
  },
  {
    id: 'make-it-easy',
    title: 'When Facing a Difficult Task',
    category: 'Hardship & Gratitude',
    occasion: 'Before an exam, interview, tough conversation, or challenge',
    arabic:
      'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    transliteration:
      "Allahumma la sahla illa ma ja'altahu sahlan, wa Anta taj'alul-hazna idha shi'ta sahlan.",
    translation:
      'O Allah, there is no ease except in that which You have made easy, and You make the difficulty, if You wish, easy.',
    source: 'Sahih Ibn Hibban',
    tags: ['difficulty', 'exam', 'ease', 'work'],
  },
  {
    id: 'dua-yunus',
    title: "Prophet Yunus's Dua in Distress",
    category: 'Hardship & Gratitude',
    occasion: 'During moments of distress, fear, or seeking Allah’s urgent help',
    arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: 'La ilaha illa Anta subhanaka inni kuntu minaz-zalimin.',
    translation:
      'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    source: 'Surah Al-Anbiya 21:87',
    tags: ['distress', 'hardship', 'mercy', 'repentance'],
  },
  {
    id: 'rabbana-hasanah',
    title: 'Good in This World and the Hereafter',
    category: 'Hardship & Gratitude',
    occasion: 'One of the most frequently recited prophetic duas for all-around blessing',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration:
      "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.",
    translation:
      'Our Lord, give us in this world that which is good and in the Hereafter that which is good, and protect us from the punishment of the Fire.',
    source: 'Surah Al-Baqarah 2:201 & Sahih al-Bukhari',
    tags: ['blessing', 'daily', 'hereafter', 'gratitude'],
  },
  {
    id: 'when-it-rains',
    title: 'When It Rains',
    category: 'Hardship & Gratitude',
    occasion: 'A blessed time when duas are answered',
    arabic: 'اللَّهُمَّ صَيِّبًا نَافِعًا',
    transliteration: "Allahumma sayyiban nafi'a.",
    translation: 'O Allah, make it a beneficial rain.',
    source: 'Sahih al-Bukhari',
    tags: ['rain', 'weather', 'nature', 'blessing'],
  },
  {
    id: 'visiting-sick',
    title: 'When Visiting Someone Who Is Ill',
    category: 'Hardship & Gratitude',
    occasion: 'Comforting a sick family member or friend',
    arabic: 'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ',
    transliteration: "La ba'sa tahurun in sha'Allah.",
    translation: 'No need to worry; it is a purification (from sins), if Allah wills.',
    source: 'Sahih al-Bukhari',
    tags: ['sick', 'health', 'visit', 'comfort'],
  },
];
