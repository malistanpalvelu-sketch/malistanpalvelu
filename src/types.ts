export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  imageUrl: string;
  altText?: string;
  category: 'maanrakennus' | 'kaivuut' | 'maansiirto' | 'pohjarakentaminen' | 'infrarakentaminen' | 'vesirakentaminen';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categoryKey: 'Maanrakennus' | 'Infrarakentaminen' | 'Kaivuutyöt' | 'Pohjarakentaminen' | 'Maa- ja vesirakentaminen';
  description: string;
  imageUrl: string;
  altText?: string;
  videoUrl?: string;
  isRealWork?: boolean;
}

export interface QuoteFormData {
  nimi: string;
  yritys: string;
  sahkoposti: string;
  puhelinnumero: string;
  aihe: string;
  viesti: string;
}

export interface FormSubmissionStatus {
  state: 'idle' | 'submitting' | 'success' | 'error';
  message?: string;
}

export interface CompanyInfo {
  name: string;
  businessType: string;
  yTunnus: string;
  founded: string;
  industry: string;
  tolCode: string;
  websiteUrl: string;
  address: {
    street: string;
    postalCode: string;
    city: string;
    country: string;
  };
  contactPerson: string;
  phone: string;
  phoneFormatted: string;
  primaryEmail: string;
  secondaryEmail: string;
  mainTagline: string;
  secondaryTagline: string;
}
