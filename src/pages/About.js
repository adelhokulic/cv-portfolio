import { Link } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";
import Roadmap from "../components/Roadmap";

const skills = [
	"HTML",
	"CSS",
	"Tailwind CSS",
	"Bootstrap",
	"JavaScript",
	"TypeScript",
	"React",
	"React Router",
	"Context API",
	"useReducer",
	"Next.js",
	"React Hook Form",
	"Zod",
	"Firebase",
	"MySQL",
	"REST APIs",
	"Axios",
	"Git & GitHub",
];

const About = () => {
	const { t } = useLanguage();

	return (
		<section>
			<PageMeta
				title={t.meta.about.title}
				description={t.meta.about.description}
			/>
			<h1 className="page-title mb-4">{t.about.title}</h1>

			<Row className="g-4 g-lg-5">
				<Col lg={7}>
					<p className="fs-5 fw-medium text-body-emphasis mb-4">
						{t.about.lead}
					</p>
					<p className="text-body-secondary mb-3">{t.about.text1}</p>
					<p className="text-body-secondary mb-4">{t.about.text2}</p>
					<div className="d-flex flex-wrap gap-2">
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
				</Col>

				<Col lg={5}>
					<div className="bento-card h-auto">
						<p className="bento-label">{t.about.skills}</p>
						<div className="d-flex flex-wrap gap-2">
							{skills.map((skill) => {
								return (
									<span key={skill} className="tech-pill">
										{skill}
									</span>
								);
							})}
						</div>
					</div>

					<div className="bento-card h-auto mt-4">
						<p className="bento-label">{t.about.languagesTitle}</p>
						<ul className="list-unstyled mb-0 d-flex flex-column gap-3">
							{t.about.languages.map((item) => {
								return (
									<li
										key={item.name}
										className="d-flex justify-content-between align-items-center"
									>
										<span className="fw-semibold">{item.name}</span>
										<span className="tech-pill tech-pill--sm">
											{item.level}
										</span>
									</li>
								);
							})}
						</ul>
					</div>
				</Col>
			</Row>

			<Roadmap />
		</section>
	);
};

export default About;
