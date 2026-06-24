import { Text, TEXT_SIZES, TEXT_WEIGHTS, TEXT_TONES } from "./Text";

export function TextDemo() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 400 }}>
      {/* Sizes */}
      <div>
        <Text textSize={TEXT_SIZES.xs}>XS Text</Text>
        <Text textSize={TEXT_SIZES.sm}>SM Text</Text>
        <Text textSize={TEXT_SIZES.base}>Base Text</Text>
        <Text textSize={TEXT_SIZES.lg}>LG Text</Text>
        <Text textSize={TEXT_SIZES.xl}>XL Text</Text>
      </div>

      {/* Weights */}
      <div>
        <Text weight={TEXT_WEIGHTS.regular}>Regular</Text>
        <Text weight={TEXT_WEIGHTS.medium}>Medium</Text>
        <Text weight={TEXT_WEIGHTS.semibold}>Semibold</Text>
        <Text weight={TEXT_WEIGHTS.bold}>Bold</Text>
      </div>

      {/* Tones */}
      <div>
        <Text>Primary</Text>
        <Text tone={TEXT_TONES.secondary}>Secondary</Text>
        <Text tone={TEXT_TONES.muted}>Muted</Text>
        <Text tone={TEXT_TONES.success}>Success</Text>
        <Text tone={TEXT_TONES.danger}>Danger</Text>
      </div>

      {/* Truncate */}
      <Text truncate>
        This is a very long single line of text that will truncate. Lorem ipsum
        dolor sit amet consectetur adipisicing elit. Voluptates quibusdam
        consectetur obcaecati. Quaerat perspiciatis voluptas, cumque mollitia
        numquam a tempore facilis, placeat error impedit est iure vero earum
        rerum amet?
      </Text>

      {/* Clamp */}
      <Text as="div" clamp={3}>
        This is a long paragraph meant to demonstrate multi-line clamping. It
        should cut off cleanly after three lines instead of overflowing outside
        the container. Lorem ipsum, dolor sit amet consectetur adipisicing elit.
        Ratione provident a amet, porro nulla ex architecto, est debitis
        repudiandae, nostrum dolor libero incidunt sunt illum excepturi?
        Exercitationem dignissimos accusantium dicta.
      </Text>
    </div>
  );
}
