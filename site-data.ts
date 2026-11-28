import projectLivingImg from "@/assets/project-living.jpg";
import projectBathroomImg from "@/assets/project-bathroom.jpg";
import projectFlooringImg from "@/assets/project-flooring.jpg";
import decorativeWallAsset from "@/assets/decorative-wall.jpg.asset.json";
import decorativePlasterVideoAsset from "@/assets/decorative-plaster.mp4.asset.json";
import decorativePlasterPosterAsset from "@/assets/decorative-plaster-poster.jpg.asset.json";
import decorPlasterLedCornerAsset from "@/assets/decor-plaster-led-corner.jpg.asset.json";
import decorPlasterLedPanelAsset from "@/assets/decor-plaster-led-panel.jpg.asset.json";
import decorPlasterTextureCloseAsset from "@/assets/decor-plaster-texture-close.jpg.asset.json";

export const SITE_INFO = {
  brand: "Apdailos darbai",
  masterName: "Andrejus",
  experienceYears: 12,
  region: "Vilnius ir Vilniaus rajonas",
  phoneDisplay: "+370 612 74263",
  phoneHref: "tel:+37061274263",
  email: "andrejusstr@gmail.com",
  whatsappHref: "https://wa.me/37061274263",
  telegramHref: "https://t.me/+37061274263",
  viberHref: "viber://chat?number=%2B37061274263",
} as const;

export const NAV_LINKS = [
  { href: "#services", label: "Paslaugos" },
  { href: "#portfolio", label: "Darbų pavyzdžiai" },
  { href: "#about", label: "Apie meistrą" },
  { href: "#reviews", label: "Atsiliepimai" },
  { href: "#contacts", label: "Kontaktai" },
] as const;

export const ADVANTAGES = [
  { title: "12 metų patirtis", detail: "Butai, individualūs namai ir komercinės patalpos" },
  { title: "Terminų laikymasis", detail: "Darbų etapų grafiką suderiname prieš pradžią" },
  { title: "Skaidri sąmata", detail: "Aiškios kainos be paslėptų priemokų proceso metu" },
  { title: "Švara ir kruopštumas", detail: "Uždengiame paviršius ir sutvarkome objektą po darbo" },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  priceFrom: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "putty",
    title: "Sienų glaistymas ir lyginimas",
    priceFrom: "nuo 12 €/m²",
    description: "Sienų ir angokraščių paruošimas dažymui arba tapetavimui pagal gulsčiuką su tikslia kampų geometrija.",
  },
  {
    id: "painting",
    title: "Sienų ir lubų dažymas",
    priceFrom: "nuo 8 €/m²",
    description: "Tolygus plaunamų ir matinių dažų dengimas be dryžių, dėmių ir nubėgimų.",
  },
  {
    id: "wallpaper",
    title: "Tapetavimas",
    priceFrom: "nuo 10 €/m²",
    description: "Flizelininiai, viniliniai, tekstiliniai tapetai ir fototapetai su tiksliu rašto bei siūlių sujungimu.",
  },
  {
    id: "decoration",
    title: "Dekoravimo darbai",
    priceFrom: "Kaina sutartinė",
    description: "Dekoratyvinis tinkas, reljefinės faktūros, akcentinės sienos ir individualūs interjero sprendimai.",
  },
  {
    id: "tiling",
    title: "Plytelių klijavimas",
    priceFrom: "nuo 28 €/m²",
    description: "Akmens masės ir keraminės plytelės, kampų pjovimas 45° kampu, epoksidinis arba cementinis glaistas.",
  },
  {
    id: "flooring",
    title: "Laminatas, parketas ir vinilas",
    priceFrom: "nuo 14 €/m²",
    description: "Pagrindo paruošimas, dangos klojimas vientisu kontūru ir kruopštus grindjuosčių montavimas.",
  },
  {
    id: "drywall",
    title: "Gipso kartonas ir lubos",
    priceFrom: "nuo 22 €/m²",
    description: "Pertvaros, dėžutės, nišos paslėptam apšvietimui ir lygios vieno ar dviejų lygių lubos.",
  },
  {
    id: "turnkey",
    title: "Smulkus ir kompleksinis remontas",
    priceFrom: "nuo 140 €/m²",
    description: "Nuo lokalaus kambario atnaujinimo iki pilnos buto ar biuro apdailos iki rakto.",
  },
];

