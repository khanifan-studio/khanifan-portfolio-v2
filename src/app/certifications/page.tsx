import Image from "next/image";
import Nav from "@/components/site/Nav";
import { certifications } from "@/data";
import "./certifications.css";

const steps = [
    {
        title: "2024: the basics",
        text: "I started at zero. Python alone was 35 hours. If you want to try, start here too.",
        list: certifications.filter(item => item.issuer === "Dicoding"),
    },
    {
        title: "2025: machine learning and data",
        text: "Not glamorous. It was like studying the plumbing before building the house.",
        list: certifications.filter(item => item.issuer !== "Dicoding"),
    },
];

export default function CertificationsPage() {
    return (
        <>
            <Nav />
            <main>
                <header className="wrap intro">
                    <h1>It was hard. You can do it too.</h1>
                    <p>
                        I got these {certifications.length} certificates between November 2024 and May 2025. Most of them are
                        short beginner courses, and that is the point. You don&apos;t need to be a genius. You need to open the
                        next lesson.
                    </p>
                </header>
                {steps.map(step => (
                    <section className="wrap step" key={step.title}>
                        <h2>{step.title}</h2>
                        <p>{step.text}</p>
                        <ol>
                            {step.list.map(item => (
                                <li key={item.id}>
                                    <a href={item.credential_url ?? item.image ?? undefined} target="_blank" rel="noopener noreferrer">
                                        {item.image && (
                                            <Image src={item.image} alt="" width={440} height={330} sizes="(max-width: 760px) 90vw, 360px" />
                                        )}
                                        <h3>{item.name}</h3>
                                    </a>
                                    <p>{item.description}</p>
                                    <small>{item.issuer}</small>
                                </li>
                            ))}
                        </ol>
                    </section>
                ))}
                <section className="wrap start">
                    <h2>Not sure where to start?</h2>
                    <p>
                        Write two words: Hello World. Mine was on 4 September 2023. If you get stuck, send me a message, and
                        I&apos;ll help if I can.
                    </p>
                    <a className="link" href="mailto:khanifan.mail@gmail.com">
                        Ask me something
                    </a>
                </section>
            </main>
        </>
    );
}
