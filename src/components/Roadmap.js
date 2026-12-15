import { useLanguage } from "../context/LanguageContext";
import roadmap from "../data/roadmap.json";

const Roadmap = () => {
	const { t } = useLanguage();

	return (
		<section className="bento-card h-auto mt-5 p-md-5">
			<h2 className="section-title mb-2 text-md-center">{t.roadmap.title}</h2>
			<p className="text-body-secondary mb-4 mb-md-5 text-md-center">
				{t.roadmap.intro}
			</p>

			<ol className="roadmap">
				{roadmap.map((step) => {
					return (
						<li
							key={step.name}
							className={`roadmap__step roadmap__step--${step.status}`}
						>
							<span className="roadmap__dot">
								{step.status === "done" && "✓"}
							</span>
							<div>
								<p className="roadmap__name">{step.name}</p>
								<p className="roadmap__status">
									{t.roadmap.status[step.status]}
								</p>
							</div>
						</li>
					);
				})}
			</ol>
		</section>
	);
};

export default Roadmap;
