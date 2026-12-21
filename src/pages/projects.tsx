import Card from "~/components/Card";
import Headline from "~/components/Headline";
import { icons } from "~/components/icons";
import Label from "~/components/Label";
import MagnetButton from "~/components/MagnetButton";
import PageHead from "~/components/PageHead";
import RowList from "~/components/RowList";
import Scene from "~/components/Scene";
import Status from "~/components/Status";
import {
  featuredLogoSize,
  featuredProject,
  projects,
  projectsPage,
} from "~/content";
import styles from "~/styles/pages/projects.module.css";

export default function Projects() {
  return (
    <>
      <PageHead
        title={projectsPage.title}
        description={projectsPage.description}
      />
      <Label className={styles.kicker} data-intro="fade">
        {projectsPage.label}
      </Label>
      <Headline lines={projectsPage.headline} />

      <div className={styles.main} data-intro="card">
        <Card
          labelledBy="featured-title"
          media={
            <Scene
              object={{
                src: featuredProject.logoSrc,
                alt: `${featuredProject.title} logo`,
                ...featuredLogoSize,
              }}
              tag={projectsPage.featuredTag}
              caption={projectsPage.featuredCaption}
            />
          }
        >
          <h2 id="featured-title" className={styles.title}>
            {featuredProject.title}
          </h2>
          <p className={styles.text}>{featuredProject.description}</p>
          <Status className={styles.status}>
            {projectsPage.featuredStatus}
          </Status>
          <MagnetButton href={featuredProject.href}>
            {projectsPage.featuredAction}
            <icons.arrowUpRight className={styles.arrow} />
          </MagnetButton>
        </Card>

        <section className={styles.more} aria-labelledby="more-title">
          <Label as="h2" id="more-title">
            {projectsPage.moreLabel}
          </Label>
          <RowList
            rows={projects.map((project) => ({
              key: project.slug,
              icon: project.icon,
              name: project.title,
              detail: project.description,
              href: project.href,
            }))}
          />
        </section>
      </div>
    </>
  );
}
