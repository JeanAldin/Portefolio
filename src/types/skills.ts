export type SkillLevel = "maitrise-avancee" | "maitrise" | "pratique" | "notions";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillCategorys {
  id: string;
  label: string;
  indicator: "bar" | "dots";
  items: Skill[];
}