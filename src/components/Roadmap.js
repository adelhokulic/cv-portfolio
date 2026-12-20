import { useLanguage } from "../context/LanguageContext";
import roadmap from "../data/roadmap.json";

const Roadmap = () => {
	const { t } = useLanguage();

	return (
		<div className="roadmap">
			<h2 className="section-title">{t.roadmap.title}</h2>
			<p className="section-intro">{t.roadmap.intro}</p>

			<ol className="roadmap__list">
				{roadmap.map((step) => {
					return (
						<li
							key={step.name}
							className={`roadmap__step roadmap__step--${step.status}`}
						>
							<span className="roadmap__name">{step.name}</span>
							<span className="roadmap__status">
								{t.roadmap.status[step.status]}
							</span>
						</li>
					);
				})}
			</ol>
		</div>
	);
};

export default Roadmap;
