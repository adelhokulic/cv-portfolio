import { useState } from "react";
import { NavLink } from "react-router-dom";
import BootstrapNavbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Button from "react-bootstrap/Button";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	const navbar__toggle = () => {
		if (isOpen) setIsOpen(false);
		if (!isOpen) setIsOpen(true);
	};
	const { theme, toggleTheme } = useTheme();
	const { language, toggleLanguage, t } = useLanguage();
	return (
		<BootstrapNavbar
			expand="md"
			sticky="top"
			className="app-navbar"
			expanded={isOpen}
			onToggle={() => navbar__toggle()}
		>
			<Container fluid className="app-navbar__inner">
				<BootstrapNavbar.Brand
					as={NavLink}
					to="/"
					onClick={() => setIsOpen(false)}
				>
					AH
				</BootstrapNavbar.Brand>

				<BootstrapNavbar.Toggle
					aria-controls="main-nav"
					aria-label={t.nav.openMenu}
				/>

				<BootstrapNavbar.Collapse id="main-nav">
					<Nav className="ms-auto">
						<Nav.Link
							as={NavLink}
							to="/"
							end
							onClick={() => {
								setIsOpen(false);
							}}
						>
							{t.nav.home}
						</Nav.Link>
						<Nav.Link
							as={NavLink}
							to="/projects"
							onClick={() => {
								setIsOpen(false);
							}}
						>
							{t.nav.projects}
						</Nav.Link>
						<Nav.Link
							as={NavLink}
							to="/about"
							onClick={() => {
								setIsOpen(false);
							}}
						>
							{t.nav.about}
						</Nav.Link>
						<Nav.Link
							as={NavLink}
							to="/contact"
							onClick={() => {
								setIsOpen(false);
							}}
						>
							{t.nav.contact}
						</Nav.Link>
					</Nav>

					<div className="navbar-tools">
						<Button
							variant="outline-secondary"
							className="icon-btn"
							onClick={() => toggleLanguage()}
							aria-label={t.nav.toggleLanguage}
						>
							{language === "de" ? "EN" : "DE"}
						</Button>
						<Button
							variant="outline-secondary"
							className="icon-btn"
							onClick={() => toggleTheme()}
							aria-label={t.nav.toggleTheme}
						>
							{theme === "light" ? (
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
								</svg>
							) : (
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<circle cx="12" cy="12" r="4" />
									<path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
								</svg>
							)}
						</Button>
					</div>
				</BootstrapNavbar.Collapse>
			</Container>
		</BootstrapNavbar>
	);
};

export default Navbar;
