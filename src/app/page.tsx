import { Hero } from "@/components/sections/Hero";
import { CredBand } from "@/components/sections/CredBand";
import { Work } from "@/components/sections/Work";
import { Practice } from "@/components/sections/Practice";
import { About } from "@/components/sections/About";
import { Writing } from "@/components/sections/Writing";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <CredBand />
      <Work />
      <Practice />
      <About />
      <Writing />
      <Contact />
    </main>
  );
}
