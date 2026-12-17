export default function Entries({ items }) {
  return items.map((x) => (
    <article key={x.title + x.date}>
      <time>{x.date}</time>
      <div>
        <h3>{x.title}</h3>
        <p className="o">{x.place}</p>
        <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
        {x.link && <a href={x.link}>View project</a>}
      </div>
    </article>
  ));
}
