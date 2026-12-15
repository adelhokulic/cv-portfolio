import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
	const { t } = useLanguage();

	return (
		<footer className="app-footer py-4">
			<Container className="d-flex flex-column flex-md-row justify-content-between gap-2">
				<span>
					© {new Date().getFullYear()} Adel Hokulic · {t.footer.builtWith}
				</span>
				<div className="d-flex flex-wrap gap-3">
					<Link to="/impressum">{t.footer.impressum}</Link>
					<Link to="/datenschutz">{t.footer.privacy}</Link>
					<a
						href="https://github.com/adelhokulic"
						target="_blank"
						rel="noreferrer"
					>
						GitHub
					</a>
					<a
						href="https://www.linkedin.com/in/adelhokulic"
						target="_blank"
						rel="noreferrer"
					>
						LinkedIn
					</a>
				</div>
			</Container>
		</footer>
	);
};

export default Footer;
