import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";

const Privacy = () => {
	const { t } = useLanguage();

	return (
		<Row className="justify-content-center">
			<PageMeta
				title={t.meta.privacy.title}
				description={t.meta.privacy.description}
			/>
			<Col lg={9} xl={8}>
				<h1 className="page-title mb-2">{t.privacy.title}</h1>
				<p className="text-body-secondary mb-5">{t.privacy.updated}</p>

				{t.privacy.sections.map((section) => {
					return (
						<section key={section.heading} className="mb-4">
							<h2 className="h5 fw-bold mb-2">{section.heading}</h2>
							<p className="text-body-secondary mb-0">{section.text}</p>
						</section>
					);
				})}
			</Col>
		</Row>
	);
};

export default Privacy;
