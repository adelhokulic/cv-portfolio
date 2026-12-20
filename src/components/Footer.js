import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
	const { t } = useLanguage();

	return (
		<footer className="app-footer">
			<Container fluid className="app-footer__inner">
				<span>
					© {new Date().getFullYear()} Adel Hokulic · {t.footer.builtWith}
				</span>
				<div className="app-footer__links">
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
