import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://projectcontrolssimplified.com",
    title: "Project Controls Simplified",
    description: "Practical guides, templates, and insights on Project Controls, Primavera P6, Cost Control, and Earned Value Management.",
    author: "Mansoor Mandiveettil",
    profile: "https://www.linkedin.com/in/mansoor-m-437524115/",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Asia/Dubai",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
      url: "",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "linkedin", url: "https://www.linkedin.com/in/mansoor-m-437524115/" },
    { name: "mail",     url: "mailto:YOUR-EMAIL@gmail.com" },
  ],
  shareLinks: [
    { name: "linkedin", url: "https://www.linkedin.com/in/mansoor-m-437524115/" },
    { name: "whatsapp", url: "https://wa.me" },
    { name: "x",        url: "https://x.com" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
