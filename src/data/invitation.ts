import type { InvitationConfig } from "@/types/invitation";

// Central local configuration for Fase 1A.
// Swap values here to customize a client invitation before Supabase integration in Fase 1B.
export const invitationConfig: InvitationConfig = {
  slug: "sekar-bagas",
  isDemo: true,
  showVendorWatermark: true,
  vendorName: "Kraton Digital",
  seo: {
    title: "Pawiwahan Sekar & Bagas | Undangan Adat Jawa",
    description:
      "Atur undhangan pawiwahan Sekar Ayuningtyas dan Bagas Prasetyo. Minggu, 14 November 2027 di Yogyakarta.",
    ogImage: "/images/gunungan.jpg",
  },
  theme: {
    preset: "sogan-kraton",
    batikMotif: "sido-mukti",
    enableMelatiParticles: true,
    animationIntensity: "full",
  },
  audio: {
    enabled: true,
    title: "Gending Slendro",
    subtitle: "Instrumen Latar Adat Jawa",
    src: "",
  },
  sections: {
    hero: true,
    couple: true,
    countdown: true,
    events: true,
    loveStory: true,
    gallery: true,
    liveStream: false,
    gift: true,
    rsvp: true,
    wishes: true,
    turutMengundang: true,
    closing: true,
    philosophyTooltips: true,
  },
  cover: {
    javaneseHeading: "Atur Undhangan Pawiwahan",
    subtitle: "Contoh Template Adat Jawa Sogan Kraton",
    guestPrefix: "Katur Dhumateng / Kepada Yth.",
    defaultGuestName: "Bapak / Ibu / Saudara/i",
    buttonLabel: "Buka Undangan",
    dateSummary: "Minggu, 14 November 2027 | Yogyakarta",
  },
  opening: {
    salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    quote:
      "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    quoteSource: "QS. Ar-Rum: 21",
    introText:
      "Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan upacara pernikahan putra-putri kami. Kehadiran serta doa restu Bapak, Ibu, dan Saudara sekalian merupakan kehormatan besar bagi keluarga kami.",
  },
  couple: {
    order: "bride-first",
    bride: {
      fullName: "Sekar Ayuningtyas, S.Ars.",
      nickname: "Sekar",
      childOrder: "Putri pertama dari",
      fatherName: "Bapak Raden Hendro Wijoyo",
      motherName: "Ibu Sri Lestari",
      originCity: "Yogyakarta",
      instagramHandle: "contoh.mempelai.wanita",
      photoPlaceholderLabel: "Foto Mempelai Wanita (Contoh Demo)",
    },
    groom: {
      fullName: "Bagas Prasetyo, S.T.",
      nickname: "Bagas",
      childOrder: "Putra kedua dari",
      fatherName: "Bapak Bambang Suryanto",
      motherName: "Ibu Endang Sulistyowati",
      originCity: "Surakarta",
      instagramHandle: "contoh.mempelai.pria",
      photoPlaceholderLabel: "Foto Mempelai Pria (Contoh Demo)",
    },
  },
  events: [
    {
      id: "siraman-midodareni",
      name: "Siraman & Midodareni",
      javaneseTitle: "Rerangkening Pra-Nikah",
      philosophyNote:
        "Siraman bermakna penyucian diri lahir dan batin dengan air tujuh sumber, dilanjutkan malam Midodareni sebagai malam doa restu para sesepuh.",
      dateIso: "2027-11-13T15:00:00+07:00",
      displayDate: "Sabtu, 13 November 2027",
      startTime: "15.00",
      endTime: "20.30",
      timezone: "WIB",
      venueName: "Ndalem Wijoyo (Kediaman Mempelai Wanita)",
      address: "Jl. Contoh Kraton No. 18, Kecamatan Kraton, Kota Yogyakarta",
      mapsUrl: "https://maps.google.com/?q=Kraton+Yogyakarta",
      dresscode: "Kebaya klasik atau batik sogan",
    },
    {
      id: "akad-panggih",
      name: "Akad Nikah & Upacara Panggih",
      javaneseTitle: "Ijab Kabul saha Temu Manten",
      philosophyNote:
        "Panggih adalah temu manten adat Jawa yang meliputi Balangan Gantal, Wiji Dadi, Sinduran, Kacar-Kucur, dan Sungkeman sebagai lambang kesetiaan dan bakti kepada orang tua.",
      dateIso: "2027-11-14T08:00:00+07:00",
      displayDate: "Minggu, 14 November 2027",
      startTime: "08.00",
      endTime: "10.30",
      timezone: "WIB",
      venueName: "Pendopo Agung Sogan (Contoh Lokasi)",
      address: "Jl. Contoh Malioboro No. 45, Kota Yogyakarta",
      mapsUrl: "https://maps.google.com/?q=Pendopo+Yogyakarta",
      dresscode: "Busana adat Jawa atau batik formal",
      isPrimaryCountdown: true,
    },
    {
      id: "resepsi",
      name: "Resepsi Pawiwahan",
      javaneseTitle: "Pahargyan Temanten",
      philosophyNote:
        "Pahargyan merupakan perjamuan syukur keluarga besar bersama handai taulan untuk memohon doa restu bagi babak hidup baru kedua mempelai.",
      dateIso: "2027-11-14T11:30:00+07:00",
      displayDate: "Minggu, 14 November 2027",
      startTime: "11.30",
      endTime: "14.30",
      timezone: "WIB",
      venueName: "Pendopo Agung Sogan (Contoh Lokasi)",
      address: "Jl. Contoh Malioboro No. 45, Kota Yogyakarta",
      mapsUrl: "https://maps.google.com/?q=Pendopo+Yogyakarta",
      dresscode: "Batik atau kebaya bernuansa hangat",
    },
  ],
  loveStory: [
    {
      id: "pertemuan",
      year: "2021",
      title: "Pertemuan Pertama di Yogyakarta",
      narrative:
        "Berawal dari sebuah proyek restorasi bangunan cagar budaya di Yogyakarta, percakapan sederhana tentang arsitektur Jawa mempertemukan kami berdua.",
    },
    {
      id: "tumbuh",
      year: "2023",
      title: "Melangkah Bersama",
      narrative:
        "Setelah saling mengenal karakter dan keluarga masing-masing, kami belajar menyelaraskan langkah dan saling menguatkan dalam keseharian.",
    },
    {
      id: "lamaran",
      year: "2025",
      title: "Prosesi Lamaran & Peningsetan",
      narrative:
        "Kedua keluarga besar bertemu di Surakarta dan Yogyakarta untuk mengikat niat baik melalui penyerahan tanda ikatan peningsetan.",
    },
    {
      id: "pawiwahan",
      year: "2026",
      title: "Menuju Babak Baru (Pawiwahan)",
      narrative:
        "Dengan penuh rasa syukur, kami siap melangkah ke jenjang pernikahan dan memulai lembaran rumah tangga bersama doa restu keluarga dan sahabat.",
    },
  ],
  gallery: [
    {
      id: "galeri-1",
      caption: "Potret Busana Adat Basahan (Contoh Demo)",
      aspect: "portrait",
      placeholderLabel: "Foto Galeri 1 (Portrait 3:4)",
    },
    {
      id: "galeri-2",
      caption: "Detail Kain Batik Sido Mukti (Contoh Demo)",
      aspect: "square",
      placeholderLabel: "Foto Galeri 2 (Square 1:1)",
    },
    {
      id: "galeri-3",
      caption: "Suasana Pendopo Joglo (Contoh Demo)",
      aspect: "landscape",
      placeholderLabel: "Foto Galeri 3 (Landscape 4:3)",
    },
    {
      id: "galeri-4",
      caption: "Momen Peningsetan Keluarga (Contoh Demo)",
      aspect: "portrait",
      placeholderLabel: "Foto Galeri 4 (Portrait 3:4)",
    },
    {
      id: "galeri-5",
      caption: "Potret Utama Kedua Mempelai (Contoh Demo)",
      aspect: "landscape",
      placeholderLabel: "Foto Utama Galeri 5 (Featured)",
    },
  ],
  liveStream: {
    platform: "YouTube Live",
    scheduleText: "Sabtu, 14 November 2026 pukul 08.00 WIB",
    streamUrl: "https://www.youtube.com",
    buttonLabel: "Saksikan Siaran Langsung",
  },
  gifts: {
    introText:
      "Doa restu Bapak, Ibu, dan Saudara sudah merupakan hadiah paling berarti bagi kami. Apabila berkenan mengirimkan tanda kasih secara jarak jauh, berikut informasi rekening dan alamat pengiriman (data contoh demo).",
    accounts: [
      {
        id: "bca",
        bankName: "Bank BCA (Contoh)",
        accountNumber: "0000 1234 5678",
        accountHolder: "Sekar Ayuningtyas (Demo)",
      },
      {
        id: "mandiri",
        bankName: "Bank Mandiri (Contoh)",
        accountNumber: "0000 8765 4321",
        accountHolder: "Bagas Prasetyo (Demo)",
      },
    ],
    physicalAddress: {
      recipientName: "Keluarga Raden Hendro Wijoyo (Contoh Demo)",
      phone: "0812-0000-0000",
      address: "Jl. Contoh Kraton No. 18, Kecamatan Kraton, Kota Yogyakarta 55132",
    },
  },
  rsvp: {
    maxPax: 4,
    sessionOptions: [
      "Akad Nikah & Upacara Panggih (08.00 WIB)",
      "Resepsi Pawiwahan (11.30 WIB)",
      "Hadir di Kedua Sesi",
    ],
  },
  turutMengundang: {
    brideFamily: [
      "Keluarga Besar Bapak R.M. Soetomo (Yogyakarta)",
      "Keluarga Besar Ibu Hj. Kartini Prawiro (Sleman)",
    ],
    groomFamily: [
      "Keluarga Besar Bapak H. Daryono Hadi (Surakarta)",
      "Keluarga Besar Ibu Endah Kusuma (Klaten)",
    ],
  },
  closing: {
    javaneseClosing:
      "Wasana cekap semanten atur undhangan punika. Awit saking rawuh saha pangestu panjenengan sedaya, kula sakulawarga ngaturaken agunging panuwun.",
    indonesianClosing:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak, Ibu, dan Saudara berkenan hadir untuk memberikan doa restu kepada kedua mempelai.",
    familySignature: "Keluarga Besar R. Hendro Wijoyo & Keluarga Besar Bambang Suryanto",
  },
};
