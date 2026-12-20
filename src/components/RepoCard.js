import Button from "react-bootstrap/Button";
import { useLanguage } from "../context/LanguageContext";

const RepoCard = ({ repo }) => {
	const { t } = useLanguage();

	return (
		<article className="repo-card">
			<h3 className="repo-card__name">{repo.name}</h3>

			<p className="repo-card__description">
				{repo.description ? repo.description : t.github.noDescription}
			</p>

			<div className="repo-card__meta">
				{repo.language && <span>{repo.language}</span>}
				<span>
					{t.github.updated}{" "}
					{new Date(repo.updated_at).toLocaleDateString(t.github.dateLocale)}
				</span>
			</div>

			<div className="repo-card__actions">
				<Button
					href={repo.html_url}
					target="_blank"
					rel="noreferrer"
					size="sm"
					variant="outline-secondary"
				>
					Code
				</Button>
				{repo.homepage && (
					<Button
						href={repo.homepage}
						target="_blank"
						rel="noreferrer"
						size="sm"
						variant="outline-secondary"
					>
						Demo
					</Button>
				)}
			</div>
		</article>
	);
};

export default RepoCard;
