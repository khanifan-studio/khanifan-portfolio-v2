import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/site/Nav";
import { skillGroups } from "@/data";
import "./about.css";

export default function AboutPage() {
    return (
        <>
            <Nav />
            <main>
                <header className="wrap intro">
                    <h1>I didn&apos;t have a plan. I kept going.</h1>
                </header>

                <section className="wrap story">
                    <Image src="/images/profile.jpg" alt="Khanifan" width={440} height={528} priority />
                    <div>
                        <p className="lead">
                            Before university I had no clear direction, just an interest in computers. In 2023 I was selling
                            coffee on TikTok Live. That September, in a Web Design class, I wrote my first Hello World.
                        </p>
                        <p>
                            I learned the basics one course at a time, and built my first machine learning project in May 2025.
                            It had a big mistake in it. I still show it, because it taught me to check my work. Then I built the
                            next one.
                        </p>
                        <p>
                            In October 2026 I completed my degree in Information Systems at President University, with a GPA of
                            3.49. A month later I started as an AI programmer at Neuram.ai. I am also the CTO of Kulink, and in
                            January 2027 I start my master&apos;s.
                        </p>
                        <p>
                            I care about one thing the most: does it work for real people, and not only in a demo? I am still
                            early in this field, and I would rather learn in the open than wait until I feel ready.
                        </p>
                    </div>
                </section>

                <section className="wrap thanks">
                    <h2>I didn&apos;t do it alone</h2>
                    <p>
                        Thank you to Sir Ronny, who taught me my first line of code, and to everyone who believed in this before
                        there was anything to see.
                    </p>
                </section>

                <section className="wrap">
                    <h2>What I work with</h2>
                    <div className="skills">
                        {skillGroups.map(group => (
                            <div key={group.category}>
                                <h3>{group.category}</h3>
                                <p>{group.skills.filter(s => s.level === "Comfortable with").map(s => s.name).join(", ")}</p>
                                <p className="soft">
                                    Still growing in {group.skills.filter(s => s.level !== "Comfortable with").map(s => s.name).join(", ") || "all of these"}
                                </p>
                            </div>
                        ))}
                    </div>
                    <p className="next">
                        <Link className="link" href="/projects">
                            See how far I have come
                        </Link>
                        <Link className="link" href="/certifications">
                            See how I learned
                        </Link>
                    </p>
                </section>
            </main>
        </>
    );
}
