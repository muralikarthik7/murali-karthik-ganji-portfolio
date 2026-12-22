
import Image from "next/image";

const expertise = [
  {
    title: "Software Engineering",
    skills: [
      "Full-Stack Development",
      "Backend Systems",
      "REST APIs",
      "OOP & Architecture",
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Generative AI & RAG",
      "Predictive Modeling",
      "Deep Learning",
      "Model Evaluation",
    ],
  },
  {
    title: "Computer Vision & Robotics",
    skills: [
      "Visual Perception",
      "Physical-State Verification",
      "Multi-View Imaging",
      "Image Processing",
    ],
  },
  {
    title: "UI/UX & Product Development",
    skills: [
      "Interactive Interfaces",
      "Responsive Web Design",
      "Mobile UI Development",
      "Data Visualization",
    ],
  },
  {
    title: "Data Engineering & Analytics",
    skills: [
      "ETL Pipelines",
      "SQL & Databases",
      "Data Validation",
      "Statistical Analysis",
    ],
  },
  {
    title: "AR/VR & Spatial Computing",
    skills: [
      "Unity",
      "Meta Quest 3",
      "3D Slicer",
      "Interactive 3D Visualization",
    ],
  },
];

const skillGroups = [
  {
    title: "Programming",
    skills:
      "Python · Java · C++ · C · JavaScript · TypeScript · SQL · R · Swift",
  },
  {
    title: "Application Development",
    skills:
      "React · Node.js · Express.js · JavaFX · SwiftUI · HTML · CSS · REST APIs",
  },
  {
    title: "AI, ML & Vision",
    skills:
      "scikit-learn · LightGBM · LSTM · OpenCV · FFmpeg · LLMs · RAG · AI Agents",
  },
  {
    title: "Data & Developer Tools",
    skills:
      "Pandas · NumPy · PostgreSQL · MySQL · MongoDB · AWS · Docker · Git · Linux",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-[var(--border)] pt-10 pb-24 sm:pt-12 sm:pb-32"
    >
      {/* SECTION HEADER */}

      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-[var(--accent)]" />
        <span className="section-label">About</span>
      </div>

      {/* ENGINEERING PROFILE */}

      <div className="mt-7">
        <p className="section-label">Engineering Profile</p>

        <h2 className="mt-8 max-w-6xl text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-[3.15rem] lg:text-4xl">
          Building at the intersection of software, intelligent systems, and design
        </h2>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_1fr_0.65fr] lg:gap-10">
        <div className="space-y-4 text-[0.98rem] leading-7 text-[var(--foreground-muted)]">
          <p>
            I&apos;m a Computer Science graduate from the University of Arizona
            with a minor in Statistics &amp; Data Science. My experience spans
            software engineering, artificial intelligence, machine learning,
            computer vision, data engineering, and interactive application
            development.
          </p>

          <p>
            I enjoy turning complex technical requirements into reliable
            software, useful data products, and intuitive digital experiences —
            from backend systems and machine-learning pipelines to responsive
            web and mobile interfaces.
          </p>
        </div>

        <div className="space-y-4 text-[0.98rem] leading-7 text-[var(--foreground-muted)]">
          <p>
            My research combines AI-driven medical imaging, multi-view visual
            state verification, retinal surgical video analysis, and immersive
            AR/VR visualization. I currently work on comparing manual and
            AI-generated anatomical segmentations in Unity.
          </p>

          <p>
            Beyond research, I&apos;ve built full-stack applications,
            forecasting systems, RAG workflows, ETL pipelines, statistical
            tools, and mobile applications. I&apos;m particularly interested
            in robotics perception, human-computer interaction, product design,
            and intelligent systems.
          </p>
        </div>
        {/* ORIGINAL PORTRAIT */}

        <figure className="mx-auto w-full max-w-[240px] overflow-hidden border border-[var(--border-light)] lg:mx-0 lg:justify-self-end">
          <div className="relative aspect-[4/5] bg-[var(--surface)]">
            <Image
              src="/murali-profile.jpg"
              alt="Murali Karthik Ganji in a casual evening portrait"
              fill
              className="object-cover object-[50%_82%]"
              sizes="(max-width: 1024px) 240px, 20vw"
            />
          </div>
        </figure>
      </div>

      {/* AREAS OF EXPERTISE */}

      <div className="mt-10 grid grid-cols-1 gap-px border-y border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((area, index) => (
          <div
            key={area.title}
            className="bg-[var(--surface)] px-4 py-7 sm:px-6"
          >
            <p className="section-label">
              {String(index + 1).padStart(2, "0")}
            </p>

            <p className="mt-4 text-base font-medium">
              {area.title}
            </p>

            <ul className="mt-3 space-y-1 text-sm leading-6 text-[var(--foreground-muted)]">
              {area.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* TECHNICAL SKILLS */}

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <p className="section-label">{group.title}</p>

            <p className="mt-2 text-sm leading-6 text-[var(--foreground-muted)]">
              {group.skills}
            </p>
          </div>
        ))}
      </div>

      {/* EDUCATION & ACHIEVEMENTS */}

      <section
        id="education"
        className="mt-16 scroll-mt-28 border-t border-[var(--border)] pt-10"
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[var(--accent)]" />

          <span className="section-label">
            Education &amp; Achievements
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">

          {/* LEFT COLUMN — EDUCATION & HONORS */}

          <div>
            <h3 className="text-2xl font-medium tracking-[-0.03em]">
              University of Arizona
            </h3>

            <p className="mt-2 text-sm text-[var(--foreground-subtle)]">
              College of Science · Tucson, Arizona
            </p>

            <p className="mt-4 text-base font-medium">
              Bachelors in Computer Science
            </p>

            <p className="mt-2 text-sm leading-6 text-[var(--foreground-muted)]">
              Minor: Statistics &amp; Data Science
            </p>

            <p className="mt-1 text-sm leading-6 text-[var(--foreground-muted)]">
              December 2026 · GPA 3.20/4.00
            </p>

            {/* GRADUATION PHOTOGRAPH */}

            <figure className="mt-6 overflow-hidden border border-[var(--border-light)]">
              <div className="relative aspect-[3/2] w-full bg-[var(--surface)]">
                <Image
                  src="/murali-profile-2.JPG"
                  alt="Murali Karthik Ganji wearing graduation regalia beside the University of Arizona College of Science sign"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              <figcaption className="border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--foreground-muted)]">
                University of Arizona · Class of 2026
              </figcaption>
            </figure>

            {/* HONORS & AWARDS */}

            <p className="mt-6 section-label">
              Honors &amp; Awards
            </p>

            <ul className="mt-3 space-y-2 text-sm leading-6 text-[var(--foreground-muted)]">
              <li>
                Global Wildcat Scholarship — University of Arizona
              </li>

              <li>
                Dean&apos;s List Full-Time Award — Spring 2024
              </li>

              <li>
                Special Mention Award — Robotics Category,
                TECHNIX, DPS Nacharam
              </li>
            </ul>
          </div>

          {/* RIGHT COLUMN — CERTIFICATIONS & INVOLVEMENT */}

          <div>

            {/* CERTIFICATIONS */}

            <p className="section-label">Certifications</p>

            <ul className="mt-3 space-y-2 text-sm leading-6 text-[var(--foreground-muted)]">
              <li>
                Machine Learning Specialization — Stanford University
                &amp; DeepLearning.AI (2026)
              </li>

              <li>
                AWS Educate — Introduction to Generative AI (2026)
              </li>

              <li>
                Artificial Intelligence Fundamentals — Great Learning (2025)
              </li>

              <li>
                Front-End Development (HTML) — Great Learning (2024)
              </li>
            </ul>

            {/* ACTIVITIES & INVOLVEMENT */}

            <p className="mt-6 section-label">
              Activities &amp; Involvement
            </p>

            <ul className="mt-3 space-y-2 text-sm leading-6 text-[var(--foreground-muted)]">
              <li>
                Google Developer Student Club — University of Arizona
                (Former Participant)
              </li>

              <li>Student Council</li>

              <li>TECHNIX — 2019</li>

              <li>Youth Parliament — 2019</li>

              <li>Infosys Catch Them Young — 2021</li>
            </ul>

            {/* COMMUNITY SERVICE */}

            <p className="mt-6 section-label">
              Community Service &amp; Volunteering
            </p>

            <p className="mt-3 text-sm font-medium">
              Arizona Diaper Bank
            </p>

            <p className="mt-1 text-sm leading-6 text-[var(--foreground-muted)]">
              Community Service Volunteer · Tucson, Arizona · 2026
            </p>

            {/* LANGUAGES */}

            <p className="mt-6 section-label">
              Languages
            </p>

            <p className="mt-3 text-sm leading-6 text-[var(--foreground-muted)]">
              English · Telugu · Hindi · French
            </p>

          </div>
        </div>
      </section>
    </section>
  );
}
