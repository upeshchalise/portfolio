import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { SidebarWorkspace } from "@/components/SidebarWorkspace";
import { Navbar } from "@/components/Navbar";
import { Analytics } from "@vercel/analytics/react"
import { getEducation, getExperience, getProfile, getProjects, getSkills } from "@/lib/portfolio-data";
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const title = profile?.name ?? "Portfolio";
  const description = profile?.introduction ?? profile?.headline ?? "Portfolio";
  return {
    title,
    description,
    keywords: [title, profile?.headline ?? "portfolio"],
    openGraph: { title: `${title}${profile?.headline ? ` - ${profile.headline}` : ""}`, description },
    twitter: { title, description },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [profile, skills, experience, projects, education] = await Promise.all([
    getProfile(), getSkills(), getExperience(), getProjects(), getEducation(),
  ]);
  return (
    <html lang="en">
      <body className="font-mono antialiased bg-[#24262B] min-h-screen overflow-x-hidden">
        <div className="flex min-h-screen flex-col">

        <Header name={profile?.name ?? "Portfolio"} />

        <div className="flex flex-1 flex-col sm:flex-row">
          <SidebarWorkspace
            githubUrl={profile?.githubUrl ?? null}
            linkedinUrl={profile?.linkedinUrl ?? null}
            email={profile?.email ?? null}
            portfolioContext={{
              name: profile?.name ?? "Portfolio",
              headline: profile?.headline ?? "",
              location: profile?.location ?? "",
              skills: skills.map((skill) => skill.name),
              experience: experience.map((item) => ({ company: item.company, role: item.role, startDate: item.startDate, endDate: item.endDate, bullets: item.bullets })),
              projects: projects.map((item) => ({ name: item.name, description: item.description, demoUrl: item.demoUrl })),
              education: education.map((item) => ({ title: item.title, institution: item.institution, startDate: item.startDate, endDate: item.endDate })),
            }}
          />

          <main className="min-w-0 flex-1">
            <div className="flex min-w-0 flex-col gap-4 text-white sm:flex-row md:min-h-full">
              <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#1e1e1e]">
                <Navbar />
                {children}
                <Analytics />
              </div>
            </div>
          </main>
        </div>
        </div>
      </body>
    </html>
  );
}
