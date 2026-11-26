// Turns **bold** markers in plain text into <strong>. Keeps content in data files simple.
export default function RichText({ text }) {
  return (
    <>
      {text.split('**').map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-semibold text-navy-900">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}
