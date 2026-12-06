/* The smallest valid profile: one language, required fields only.
   Tests render it to prove that every optional field really is optional. */
export default {
  site: { languages: ["en"] },
  identity: {
    name: { given: "Ada", family: "Example" },
    headline: "Engineer",
    summary: "Builds small, careful things.",
  },
};
