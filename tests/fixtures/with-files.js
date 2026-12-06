/* every-type.js plus the fields that point at files (photo, logos, images,
   one CV per language). They use https URLs so no file has to exist. */
import everyType from "./every-type.js";

const profile = structuredClone(everyType);
profile.identity.photo = "https://example.com/photo.jpg";
profile.links.cv = { en: "https://example.com/cv-en.pdf", es: "https://example.com/cv-es.pdf" };
profile.sections.find((section) => section.type === "timeline").groups[0].items[0].logo = "https://example.com/logo.svg";
profile.sections.find((section) => section.type === "talks").items[0].image = "https://example.com/talk.jpg";
profile.sections.find((section) => section.type === "projects").items[0].image = "https://example.com/project.png";
profile.sections.find((section) => section.type === "education").items[0].logo = "https://example.com/logo.svg";

export default profile;
