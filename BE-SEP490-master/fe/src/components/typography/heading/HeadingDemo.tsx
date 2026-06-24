import { Heading } from "./Heading";
import { TEXT_WEIGHTS } from "../text";

export function HeadingDemo() {
  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {/* Basic Levels */}
      <section>
        <Heading level={1}>Heading 1</Heading>
        <Heading level={2}>Heading 2</Heading>
        <Heading level={3}>Heading 3</Heading>
        <Heading level={4}>Heading 4</Heading>
        <Heading level={5}>Heading 5</Heading>
        <Heading level={6}>Heading 6</Heading>
      </section>

      {/* Weights */}
      <section>
        <Heading level={2} weight={TEXT_WEIGHTS.regular}>
          Regular Weight
        </Heading>
        <Heading level={2} weight={TEXT_WEIGHTS.medium}>
          Medium Weight
        </Heading>
        <Heading level={2} weight={TEXT_WEIGHTS.semibold}>
          Semibold Weight
        </Heading>
        <Heading level={2} weight={TEXT_WEIGHTS.bold}>
          Bold Weight
        </Heading>
      </section>

      {/* Muted */}
      <section>
        <Heading level={3} muted>
          Muted Heading
        </Heading>
      </section>

      {/* Truncate */}
      <section style={{ maxWidth: 200 }}>
        <Heading level={4} truncate>
          This is a very long heading that will truncate in a single line
        </Heading>
      </section>

      {/* Clamp */}
      <section style={{ maxWidth: 300 }}>
        <Heading level={3} clamp={2}>
          This is a longer heading example that demonstrates multi-line
          clamping. It should be limited to two lines and hide the rest of the
          content.
        </Heading>
      </section>
    </div>
  );
}
