const translations = {
	de: {
		nav: {
			home: "Start",
			projects: "Projekte",
			about: "Über mich",
			contact: "Kontakt",
			openMenu: "Menü öffnen",
			toggleTheme: "Farbschema wechseln",
			toggleLanguage: "Switch to English",
		},
		home: {
			role: "Frontend Developer in Berlin.",
			stackTitle: "Mein Stack",
			intro:
				"Ich baue schnelle, responsive Anwendungen mit React und Next.js, mit sauberem State-Management und echten APIs. Mein letztes Projekt ist BookSwap, eine Plattform zum Büchertauschen mit Firebase, Echtzeit-Chat und eigenen Security Rules.",
			contactMe: "Kontakt",
			viewProject: "Projekt ansehen",
			ctaTitle:
				"Ich suche eine Stelle als Frontend Developer, vor Ort in Berlin oder remote.",
			ctaButton: "Schreib mir",
		},
		projects: {
			title: "Projekte",
			intro:
				"Alle Projekte sind online, der Code liegt auf GitHub. Mit dem Filter siehst du, wo ich welche Technologie eingesetzt habe.",
			all: "Alle",
			empty: "Keine Projekte mit dieser Technologie gefunden.",
		},
		projectDetail: {
			back: "Alle Projekte",
			code: "Code auf GitHub",
			demo: "Live-Demo ansehen",
			about: "Worum es geht",
			features: "Was ich gebaut habe",
			learned: "Was ich dabei gelernt habe",
			technologies: "Technologien",
			links: "Links",
			previous: "Vorheriges Projekt",
			next: "Nächstes Projekt",
			notFoundTitle: "Projekt nicht gefunden.",
			notFoundText: "Dieses Projekt existiert nicht oder wurde umbenannt.",
			backToProjects: "Zurück zu den Projekten",
		},
		github: {
			title: "Neu auf GitHub",
			allRepos: "Alle Repositories",
			intro:
				"Woran ich gerade arbeite, automatisch geladen über die GitHub API.",
			loading: "Repositories werden geladen…",
			error: "GitHub-Repositories konnten nicht geladen werden.",
			noDescription: "Keine Beschreibung vorhanden.",
			updated: "Aktualisiert am",
			dateLocale: "de-DE",
		},
		about: {
			title: "Über mich",
			lead: "Zur Webentwicklung bin ich über das Mentoring-Programm ITMentorstva gekommen. Angefangen habe ich mit HTML und CSS, heute arbeite ich vor allem mit React, Next.js und Firebase.",
			text1:
				"Jedes Projekt auf dieser Seite ist online und hat seinen Code auf GitHub. Bei jedem steht, was ich gebaut und was ich dabei gelernt habe.",
			text2:
				"Jetzt suche ich eine Stelle als Frontend Developer in einem Team, von dem ich lernen und dem ich etwas zurückgeben kann.",
			cta: "Schreib mir",
			skills: "Womit ich arbeite",
			skillGroups: {
				frontend: "Frontend",
				forms: "Formulare & Validierung",
				styling: "Styling",
				backend: "Backend & Datenbanken",
				tools: "Tools & Workflow",
			},
			languagesTitle: "Sprachen",
			languages: [
				{ name: "Bosnisch", level: "Muttersprache" },
				{ name: "Deutsch", level: "B1" },
				{ name: "Englisch", level: "B1" },
			],
		},
		roadmap: {
			title: "Mein Weg ins Backend",
			intro:
				"MySQL und MongoDB habe ich abgeschlossen, jetzt lerne ich Python. Danach kommt Django.",
			status: {
				done: "Abgeschlossen",
				current: "Lerne ich gerade",
				planned: "Geplant",
			},
		},
		contact: {
			title: "Kontakt",
			intro:
				"Du hast eine Stelle, ein Projekt oder einfach eine Frage? Schreib mir, ich antworte so schnell wie möglich.",
			locationLabel: "Standort",
			location: "Berlin, Deutschland",
			availabilityLabel: "Verfügbarkeit",
			availability: "Offen für neue Stellen",
			nameLabel: "Name",
			namePlaceholder: "Max Mustermann",
			emailLabel: "E-Mail",
			emailPlaceholder: "max@beispiel.de",
			messageLabel: "Nachricht",
			messagePlaceholder: "Worum geht es?",
			submit: "Nachricht senden",
			sending: "Wird gesendet…",
			sendError:
				"Die Nachricht konnte nicht gesendet werden. Bitte versuche es später erneut oder schreib mir direkt an info@adelhokulic.de.",
			errorName: "Bitte gib deinen Namen ein.",
			errorEmailEmpty: "Bitte gib deine E-Mail-Adresse ein.",
			errorEmailInvalid: "Bitte gib eine gültige E-Mail-Adresse ein.",
			errorMessage: "Die Nachricht muss mindestens 10 Zeichen lang sein.",
			thanks: "Danke",
			successText:
				"Deine Nachricht ist angekommen. Ich melde mich so bald wie möglich bei dir.",
		},
		notFound: {
			title: "Seite nicht gefunden.",
			text: "Die Seite, die du suchst, existiert nicht oder wurde verschoben.",
			backHome: "Zur Startseite",
		},
		meta: {
			home: {
				title: "Adel Hokulic – Frontend Developer in Berlin",
				description:
					"Frontend Developer in Berlin mit Fokus auf React, TypeScript und Next.js. Projekte mit Live-Demo, Lebenslauf und Kontakt.",
			},
			projects: {
				title: "Projekte",
				description:
					"Meine Projekte mit React, Next.js und TypeScript, mit Live-Demo und Quellcode auf GitHub.",
			},
			about: {
				title: "Über mich",
				description:
					"Wer ich bin, wie ich zum Frontend gekommen bin, meine Skills und Sprachen.",
			},
			contact: {
				title: "Kontakt",
				description:
					"Schreib mir für eine Stelle, ein Projekt oder eine Frage. Lebenslauf als PDF zum Herunterladen.",
			},
			privacy: {
				title: "Datenschutz",
				description: "Datenschutzerklärung für adelhokulic.de.",
			},
			impressum: {
				title: "Impressum",
				description: "Impressum und Kontaktangaben für adelhokulic.de.",
			},
			notFound: {
				title: "Seite nicht gefunden",
				description: "Diese Seite existiert nicht.",
			},
		},
		cv: {
			title: "Lebenslauf",
			download: "Lebenslauf (PDF)",
		},
		footer: {
			builtWith: "Gebaut mit React und React Bootstrap",
			privacy: "Datenschutz",
			impressum: "Impressum",
		},
		impressum: {
			title: "Impressum",
			sections: [
				{
					heading: "Angaben gemäß § 5 DDG",
					text: "Adel Hokulic, Adamstr. 17, 13595 Berlin, Deutschland",
				},
				{
					heading: "Kontakt",
					text: "E-Mail: info@adelhokulic.de",
				},
				{
					heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
					text: "Adel Hokulic, Anschrift wie oben",
				},
			],
		},
		privacy: {
			title: "Datenschutzerklärung",
			updated: "Stand: Dezember 2026",
			sections: [
				{
					heading: "Verantwortlicher",
					text: "Verantwortlich für diese Website ist Adel Hokulic, Adamstr. 17, 13595 Berlin, Deutschland. E-Mail: info@adelhokulic.de",
				},
				{
					heading: "Hosting",
					text: "Diese Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf der Seite verarbeitet Vercel technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit sowie den aufgerufenen Pfad in Server-Logfiles, um die Website auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO).",
				},
				{
					heading: "Lokale Speicherung",
					text: "Die gewählte Sprache und das Farbschema werden ausschließlich im localStorage deines Browsers gespeichert. Es werden keine Cookies, kein Tracking und keine Analyse-Tools verwendet. Du kannst die Daten jederzeit in den Einstellungen deines Browsers löschen.",
				},
				{
					heading: "GitHub API",
					text: "Auf der Projektseite werden meine neuesten Repositories direkt aus der öffentlichen GitHub API geladen. Dabei stellt dein Browser eine Verbindung zu Servern der GitHub Inc. (USA) her, wodurch deine IP-Adresse an GitHub übertragen wird.",
				},
				{
					heading: "Kontaktformular",
					text: "Wenn du das Kontaktformular absendest, werden Name, E-Mail-Adresse und Nachricht über eine Serverfunktion bei Vercel und den E-Mail-Dienst Resend (USA) an mich per E-Mail übermittelt, damit ich dir antworten kann (Art. 6 Abs. 1 lit. b und f DSGVO). Die Daten werden nicht auf dieser Website gespeichert. Die E-Mail lösche ich, sobald die Anfrage erledigt ist.",
				},
				{
					heading: "Cloudflare Turnstile",
					text: "Zum Schutz des Kontaktformulars vor Spam nutze ich Cloudflare Turnstile (Cloudflare Inc., USA). Dabei werden technische Daten wie deine IP-Adresse an Cloudflare übermittelt, um zu prüfen, dass das Formular von einem Menschen gesendet wird (Art. 6 Abs. 1 lit. f DSGVO).",
				},
				{
					heading: "Schriftarten",
					text: "Die Schriftarten werden lokal von dieser Website geladen. Es besteht keine Verbindung zu Servern von Google.",
				},
				{
					heading: "Deine Rechte",
					text: "Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung deiner Daten sowie das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.",
				},
			],
		},
	},

	en: {
		nav: {
			home: "Home",
			projects: "Projects",
			about: "About",
			contact: "Contact",
			openMenu: "Open menu",
			toggleTheme: "Toggle theme",
			toggleLanguage: "Auf Deutsch wechseln",
		},
		home: {
			role: "Frontend Developer in Berlin.",
			stackTitle: "My stack",
			intro:
				"I build fast, responsive React and Next.js applications with clean state management and real APIs. My latest project is BookSwap, a platform for swapping books, with Firebase, real-time chat and my own security rules.",
			contactMe: "Contact",
			viewProject: "View project",
			ctaTitle:
				"I'm looking for a Frontend Developer role, on-site in Berlin or remote.",
			ctaButton: "Write to me",
		},
		projects: {
			title: "Projects",
			intro:
				"All projects are online and their code is on GitHub. Use the filter to see where I used which technology.",
			all: "All",
			empty: "No projects found with this technology.",
		},
		projectDetail: {
			back: "All projects",
			code: "Code on GitHub",
			demo: "View live demo",
			about: "What it is about",
			features: "What I built",
			learned: "What I learned",
			technologies: "Technologies",
			links: "Links",
			previous: "Previous project",
			next: "Next project",
			notFoundTitle: "Project not found.",
			notFoundText: "This project does not exist or has been renamed.",
			backToProjects: "Back to projects",
		},
		github: {
			title: "Latest on GitHub",
			allRepos: "All repositories",
			intro:
				"What I'm working on right now, loaded automatically from the GitHub API.",
			loading: "Loading repositories…",
			error: "GitHub repositories could not be loaded.",
			noDescription: "No description available.",
			updated: "Updated on",
			dateLocale: "en-GB",
		},
		about: {
			title: "About me",
			lead: "I got into web development through the ITMentorstva mentorship program. I started with HTML and CSS; today I mainly work with React, Next.js and Firebase.",
			text1:
				"Every project on this site is online and has its code on GitHub. Each one explains what I built and what I learned along the way.",
			text2:
				"Now I'm looking for a Frontend Developer role in a team I can learn from and give something back to.",
			cta: "Write to me",
			skills: "What I work with",
			skillGroups: {
				frontend: "Frontend",
				forms: "Forms & validation",
				styling: "Styling",
				backend: "Backend & databases",
				tools: "Tools & workflow",
			},
			languagesTitle: "Languages",
			languages: [
				{ name: "Bosnian", level: "Native" },
				{ name: "German", level: "B1" },
				{ name: "English", level: "B1" },
			],
		},
		roadmap: {
			title: "My path into backend",
			intro:
				"I've completed MySQL and MongoDB, and now I'm learning Python. Django comes next.",
			status: {
				done: "Completed",
				current: "Currently learning",
				planned: "Planned",
			},
		},
		contact: {
			title: "Contact",
			intro:
				"Do you have a job opening, a project or just a question? Write to me and I'll get back to you as soon as possible.",
			locationLabel: "Location",
			location: "Berlin, Germany",
			availabilityLabel: "Availability",
			availability: "Open to new roles",
			nameLabel: "Name",
			namePlaceholder: "Jane Doe",
			emailLabel: "Email",
			emailPlaceholder: "jane@example.com",
			messageLabel: "Message",
			messagePlaceholder: "What is it about?",
			submit: "Send message",
			sending: "Sending…",
			sendError:
				"Your message could not be sent. Please try again later or write to me directly at info@adelhokulic.de.",
			errorName: "Please enter your name.",
			errorEmailEmpty: "Please enter your email address.",
			errorEmailInvalid: "Please enter a valid email address.",
			errorMessage: "The message must be at least 10 characters long.",
			thanks: "Thank you",
			successText:
				"Your message has been sent. I'll get back to you as soon as possible.",
		},
		notFound: {
			title: "Page not found.",
			text: "The page you are looking for does not exist or has been moved.",
			backHome: "Back to homepage",
		},
		meta: {
			home: {
				title: "Adel Hokulic – Frontend Developer in Berlin",
				description:
					"Frontend Developer in Berlin focused on React, TypeScript and Next.js. Projects with live demos, CV and contact.",
			},
			projects: {
				title: "Projects",
				description:
					"My projects built with React, Next.js and TypeScript, with live demos and source code on GitHub.",
			},
			about: {
				title: "About me",
				description:
					"Who I am, how I got into frontend development, my skills and languages.",
			},
			contact: {
				title: "Contact",
				description:
					"Write to me about a job, a project or a question. CV available as a PDF download.",
			},
			privacy: {
				title: "Privacy",
				description: "Privacy policy for adelhokulic.de.",
			},
			impressum: {
				title: "Legal Notice",
				description: "Legal notice and contact details for adelhokulic.de.",
			},
			notFound: {
				title: "Page not found",
				description: "This page does not exist.",
			},
		},
		cv: {
			title: "CV",
			download: "CV (PDF, German)",
		},
		footer: {
			builtWith: "Built with React and React Bootstrap",
			privacy: "Privacy",
			impressum: "Legal Notice",
		},
		impressum: {
			title: "Legal Notice",
			sections: [
				{
					heading: "Information according to § 5 DDG",
					text: "Adel Hokulic, Adamstr. 17, 13595 Berlin, Germany",
				},
				{
					heading: "Contact",
					text: "Email: info@adelhokulic.de",
				},
				{
					heading: "Responsible for content according to § 18 (2) MStV",
					text: "Adel Hokulic, address as above",
				},
			],
		},
		privacy: {
			title: "Privacy Policy",
			updated: "Last updated: December 2026",
			sections: [
				{
					heading: "Controller",
					text: "This website is run by Adel Hokulic, Adamstr. 17, 13595 Berlin, Germany. Email: info@adelhokulic.de",
				},
				{
					heading: "Hosting",
					text: "This website is hosted by Vercel Inc. (USA). When you open the site, Vercel processes technically necessary data such as your IP address, date and time and the requested path in server log files to deliver and secure the website (Art. 6(1)(f) GDPR).",
				},
				{
					heading: "Local storage",
					text: "Your chosen language and color theme are stored only in your browser's localStorage. No cookies, tracking or analytics tools are used. You can delete this data at any time in your browser settings.",
				},
				{
					heading: "GitHub API",
					text: "The projects page loads my latest repositories directly from the public GitHub API. Your browser connects to servers of GitHub Inc. (USA), which transfers your IP address to GitHub.",
				},
				{
					heading: "Contact form",
					text: "When you submit the contact form, your name, email address and message are sent to me by email through a serverless function on Vercel and the email service Resend (USA), so that I can reply to you (Art. 6(1)(b) and (f) GDPR). The data is not stored on this website. I delete the email once your request has been handled.",
				},
				{
					heading: "Cloudflare Turnstile",
					text: "To protect the contact form from spam, I use Cloudflare Turnstile (Cloudflare Inc., USA). Technical data such as your IP address is sent to Cloudflare to check that the form is submitted by a human (Art. 6(1)(f) GDPR).",
				},
				{
					heading: "Fonts",
					text: "The fonts are loaded locally from this website. There is no connection to Google servers.",
				},
				{
					heading: "Your rights",
					text: "You have the right to access, correct, delete and restrict the processing of your data, and the right to lodge a complaint with a data protection supervisory authority.",
				},
			],
		},
	},
};

export default translations;
