import { Link, useParams } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import projects from "../data/projects.json";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";

const ProjectDetail = () => {
	const { slug } = useParams();
	const { language, t } = useLanguage();
	const index = projects.findIndex((project) => project.slug === slug);
	const project = projects[index];

	if (!project) {
		return (
			<Container as="section" fluid className="page page--center">
				<PageMeta
					title={t.meta.notFound.title}
					description={t.projectDetail.notFoundText}
				/>
				<p className="not-found-code">404</p>
				<h1 className="page-title">{t.projectDetail.notFoundTitle}</h1>
				<p className="page-intro">{t.projectDetail.notFoundText}</p>
				<Button as={Link} to="/projects">
					{t.projectDetail.backToProjects}
				</Button>
			</Container>
		);
	}

	const previous = projects[index === 0 ? projects.length - 1 : index - 1];
	const next = projects[index === projects.length - 1 ? 0 : index + 1];

	return (
		<article>
			<PageMeta
				title={project.title}
				description={project.description[language]}
			/>
			<header className="detail-band" style={{ "--band-color": project.color }}>
				<div className="detail-band__inner">
					<Link to="/projects" className="detail-band__back">
						{t.projectDetail.back}
					</Link>
					<h1 className="detail-band__title">{project.title}</h1>
					<p className="detail-band__summary">{project.summary[language]}</p>
					<div className="detail-band__actions">
						{project.demo !== "" && (
							<Button
								href={project.demo}
								target="_blank"
								rel="noreferrer"
								variant="band"
								size="lg"
							>
								{t.projectDetail.demo}
							</Button>
						)}
						<Button
							href={project.github}
							target="_blank"
							rel="noreferrer"
							variant="band-outline"
							size="lg"
						>
							{t.projectDetail.code}
						</Button>
					</div>
				</div>
			</header>

			<Container fluid className="page detail">
				<img
					className="detail__image"
					src={project.image}
					alt={project.title}
				/>

				<div className="detail__body">
					<div className="detail__main">
						<h2>{t.projectDetail.about}</h2>
						<p>{project.description[language]}</p>

						<h2>{t.projectDetail.features}</h2>
						<ul>
							{project.highlights[language].map((highlight) => {
								return <li key={highlight}>{highlight}</li>;
							})}
						</ul>

						{project.learned && (
							<>
								<h2>{t.projectDetail.learned}</h2>
								<ul>
									{project.learned[language].map((item) => {
										return <li key={item}>{item}</li>;
									})}
								</ul>
							</>
						)}
					</div>

					<aside className="detail__side">
						<h3>{t.projectDetail.technologies}</h3>
						<ul>
							{project.technologies.map((technology) => {
								return <li key={technology}>{technology}</li>;
							})}
						</ul>
						<h3>{t.projectDetail.links}</h3>
						<ul>
							{project.demo !== "" && (
								<li>
									<a href={project.demo} target="_blank" rel="noreferrer">
										Demo
									</a>
								</li>
							)}
							<li>
								<a href={project.github} target="_blank" rel="noreferrer">
									GitHub
								</a>
							</li>
						</ul>
					</aside>
				</div>

				<nav className="detail__pager">
					<Link to={`/projects/${previous.slug}`}>
						<small>{t.projectDetail.previous}</small>
						{previous.title}
					</Link>
					<Link to={`/projects/${next.slug}`} className="detail__pager-next">
						<small>{t.projectDetail.next}</small>
						{next.title}
					</Link>
				</nav>
			</Container>
		</article>
	);
};

export default ProjectDetail;
