import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
};

export const profile = pgTable("profile", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  headline: text("headline").notNull(),
  introduction: text("introduction").notNull(),
  location: text("location"),
  email: text("email"),
  resumeUrl: text("resume_url"),
  githubUrl: text("github_url"),
  linkedinUrl: text("linkedin_url"),
  ...timestamps,
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  demoUrl: text("demo_url"),
  sourceUrl: text("source_url"),
  imageUrl: text("image_url"),
  featured: boolean("featured").default(false).notNull(),
  published: boolean("published").default(true).notNull(),
  displayOrder: integer("display_order").default(0).notNull(),
  ...timestamps,
}, (table) => [index("projects_published_order_idx").on(table.published, table.displayOrder)]);

export const technologies = pgTable("technologies", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
});

export const projectTechnologies = pgTable("project_technologies", {
  projectId: uuid("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  technologyId: uuid("technology_id").notNull().references(() => technologies.id, { onDelete: "cascade" }),
}, (table) => [index("project_technologies_project_idx").on(table.projectId)]);

export const experience = pgTable("experience", {
  id: uuid("id").defaultRandom().primaryKey(),
  company: text("company").notNull(),
  role: text("role").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  displayOrder: integer("display_order").default(0).notNull(),
  ...timestamps,
}, (table) => [index("experience_display_order_idx").on(table.displayOrder)]);

export const experienceBullets = pgTable("experience_bullets", {
  id: uuid("id").defaultRandom().primaryKey(),
  experienceId: uuid("experience_id").notNull().references(() => experience.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  displayOrder: integer("display_order").default(0).notNull(),
}, (table) => [index("experience_bullets_order_idx").on(table.experienceId, table.displayOrder)]);

export const education = pgTable("education", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  institution: text("institution").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  displayOrder: integer("display_order").default(0).notNull(),
  ...timestamps,
}, (table) => [index("education_display_order_idx").on(table.displayOrder)]);

export const skills = pgTable("skills", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
  category: text("category"),
  iconKey: text("icon_key"),
  displayOrder: integer("display_order").default(0).notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [index("contact_messages_created_at_idx").on(table.createdAt)]);
