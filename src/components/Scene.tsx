import Image from "next/image";
import styles from "./Scene.module.css";

type Props = {
  object: { src: string; alt: string; width: number; height: number };
  /** Red lower-third tag, top left. */
  tag?: string;
  /** Glass caption, bottom left. */
  caption?: string;
  /** Handwritten note, right; the last item is underlined. */
  note?: readonly string[];
};

/** A media slot without footage: a lit 16:9 scene with one glowing object. */
export default function Scene({ object, tag, caption, note }: Props) {
  return (
    <figure className={styles.scene}>
      <div className={`${styles.layer} ${styles.night}`} aria-hidden="true" />
      <div className={`${styles.layer} ${styles.day}`} aria-hidden="true" />
      <div className={styles.object} data-parallax="">
        <Image
          className={styles.objectImage}
          data-intro="settle"
          src={object.src}
          alt={object.alt}
          width={object.width}
          height={object.height}
          sizes="106px"
        />
      </div>
      <div className={styles.lens} aria-hidden="true" />
      {tag && <span className={styles.tag}>{tag}</span>}
      {note && (
        <div className={styles.note} aria-hidden="true">
          {note.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
