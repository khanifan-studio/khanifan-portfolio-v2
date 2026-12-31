import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/site/Nav";
import { chapters } from "@/data/journey";
import "./projects.css";

export default function ProjectsPage() {
    return (
        <>
            <Nav />
            <main>
                <header className="wrap intro">
                    <h1>It started with two words</h1>
                    <p>
                        These are my biggest steps, from my first line of code to now. It begins small on purpose. Scroll down
                        and watch it grow.
                    </p>
                </header>
                <ol className="chapters">
                    {chapters.map((chapter, i) => {
                        const first = i === 0;
                        const last = i === chapters.length - 1;
                        return (
                            <li
                                key={chapter.title}
                                className={i > 5 ? "chapter dark" : "chapter"}
                                data-step={i}
                                style={{ "--grow": i / (chapters.length - 1) } as React.CSSProperties}
                            >
                                <div className="wrap">
                                    {first && (
                                        <div className="page" aria-hidden="true">
                                            <span>Hello World</span>
                                        </div>
                                    )}
                                    <time>{chapter.date}</time>
                                    <h2>{chapter.title}</h2>
                                    <p>{chapter.text}</p>
                                    {chapter.story && (
                                        <details>
                                            <summary>Read the story</summary>
                                            {chapter.story.map(part => (
                                                <p key={part}>{part}</p>
                                            ))}
                                        </details>
                                    )}
                                    {chapter.href && (
                                        <Link className="link" href={chapter.href}>
                                            {chapter.link}
                                            <span className="sr-only">: {chapter.title}</span>
                                        </Link>
                                    )}
                                </div>
                                {last && (
                                    <Image
                                        src="/images/khanifan-lab-night.jpg"
                                        alt="My 3D lab at night. Five agents sleep at their desks, and my character works under a lamp."
                                        width={1800}
                                        height={1080}
                                        sizes="(max-width: 1500px) 100vw, 1500px"
                                    />
                                )}
                            </li>
                        );
                    })}
                </ol>
            </main>
        </>
    );
}
