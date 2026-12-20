import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const ProjectCard = ({ project }) => {
	const { language } = useLanguage();

	return (
		<Link to={`/projects/${project.slug}`} className="project-card">
			<div className="project-card__frame">
				<img
					className="project-card__image"
					src={project.image}
					alt={project.title}
					loading="lazy"
				/>
			</div>
			<div className="project-card__caption">
				<h3 className="project-card__title">{project.title}</h3>
				<span className="project-card__tech">
					{project.technologies.slice(0, 2).join(", ")}
				</span>
			</div>
			<p className="project-card__summary">{project.summary[language]}</p>
		</Link>
	);
};

export default ProjectCard;
