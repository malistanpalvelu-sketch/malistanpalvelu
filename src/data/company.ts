import { CompanyInfo, ServiceItem, ProjectItem } from '../types';
import { SITE_IMAGES } from './images';

export const COMPANY_DATA: CompanyInfo = {
  name: 'Malistan Palvelu',
  businessType: 'Yksityinen elinkeinonharjoittaja',
  yTunnus: '3456470-1',
  founded: '12.6.2024',
  industry: 'Muu maa- ja vesirakentaminen',
  tolCode: '42990',
  websiteUrl: 'https://malistanpalvelu.fi',
  address: {
    street: 'Seminaaritie 5',
    postalCode: '02400',
    city: 'Kirkkonummi',
    country: 'Finland',
  },
  contactPerson: 'Mohammad Ali Qaderi',
  phone: '+358 40 8583633',
  phoneFormatted: '+358408583633',
  primaryEmail: 'malistanpalvelu@gmail.com',
  secondaryEmail: 'aliqaderi00358@gmail.com',
  mainTagline: 'Vahva pohja jokaiselle projektille.',
  secondaryTagline: 'Luotettavaa maanrakennusta ja infrarakentamista Kirkkonummelta ja pääkaupunkiseudulle.',
};

export const VALUE_BLOCKS = [
  {
    title: 'LUOTETTAVUUS',
    description: 'Pidämme kiinni sovituista asioista.',
  },
  {
    title: 'LAATU',
    description: 'Huolellinen työnjälki jokaisessa kohteessa.',
  },
  {
    title: 'TURVALLISUUS',
    description: 'Turvallinen työskentely on kaiken lähtökohta.',
  },
  {
    title: 'JOUSTAVUUS',
    description: 'Mukautumme projektin tarpeisiin.',
  },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'LUOTETTAVA',
    description: 'Selkeä yhteistyö ja sovituista asioista kiinni pitäminen.',
  },
  {
    number: '02',
    title: 'HUOLELLINEN',
    description: 'Panostamme työn laatuun ja tarkkaan toteutukseen.',
  },
  {
    number: '03',
    title: 'TURVALLINEN',
    description: 'Turvallisuus huomioidaan kaikissa työvaiheissa.',
  },
  {
    number: '04',
    title: 'JOUSTAVA',
    description: 'Palvelumme mukautuu projektin ja asiakkaan tarpeisiin.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'maanrakennus',
    number: '01',
    title: 'Maanrakennus',
    shortDescription: 'Monipuoliset maanrakennustyöt erilaisiin rakennus- ja infrakohteisiin.',
    fullDescription: 'Toteutamme ammattitaitoisesti kaikenkokoiset maanrakennustyöt aina omakotitalojen tonttien esirakentamisesta suurempiin aluerakentamisen kokonaisuuksiin. Huolellinen pohjatyö takaa kestävän rakenteen tuleville vuosikymmenille.',
    features: [
      'Omakotitalojen ja vapaa-ajan asuntojen pohjatyöt',
      'Maamassojen vaihdot, kuljetukset ja tonttien tasoitukset',
      'Piha-alueiden esirakennus ja pohjustus',
      'Maa-ainesten muotoilu ja tiivistys',
    ],
    imageUrl: SITE_IMAGES.services.maanrakennus.url,
    altText: SITE_IMAGES.services.maanrakennus.alt,
    category: 'maanrakennus',
  },
  {
    id: 'kaivuuttyot',
    number: '02',
    title: 'Kaivuutyöt',
    shortDescription: 'Kaivuutyöt huolellisesti ja kohteen vaatimusten mukaisesti.',
    fullDescription: 'Kaivinkonetyöt suoritetaan nykyaikaisella ja tehokkaalla kalustolla. Hoidamme tarkkuutta vaativat kaivuukohteet, tonttikaivuut, oja- ja putkikaannot turvallisesti ja mittatarkasti.',
    features: [
      'Tarkkuutta vaativat tonttikaivuut',
      'Kaapeli- ja putkikaannot',
      'Ojien kaivuut ja pientareiden siistimiset',
      'Erikoiskaivuut vaativissakin maastoissa',
    ],
    imageUrl: SITE_IMAGES.services.kaivuuttyot.url,
    altText: SITE_IMAGES.services.kaivuuttyot.alt,
    category: 'kaivuut',
  },
  {
    id: 'maansiirto',
    number: '03',
    title: 'Maansiirto',
    shortDescription: 'Tehokas materiaalien siirto ja työmaan logistiikka.',
    fullDescription: 'Logistisesti toimiva maansiirto on sujuvan työmaan edellytys. Huolehdimme maamassojen, soran, mullan ja kiviainesten siirrosta sekä poiskuljetuksesta aikataulujen mukaisesti.',
    features: [
      'Maamassojen vaihdot ja poisvienti',
      'Murskeen, soran ja hiekan ajot',
      'Täyttö- ja muotoilutyöt',
      'Työmaan kokonaisvaltainen logistiikka',
    ],
    imageUrl: SITE_IMAGES.services.maansiirto.url,
    altText: SITE_IMAGES.services.maansiirto.alt,
    category: 'maansiirto',
  },
  {
    id: 'pohjarakentaminen',
    number: '04',
    title: 'Pohjarakentaminen',
    shortDescription: 'Rakentamisen perustana toimivat laadukkaat ja huolellisesti toteutetut pohjatyöt.',
    fullDescription: 'Onnistunut rakennusprojekti alkaa aina laadukkaasta pohjarakentamisesta. Varmistamme maaperän kantavuuden ja tiiveyden ennen perustusten valua.',
    features: [
      'Perustusten kaivuut ja pohjavahvistukset',
      'Kapillaarikatkojen ja eristeiden alustyöt',
      'Pohjalaattojen ja anturoiden alustukset',
      'Suodatinkankaiden ja eristemateriaalien asennukset',
    ],
    imageUrl: SITE_IMAGES.services.pohjarakentaminen.url,
    altText: SITE_IMAGES.services.pohjarakentaminen.alt,
    category: 'pohjarakentaminen',
  },
  {
    id: 'infrarakentaminen',
    number: '05',
    title: 'Infrarakentaminen',
    shortDescription: 'Luotettavaa infrastruktuurin rakentamista erilaisiin kohteisiin.',
    fullDescription: 'Infrarakentamisen palvelumme kattavat teiden, pihojen, Kunnallistekniikan ja väylien maarakennustyöt Kirkkonummella ja pääkaupunkiseudulla.',
    features: [
      'Tie- ja katuverkon pohjarakenteet',
      'Kulkuväylien ja pihanpohjien esirakennus',
      'Tonttijohdot ja tekniset kanavoinnit',
      'Infratöiden pohjatyöt ja asennukset',
    ],
    imageUrl: SITE_IMAGES.services.infrarakentaminen.url,
    altText: SITE_IMAGES.services.infrarakentaminen.alt,
    category: 'infrarakentaminen',
  },
  {
    id: 'vesirakentaminen',
    number: '06',
    title: 'Maa- ja vesirakentaminen',
    shortDescription: 'Monipuolisia maa- ja vesirakentamisen palveluja.',
    fullDescription: 'Erikoistuneet maa- ja vesirakentamisen ratkaisut kiinteistöjen kuivatukseen ja hulevesien hallintaan. Suojaamme kiinteistösi kosteudelta ja sulamisvesiltä.',
    features: [
      'Kiinteistöjen salaojitukset ja uusimiset',
      'Sadevesijärjestelmät ja hulevesiputkistot',
      'Rumpujen asennukset ja ojien kaivuut',
      'Pintavesien ohjaukset ja haastavat maaperän muokkaukset',
    ],
    imageUrl: SITE_IMAGES.services.vesirakentaminen.url,
    altText: SITE_IMAGES.services.vesirakentaminen.alt,
    category: 'vesirakentaminen',
  },
];

