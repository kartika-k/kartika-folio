import { Header, ContactLinks } from "@/components/portfolio-ui";
import { profile } from "@/data/portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Contact", "Contact " + profile.name, "/contact");

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="content" className="container">
        <h1 className="route-title">Get in touch</h1>
        <p><a href={"mailto:" + profile.email}>{profile.email}</a></p>
        <ContactLinks />
      </main>
    </>
  );
}
