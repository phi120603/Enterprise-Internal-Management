import { Image, IMAGE_FIT, IMAGE_RADIUS } from "./Image";
import styles from "./ImageDemo.module.css";

export function ImageDemo() {
  return (
    <div className={styles.container}>
      <h2>Image Variants</h2>

      <div className={styles.grid}>
        <div>
          <p>Cover (1:1)</p>
          <Image
            src="https://picsum.photos/400"
            alt="Cover example"
            aspectRatio="1 / 1"
            fit={IMAGE_FIT.cover}
            radius={IMAGE_RADIUS.md}
          />
        </div>

        <div>
          <p>Contain (16:9)</p>
          <Image
            src="https://picsum.photos/600/400"
            alt="Contain example"
            aspectRatio="16 / 9"
            fit={IMAGE_FIT.contain}
            radius={IMAGE_RADIUS.md}
          />
        </div>

        <div>
          <p>Circle Avatar</p>
          <Image
            src="https://picsum.photos/300"
            alt="Avatar"
            aspectRatio="1 / 1"
            radius={IMAGE_RADIUS.full}
          />
        </div>

        <div>
          <p>Eager Loading (Hero)</p>
          <Image
            src="https://picsum.photos/800/400"
            alt="Hero"
            aspectRatio="16 / 9"
            loading="eager"
            radius={IMAGE_RADIUS.lg}
          />
        </div>
      </div>
    </div>
  );
}
