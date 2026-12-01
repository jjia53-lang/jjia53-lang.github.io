import type { SiteContent } from "@/types/content";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TableauSection } from "@/components/sections/TableauSection";
import { ContactSection } from "@/components/sections/ContactSection";

type HomePageContentProps = {
  content: SiteContent;
};

/**
 * Recruiter skim path: who (face + story) → proof work → viz → timeline → depth → contact.
 * Detail pages (/projects, /experience, /contact) stay as secondary depth.
 */
export function HomePageContent({ content }: HomePageContentProps) {
  return (
    <>
      <HeroSection locale={content.locale} hero={content.hero} profile={content.profile} assets={content.assets} />
      <div className="container-site">
        <AboutSection
          about={content.about}
          profile={content.profile}
          education={content.education}
          assets={content.assets}
        />
      </div>
      <div className="border-y border-border bg-background-muted/60">
        <div className="container-site">
          <FeaturedProjectsSection locale={content.locale} featuredProjects={content.featuredProjects} />
        </div>
      </div>
      <TableauSection tableau={content.tableau} />
      <div className="container-site">
        <ExperienceSection experience={content.experience} />
      </div>
      <SkillsSection locale={content.locale} skills={content.skills} />
      <ContactSection content={content} />
    </>
  );
}
