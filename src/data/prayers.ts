import { PrayerDefinition, PrayerId, SunnahDefinition, TasbihPreset } from '../types/islam';

export const FARD_PRAYERS: PrayerDefinition[] = [
  {
    id: 'fajr',
    name: 'Fajr',
    arabicName: 'الفجر',
    windowLabel: 'Dawn before sunrise',
    fardRakaat: 2,
    sunnahSummary: '2 Sunnah before Fard',
    description: 'Begin the day with light, remembrance, and serenity before sunrise.',
    tariqa: {
      niyyah: 'Make intention in your heart to pray 2 Rakaat Fard of Fajr facing the Qiblah.',
      rakaatStructure: '2 Rakaat prayed continuously with 1 final sitting (Qa\'dah) and Salam.',
      steps: [
        '1st Rakaat: Say Takbir (Allahu Akbar), recite Sana (SubhanakAllahumma...), Ta\'awwudh & Bismillah, Surah Al-Fatihah, and a Surah (recited aloud if leading/praying alone). Then perform Ruku and two Sujud (prostrations).',
        '2nd Rakaat: Stand up, recite Bismillah, Surah Al-Fatihah, and another Surah. Perform Ruku and two Sujud.',
        'Final Sitting: Sit for Tashahhud (Attahiyyat), recite Durood Ibrahim and Dua before Salam, then turn head right and left saying "Assalamu alaikum wa rahmatullah".',
      ],
      recommendedSurahs: 'Slightly longer or medium Surahs (e.g., Qaf to Ad-Duha, or short Surahs comfortably).',
      virtueNote: 'Whoever prays Fajr is under the protection of Allah (Sahih Muslim).',
    },
  },
  {
    id: 'dhuhr',
    name: 'Dhuhr',
    arabicName: 'الظهر',
    windowLabel: 'Midday after zenith',
    fardRakaat: 4,
    sunnahSummary: '4 Sunnah before, 2 after',
    description: "Pause midday work and reconnect your heart with Allah. (Jumu'ah on Fridays)",
    tariqa: {
      niyyah: 'Make intention in your heart to pray 4 Rakaat Fard of Dhuhr facing the Qiblah.',
      rakaatStructure: '4 Rakaat with a middle sitting after 2 Rakaat and final sitting after 4th Rakaat.',
      steps: [
        '1st & 2nd Rakaat: In each Rakaat recite Surah Al-Fatihah silently + another Surah (e.g., Al-Asr, Al-Kawthar, Al-Ikhlas), with Ruku and two Sujud.',
        'Middle Sitting (after 2nd Rakaat): Sit and recite Tashahhud (Attahiyyat) only, then stand up saying Allahu Akbar.',
        '3rd & 4th Rakaat: Recite Surah Al-Fatihah only (quietly) in both Rakaat, with Ruku and two Sujud.',
        'Final Sitting (after 4th Rakaat): Recite Tashahhud, Durood Ibrahim, and Dua, then conclude with Salam right and left.',
      ],
      virtueNote: 'On Fridays, Dhuhr is replaced by Jumu\'ah (2 Rakaat Fard in congregation after the Khutbah).',
    },
  },
  {
    id: 'asr',
    name: 'Asr',
    arabicName: 'العصر',
    windowLabel: 'Late afternoon',
    fardRakaat: 4,
    sunnahSummary: '4 optional Sunnah before',
    description: 'Guard the middle prayer as the afternoon unfolds.',
    tariqa: {
      niyyah: 'Make intention in your heart to pray 4 Rakaat Fard of Asr facing the Qiblah.',
      rakaatStructure: '4 Rakaat silent prayer, structured identically to 4 Rakaat Dhuhr Fard.',
      steps: [
        '1st & 2nd Rakaat: Recite Surah Al-Fatihah + another Surah silently in each Rakaat, with Ruku and two Sujud.',
        'Middle Sitting (after 2nd Rakaat): Recite Tashahhud (Attahiyyat) only, then stand for the 3rd Rakaat.',
        '3rd & 4th Rakaat: Recite Surah Al-Fatihah only (silently), with Ruku and two Sujud.',
        'Final Sitting (after 4th Rakaat): Recite Tashahhud, Durood Ibrahim, Dua, and end with Salam.',
      ],
      virtueNote: 'Allah mentions guarding the middle prayer especially in Surah Al-Baqarah (2:238).',
    },
  },
  {
    id: 'maghrib',
    name: 'Maghrib',
    arabicName: 'المغرب',
    windowLabel: 'Right after sunset',
    fardRakaat: 3,
    sunnahSummary: '2 Sunnah after Fard',
    description: 'Give thanks as day turns to evening and begin evening Adhkar.',
    tariqa: {
      niyyah: 'Make intention in your heart to pray 3 Rakaat Fard of Maghrib facing the Qiblah.',
      rakaatStructure: '3 Rakaat: first two aloud (if leading/alone) + middle sitting + 3rd silent Rakaat.',
      steps: [
        '1st & 2nd Rakaat: Recite Surah Al-Fatihah + a short Surah (aloud if Imam or alone), performing Ruku and two Sujud in each.',
        'Middle Sitting (after 2nd Rakaat): Recite Tashahhud (Attahiyyat) only, then stand up for the 3rd Rakaat.',
        '3rd Rakaat: Recite Surah Al-Fatihah only (silently), perform Ruku and two Sujud.',
        'Final Sitting: Recite Tashahhud, Durood Ibrahim, and Dua, then end with Salam right and left.',
      ],
      recommendedSurahs: 'Short Surahs such as Al-Kafirun and Al-Ikhlas are commonly recited.',
    },
  },
  {
    id: 'isha',
    name: 'Isha',
    arabicName: 'العشاء',
    windowLabel: 'Night until dawn',
    fardRakaat: 4,
    sunnahSummary: '2 Sunnah after + Witr',
    description: 'Close your day in peace, seeking forgiveness and rest.',
    tariqa: {
      niyyah: 'Make intention in your heart to pray 4 Rakaat Fard of Isha facing the Qiblah.',
      rakaatStructure: '4 Rakaat: first two recited aloud (if Imam/alone), last two silent.',
      steps: [
        '1st & 2nd Rakaat: Recite Surah Al-Fatihah + another Surah (aloud if Imam or praying alone), with Ruku and two Sujud.',
        'Middle Sitting (after 2nd Rakaat): Recite Tashahhud (Attahiyyat) only, then stand up.',
        '3rd & 4th Rakaat: Recite Surah Al-Fatihah only (silently), with Ruku and two Sujud.',
        'Final Sitting: Recite Tashahhud, Durood Ibrahim, and Dua, then conclude with Salam.',
      ],
      virtueNote: 'Praying Isha and Fajr in congregation carries immense reward (Sahih Muslim).',
    },
  },
];

