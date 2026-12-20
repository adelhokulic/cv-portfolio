import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";
import Roadmap from "../components/Roadmap";

const skillGroups = [
	{
		key: "frontend",
		skills: [
			"TypeScript",
			"JavaScript",
			"React (Hooks, Context, React Router)",
			"Next.js",
			"HTML",
			"CSS",
		],
	},
	{ key: "forms", skills: ["React Hook Form", "Zod"] },
	{ key: "styling", skills: ["Tailwind CSS", "Bootstrap"] },
	{ key: "backend", skills: ["REST APIs", "Firebase", "MySQL", "MongoDB"] },
	{ key: "tools", skills: ["Git & GitHub", "Docker", "Linux", "Vercel"] },
];

const About = () => {
	const { t } = useLanguage();

	return (
		<Container as="section" fluid className="page page--narrow">
			<PageMeta
				title={t.meta.about.title}
				description={t.meta.about.description}
			/>
			<h1 className="page-title">{t.about.title}</h1>

			<div className="about-text">
				<p className="about-text__lead">{t.about.lead}</p>
				<p>{t.about.text1}</p>
				<p>{t.about.text2}</p>
				<div className="button-row">
					<Button as={Link} to="/contact" size="lg">
						{t.about.cta}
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

			<div className="about-grid">
				<section>
					<h2 className="section-title">{t.about.skills}</h2>
					<dl className="skill-list">
						{skillGroups.map((group) => {
							return (
								<div key={group.key}>
									<dt>{t.about.skillGroups[group.key]}</dt>
									<dd>{group.skills.join(", ")}</dd>
								</div>
							);
						})}
					</dl>
				</section>

				<section>
					<h2 className="section-title">{t.about.languagesTitle}</h2>
					<dl className="language-list">
						{t.about.languages.map((item) => {
							return (
								<div key={item.name}>
									<dt>{item.name}</dt>
									<dd>{item.level}</dd>
								</div>
							);
						})}
					</dl>
					<Roadmap />
				</section>
			</div>
		</Container>
	);
};

export default About;
