import { getEducation, getExperience, getProfile } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic";

const About = async () => {
  const [profile, experienceItems, educationItems] = await Promise.all([
    getProfile(), getExperience(), getEducation(),
  ]);
    return (
        <>
 <div className="max-w-4xl">
      {/* Introduction Section */}
      <div className="space-y-2">
        <span className="text-blue-400">const </span>
        <span className="text-purple-400">introduction </span>
        <span className="text-muted-foreground">= </span>
        <span className="text-orange-400">
          &quot;{profile?.introduction ?? "Add your introduction to the profile table in Neon."}&quot;
        </span>
        <span className="text-muted-foreground">;</span>
      </div>

      {/* Experience Section */}
      <div className="space-y-4">
        <div>
          <span className="text-blue-400">const </span>
          <span className="text-purple-400">experience </span>
          <span className="text-muted-foreground">= [</span>
        </div>

        <div className="grid gap-4 pl-4">
          {experienceItems.map((exp) => (
            <div
              key={exp.id}
              className={cn(
                "rounded-md border border-transparent p-4",
                "bg-[#1E293B] hover:border-white"
              )}
            >
              <h3 className="text-lg font-semibold mb-2">{exp.company}</h3>
              <div className="text-sm text-muted-foreground mb-2">
                {exp.role} | {exp.startDate} - {exp.endDate ?? "Present"}
              </div>
              <ul className="list-disc list-inside space-y-1">
                {exp.bullets.map((item, i) => (
                  <li key={`${exp.id}-${i}`} className="text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-muted-foreground">];</div>
      </div>

      {/* Education Section */}
      <div className="space-y-4">
        <div>
          <span className="text-blue-400">const </span>
          <span className="text-purple-400">education </span>
          <span className="text-muted-foreground">= [</span>
        </div>

        <div className="pl-4 flex flex-col gap-3">
          {educationItems.map((edu) => (
            <div
              key={edu.id}
              className={cn(
                "rounded-md border border-transparent p-4",
                "bg-[#1E293B] hover:border-white"
              )}
            >
              <h3 className="text-lg font-semibold mb-2">{edu.title}</h3>
              <div className="text-sm text-muted-foreground mb-2">
                {edu.institution} | {edu.startDate} - {edu.endDate ?? "Present"}
              </div>
            </div>
          ))}
        </div>

        <div className="text-muted-foreground">];</div>
      </div>
    </div>
  );        </>
    )
}

export default About
