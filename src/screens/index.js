/* Screen registry: section `type` → component.
   To add a section type, write the component, register it here, add the type
   to SECTION_TYPES (src/lib/screens.js) with its rules in src/lib/schema.js,
   and document its fields in content/README.md. */

import Contact from "./Contact.jsx";
import Credentials from "./Credentials.jsx";
import Education from "./Education.jsx";
import Profile from "./Profile.jsx";
import Projects from "./Projects.jsx";
import Publications from "./Publications.jsx";
import Talks from "./Talks.jsx";
import Timeline from "./Timeline.jsx";

export const SCREEN_COMPONENTS = {
  profile: Profile,
  contact: Contact,
  timeline: Timeline,
  talks: Talks,
  projects: Projects,
  education: Education,
  credentials: Credentials,
  publications: Publications,
};
