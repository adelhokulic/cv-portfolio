import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";

const Impressum = () => {
	const { t } = useLanguage();

	return (
		<Row className="justify-content-center">
			<PageMeta
				title={t.meta.impressum.title}
				description={t.meta.impressum.description}
			/>
			<Col lg={9} xl={8}>
				<h1 className="page-title mb-5">{t.impressum.title}</h1>

				{t.impressum.sections.map((section) => {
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

export default Impressum;
