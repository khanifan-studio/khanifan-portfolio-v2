import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/site/Nav";
import { projects } from "@/data";
import "./project.css";

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projects.find(item => item.slug === slug);
    if (!project) notFound();

    return (
        <>
            <Nav />
            <main className="wrap project">
                <Link className="link" href="/projects">
                    Back to all projects
                </Link>
                <h1>{project.title}</h1>
                <p className="lead">{project.summary}</p>
                <div className="columns">
                    <dl>
                        <dt>My role</dt>
                        <dd>{project.role}</dd>
                        <dt>With</dt>
                        <dd>{project.organization}</dd>
                        <dt>When</dt>
                        <dd>{project.period}</dd>
                        {project.achievement && (
                            <>
                                <dt>Result</dt>
                                <dd>{project.achievement}</dd>
                            </>
                        )}
                        <dt>Built with</dt>
                        <dd>{project.skills.join(", ")}</dd>
                    </dl>
                    <div>
                        {project.description.split("\n\n").map(part => (
                            <p key={part}>{part}</p>
                        ))}
                        {project.role_detail && <p>{project.role_detail}</p>}
                        {project.features?.map(feature => (
                            <section key={feature.name}>
                                <h2>{feature.name}</h2>
                                <b>{feature.status}</b>
                                <p>{feature.description}</p>
                            </section>
                        ))}
                        <p className="links">
                            {project.live_url && (
                                <a className="link" href={project.live_url} target="_blank" rel="noopener noreferrer">
                                    Visit the site
                                </a>
                            )}
                            {project.github_url && (
                                <a className="link" href={project.github_url} target="_blank" rel="noopener noreferrer">
                                    See the code on GitHub
                                </a>
                            )}
                        </p>
                    </div>
                </div>
            </main>
        </>
    );
}
