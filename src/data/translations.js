const translations = {
	de: {
		nav: {
			home: "Start",
			projects: "Projekte",
			about: "Über mich",
			contact: "Kontakt",
			openMenu: "Menü öffnen",
			toggleTheme: "Theme wechseln",
			toggleLanguage: "Switch to English",
		},
		home: {
			greeting: "Hallo, ich bin",
			role: "Frontend Developer",
			intro:
				"Ursprünglich aus Bosnien und Herzegowina, heute in Berlin zu Hause. Ich baue schnelle, responsive React-Anwendungen mit sauberem State-Management und echten APIs.",
			viewProjects: "Projekte ansehen",
			contactMe: "Kontakt aufnehmen",
			featuredTitle: "Ausgewählte Projekte",
			allProjects: "Alle Projekte →",
			aboutTitle: "Über mich",
			aboutText:
				"Aufgewachsen in Bosnien und Herzegowina, angekommen in Berlin. Ich verbinde gern Design und Logik und lerne jeden Tag dazu, von HTML und CSS bis zu React, Next.js und Firebase.",
			moreAboutMe: "Mehr über mich →",
			status: "Offen für neue Stellen",
			locationTitle: "Standort",
			location: "Berlin, Deutschland",
			origin: "Ursprünglich aus Bosnien und Herzegowina",
			stackTitle: "Mein Stack",
			learningTitle: "Aktuell lerne ich",
			learning: "MongoDB",
			learningText:
				"Nach MySQL arbeite ich mich jetzt in dokumentenbasierte Datenbanken ein. Als Nächstes: Python und Django.",
			projectsCount: "Projekte online",
			reposTitle: "GitHub & LinkedIn",
			reposText: "Der Code zu jedem Projekt und mein berufliches Profil.",
			ctaTitle: "Lass uns sprechen!",
			ctaText:
				"Du suchst einen motivierten Frontend Developer in Berlin oder remote? Ich freue mich auf deine Nachricht.",
		},
		projects: {
			title: "Projekte",
			intro:
				"Eine Auswahl meiner Projekte. Filtere nach Technologie, um zu sehen, wo ich was eingesetzt habe.",
			all: "Alle",
			empty: "Keine Projekte mit dieser Technologie gefunden.",
			details: "Details",
			demo: "Live-Demo",
		},
		projectDetail: {
			back: "← Alle Projekte",
			code: "Code auf GitHub",
			demo: "Live-Demo",
			features: "Funktionen",
			learned: "Was ich gelernt habe",
			notFoundTitle: "Projekt nicht gefunden.",
			notFoundText: "Dieses Projekt existiert nicht oder wurde umbenannt.",
			backToProjects: "Zurück zu den Projekten",
		},
		github: {
			title: "Neu auf GitHub",
			allRepos: "Alle Repositories →",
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
			lead: "Ich komme aus Bosnien und Herzegowina, einem Land, in dem sich Ost und West seit Jahrhunderten begegnen, und lebe heute in Berlin, einer Stadt, die sich ständig neu erfindet. Vielleicht verbinde ich deshalb so gern Dinge: Design und Logik, Idee und Code.",
			text1:
				"Meinen Weg ins Frontend habe ich über das Mentoring-Programm ITMentorstva gefunden, Schritt für Schritt von HTML und CSS bis zu React, Next.js und Firebase. Am Frontend begeistert mich, dass man das Ergebnis sofort sieht: Jede Zeile Code wird zu etwas, das ein Mensch anklicken kann.",
			text2:
				"Jetzt suche ich eine Stelle als Frontend Developer, in einem Team, von dem ich lernen und dem ich etwas zurückgeben kann.",
			cta: "Lass uns reden",
			skills: "Skills",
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
				"Im Frontend bin ich zu Hause. Jetzt baue ich Schritt für Schritt mein Backend-Wissen auf.",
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
			download: "Lebenslauf herunterladen (PDF)",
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
			updated: "Stand: November 2026",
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
					text: "Die Schriftart wird lokal von dieser Website geladen. Es besteht keine Verbindung zu Servern von Google.",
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
			greeting: "Hi, I'm",
			role: "Frontend Developer",
			intro:
				"Originally from Bosnia and Herzegovina, now at home in Berlin. I build fast, responsive React applications with clean state management and real APIs.",
			viewProjects: "View projects",
			contactMe: "Get in touch",
			featuredTitle: "Featured projects",
			allProjects: "All projects →",
			aboutTitle: "About me",
			aboutText:
				"Grew up in Bosnia and Herzegovina, settled in Berlin. I enjoy combining design and logic and learn something new every day, from HTML and CSS to React, Next.js and Firebase.",
			moreAboutMe: "More about me →",
			status: "Open to new roles",
			locationTitle: "Location",
			location: "Berlin, Germany",
			origin: "Originally from Bosnia and Herzegovina",
			stackTitle: "My stack",
			learningTitle: "Currently learning",
			learning: "MongoDB",
			learningText:
				"After MySQL, I'm now getting into document-based databases. Next up: Python and Django.",
			projectsCount: "projects online",
			reposTitle: "GitHub & LinkedIn",
			reposText: "The code of every project and my professional profile.",
			ctaTitle: "Let's talk!",
			ctaText:
				"Looking for a motivated Frontend Developer in Berlin or remote? I'm looking forward to your message.",
		},
		projects: {
			title: "Projects",
			intro:
				"A selection of my projects. Filter by technology to see where I used what.",
			all: "All",
			empty: "No projects found with this technology.",
			details: "Details",
			demo: "Live demo",
		},
		projectDetail: {
			back: "← All projects",
			code: "Code on GitHub",
			demo: "Live demo",
			features: "Features",
			learned: "What I learned",
			notFoundTitle: "Project not found.",
			notFoundText: "This project does not exist or has been renamed.",
			backToProjects: "Back to projects",
		},
		github: {
			title: "Latest on GitHub",
			allRepos: "All repositories →",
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
			lead: "I come from Bosnia and Herzegovina, a country where East and West have met for centuries, and today I live in Berlin, a city that keeps reinventing itself. Maybe that's why I love connecting things: design and logic, idea and code.",
			text1:
				"I found my way into frontend development through the ITMentorstva mentorship program, step by step from HTML and CSS to React, Next.js and Firebase. What I love about frontend is that you see the result right away: every line of code becomes something a person can click.",
			text2:
				"Now I'm looking for a role as a Frontend Developer, in a team I can learn from and give something back to.",
			cta: "Let's talk",
			skills: "Skills",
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
				"Frontend is where I feel at home. Now I'm building up my backend knowledge step by step.",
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
				"Your message has arrived. I'll get back to you as soon as possible.",
		},
		notFound: {
			title: "Page not found.",
			text: "The page you are looking for does not exist or has been moved.",
			backHome: "Back to home",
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
			download: "Download CV (PDF, German)",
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
			updated: "Last updated: November 2026",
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
					text: "The font is loaded locally from this website. There is no connection to Google servers.",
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
