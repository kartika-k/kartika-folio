import { Header, BackLink, ProjectsList, Closing } from "@/components/portfolio-ui";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Projects",
  "Selected software projects.",
  "/projects",
);
export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="content" className="container">
        <BackLink />
        <h1 className="route-title">Projects</h1>
        <ProjectsList all />
        <Closing />
      </main>
    </>
  );
}