export const PRAYER_ORDER: PrayerId[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

export const SUNNAH_PRAYERS: SunnahDefinition[] = [
  {
    id: 'fajr_sunnah',
    name: 'Fajr Sunnah',
    arabicName: 'سنة الفجر',
    rakaatLabel: '2 Rakaat',
    timing: 'Before Fajr Fard',
    tariqa: {
      niyyah: 'Make intention in your heart to pray 2 Rakaat Sunnah Mu\'akkadah of Fajr.',
      rakaatStructure: '2 light Rakaat with 1 Salam at the end (before praying Fajr Fard).',
      steps: [
        '1st Rakaat: Say Takbir, recite Sana, Ta\'awwudh, Bismillah, Surah Al-Fatihah, and Surah Al-Kafirun (recommended Sunnah), then Ruku and two Sujud.',
        '2nd Rakaat: Stand up, recite Bismillah, Surah Al-Fatihah, and Surah Al-Ikhlas (recommended Sunnah), then Ruku and two Sujud.',
        'Final Sitting: Recite Tashahhud (Attahiyyat), Durood Ibrahim, and Dua, then turn right and left for Salam.',
      ],
      recommendedSurahs: 'Surah Al-Kafirun (1st Rakaat) & Surah Al-Ikhlas (2nd Rakaat) — Sahih Muslim.',
      virtueNote: 'The Prophet (ﷺ) said: "The two Rakaat of Fajr are better than the world and everything in it." (Sahih Muslim)',
    },
  },
  {
    id: 'duha',
    name: 'Salat al-Duha',
    arabicName: 'صلاة الضحى',
    rakaatLabel: '2–8 Rakaat',
    timing: 'After sunrise until before Dhuhr',
    tariqa: {
      niyyah: 'Intend to pray 2 Rakaat (or sets of 2 Rakaat: 2, 4, 6, or 8) of Nafl/Duha prayer.',
      rakaatStructure: 'Prayed in sets of 2 Rakaat each with Salam after every 2 Rakaat.',
      steps: [
        'Wait about 15–20 minutes after sunrise so the forbidden sunrise window has passed (valid until ~10 minutes before Dhuhr).',
        'Pray 2 Rakaat just like Fajr Sunnah: Al-Fatihah + any Surah (e.g., Ash-Shams / Ad-Duha / Al-Ikhlas) in each Rakaat.',
        'Complete Tashahhud, Durood, Dua, and Salam after 2 Rakaat. Repeat additional sets of 2 Rakaat if you wish.',
      ],
      recommendedSurahs: 'Surah Ash-Shams, Ad-Duha, or any short Surahs you know well.',
      virtueNote: 'Each morning charity is due for every joint of the body, and 2 Rakaat of Duha fulfills that charity (Sahih Muslim).',
    },
  },
  {
    id: 'dhuhr_sunnah',
    name: 'Dhuhr Sunnah',
    arabicName: 'سنة الظهر',
    rakaatLabel: '4 before + 2 after',
    timing: 'Around Dhuhr Fard',
    tariqa: {
      niyyah: 'Intend 4 Rakaat Sunnah before Dhuhr Fard, and 2 Rakaat Sunnah after Dhuhr Fard.',
      rakaatStructure: 'Before Dhuhr: 4 Rakaat (either 4 together with middle sitting, or two sets of 2+2). After Dhuhr: 2 Rakaat.',
      steps: [
        '4 Sunnah Before Dhuhr (Hanafi style — 4 together): Recite Al-Fatihah + a Surah in ALL 4 Rakaat; sit for Tashahhud only after 2nd Rakaat, then stand for 3rd & 4th, and complete full Tashahhud + Durood + Salam after 4th.',
        'OR 4 Sunnah Before Dhuhr (2+2 sets): Pray 2 Rakaat with Salam, then another 2 Rakaat with Salam.',
        '2 Sunnah After Dhuhr: After finishing Dhuhr Fard, pray 2 Rakaat (Al-Fatihah + a Surah in each) ending with Tashahhud, Durood, and Salam.',
      ],
      virtueNote: 'Whoever regularly guards 4 before Dhuhr and 4 after (2 Sunnah + 2 Nafl), Allah forbids the Fire for them (At-Tirmidhi / Abu Dawud).',
    },
  },
  {
    id: 'maghrib_sunnah',
    name: 'Maghrib Sunnah',
    arabicName: 'سنة المغرب',
    rakaatLabel: '2 Rakaat',
    timing: 'After Maghrib Fard',
    tariqa: {
      niyyah: 'Make intention in your heart to pray 2 Rakaat Sunnah Mu\'akkadah of Maghrib.',
      rakaatStructure: '2 Rakaat prayed continuously after completing the 3 Fard of Maghrib.',
      steps: [
        '1st Rakaat: Say Takbir, recite Sana, Ta\'awwudh, Bismillah, Surah Al-Fatihah + a short Surah (silently), then Ruku and two Sujud.',
        '2nd Rakaat: Stand up, recite Bismillah, Surah Al-Fatihah + a short Surah (silently), then Ruku and two Sujud.',
        'Final Sitting: Recite Tashahhud, Durood Ibrahim, and Dua, then perform Salam right and left.',
      ],
      recommendedSurahs: 'Surah Al-Kafirun in 1st Rakaat and Surah Al-Ikhlas in 2nd Rakaat.',
      virtueNote: 'Part of the 12 daily Sunnah Rawatib associated with a house built in Paradise (Sahih Muslim).',
    },
  },
  {
    id: 'isha_sunnah',
    name: 'Isha Sunnah',
    arabicName: 'سنة العشاء',
    rakaatLabel: '2 Rakaat',
    timing: 'After Isha Fard',
    tariqa: {
      niyyah: 'Make intention in your heart to pray 2 Rakaat Sunnah Mu\'akkadah after Isha Fard.',
      rakaatStructure: '2 Rakaat prayed with 1 Salam (before praying Witr).',
      steps: [
        '1st Rakaat: Say Takbir, recite Sana, Ta\'awwudh, Bismillah, Surah Al-Fatihah + any Surah (silently), then Ruku and two Sujud.',
        '2nd Rakaat: Stand up, recite Bismillah, Surah Al-Fatihah + another Surah (silently), then Ruku and two Sujud.',
        'Final Sitting: Recite Tashahhud, Durood Ibrahim, and Dua, then conclude with Salam.',
      ],
      virtueNote: 'Completes the 12 daily Sunnah Rawatib prayers before ending the night with Witr.',
    },
  },
  {
    id: 'witr',
    name: 'Salat al-Witr',
    arabicName: 'صلاة الوتر',
    rakaatLabel: '1 or 3 Rakaat',
    timing: 'After Isha / before Fajr',
    tariqa: {
      niyyah: 'Make intention in your heart to pray Salat al-Witr (1 or 3 odd-numbered Rakaat) after Isha.',
      rakaatStructure: 'Two common authentic ways: (A) 3 Rakaat together (Hanafi), or (B) 2 Rakaat + Salam, then 1 Rakaat (Shafi/Hanbali) — or 1 standalone Rakaat.',
      steps: [
        'Method A — 3 Rakaat Together (Hanafi): Pray 2 Rakaat with Al-Fatihah + Surah in both and sit for Tashahhud (Attahiyyat) only. Stand for 3rd Rakaat, recite Al-Fatihah + Surah (e.g., Al-Ikhlas), then raise hands saying "Allahu Akbar", fold hands and recite Dua al-Qunut silently before Ruku, then finish Ruku, Sujud, and final Salam.',
        'Method B — 2 + 1 Rakaat: Pray 2 Rakaat normally and end with Salam. Then stand for 1 final Rakaat, recite Al-Fatihah + Surah Al-Ikhlas (and Al-Falaq/An-Nas), perform Ruku (Qunut can be recited silently after Ruku when standing, or skipped), two Sujud, Tashahhud, Durood, and Salam.',
      ],
      recommendedSurahs: '1st Rakaat: Al-A\'la · 2nd Rakaat: Al-Kafirun · 3rd Rakaat: Al-Ikhlas (or Al-Ikhlas, Al-Falaq, An-Nas).',
      virtueNote: 'The Prophet (ﷺ) said: "Make Witr the last of your prayers at night." (Sahih al-Bukhari & Muslim)',
    },
  },
  {
    id: 'tahajjud',
    name: 'Tahajjud / Qiyam',
    arabicName: 'قيام الليل',
    rakaatLabel: '2+ Rakaat',
    timing: 'Last third of the night',
    tariqa: {
      niyyah: 'Intend to pray 2 Rakaat of Tahajjud (voluntary night prayer) seeking closeness to Allah.',
      rakaatStructure: 'Prayed 2 Rakaat at a time (2, 4, 6, or 8 Rakaat), finishing with Witr if not already prayed.',
      steps: [
        'Best time is the last third of the night before Fajr starts (after waking from sleep, or anytime after Isha).',
        'Pray 2 Rakaat at a time with calm recitation: Al-Fatihah + any Surahs or Quran verses you remember, lengthening Ruku and Sujud with heartfelt Dua.',
        'Perform Tashahhud, Durood, and Salam after every 2 Rakaat. You may pray as many sets of 2 as is comfortable, then end with Witr if you haven\'t prayed Witr yet.',
      ],
      virtueNote: 'The best prayer after the obligatory prayers is the night prayer (Tahajjud) — Sahih Muslim.',
    },
  },
];

export interface DailyHabitDefinition {
  id: string;
  label: string;
  arabicLabel: string;
  subtitle: string;
}

export const DAILY_HABITS: DailyHabitDefinition[] = [
  {
    id: 'morning_adhkar',
    label: 'Morning Adhkar',
    arabicLabel: 'أذكار الصباح',
    subtitle: 'Remembrance after Fajr',
  },
  {
    id: 'evening_adhkar',
    label: 'Evening Adhkar',
    arabicLabel: 'أذكار المساء',
    subtitle: 'Remembrance after Asr/Maghrib',
  },
  {
    id: 'quran_portion',
    label: 'Daily Quran Reading',
    arabicLabel: 'ورد القرآن',
    subtitle: 'Even a few verses with reflection',
  },
  {
    id: 'salawat',
    label: 'Salawat upon the Prophet',
    arabicLabel: 'الصلاة على النبي ﷺ',
    subtitle: 'Allahumma salli ala Muhammad',
  },
  {
    id: 'sadaqah_kindness',
    label: 'Charity or Kind Deed',
    arabicLabel: 'صدقة / عمل صالح',
    subtitle: 'A smile, kind word, or giving',
  },
];

export const TASBIH_PRESETS: TasbihPreset[] = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    meaning: 'Glory be to Allah',
    target: 33,
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    meaning: 'All praise is for Allah',
    target: 33,
  },
  {
    id: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    meaning: 'Allah is the Greatest',
    target: 34,
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    meaning: 'I seek forgiveness from Allah',
    target: 100,
  },
  {
    id: 'la_ilaha_illallah',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
    transliteration: 'La ilaha illAllah',
    meaning: 'There is no deity worthy of worship except Allah',
    target: 100,
  },
  {
    id: 'subhanallahi_wa_bihamdihi',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'SubhanAllahi wa bihamdihi',
    meaning: 'Glory be to Allah and praise Him',
    target: 100,
  },
];
