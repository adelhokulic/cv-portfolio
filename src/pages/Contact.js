import { useState } from "react";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import { useLanguage } from "../context/LanguageContext";
import PageMeta from "../components/PageMeta";
import { Turnstile } from "@marsidev/react-turnstile";

const Contact = () => {
	const { t } = useLanguage();
	const [form, setForm] = useState({
		name: "",
		email: "",
		message: "",
		website: "",
	});
	const [isFormSent, setIsFormSent] = useState(false);
	const [isSending, setIsSending] = useState(false);
	const [sendError, setSendError] = useState(false);
	const [nameError, setNameError] = useState("");
	const [emailError, setEmailError] = useState("");
	const [messageError, setMessageError] = useState("");

	const [turnstileToken, setTurnstileToken] = useState("");
	const handleSubmit = async (e) => {
		e.preventDefault();
		let isValid = true;

		if (form.name.trim() === "") {
			setNameError("errorName");
			isValid = false;
		} else setNameError("");
		if (form.email.trim() === "") {
			setEmailError("errorEmailEmpty");
			isValid = false;
		} else if (!form.email.includes("@") || !form.email.includes(".")) {
			setEmailError("errorEmailInvalid");
			isValid = false;
		} else setEmailError("");
		if (form.message.trim().length < 10) {
			setMessageError("errorMessage");
			isValid = false;
		} else setMessageError("");

		if (!isValid) return;

		setIsSending(true);
		setSendError(false);
		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...form, token: turnstileToken }),
			});
			if (!response.ok) throw new Error();
			setIsFormSent(true);
		} catch (error) {
			setSendError(true);
		} finally {
			setIsSending(false);
		}
	};

	return (
		<Container as="section" fluid className="page page--narrow">
			<PageMeta
				title={t.meta.contact.title}
				description={t.meta.contact.description}
			/>
			<div className="contact-grid">
				<div>
					<h1 className="page-title">{t.contact.title}</h1>
					<p className="page-intro">{t.contact.intro}</p>
					<dl className="contact-info">
						<div>
							<dt>{t.contact.emailLabel}</dt>
							<dd>
								<a href="mailto:info@adelhokulic.de">info@adelhokulic.de</a>
							</dd>
						</div>
						<div>
							<dt>GitHub</dt>
							<dd>
								<a
									href="https://github.com/adelhokulic"
									target="_blank"
									rel="noreferrer"
								>
									github.com/adelhokulic
								</a>
							</dd>
						</div>
						<div>
							<dt>LinkedIn</dt>
							<dd>
								<a
									href="https://www.linkedin.com/in/adelhokulic"
									target="_blank"
									rel="noreferrer"
								>
									linkedin.com/in/adelhokulic
								</a>
							</dd>
						</div>
						<div>
							<dt>{t.contact.locationLabel}</dt>
							<dd>{t.contact.location}</dd>
						</div>
						<div>
							<dt>{t.contact.availabilityLabel}</dt>
							<dd>{t.contact.availability}</dd>
						</div>
						<div>
							<dt>{t.cv.title}</dt>
							<dd>
								<a href="/Lebenslauf-Adel-Hokulic.pdf" download>
									{t.cv.download}
								</a>
							</dd>
						</div>
					</dl>
				</div>

				<div>
					<div className="contact-form">
						{isFormSent ? (
							<div className="contact-success">
								<h2 className="section-title">
									{t.contact.thanks}, {form.name}!
								</h2>
								<p>{t.contact.successText}</p>
							</div>
						) : (
							<Form onSubmit={handleSubmit} noValidate>
								<Form.Group className="mb-3" controlId="name">
									<Form.Label>{t.contact.nameLabel}</Form.Label>
									<Form.Control
										type="text"
										name="name"
										placeholder={t.contact.namePlaceholder}
										value={form.name}
										isInvalid={nameError !== ""}
										onChange={(e) => setForm({ ...form, name: e.target.value })}
									/>
									{nameError && (
										<Form.Control.Feedback type="invalid" className="d-block">
											{t.contact[nameError]}
										</Form.Control.Feedback>
									)}
								</Form.Group>

								<Form.Group className="mb-3" controlId="email">
									<Form.Label>{t.contact.emailLabel}</Form.Label>
									<Form.Control
										type="email"
										name="email"
										placeholder={t.contact.emailPlaceholder}
										value={form.email}
										isInvalid={emailError !== ""}
										onChange={(e) =>
											setForm({ ...form, email: e.target.value })
										}
									/>
									{emailError && (
										<Form.Control.Feedback type="invalid" className="d-block">
											{t.contact[emailError]}
										</Form.Control.Feedback>
									)}
								</Form.Group>

								<Form.Group className="mb-4" controlId="message">
									<Form.Label>{t.contact.messageLabel}</Form.Label>
									<Form.Control
										as="textarea"
										rows={6}
										name="message"
										placeholder={t.contact.messagePlaceholder}
										value={form.message}
										isInvalid={messageError !== ""}
										onChange={(e) =>
											setForm({ ...form, message: e.target.value })
										}
									/>
									{messageError && (
										<Form.Control.Feedback type="invalid" className="d-block">
											{t.contact[messageError]}
										</Form.Control.Feedback>
									)}
								</Form.Group>

								<input
									type="text"
									name="website"
									className="honeypot"
									tabIndex={-1}
									autoComplete="off"
									aria-hidden="true"
									value={form.website}
									onChange={(e) =>
										setForm({ ...form, website: e.target.value })
									}
								/>
								<Turnstile
									siteKey={process.env.REACT_APP_TURNSTILE_SITE_KEY}
									onSuccess={(value) => setTurnstileToken(value)}
									onExpire={() => setTurnstileToken("")}
									onError={() => setTurnstileToken("")}
								/>
								{sendError && (
									<Alert variant="danger" className="mb-4">
										{t.contact.sendError}
									</Alert>
								)}

								<div className="d-grid d-md-block">
									<Button
										type="submit"
										size="lg"
										className="px-4"
										disabled={isSending || turnstileToken === ""}
									>
										{isSending ? t.contact.sending : t.contact.submit}
									</Button>
								</div>
							</Form>
						)}
					</div>
				</div>
			</div>
		</Container>
	);
};

export default Contact;
