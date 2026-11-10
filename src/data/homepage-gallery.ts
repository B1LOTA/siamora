// Homepage hero slideshow collection. Separate from individual property galleries.
// To add a photo: upload it with lovable-assets into src/assets/hero/, import it, and add an entry.
import img2 from "@/assets/hero/home-2.jpg.asset.json";
import img3 from "@/assets/hero/home-3.jpg.asset.json";
import img10 from "@/assets/hero/home-10.jpg.asset.json";
import img11 from "@/assets/hero/home-11.jpg.asset.json";
import img13 from "@/assets/hero/home-13.jpg.asset.json";
import img14 from "@/assets/hero/home-14.jpg.asset.json";
import img15 from "@/assets/hero/home-15.jpg.asset.json";
import img17 from "@/assets/hero/home-17.jpg.asset.json";
import img19 from "@/assets/hero/home-19.jpg.asset.json";

export type HeroSlide = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** CSS object-position for responsive cropping */
  position?: string;
};

export const homepageGallery: HeroSlide[] = [
  { id: "hillside-condos", src: img17.url, alt: "Modern condominiums nestled in a lush tropical hillside", caption: "Hillside residences" },
  { id: "tropical-resort", src: img3.url, alt: "Thai-style villas surrounded by a tropical garden and pond", caption: "Tropical estates" },
  { id: "bangkok-towers", src: img14.url, alt: "Luxury high-rise towers on the Bangkok skyline", caption: "Bangkok skyline", position: "center 35%" },
  { id: "teak-hall", src: img2.url, alt: "Polished teak hall with traditional Thai columns", caption: "Thai craftsmanship" },
  { id: "coastal-skyline", src: img13.url, alt: "Coastal city high-rises overlooking the sea", caption: "Coastal living" },
  { id: "living-room", src: img10.url, alt: "Bright, airy living room in a modern Thai home", caption: "Serene interiors" },
  { id: "mountain-chalets", src: img15.url, alt: "Wooden chalets on a forested mountainside", caption: "Mountain retreats" },
  { id: "grand-palace", src: img11.url, alt: "Golden spires of a royal Thai temple", caption: "Cultural heart", position: "center 40%" },
  { id: "riverside", src: img19.url, alt: "Traditional riverside pavilions at a floating market", caption: "Riverside charm" },
];

export const HERO_SLIDE_INTERVAL_MS = 5500;
