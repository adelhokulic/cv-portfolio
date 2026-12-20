import Container from "react-bootstrap/Container";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";

const Impressum = () => {
	const { t } = useLanguage();

	return (
		<Container as="section" fluid className="page page--narrow">
			<PageMeta
				title={t.meta.impressum.title}
				description={t.meta.impressum.description}
			/>
			<h1 className="page-title">{t.impressum.title}</h1>

			{t.impressum.sections.map((section) => {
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

export default Impressum;
