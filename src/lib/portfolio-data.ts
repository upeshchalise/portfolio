import { asc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { education, experience, experienceBullets, profile, projectTechnologies, projects, skills, technologies } from "@/db/schema";

export async function getProjects() {
  const db = getDb();
  const rows = await db.select().from(projects).where(eq(projects.published, true)).orderBy(asc(projects.displayOrder));
  return Promise.all(rows.map(async (project) => {
    const tech = await db.select({ name: technologies.name }).from(projectTechnologies)
      .innerJoin(technologies, eq(projectTechnologies.technologyId, technologies.id))
      .where(eq(projectTechnologies.projectId, project.id));
    return { ...project, technology: tech.map((item) => item.name) };
  }));
}

export async function getProfile() {
  const db = getDb();
  const [record] = await db.select().from(profile).limit(1);
  return record;
}

export async function getExperience() {
  const db = getDb();
  const records = await db.select().from(experience).orderBy(asc(experience.displayOrder));
  return Promise.all(records.map(async (item) => {
    const bullets = await db.select({ content: experienceBullets.content }).from(experienceBullets)
      .where(eq(experienceBullets.experienceId, item.id)).orderBy(asc(experienceBullets.displayOrder));
    return { ...item, bullets: bullets.map((bullet) => bullet.content) };
  }));
}

export async function getEducation() {
  const db = getDb();
  return db.select().from(education).orderBy(asc(education.displayOrder));
}

export async function getSkills() {
  const db = getDb();
  return db.select().from(skills).orderBy(asc(skills.displayOrder));
}
