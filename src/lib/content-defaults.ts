import { firms } from "./branches";
import { imageUrl } from "./media";
export const defaultSlides = [
  { eyebrow: "Madhya Pradesh farmers", title: "Built for the fields around us", src: imageUrl("/img/tractor-01.jfif") },
  { eyebrow: "Khandwa district", title: "Reliable power for every season", src: imageUrl("/img/tractor-02.jfif") },
  { eyebrow: "Khargone district", title: "Support that reaches the farm", src: imageUrl("/img/impliment-01.avif") },
];
export const defaultGallery = ["tractor-01.jfif", "impliment-02.avif", "super-seeder.webp", "tractor-02.jfif", "cultivator.jfif", "genuine-john-deere-parts.jpg", "impliment-01.avif", "mechanical-planter.jfif"].map((name) => ({ src: imageUrl(`/img/${name}`), reel: false, link: "https://www.instagram.com/aryanmotors_john_deere/" }));
export const defaultProfile = {
  businessName: "Aryan Motors", ownerName: "Rajendra Yadav", tagline: "Authorised John Deere dealership — Khandwa | Punasa | Harsud | Burhanpur", about: "Tractors, implements, genuine parts, service and finance assistance for farmers across Madhya Pradesh.",
  logo: imageUrl("/img/aryan-logo.png"), photo: "", phone: "+91 88179 69140", email: "adminaryanmotors@gmail.com", whatsapp: "919977768488",
  address: "Khandwa Rd, Sanjay Nagar, Khandwa, Madhya Pradesh 450001", website: "https://aryanmotors.in",
  facebook: "https://www.facebook.com/aryanmotorsjohndeerekhandwa", instagram: "https://www.instagram.com/aryanmotors_john_deere/", youtube: "https://www.youtube.com/results?search_query=Aryan+Motors+John+Deere",
  payments: [{ label: "Aryan Motors (demo — replace with real UPI)", upi: "aryanmotors@upi", qr: "" }],
  videos: [] as { title: string; src: string }[],
};
export const contentDefaults = { branches: { firms }, hero: { slides: defaultSlides }, gallery: { posts: defaultGallery }, profile: defaultProfile };
