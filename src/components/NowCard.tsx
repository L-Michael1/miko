import type { ReactNode } from "react";
import { featuredLogoSize, featuredProject, home, interests } from "~/content";
import Card from "./Card";
import Label from "./Label";
import Status from "./Status";
import RowList from "./RowList";
import Scene from "./Scene";
import styles from "./NowCard.module.css";

const TITLE_ID = "now-title";

export default function NowCard({ action }: { action: ReactNode }) {
  const { now } = home;
  return (
    <Card
      intro
      labelledBy={TITLE_ID}
      media={
        <Scene
          object={{
            src: featuredProject.logoSrc,
            alt: `${featuredProject.title} logo`,
            ...featuredLogoSize,
          }}
          tag={now.tag}
          caption={now.caption}
          note={now.note}
        />
      }
    >
      <Label as="h2" id={TITLE_ID}>
        {now.label}
      </Label>
      <RowList
        className={styles.rows}
        rows={interests.map((interest) => ({
          key: interest.name,
          icon: interest.icon,
          name: interest.name,
          detail: interest.detail,
        }))}
      />
      <Status>{now.status}</Status>
      <div className={styles.action}>{action}</div>
    </Card>
  );
}
