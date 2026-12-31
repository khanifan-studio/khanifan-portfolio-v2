export interface Chapter {
    date: string;
    title: string;
    text: string;
    story?: string[];
    href?: string;
    link?: string;
}

// From the first line of code to now, oldest first. The page gets darker and bigger with every chapter.
export const chapters: Chapter[] = [
    {
        date: "4 September 2023",
        title: "My first line of code",
        text: "Two words on a white page, in Web Design class. Sir Ronny taught me how to write them.",
        story: [
            "Before university, I didn't have a clear direction, just a general interest in computers and problem-solving.",
            "Enrolling in Information Systems gave that interest a shape. I started learning how software and data actually work together: databases, basic programming, systems analysis. It didn't take long before I wanted to build things beyond what was being taught in class, so I started picking up side material on my own, mostly Python and the math behind machine learning, without really knowing yet where it would lead.",
        ],
    },
    {
        date: "2024 to 2025",
        title: "Fifteen small steps",
        text: "Python, SQL and machine learning basics, one course after another.",
        story: [
            "Coming out of the first year, I could follow along in class but hadn't built anything real on my own.",
            "I spent 2024 to 2025 deliberately building a foundation before jumping into real projects. On Dicoding, that meant working through Python fundamentals (OOP, unit testing, common libraries) and core SQL. On AWS, it meant going through the machine learning learning plan end to end: framing a problem, understanding the ML process, and getting hands-on with services like Redshift, Glue, Athena, EMR, and OpenSearch for handling data at scale. None of it was glamorous. It was closer to studying the plumbing before trying to build a house, but it meant that when real projects came, I wasn't learning the basics and the problem at the same time.",
        ],
        href: "/certifications",
        link: "See the certificates",
    },
    {
        date: "May 2025",
        title: "My first model",
        text: "It predicted student grades with 90% accuracy. Later I learned the answer was hidden in its input. I kept the project here, because that mistake taught me the most.",
        story: [
            "I had the fundamentals, but no proof I could apply them to an actual problem end to end.",
            "This was my first machine learning project, built to predict student academic performance and recommend tailored learning paths. I handled the full pipeline myself: cleaning the dataset, encoding categorical features with One-Hot Encoding, scaling numeric features with MinMax Scaling, and training a classification model in Scikit-learn. It reported 90% accuracy, but a later review found data leakage: the scores that decide the grade were among the inputs. That lesson mattered more than the number. It was the first time I went from a raw dataset to a working model without a course structure telling me what step came next.",
        ],
        href: "/projects/student-performance-classification",
        link: "Open the project",
    },
    {
        date: "June 2025",
        title: "The first thing a team could use",
        text: "A dashboard for the marketing division of my university, with a different login for every role.",
        story: [
            "Up to this point, everything I'd built was for grading: evaluated once and then forgotten.",
            "I designed an interactive analytics dashboard paired with a predictive funnel model for the university's marketing division, built on Django with a REST API backend. I also added role-based authentication so different staff members only saw the data relevant to them. This was the first project meant to actually be used by a team on an ongoing basis, which changed how carefully I thought about things like edge cases, access control, and what happens when the data isn't clean.",
        ],
        href: "/projects/marketing-dashboard-funnel-prediction",
        link: "Open the project",
    },
    {
        date: "September 2025",
        title: "The first project outside campus",
        text: "During an internship, I built a system that watches where disease cases rise, with new data every 15 minutes.",
        story: [
            "I wanted experience outside campus, working with data that had real consequences attached to it.",
            "I built a system to monitor regions with a high frequency of disease cases. Exploratory data analysis showed that most identified cases were respiratory-related, which shaped a data mining process to trace the contributing factors behind that pattern. I integrated the project with an external API to pull real-time updates every 15 minutes, so the monitoring wasn't based on a static snapshot but something that stayed current. It was my first time working with data where the stakes felt higher than a grade.",
        ],
        href: "/projects/early-warning-medical-project",
        link: "Open the project",
    },
    {
        date: "October 2025",
        title: "The work nobody sees",
        text: "Messy Excel files from ship operations, turned into clean data. It was not exciting, and I respect it now.",
        story: [
            "I assumed most of my work going forward would look like modeling: training something, evaluating it, moving on.",
            "This project was almost entirely data engineering, not modeling. I took raw ship operation data stored in Excel files with multi-row, multi-header layouts, and transformed them into clean, analysis-ready CSV datasets. That meant standardizing column structures, cleaning inconsistent categorical fields, and resolving conflicting date formats across sheets that had clearly been maintained by different people over time. It wasn't exciting work, but it recalibrated how much I respect data preparation. No model is better than the data feeding it.",
        ],
        href: "/projects/ship-operation-systems",
        link: "Open the project",
    },
    {
        date: "January 2026",
        title: "AI for a real place",
        text: "I counted vehicles in video for two tourist areas in Aceh, and handed the prototype to the Department of Transportation.",
        story: [
            "Everything before this had been either academic or internal to one company. I hadn't worked directly with government stakeholders.",
            "The capstone with the Department of Transportation of Central Aceh changed that. I led the development of a real-time traffic analysis prototype for the Takengon and Lake Laut Tawar tourist areas, implementing a YOLOv8 object detection model integrated into an OpenCV video pipeline for vehicle counting and traffic density estimation. The output fed into PostgreSQL-backed dashboards built to support traffic management decisions in those areas, and I handed the prototype over to the department. It was the first project where the audience wasn't a professor or a manager, but people making decisions that affect a whole region.",
        ],
        href: "/projects/smart-traffic-management-system",
        link: "Open the project",
    },
    {
        date: "April 2026",
        title: "An app for a workshop",
        text: "Jatiwangi Motor recorded every sale by hand. Another intern and I built an app for it, and tested it with the owner and the technicians.",
        href: "/experience#jatiwangi-motor",
        link: "See this internship",
    },
    {
        date: "September 2026",
        title: "CTO at Kulink",
        text: "A platform that turns photos from building sites into progress reports. The AI parts are still in development. We were a Top 10 finalist at UD Impact 2026.",
        href: "/projects/kulink",
        link: "Open the project",
    },
    {
        date: "October 2026",
        title: "I completed my degree",
        text: "Every project before this one happened next to my classes.",
        story: [
            "Through most of this, I was still a student first and an engineer second.",
            "I finished my degree with a final GPA of 3.49, but the bigger shift was in priorities, not the number itself. Every project on this timeline happened alongside coursework, not instead of it, which meant a lot of late nights balancing both. Now that the degree is done, I work as an AI programmer, and I start my master's in January 2027. AI engineering is a career I'm building now, not a student project with a deadline.",
        ],
    },
    {
        date: "December 2026",
        title: "KHANIFAN LAB",
        text: "Three years after two words on a white page, I built an office where AI agents make my videos, and code checks if they lie.",
        href: "/projects/khanifan-lab",
        link: "Open the project",
    },
];
