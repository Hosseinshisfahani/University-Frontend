export type InstituteCapabilities = {
  slug: string;
  name: string;
  frontend_mode: "standard" | "custom";
  enabled_modules: string[];
};