export const EXTRA_SERVICES_LIST = {
  maanrakennusJaMaansiirto: [
    'Omakotitalojen ja vapaa-ajan asuntojen pohjatyöt.',
    'Maamassojen vaihdot, kuljetukset ja tonttien tasoitukset.',
    'Piha-alueiden esirakennus ja pohjustus.',
  ],
  muuMaaJaVesirakentaminen: [
    'Salaojitukset',
    'Sadevesijärjestelmät',
    'Tonttijohdot',
    'Ojien kaivuut',
    'Rumpujen asennukset',
    'Pintavesien ohjaukset',
    'Haastavat maaperän muokkaustyöt',
    'Erikoiskaivuut',
  ],
};

// Illustrative examples of services in the Kirkkonummi and Helsinki metropolitan area
export const PROJECT_GALLERY: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Pientalon pohjatöiden toteutus',
    category: 'Maanrakennus',
    categoryKey: 'Maanrakennus',
    description: 'Omakotitalotontin maamassojen vaihto, tasaus ja kapillaarikatkokerrosten asennus Kirkkonummella.',
    imageUrl: SITE_IMAGES.projects.proj1.url,
    altText: SITE_IMAGES.projects.proj1.alt,
  },
  {
    id: 'proj-2',
    title: 'Kiinteistön salaojitus ja kuivatus',
    category: 'Maa- ja vesirakentaminen',
    categoryKey: 'Maa- ja vesirakentaminen',
    description: 'Omakotitalon salaoja- ja sadevesijärjestelmän uusiminen sekä patolevyjen asennus.',
    imageUrl: SITE_IMAGES.projects.proj2.url,
    altText: SITE_IMAGES.projects.proj2.alt,
  },
  {
    id: 'proj-3',
    title: 'Kaivuutyo ja tonttiliittymä',
    category: 'Kaivuutyöt',
    categoryKey: 'Kaivuutyöt',
    description: 'Tarkkuuskaivuu tonttijohtoja varten ja liittymän rumpuputken paikoilleen asennus.',
    imageUrl: SITE_IMAGES.projects.proj3.url,
    altText: SITE_IMAGES.projects.proj3.alt,
  },
  {
    id: 'proj-4',
    title: 'Kulkuväylän ja pihan pohjustus',
    category: 'Infrarakentaminen',
    categoryKey: 'Infrarakentaminen',
    description: 'Pihaväylien maamassojen muotoilu, suodatinkankaan paikoilleen asettelu ja murskekerroksen tiivistys.',
    imageUrl: SITE_IMAGES.projects.proj4.url,
    altText: SITE_IMAGES.projects.proj4.alt,
  },
  {
    id: 'proj-5',
    title: 'Maa-ainesten siirto ja tasoitus',
    category: 'Pohjarakentaminen',
    categoryKey: 'Pohjarakentaminen',
    description: 'Kivisenvartisen maaperän muokkaus ja tonttialueen tarkka vaaitusrakentaminen.',
    imageUrl: SITE_IMAGES.projects.proj5.url,
    altText: SITE_IMAGES.projects.proj5.alt,
  },
  {
    id: 'proj-6',
    title: 'Hulevesijärjestelmä ja ojitus',
    category: 'Maa- ja vesirakentaminen',
    categoryKey: 'Maa- ja vesirakentaminen',
    description: 'Pintavesien ohjaustoimenpiteet ja avo-ojien kaivuu maatalous- ja tonttiympäristössä.',
    imageUrl: SITE_IMAGES.projects.proj6.url,
    altText: SITE_IMAGES.projects.proj6.alt,
  },
];

export const SEO_CONFIG = {
  title: 'Malistan Palvelu | Maanrakennus ja infrarakentaminen Kirkkonummi',
  description: 'Malistan Palvelu tarjoaa maanrakennuksen, maansiirron, kaivuutöiden, pohjarakentamisen ja maa- ja vesirakentamisen palveluja Kirkkonummella ja lähialueilla.',
  keywords: 'maanrakennus Kirkkonummi, maanrakennus, infrarakentaminen, kaivuutyöt, maansiirto, pohjarakentaminen, maa- ja vesirakentaminen, maanrakennuspalvelut, infrarakentaminen Kirkkonummi',
};
