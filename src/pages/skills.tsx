import Headline from "~/components/Headline";
import Label from "~/components/Label";
import PageHead from "~/components/PageHead";
import SkillDiagram from "~/components/SkillDiagram";
import { skillGroups, skillsPage } from "~/content";
import styles from "~/styles/pages/skills.module.css";

export default function Skills() {
  return (
    <>
      <PageHead title={skillsPage.title} description={skillsPage.description} />
      <Label className={styles.kicker} data-intro="fade">
        {skillsPage.label}
      </Label>
      <Headline lines={skillsPage.headline} />
      <div className={styles.groups} data-intro="card">
        {skillGroups.map((group) => (
          <SkillDiagram
            key={group.id}
            id={group.id}
            title={group.title}
            skills={group.skills}
          />
        ))}
      </div>
    </>
  );
}
