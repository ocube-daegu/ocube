import type { ReactNode } from "react";

export function TextLines({ text }: { text: string }) {
  const lines = text.split("\n");

  return lines.map((line, index) => (
    <span key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 && <br />}
    </span>
  ));
}

export function EmphasizedText({
  text,
  emphasis,
  renderText = (value) => <TextLines text={value} />,
}: {
  text: string;
  emphasis: string;
  renderText?: (text: string) => ReactNode;
}) {
  if (!emphasis) return renderText(text);

  const emphasisIndex = text.indexOf(emphasis);
  if (emphasisIndex < 0) return renderText(text);

  const before = text.slice(0, emphasisIndex);
  const after = text.slice(emphasisIndex + emphasis.length);

  return (
    <>
      {renderText(before)}
      <strong>{emphasis}</strong>
      {renderText(after)}
    </>
  );
}
