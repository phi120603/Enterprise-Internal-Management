import { Input } from "./Input";

export function InputDemo() {
  return (
    <div
      style={{
        padding: 24,
        display: "grid",
        gap: 16,
        width: 300,
      }}
    >
      <Input placeholder="Default" />
      <Input placeholder="Default" required />
      <Input placeholder="With value" defaultValue="Hello" />
      <Input placeholder="Error state" error />
      <Input placeholder="Disabled" disabled />
      <Input placeholder="Full width false" fullWidth={false} />
      <Input placeholder="With char counter" maxLength={100} />
      <Input
        placeholder="With char counter and value"
        maxLength={50}
        defaultValue="Hello world"
      />
    </div>
  );
}
