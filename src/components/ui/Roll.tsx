/* Texto que rueda hacia arriba al pasar el cursor por el elemento "group". */
export default function Roll({ text }: { text: string }) {
  return (
    <span className="roll">
      <span>{text}</span>
      <span aria-hidden>{text}</span>
    </span>
  );
}
