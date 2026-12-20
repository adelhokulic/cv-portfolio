import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";
import projects from "../data/projects.json";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";

const stack = [
	"TypeScript",
	"JavaScript",
	"React",
	"Next.js",
	"HTML",
	"CSS",
	"React Hook Form",
	"Zod",
	"Tailwind CSS",
	"Bootstrap",
	"REST APIs",
	"Firebase",
	"MySQL",
	"MongoDB",
	"Git & GitHub",
	"Docker",
	"Linux",
	"Vercel",
];

const Home = () => {
	const { language, t } = useLanguage();

	return (
		<>
			<PageMeta
				title={t.meta.home.title}
				description={t.meta.home.description}
				isHome
			/>
			<section className="hero">
				<h1 className="hero__name">Adel Hokulic</h1>
				<div className="hero__bottom">
					<p className="hero__intro">
						{t.home.role} {t.home.intro}
					</p>
					<div className="hero__actions">
						<Button as={Link} to="/contact" size="lg">
							{t.home.contactMe}
						</Button>
						<Button
							href="/Lebenslauf-Adel-Hokulic.pdf"
							download
							size="lg"
							variant="outline-secondary"
						>
							{t.cv.download}
						</Button>
					</div>
				</div>
			</section>

			<section className="stack" aria-label={t.home.stackTitle}>
				<div className="stack__marquee">
					<ul className="stack__list">
						{[...stack, ...stack].map((item, index) => (
							<li key={index} aria-hidden={index >= stack.length}>
								{item}
							</li>
						))}
					</ul>
				</div>
			</section>

			{projects.map((project) => (
				<Link
					key={project.slug}
					to={`/projects/${project.slug}`}
					className="band"
					style={{ "--band-color": project.color }}
				>
					<div className="band__inner">
						<div className="band__text">
							<p className="band__meta">
								{project.technologies.slice(0, 2).join(", ")}
							</p>
							<h2 className="band__title">{project.title}</h2>
							<p className="band__summary">{project.summary[language]}</p>
							<span className="band__link">{t.home.viewProject}</span>
						</div>
						<img
							className="band__image"
							src={project.image}
							alt={project.title}
							loading="lazy"
						/>
					</div>
				</Link>
			))}

			<section className="closing">
				<h2 className="closing__title">{t.home.ctaTitle}</h2>
				<Button as={Link} to="/contact" size="lg">
					{t.home.ctaButton}
				</Button>
			</section>
		</>
	);
};

export default Home;