export const WORK_STEPS = [
  {
    step: "01",
    title: "Užklausa ir atvykimas į vietą",
    description: "Aptariame poreikius, apžiūrime objektą, atliekame tikslius matavimus ir patariame dėl medžiagų.",
  },
  {
    step: "02",
    title: "Sąmata ir suderinimas",
    description: "Parengiame detalią sąmatą pagal darbų rūšis ir fiksuojame kiekvieno etapo atlikimo terminus.",
  },
  {
    step: "03",
    title: "Medžiagų pirkimas ir darbai",
    description: "Padedame išsirinkti ir pristatyti patikrintas medžiagas, darbus atliekame kruopščiai ir pagal technologiją.",
  },
  {
    step: "04",
    title: "Objekto pridavimas ir garantija",
    description: "Atliekame galutinį sutvarkymą, rezultatą patikrinate dienos ir vakaro šviesoje. Suteikiame garantiją.",
  },
] as const;

export type PortfolioCategory = "all" | "turnkey" | "tiling" | "walls" | "decor" | "flooring";

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "all">;
  categoryLabel: string;
  area?: string;
  duration?: string;
  image: string;
  video?: string;
  poster?: string;
  task: string;
  done: string;
}

export const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: string }[] = [
  { id: "all", label: "Visi darbai" },
  { id: "turnkey", label: "Kompleksinis remontas" },
  { id: "tiling", label: "Plytelės ir vonia" },
  { id: "walls", label: "Sienos ir dažymas" },
  { id: "decor", label: "Dekoravimas" },
  { id: "flooring", label: "Grindys" },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "decorative-wall",
    title: "Reljefinė dekoratyvinė siena",
    category: "decor",
    categoryLabel: "Dekoravimas",
    image: decorativeWallAsset.url,
    task: "Dekoratyvinio sienos paviršiaus apdaila.",
    done: "Suformuota reljefinė, nelygaus rašto dekoratyvinio tinko faktūra.",
  },
  {
    id: "decorative-plaster-texture",
    title: "Dekoratyvinio tinko faktūra",
    category: "decor",
    categoryLabel: "Dekoravimas",
    image: decorativePlasterPosterAsset.url,
    video: decorativePlasterVideoAsset.url,
    poster: decorativePlasterPosterAsset.url,
    task: "Dekoratyvinės sienos dangos faktūra.",
    done: "Vaizdo įraše parodyta reljefinė dekoratyvinio paviršiaus tekstūra.",
  },
  {
    id: "decor-plaster-led-corner",
    title: "Dekoratyvinė siena su LED apšvietimu kampu",
    category: "decor",
    categoryLabel: "Dekoravimas",
    image: decorPlasterLedCornerAsset.url,
    task: "Akcentinės sienos apdaila su paslėptu LED apšvietimu išilgai kampo.",
    done: "Nelygaus rašto dekoratyvinis tinkas šiltame smėlio atspalvyje, LED juosta pabrėžia faktūros reljefą.",
  },
  {
    id: "decor-plaster-led-panel",
    title: "Dekoratyvinė niša su LED kontūriniu apšvietimu",
    category: "decor",
    categoryLabel: "Dekoravimas",
    image: decorPlasterLedPanelAsset.url,
    task: "Virtuvės sienos nišos apdaila su kontūriniu LED apšvietimu.",
    done: "Dekoratyvinis tinkas nišoje ir aplinkinėse sienose, LED kontūras sukūrė švelnų, tolygų apšvietimą.",
  },
  {
    id: "decor-plaster-texture-close",
    title: "Dekoratyvinio tinko faktūra ant sienos ir lubų",
    category: "decor",
    categoryLabel: "Dekoravimas",
    image: decorPlasterTextureCloseAsset.url,
    task: "Sienos ir lubų plokštumos apdaila vientisa dekoratyvinio tinko faktūra.",
    done: "Reljefinė, nelygaus rašto faktūra išklotas tolygiai per visą kampą ir pereitį ant lubų.",
  },
  {
    id: "studio-vilnius",
    title: "Studijos tipo butas naujos statybos name",
    category: "turnkey",
    categoryLabel: "Kompleksinis remontas",
    area: "54 m²",
    duration: "5 savaitės",
    image: projectLivingImg,
    task: "Paruošti dalinės apdailos butą įsikėlimui šviesiu šiuolaikiniu stiliumi.",
    done: "Sienų lyginimas ir dažymas, gipso kartono lubos, ąžuolinio laminato ir grindjuosčių montavimas.",
  },
  {
    id: "bathroom-tiles",
    title: "Vonios kambarys su didelio formato plytelėmis",
    category: "tiling",
    categoryLabel: "Plytelės ir vonia",
    area: "7,5 m²",
    duration: "12 dienų",
    image: projectBathroomImg,
    task: "Atlikti hidroizoliaciją ir išklijuoti vonią 120×60 cm plytelėmis be plastikinių kampukų.",
    done: "Hidroizoliacija, akmens masės plytelių klijavimas su 45° kampų pjovimu, įrengta dušo zona, epoksidinis glaistymas.",
  },
  {
    id: "hallway-parquet",
    title: "Parketas „eglutė“ ir prieškambario dažymas",
    category: "flooring",
    categoryLabel: "Grindys",
    area: "38 m²",
    duration: "9 dienos",
    image: projectFlooringImg,
    task: "Atnaujinti grindų dangą ir sienas koridoriuje su nematomomis durimis be aukščio skirtumų.",
    done: "Grindų išlyginimas, inžinerinių parketlenčių klijavimas „eglute“, sienų glaistymas ir dažymas plaunamais dažais.",
  },
  {
    id: "living-walls",
    title: "Sienų paruošimas ir dažymas individualiame name",
    category: "walls",
    categoryLabel: "Sienos ir dažymas",
    area: "110 m²",
    duration: "14 dienų",
    image: projectLivingImg,
    task: "Pasiekti idealiai lygias matines sienas esant šoninei dienos šviesai iš panoraminių langų.",
    done: "Armavimas stiklo audiniu, finišinis glaistymas su kontroliniu apšvietimu, dažymas 2 sluoksniais.",
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  workType: string;
  text: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Marina K.",
    location: "Vilnius, Žvėrynas",
    workType: "Kompleksinis 2 kambarių buto remontas",
    text: "Andrejus atliko apdailą nuo nulio. Ypač džiugino tai, kad sąmata darbų eigoje nepakilo, o visi terminai buvo išlaikyti tiksliai. Sienos paruoštos dažymui idealiai lygiai.",
  },
  {
    id: "rev-2",
    author: "Tomas V.",
    location: "Vilnius, Pilaitė",
    workType: "Plytelių klijavimas vonioje ir WC",
    text: "Labai kruopštus darbas su didelio formato plytelėmis ir 45° kampų pjovimais. Objekte visada buvo tvarka, įrankiai sudėti, dulkės išvalomos kiekvieną vakarą.",
  },
  {
    id: "rev-3",
    author: "Jelena ir Dmitrijus",
    location: "Vilniaus rajonas",
    workType: "Glaistymas, dažymas ir vinilo klojimas",
    text: "Padėjo išsirinkti dažus ir paklotą vinilui, iš anksto įspėjo apie išlyginamojo sluoksnio drėgmės niuansus. Rezultatas pranoko lūkesčius — rekomenduojame draugams.",
  },
];

