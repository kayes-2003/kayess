import data from '../data/content';
import Entries from '../components/Entries';
import ContactForm from '../components/ContactForm';

export default function Home() {
  const max = Math.max(...data.teams.map((t) => t[1]));
  return (
    <>
      <header>
        <div className="w">
          <nav>
            <a href="#experience">Experience</a>
            <a href="#project">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="h">
            <div>
              <h1>{data.name}</h1>
              <p>{data.intro}</p>
              <a className="b" href="#contact">Contact me</a>
            </div>
            <img src="/photo.jpg" alt={data.name} />
          </div>
        </div>
      </header>
      <main className="w">
        <section>
          <h2>People I’ve led and served</h2>
          <ul className="bars">
            {data.teams.map(([label, n, text]) => (
              <li key={label}><span>{label}</span><i style={{ width: `${(n / max) * 100}%` }} /><b>{text}</b></li>
            ))}
          </ul>
        </section>
        <section><h2>Strengths</h2><p>{data.strengths.join(', ')}</p></section>
        <section id="experience"><h2>Experience</h2><Entries items={data.experience} /></section>
        <section id="project"><h2>Projects</h2><Entries items={data.projects} /></section>
        <section id="education"><h2>Education</h2><Entries items={data.education} /></section>
      </main>
      <footer id="contact">
        <div className="w">
          <h2>Get in touch</h2>
          <p>
            <a href={`mailto:${data.email}`}>{data.email}</a><br />
            {data.phone}<br />
            <a href={`https://${data.linkedin}`}>{data.linkedin}</a><br />
            {data.location}
          </p>
          <ContactForm />
        </div>
      </footer>
    </>
  );
}
