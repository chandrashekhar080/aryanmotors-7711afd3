import { firms } from "./branches";
import { imageUrl } from "./media";
export const defaultSlides = [
  { eyebrow: "Madhya Pradesh farmers", title: "Built for the fields around us", src: imageUrl("/img/tractor-01.jfif") },
  { eyebrow: "Khandwa district", title: "Reliable power for every season", src: imageUrl("/img/tractor-02.jfif") },
  { eyebrow: "Khargone district", title: "Support that reaches the farm", src: imageUrl("/img/impliment-01.avif") },
];
export const defaultGallery = ["tractor-01.jfif", "impliment-02.avif", "super-seeder.webp", "tractor-02.jfif", "cultivator.jfif", "genuine-john-deere-parts.jpg", "impliment-01.avif", "mechanical-planter.jfif"].map((name) => ({ src: imageUrl(`/img/${name}`), reel: false, link: "https://www.instagram.com/aryanmotors_john_deere/" }));
export const contentDefaults = { branches: { firms }, hero: { slides: defaultSlides }, gallery: { posts: defaultGallery } };
