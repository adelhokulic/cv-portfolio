import projects from "../data/projects.json";
import ProjectList from "../components/ProjectList";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import GithubRepos from "../components/GithubRepos";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";

const Projects = () => {
	const { t } = useLanguage();
	const [selectedTechnology, setSelectedTechnology] = useState("all");

	const technologies = ["all"];
	projects.forEach((project) => {
		project.technologies.forEach((technology) => {
			if (!technologies.includes(technology)) {
				technologies.push(technology);
			}
		});
	});
	const filteredProjects =
		selectedTechnology === "all"
			? projects
			: projects.filter((project) =>
					project.technologies.includes(selectedTechnology),
				);

	return (
		<Container as="section" fluid className="page">
			<PageMeta
				title={t.meta.projects.title}
				description={t.meta.projects.description}
			/>
			<header className="page-header">
				<h1 className="page-title">{t.projects.title}</h1>
				<p className="page-intro">{t.projects.intro}</p>
			</header>

			<div className="filters">
				{technologies.map((technology) => {
					return (
						<Button
							key={technology}
							size="sm"
							variant={
								selectedTechnology === technology
									? "primary"
									: "outline-secondary"
							}
							onClick={() => setSelectedTechnology(technology)}
						>
							{technology === "all" ? t.projects.all : technology}
						</Button>
					);
				})}
			</div>

			<ProjectList projects={filteredProjects} />
			<GithubRepos />
		</Container>
	);
};

export default Projects;
