import type { Dictionary } from './en'

export const sr: Dictionary = {
  locale: 'sr-Latn-RS',
  seo: {
    title: 'Azure Apartments | Odmor kraj mora na Naksosu, Grčka',
    description: 'Portfolio koncept malog smeštaja u kikladskom stilu na Naksosu, sa tri apartmana okrenuta ka moru i idejama za boravak na ostrvu.',
  },
  nav: { about: 'O nama', apartments: 'Apartmani', amenities: 'Sadržaji', gallery: 'Galerija', location: 'Lokacija', contact: 'Kontakt' },
  a11y: { nav: 'Glavna navigacija', footer: 'Navigacija u podnožju', skip: 'Pređi na sadržaj', home: 'Azure Apartments, nazad na vrh', language: 'Izaberite jezik', menu: 'Otvori meni', closeMenu: 'Zatvori meni', close: 'Zatvori', previous: 'Prethodna fotografija', next: 'Sledeća fotografija', openPhoto: 'Pogledajte fotografiju', photoCount: '{current} od {total}' },
  hero: {
    eyebrow: 'Naksos, Grčka', title: ['Vaš mali beg', 'kraj mora.'],
    text: 'Probudite se uz pogled na Egejsko more. Usporite i uživajte u osunčanim apartmanima stvorenim za opušten ostrvski život.',
    explore: 'Pogledajte apartmane', contact: 'Kontaktirajte nas', scroll: 'Otkrijte više',
    region: 'Kikladi, grčka ostrva',
    alt: 'Bela kikladska kuća sa plavim kapcima i bugenvilijom iznad Egejskog mora',
  },
  about: {
    eyebrow: 'Doživite Azure', title: 'Ostrvo ima svoj ritam.',
    text: 'Jutra na balkonu, popodneva uz vodu i večeri koje se protegnu do zalaska sunca. Azure Apartments je mali kompleks inspirisan mirnijom stranom Naksosa, sa otvorenim pogledom na more i toplim grčkim gostoprimstvom.',
    highlights: ['Na par koraka od plaže', 'Predivan pogled na more', 'Autentičan život na ostrvu'],
    alt: 'Osunčan beli ulaz sa plavim vratima i ružičastom bugenvilijom',
  },
  stays: {
    eyebrow: 'Boravite kod nas', title: 'Pronađite svoj kutak na ostrvu',
    intro: 'Tri različita prostora, svaki sa sopstvenim mestom za uživanje na suncu.',
    price: 'Od {price} po noći', guests: 'Do {count} gosta', area: '{size} m²', enquire: 'Pošaljite upit za smeštaj',
    rooms: [
      { name: 'Studio Azure', description: 'Svetao kutak za dvoje, za jutra bez žurbe i prvu kafu na balkonu.', amenities: ['Privatni balkon', 'Čajna kuhinja', 'Klima-uređaj'], alt: 'Bela spavaća soba studija sa plavim kapcima, svetlom posteljinom i pogledom ka moru' },
      { name: 'Apartman s pogledom na more', description: 'Smestite se s porodicom ili prijateljima, ručajte zajedno i završite dan na terasi okrenutoj ka moru.', amenities: ['Terasa s pogledom na more', 'Potpuno opremljena kuhinja', 'Odvojena spavaća soba'], alt: 'Prozračna dnevna soba s hrastovim nameštajem, lanenom sofom i vratima ka Egejskom moru' },
      { name: 'Suita Sunset', description: 'Naš najprostraniji smeštaj, s pažljivo uređenim enterijerom i privatnom terasom s koje možete posmatrati kako se menjaju boje neba.', amenities: ['Panoramski pogled na more', 'Velika privatna terasa', 'Vrhunski enterijer'], alt: 'Suita Sunset sa prirodnim tkaninama i lučnim vratima na terasi, u toplom popodnevnom svetlu' },
    ],
  },
  amenities: {
    eyebrow: 'Kao kod kuće', title: 'Pobrinuli smo se za sitnice',
    items: [
      { title: 'Besplatan Wi-Fi', text: 'Budite povezani tokom celog boravka.' },
      { title: 'Klima-uređaj', text: 'Posle dana na suncu vratite se u prijatno rashlađenu sobu.' },
      { title: 'Privatni balkoni', text: 'Vaš kutak za jutarnju kafu ili večernje piće.' },
      { title: 'Opremljene kuhinje', text: 'Spremite brz doručak ili večerajte u apartmanu.' },
      { title: 'Besplatan parking', text: 'Mesto za automobil po povratku s izleta.' },
      { title: 'Pristup plaži', text: 'Provedite više vremena kraj mora.' },
    ],
  },
  gallery: {
    eyebrow: 'U slikama', title: 'Razglednice iz Azurea',
    photos: [
      { caption: 'Egejsko more s balkona', alt: 'Bela terasa s pletenim stolicama i plavom ogradom iznad tirkiznog mora' },
      { caption: 'Kikladska dobrodošlica', alt: 'Kobaltnoplavi ulaz uokviren bugenvilijom uz bele kikladske zidove' },
      { caption: 'Mirna jutra u studiju', alt: 'Sunčeva svetlost na nameštenom krevetu pored otvorenih plavih kapaka' },
      { caption: 'Doručak na otvorenom', alt: 'Smokve, jogurt i sok od pomorandže na lanenom stolnjaku s pogledom na more' },
      { caption: 'Soba s pogledom', alt: 'Lanena sofa i hrastov nameštaj pored otvorenih vrata s pogledom na Egejsko more' },
      { caption: 'Duž obale Naksosa', alt: 'Duga peščana plaža na Naksosu uz bistro tirkizno more i priobalne trave' },
      { caption: 'Poslednji zraci nad Naksosom', alt: 'Zalazak boje kajsije iznad Egejskog mora i belih kuća Hore na Naksosu' },
    ],
  },
  location: {
    eyebrow: 'Otkrijte Naksos', title: 'Ostrvo koje vredi obići bez žurbe.',
    intro: 'Pratite obalu do dugih peščanih plaža, a zatim krenite u unutrašnjost, gde vas čekaju mermerne uličice, maslinjaci i dugi ručkovi na seoskim trgovima.',
    items: [
      { title: 'Pronađite omiljenu plažu', text: 'Istražite bistri plićak Agios Prokopiosa ili dugi peščani pojas Plake.' },
      { title: 'Prošetajte starim selima', text: 'Obiđite mermerne uličice Aperantosa ili zastanite na kafi u Halkiju.' },
      { title: 'Probajte sezonske ukuse', text: 'U taverni potražite naksosku gravijeru, domaći krompir i sveže specijalitete dana.' },
      { title: 'Sačekajte zalazak sunca', text: 'Prošetajte kroz Horu do Portare i uživajte u večernjem pogledu na Egejsko more.' },
    ],
    caption: 'Obala Naksosa, Kikladi',
    alt: 'Peščana plaža na Naksosu uz bistro plavo Egejsko more',
  },
  contact: {
    eyebrow: 'Javite nam se', title: 'Vidimo se kraj mora.',
    intro: 'Imate pitanje o apartmanima ili životu na Naksosu? Izaberite način da nam se javite.',
    email: 'E-pošta', phone: 'Telefon', chat: 'WhatsApp', location: 'Lokacija', place: 'Naksos, Grčka', sample: 'Primer podataka za kontakt', chatAction: 'Pogledajte primer razgovora', cta: 'Pošaljite upit',
    dialogTitle: 'Primer upita', dialogIntro: 'Ovo je primer upita. Kanal: {channel}. Poruka se neće poslati niti će se uputiti poziv.',
    dialogMessage: 'Zdravo, Azure Apartments! Želim da saznam više o boravku kod vas na Naksosu.',
    dialogRoom: 'Zdravo, Azure Apartments! Želim više informacija o smeštaju „{room}”.',
    copy: 'Kopirajte primer', copied: 'Primer je kopiran.', copyError: 'Kopiranje nije dostupno. Možete da označite i ručno kopirate tekst.',
    disclaimer: 'Azure Apartments je izmišljeni smeštaj. Ovaj sajt je portfolio demonstracija sa ilustrativnim fotografijama i primerima podataka za kontakt.',
  },
  footer: { tagline: 'Vaš mali beg kraj mora.', copyright: 'Azure Apartments. Portfolio demonstracija.', top: 'Nazad na vrh' },
}
