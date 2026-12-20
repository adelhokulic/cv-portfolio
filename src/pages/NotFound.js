import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";

const NotFound = () => {
	const { t } = useLanguage();

	return (
		<Container as="section" fluid className="page page--center">
			<PageMeta
				title={t.meta.notFound.title}
				description={t.meta.notFound.description}
			/>
			<p className="not-found-code">404</p>
			<h1 className="page-title">{t.notFound.title}</h1>
			<p className="page-intro">{t.notFound.text}</p>
			<Button as={Link} to="/">
				{t.notFound.backHome}
			</Button>
		</Container>
	);
};

export default NotFound;
