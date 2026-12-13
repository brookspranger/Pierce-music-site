export function Highlighted({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <pre className="pitch">
      {parts.map((part, index) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <mark className="blank" key={index}>
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </pre>
  );
}
