import { useState } from "react";
import { RichTextarea, RICH_TEXTAREA_VARIANTS } from "./RichTextarea";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "../rich-text-display";

export function RichTextareaDemo() {
  const [content, setContent] = useState("");

  return (
    <div style={{ maxWidth: 600, margin: 40 }}>
      <RichTextarea
        value={content}
        onChange={setContent}
        placeholder="Type rich text here..."
        maxLength={200}
        variant={RICH_TEXTAREA_VARIANTS.default}
        minHeight={120}
        maxHeight={300}
      />

      <div style={{ marginTop: 16 }}>
        <RichTextDisplay
          html={content}
          variant={RICH_TEXT_DISPLAY_VARIANTS.bordered}
          emptyFallback="No rich text content"
        />
      </div>

      <pre
        style={{
          marginTop: 16,
          whiteSpace: "pre-wrap",
          background: "#f0f0f0",
          padding: 8,
          borderRadius: 6,
        }}
      >
        {content}
      </pre>
    </div>
  );
}
