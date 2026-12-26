export type ThemePreset =
  | "sogan-kraton"
  | "malam-midodareni"
  | "sekar-melati"
  | "bata-majapahit";

export type BatikMotif =
  | "sido-mukti"
  | "sido-asih"
  | "truntum"
  | "kawung"
  | "parang";

export type AttendanceStatus = "hadir" | "tidak_hadir" | "ragu";

export interface CouplePerson {
  fullName: string;
  nickname: string;
  childOrder: string;
  fatherName: string;
  motherName: string;
  originCity: string;
  instagramHandle?: string;
  photoUrl?: string;
  photoPlaceholderLabel: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  javaneseTitle: string;
  philosophyNote: string;
  dateIso: string;
  displayDate: string;
  startTime: string;
  endTime: string;
  timezone: "WIB" | "WITA" | "WIT";
  venueName: string;
  address: string;
  mapsUrl: string;
  dresscode?: string;
  isPrimaryCountdown?: boolean;
}

export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  narrative: string;
}

export interface GalleryItem {
  id: string;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
  imageUrl?: string;
  placeholderLabel: string;
}

export interface GiftAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface GuestWish {
  id: string;
  guestName: string;
  attendance: AttendanceStatus;
  pax: number;
  sessionChoice?: string;
  message: string;
  createdAt: string;
}

export interface SectionToggles {
  hero: boolean;
  couple: boolean;
  countdown: boolean;
  events: boolean;
  loveStory: boolean;
  gallery: boolean;
  liveStream: boolean;
  gift: boolean;
  rsvp: boolean;
  wishes: boolean;
  turutMengundang: boolean;
  closing: boolean;
  philosophyTooltips: boolean;
}

export interface InvitationConfig {
  slug: string;
  isDemo: boolean;
  showVendorWatermark: boolean;
  vendorName: string;
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  theme: {
    preset: ThemePreset;
    batikMotif: BatikMotif;
    enableMelatiParticles: boolean;
    animationIntensity: "full" | "light";
  };
  audio: {
    enabled: boolean;
    title: string;
    subtitle: string;
    src?: string;
  };
  sections: SectionToggles;
  cover: {
    javaneseHeading: string;
    subtitle: string;
    guestPrefix: string;
    defaultGuestName: string;
    buttonLabel: string;
    dateSummary: string;
    coverPhotoUrl?: string;
  };
  opening: {
    salam: string;
    quote: string;
    quoteSource: string;
    introText: string;
  };
  couple: {
    order: "bride-first" | "groom-first";
    bride: CouplePerson;
    groom: CouplePerson;
  };
  events: WeddingEvent[];
  loveStory: StoryChapter[];
  gallery: GalleryItem[];
  liveStream: {
    platform: string;
    scheduleText: string;
    streamUrl: string;
    buttonLabel: string;
  };
  gifts: {
    introText: string;
    accounts: GiftAccount[];
    physicalAddress: {
      recipientName: string;
      phone: string;
      address: string;
    };
  };
  rsvp: {
    maxPax: number;
    sessionOptions: string[];
  };
  turutMengundang: {
    brideFamily: string[];
    groomFamily: string[];
  };
  closing: {
    javaneseClosing: string;
    indonesianClosing: string;
    familySignature: string;
  };
}
