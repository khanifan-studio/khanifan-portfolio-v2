import Image from "next/image";
import Link from "next/link";
import "./home.css";

const work = [
    {
        name: "KHANIFAN LAB",
        href: "/projects/khanifan-lab",
        text: "Agents that turn World Bank data into short videos. Python calculates every fact, and code stops a script when a number is wrong. It is private, but the videos are on TikTok.",
        year: "2026",
    },
    {
        name: "Traffic in Aceh",
        href: "/projects/smart-traffic-management-system",
        text: "A prototype that counts vehicles in video for a tourist area. I handed it over to the Department of Transportation of Central Aceh.",
        year: "2026",
    },
    {
        name: "Jatiwangi Motor",
        href: "/experience",
        text: "A workshop recorded everything by hand. Another intern and I built an app for its purchases, stock, sales and money.",
        year: "2026",
    },
];

export default function Home() {
    return (
        <div className="night">
            <header className="top">
                <nav aria-label="Main">
                    <Link href="/" className="me">
                        Khanifan
                    </Link>
                    <span>
                        <a href="#work">Work</a>
                        <a href="#writing">Writing</a>
                        <Link href="/about">About</Link>
                        <a href="mailto:khanifan.mail@gmail.com">Email</a>
                    </span>
                </nav>
                <div className="say">
                    <h1>I build AI. Then I check if it lies.</h1>
                    <p>
                        I&apos;m an AI programmer in Indonesia. This is my lab at night: the agents are asleep, and I&apos;m
                        still checking their numbers.
                    </p>
                </div>
                <Image
                    src="/images/khanifan-lab-night.jpg"
                    alt="My 3D lab at night. Five agents sleep at their desks, and my character works under a lamp."
                    width={1800}
                    height={1080}
                    priority
                    sizes="(max-width: 1500px) 100vw, 1500px"
                />
            </header>

            <main>
                <section id="work">
                    <h2>Work</h2>
                    <ul className="work">
                        {work.map(item => (
                            <li key={item.name}>
                                <Link href={item.href}>
                                    <h3>{item.name}</h3>
                                    <p>{item.text}</p>
                                    <span>{item.year}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <section id="writing" className="post">
                    <div>
                        <h2>My model had 90% accuracy, and it was wrong</h2>
                        <p>
                            My first model predicted student grades. It looked great, because the answer was hidden in its
                            input. When I took the scores away, it did worse than always guessing the same grade.
                        </p>
                        <p className="soon">First post, coming soon</p>
                    </div>
                    <dl aria-label="Accuracy of the model">
                        <div>
                            <dt>With the scores</dt>
                            <dd style={{ "--v": "90%" } as React.CSSProperties}>90%</dd>
                        </div>
                        <div>
                            <dt>Always guessing C</dt>
                            <dd style={{ "--v": "46%" } as React.CSSProperties}>46%</dd>
                        </div>
                        <div data-hot="">
                            <dt>Without the scores</dt>
                            <dd style={{ "--v": "16%" } as React.CSSProperties}>16%</dd>
                        </div>
                    </dl>
                </section>

                <section className="life">
                    <Image src="/images/profile.jpg" alt="Khanifan" width={220} height={264} />
                    <div>
                        <h2>Before AI, I sold coffee</h2>
                        <p>
                            In 2023 I sold about 2 kg of coffee a day on TikTok Live, with a phone and a tripod. Now I work
                            at Neuram.ai and Kulink, and I start my master&apos;s in January 2027.
                        </p>
                        <Link href="/experience">See my experience</Link>
                    </div>
                </section>
            </main>

            <footer>
                <a href="mailto:khanifan.mail@gmail.com">khanifan.mail@gmail.com</a>
                <span>
                    <a href="https://github.com/khanifan-studio">GitHub</a>
                    <a href="https://www.linkedin.com/in/khanifan-khanifan-5a4b23264/">LinkedIn</a>
                    <a href="https://www.tiktok.com/@khanifannnn">TikTok</a>
                </span>
            </footer>
        </div>
    );
}
