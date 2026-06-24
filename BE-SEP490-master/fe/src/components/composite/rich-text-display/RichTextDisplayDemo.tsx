import { useState } from "react";
import { RichTextarea } from "../rich-textarea/RichTextarea";
import { RichTextDisplay, RICH_TEXT_DISPLAY_VARIANTS } from "./RichTextDisplay";

const INITIAL_CONTENT = `<p><strong>Rich text preview</strong> with <em>semantic tags</em>.</p><ol><li>First ordered item</li><li>Second ordered item<ul><li>Nested bullet</li></ul></li></ol>`;

export function RichTextDisplayDemo() {
  const [content, setContent] = useState(INITIAL_CONTENT);

  return (
    <div style={{ maxWidth: 720, margin: 40, display: "grid", gap: 16 }}>
      <RichTextarea
        value={content}
        onChange={setContent}
        placeholder="Type rich text here..."
        maxLength={500}
        minHeight={120}
        maxHeight={280}
      />

      <RichTextDisplay
        html={content}
        variant={RICH_TEXT_DISPLAY_VARIANTS.bordered}
        emptyFallback="No rich text content"
      />
    </div>
  );
}
