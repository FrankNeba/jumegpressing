export default function PageHero({ title, text }: { title: string; text: string }) {
  return (
    <section className="pagehero">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{text}</p>
      </div>
    </section>
  );
}
