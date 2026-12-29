import { Header, BackLink, AppsList, Closing } from "@/components/portfolio-ui";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Apps", "Selected mobile applications.", "/apps");
export default function AppsPage() {
  return (
    <>
      <Header />
      <main id="content" className="container">
        <BackLink />
        <h1 className="route-title">Apps</h1>
        <AppsList all />
        <Closing />
      </main>
    </>
  );
}
