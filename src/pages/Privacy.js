import Container from "react-bootstrap/Container";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";

const Privacy = () => {
	const { t } = useLanguage();

	return (
		<Container as="section" fluid className="page page--narrow">
			<PageMeta
				title={t.meta.privacy.title}
				description={t.meta.privacy.description}
			/>
			<h1 className="page-title">{t.privacy.title}</h1>
			<p className="page-intro">{t.privacy.updated}</p>

			{t.privacy.sections.map((section) => {
				return (
					<section key={section.heading} className="legal-section">
						<h2 className="legal-heading">{section.heading}</h2>
						<p className="legal-text">{section.text}</p>
					</section>
				);
			})}
		</Container>
	);
};

export default Privacy;
