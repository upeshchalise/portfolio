import { JavascriptIcon } from "@/components/icons/javascript-icon";
import { MongodbIcon } from "@/components/icons/mongodb-icon";
import { NextjsIcon } from "@/components/icons/nextjs-icon";
import { NodeIcon } from "@/components/icons/node-icon";
import { PostgresqlIcon } from "@/components/icons/postgresql-icon";
import { ReactIcon } from "@/components/icons/react-icon";
import { TypescriptIcon } from "@/components/icons/typescript-icon";
import { Skill } from "@/components/Skill";
import { getProfile, getSkills } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

const skillIcons: Record<string, React.ComponentType<{ width?: number }>> = {
  javascript: JavascriptIcon, typescript: TypescriptIcon, react: ReactIcon,
  nextjs: NextjsIcon, nodejs: NodeIcon, mongodb: MongodbIcon, postgresql: PostgresqlIcon,
};

export default async function Home() {
  const [skills, profile] = await Promise.all([getSkills(), getProfile()]);


  const codes = [
    {
      tokens: [
        "import { ",
        "Developer",
        " }",
        " from ",
        '"' + (profile?.githubUrl ?? "") + '"',
        ";",
      ],
      classNames: [
        "text-yellow-500",
        "text-purple-500",
        "text-yellow-500",
        "text-yellow-500",
        "text-orange-500",
        "text-muted-foreground",
      ],
    },
    {
      tokens: ["const ", "developer", " = ", "new ", "Developer", "()", ";"],
      classNames: [
        "text-yellow-500",
        "text-purple-500",
        "text-yellow-500",
        "text-red-500",
        "text-yellow-500",
        "text-muted-foreground",
      ],
    },
    {
      tokens: ["developer.", "name", " = ", '"' + (profile?.name ?? "Your Name") + '"', ";"],
      classNames: [
        "text-purple-500",
        "text-blue-500",
        "text-yellow-500",
        "text-orange-500",
        "text-muted-foreground",
      ],
    },
    {
      tokens: ["developer.", "role", " = ", '"' + (profile?.headline ?? "Full-stack Developer") + '"', ";"],
      classNames: [
        "text-purple-500",
        "text-blue-500",
        "text-yellow-500",
        "text-orange-500",
        "text-muted-foreground",
      ],
    },
    {
      tokens: [
        "developer.",
        "skills",
        " = ",
        "[",
        <div
          key="skills"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 my-2 pl-4"
        >
          {skills.map(({ name, iconKey }) => {
            const Icon = skillIcons[iconKey?.toLowerCase() ?? ""];
            return Icon ? <Skill key={name} name={name} icon={Icon} /> : <Skill key={name} name={name} />;
          })}
        </div>,
        "]",
        ";",
      ],
      classNames: [
        "text-purple-500",
        "text-blue-500",
        "text-yellow-500",
        "text-muted-foreground",
      ],
    },
  ]

  return (
    <>
    <div className="pl-4 ">
      {codes.map(({ tokens, classNames }, index) => (
        <div key={index} className="">
          {tokens.map((token, index) => (
            <span key={index} className={classNames[index]}>
              {token}
            </span>
          ))}
        </div>
      ))}
    </div>
    
    </>
  );
}
