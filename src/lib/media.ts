import a0 from "@/assets/aryan-logo.png.asset.json";
import a1 from "@/assets/chiselplough.avif.asset.json";
import a2 from "@/assets/accessories-and-fik.avif.asset.json";
import a3 from "@/assets/engine-parts.avif.asset.json";
import a4 from "@/assets/genuine-john-deere-parts.jpg.asset.json";
import a5 from "@/assets/cultivator.jfif.asset.json";
import a6 from "@/assets/impliment-01.avif.asset.json";
import a7 from "@/assets/impliment-02.avif.asset.json";
import a8 from "@/assets/super-seeder.webp.asset.json";
import a9 from "@/assets/mechanical-planter.jfif.asset.json";
import a10 from "@/assets/parts-genuiness-check.avif.asset.json";
import a11 from "@/assets/ridger.avif.asset.json";
import a12 from "@/assets/tractor-01.jfif.asset.json";
import a13 from "@/assets/tractor-02.jfif.asset.json";
import a14 from "@/assets/parta-01.avif.asset.json";
import a15 from "@/assets/lubricants.avif.asset.json";
import a16 from "@/assets/seed-cum-fertilizer-drill.jfif.asset.json";
import a17 from "@/assets/delux-md-plough.avif.asset.json";
import a18 from "@/assets/filters.avif.asset.json";
const media: Record<string,string> = {
  "/img/aryan-logo.png": a0.url,
  "/img/chiselplough.avif": a1.url,
  "/img/accessories-and-fik.avif": a2.url,
  "/img/engine-parts.avif": a3.url,
  "/img/genuine-john-deere-parts.jpg": a4.url,
  "/img/cultivator.jfif": a5.url,
  "/img/impliment-01.avif": a6.url,
  "/img/impliment-02.avif": a7.url,
  "/img/super-seeder.webp": a8.url,
  "/img/mechanical-planter.jfif": a9.url,
  "/img/parts-genuiness-check.avif": a10.url,
  "/img/ridger.avif": a11.url,
  "/img/tractor-01.jfif": a12.url,
  "/img/tractor-02.jfif": a13.url,
  "/img/parta-01.avif": a14.url,
  "/img/lubricants.avif": a15.url,
  "/img/seed-cum-fertilizer-drill.jfif": a16.url,
  "/img/delux-md-plough.avif": a17.url,
  "/img/filters.avif": a18.url,
};
export const imageUrl = (path: string) => media[path] ?? path;
