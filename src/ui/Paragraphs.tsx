/** 把一段纯文本按换行拆成段落,长文字按行分段显示,不堆成一整块 */
export function Paragraphs({ text }: { text: string }) {
  const paras = text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (paras.length <= 1) return <>{text}</>;
  return (
    <>
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}
