import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { workExperiences } from "@/data";
import "./home.css";

const agents = [
    ["Finder", "Finds a topic and downloads real data"],
    ["Analyst", "Calculates the facts with Python, not AI"],
    ["Writer", "Writes the script, then code checks its numbers"],
    ["Voice", "Records the voices"],
    ["Khanifan", "That's me. I check it before it goes on"],
    ["Render", "Films the video in the 3D office"],
];

const stories = [
    {
        title: "KHANIFAN LAB",
        meta: "Private project, December 2026 to now",
        href: "/projects/khanifan-lab",
        parts: [
            [
                "Why I built it",
                "I kept seeing courses that promise easy money with a laptop and TikTok. I didn't want to buy a promise. I wanted to build the system myself and see if I improve day after day.",
            ],
            [
                "The hardest part",
                "Making it automatic without letting it lie. In a test with 20 wrong sentences, my first check caught 10. It found every invented number, but it missed real numbers used for the wrong country or year. I have added checks for that, and a new test is next.",
            ],
            [
                "The result",
                "Three videos in about two to three hours, and time to plan two weeks ahead. I also found a new hobby.",
            ],
        ],
        link: { href: "https://www.tiktok.com/@khanifannnn", label: "Watch the videos on TikTok" },
    },
    {
        title: "Traffic analysis in Aceh",
        meta: "Capstone with the Department of Transportation of Central Aceh, 2026",
        href: "/projects/smart-traffic-management-system",
        parts: [
            ["The problem", "Takengon and Lake Laut Tawar are tourist areas, and traffic policy there needs evidence."],
            [
                "What I built",
                "A prototype that counts vehicles in video and estimates how dense the traffic is, with YOLOv8 and OpenCV. The numbers go to dashboards backed by PostgreSQL.",
            ],
            ["The result", "The prototype was handed over to the department."],
        ],
    },
    {
        title: "Jatiwangi Motor",
        meta: "IT internship, January to April 2026",
        href: "/experience",
        parts: [
            ["The problem", "The workshop recorded its purchases and sales by hand."],
            [
                "What we built",
                "Another intern and I built an internal web app for purchasing, inventory, finance and the cashier, with Python, Django and React.",
            ],
            [
                "The result",
                "The owner and technicians who did this work before tested it. They can see what to restock and what sells most.",
            ],
        ],
    },
];

export default function Home() {
    return (
        <div className="home">
            <Navbar />
            <main>
                <section className="hero">
                    <h1>I build AI for real work.</h1>
                    <p>
                        I&apos;m Khanifan, an AI engineer in Indonesia. I built a traffic-counting prototype for
                        a transport department in Aceh, and a 3D office where AI agents make my data videos.
                    </p>
                    <div className="actions">
                        <a className="button" href="#work">
                            See my work
                        </a>
                        <a className="text-link" href="mailto:khanifan.mail@gmail.com">
                            Email me
                        </a>
                    </div>
                </section>

                <figure className="lab">
                    <div className="lab-stage">
                        <Image
                            src="/images/khanifan-lab.jpg"
                            alt="A 3D office with six cartoon agents at their desks"
                            fill
                            priority
                            sizes="(max-width: 1120px) 100vw, 1080px"
                        />
                    </div>
                    <ol className="lab-agents">
                        {agents.map(([name, does]) => (
                            <li key={name}>
                                <b>{name}</b>
                                <span>{does}</span>
                            </li>
                        ))}
                    </ol>
                    <figcaption>
                        KHANIFAN LAB, the 3D office I created for my own work. It is private, so this is a picture of it.
                    </figcaption>
                </figure>

                <section id="work">
                    <h2>Three projects, and what I learned</h2>
                    {stories.map(story => (
                        <article className="story" key={story.title}>
                            <header>
                                <h3>{story.title}</h3>
                                <p>{story.meta}</p>
                                <Link className="text-link" href={story.href}>
                                    Read more<span className="sr-only"> about {story.title}</span>
                                </Link>
                                {story.link && (
                                    <a className="text-link" href={story.link.href} target="_blank" rel="noopener noreferrer">
                                        {story.link.label}
                                    </a>
                                )}
                            </header>
                            <dl>
                                {story.parts.map(([name, text]) => (
                                    <div key={name}>
                                        <dt>{name}</dt>
                                        <dd>{text}</dd>
                                    </div>
                                ))}
                            </dl>
                        </article>
                    ))}
                    <Link className="text-link" href="/projects">
                        See all projects
                    </Link>
                </section>

                <section>
                    <h2>Experience</h2>
                    <ul className="jobs">
                        {workExperiences.map(job => (
                            <li key={job.slug}>
                                <b>{job.role}</b>
                                <span>{job.company}</span>
                                <span className="when">{job.period}</span>
                            </li>
                        ))}
                    </ul>
                    <Link className="text-link" href="/experience">
                        See what I did in each role
                    </Link>
                </section>

                <section className="about">
                    <Image src="/images/profile.jpg" alt="Khanifan" width={200} height={240} />
                    <div>
                        <h2>Before AI, I sold coffee</h2>
                        <p>
                            In 2023 I hosted live sales on TikTok for San Kopi, a coffee business in Takengon. With a phone
                            and a tripod, I sold about 2 kg of coffee a day and answered questions from the chat.
                        </p>
                        <p>
                            The same year, I started Information Systems at President University, and later moved into AI. I still care about
                            the same thing: does it work for the person on the other side of the screen?
                        </p>
                        <Link className="text-link" href="/about">
                            More about me
                        </Link>
                    </div>
                </section>

                <section className="contact" id="contact">
                    <h2>Have a problem AI could help with?</h2>
                    <p>Tell me what you do by hand today. Simple words are fine.</p>
                    <div className="actions">
                        <a className="button" href="mailto:khanifan.mail@gmail.com">
                            khanifan.mail@gmail.com
                        </a>
                        <a className="text-link" href="https://github.com/khanifan-studio" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                        <a
                            className="text-link"
                            href="https://www.linkedin.com/in/khanifan-khanifan-5a4b23264/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                        </a>
                    </div>
                </section>
            </main>
        </div>
    );
}
