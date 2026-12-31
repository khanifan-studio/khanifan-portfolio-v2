import Link from "next/link";

const links = [
    ["/projects", "Projects"],
    ["/experience", "Experience"],
    ["/about", "About"],
];

export default function Nav({ night = false }: { night?: boolean }) {
    return (
        <nav aria-label="Main" className={night ? "nav nav-night" : "nav"}>
            <Link href="/" className="me">
                Khanifan
            </Link>
            <span>
                {links.map(([href, name]) => (
                    <Link key={href} href={href}>
                        {name}
                    </Link>
                ))}
                <a href="mailto:khanifan.mail@gmail.com">Email</a>
            </span>
        </nav>
    );
}
