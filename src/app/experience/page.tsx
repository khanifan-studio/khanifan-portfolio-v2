import Nav from "@/components/site/Nav";
import { workExperiences } from "@/data";
import "./experience.css";

// Months since April 2023, until the month in "to" (included)
const month = (year: number, m: number) => (year - 2023) * 12 + m - 4;
const NOW = month(2027, 1);
const bars = [
    { name: "University", from: month(2023, 9), to: month(2026, 10), study: true },
    { name: "San Kopi", from: month(2023, 4), to: month(2023, 9) },
    { name: "Salam Pacific", from: month(2025, 9), to: month(2025, 12) },
    { name: "Jatiwangi Motor", from: month(2026, 1), to: month(2026, 4) },
    { name: "ZettaPola", from: month(2026, 7), to: NOW },
    { name: "Kulink", from: month(2026, 9), to: NOW },
    { name: "KUPU ID", from: month(2026, 10), to: month(2026, 11) },
    { name: "Neuram.ai", from: month(2026, 11), to: NOW },
];

// The part of every job that a job title doesn't show
const road: Record<string, string> = {
    "san-kopi": "One phone, one tripod and a live chat full of questions. I also edited videos, and made coffee at weddings.",
    "salam-pacific": "An internship while I was still a student. Part of it was cleaning Excel files that many people had filled in their own way.",
    "jatiwangi-motor": "Two interns, and a workshop that wrote everything by hand. We built the app, installed it there, and tested it with the people who had to use it.",
    zettapola: "I built my own platform next to my studies. It is on hold now, and I still learned how to run something from start to end.",
    kulink: "I became CTO before I finished my degree. Most of the AI is still in development, so there is a lot of road left.",
    "kupu-id": "I was already a CTO, and I still took a job drawing boxes around traffic lights, one video frame after another. AI starts with this work.",
    neuram: "I started here one month after I completed my degree. Everything above this line is how I got here.",
};

export default function ExperiencePage() {
    const jobs = [...workExperiences].reverse().sort((a, b) => order(a.slug) - order(b.slug));
    return (
        <>
            <Nav />
            <main>
                <header className="wrap intro">
                    <h1>The road here was not short</h1>
                    <p>
                        A job title only shows where I am now. This page shows how I got here. Almost every job on it happened
                        while I was still a student.
                    </p>
                </header>

                <figure className="wrap months">
                    <ul style={{ "--all": NOW + 1 } as React.CSSProperties}>
                        {bars.map(bar => (
                            <li key={bar.name} data-study={bar.study ? "" : undefined}>
                                <span>{bar.name}</span>
                                <i style={{ gridColumn: `${bar.from + 2} / ${bar.to + 3}` }} />
                            </li>
                        ))}
                    </ul>
                    <div className="years" aria-hidden="true">
                        <span>2023</span>
                        <span>2024</span>
                        <span>2025</span>
                        <span>2026</span>
                    </div>
                    <figcaption>
                        My busiest month was October 2026: Kulink, ZettaPola, KUPU ID and the end of my degree, all at the same
                        time.
                    </figcaption>
                </figure>

                <ol className="wrap jobs">
                    {jobs.map(job => (
                        <li key={job.slug} id={job.slug}>
                            <div>
                                <time>{job.period}</time>
                                <p>{job.location}</p>
                            </div>
                            <div>
                                <h2>{job.company}</h2>
                                <b>{job.role}</b>
                                <p className="road">{road[job.slug]}</p>
                                {job.groups.length > 0 ? (
                                    <details>
                                        <summary>What I did there</summary>
                                        <p>{job.summary}</p>
                                        <ul>
                                            {job.groups
                                                .flatMap(group => group.points)
                                                .map(point => (
                                                    <li key={point}>{point}</li>
                                                ))}
                                        </ul>
                                    </details>
                                ) : (
                                    <p>{job.summary}</p>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </main>
        </>
    );
}

const ORDER = ["san-kopi", "salam-pacific", "jatiwangi-motor", "zettapola", "kulink", "kupu-id", "neuram"];
function order(slug: string) {
    const at = ORDER.indexOf(slug);
    return at < 0 ? ORDER.length : at;
}
