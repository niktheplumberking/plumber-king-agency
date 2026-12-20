/**
 * Hero "stage" photos (Nick, 19 Dec 2026: inner heroes must look serious, his photos always centred).
 * Every file is a real Bangkok or Dubai photo from Nick's Dropbox trip folder, cropped 4:5 with his face on the
 * vertical centre line (found by face detection, checked by eye). `-bg` is the same frame blurred and darkened,
 * used as the hero backdrop. Files: public/stage/<key>-{960,560,bg}.webp.
 */
export type StagePhoto = { key: string; alt: string };

export const stage = {
  founder: { key: "founder", alt: "Nick Sukunda in a pink T-shirt at his desk, Bangkok skyline in the window behind him" },
  about: { key: "about", alt: "Nick Sukunda sitting on a convertible with the Burj Khalifa behind him in Dubai" },
  story: { key: "story", alt: "Nick Sukunda pointing out over the Bangkok skyline" },
  services: { key: "services", alt: "Nick Sukunda at night in Dubai" },
  service: { key: "service", alt: "Nick Sukunda on a Dubai rooftop at night, city lights behind him" },
  process: { key: "process", alt: "Nick's laptop on a marble desk with a project brief open" },
  audit: { key: "audit", alt: "Nick Sukunda in a pink T-shirt on a rooftop at night in Dubai" },
  work: { key: "work", alt: "Nick Sukunda on a Dubai rooftop at night over Sheikh Zayed Road" },
  contact: { key: "contact", alt: "Nick Sukunda at Madinat Jumeirah at night, Burj Al Arab behind him" },
  faq: { key: "faq", alt: "Nick Sukunda at night in Dubai with the Burj Al Arab lit blue behind him" },
  guides: { key: "guides", alt: "Nick Sukunda leaning on a terrace wall at Madinat Jumeirah, Dubai, at night" },
  guide: { key: "guide", alt: "Nick Sukunda in a pink T-shirt on a rooftop at night in Dubai" },
} satisfies Record<string, StagePhoto>;
