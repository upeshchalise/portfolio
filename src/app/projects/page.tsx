import { getProjects } from "@/lib/portfolio-data";
import { Github, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

const Project = async () => {
  const projectList = await getProjects();
  return (
    <>
      <div className="pl-4 flex flex-col gap-4">
        <div>
          <span className="text-blue-500">const </span>{" "}
          <span className="text-purple-500">Projects</span>{" "}
          <span className="text-muted-foreground">= {`[`} </span>
        </div>
        <div className="flex flex-col gap-5">
          {projectList.map((item) => {
            return (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-lg bg-slate-800 hover:border hover:border-white hover:bg-slate-700 sm:flex-row"
                >
                  <div className="relative h-48 w-full shrink-0 sm:h-64 sm:w-64">
                    <Image
                      src={item.imageUrl ?? "/portfolio.png"}
                      alt={`Screenshot of ${item.name}`}
                      className="rounded-l-lg h-full w-full"
                    //   height={500}
                    //   width={500}
                    fill
                    sizes="(max-width: 640px) 100vw, 256px"
                      style={{
                        objectFit: "cover"
                      }}    
                    />
                  </div>
                  <div className=" flex-1 flex flex-col gap-5 pt-3 pb-2">
                    <div className="text-2xl font-bold">{item.name}</div>
                    <div className="text-muted-foreground">{item.description}</div>
                    <div className="flex gap-2">
                      {item.technology.map((item) => {
                        return (
                          <>
                            <span className="bg-slate-500 px-2 rounded-md" key={item}>{item}</span>
                          </>
                        );
                      })}
                    </div>
                    <div className="flex gap-3">
                      {item.sourceUrl &&<Link href={item.sourceUrl} className="flex gap-2 text-muted-foreground">
                        <Github /> Source
                      </Link>}
                      {item.demoUrl && <Link href={item.demoUrl} className="flex gap-2 text-muted-foreground">
                        <Globe /> Demo
                      </Link>}
                    </div>
                  </div>
                </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Project;
