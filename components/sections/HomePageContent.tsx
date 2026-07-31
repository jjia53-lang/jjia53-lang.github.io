import type { SiteContent } from "@/types/content";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SnapshotSection } from "@/components/sections/SnapshotSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { ConsultingToolkitSection } from "@/components/sections/ConsultingToolkitSection";
import { ContactSection } from "@/components/sections/ContactSection";

type HomePageContentProps = {
  content: SiteContent;
};

export function HomePageContent({ content }: HomePageContentProps) {
  return (
    <div>
      <HeroSection
        locale={content.locale}
        hero={content.hero}
        assets={content.assets}
      />
      <div className="container-site">
        <AboutSection
          locale={content.locale}
          about={content.about}
          profile={content.profile}
          capabilities={content.capabilities}
          assets={content.assets}
        />
        <SnapshotSection metrics={content.metrics} />
        <EducationSection education={content.education} />
        <ExperienceSection experience={content.experience} variant="homepage" />
        <FeaturedProjectsSection featuredProjects={content.featuredProjects} />
        <ConsultingToolkitSection toolkit={content.consultingToolkit} />
      </div>
      <ContactSection content={content} />
    </div>
  );
}
