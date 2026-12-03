const TO_EMAIL = "adelhokulic23@gmail.com";

const isValidEmail = (email) => email.includes("@") && email.includes(".");

module.exports = async (req, res) => {
	if (req.method !== "POST") {
		return res.status(405).json({ error: "Method not allowed" });
	}

	const {
		name = "",
		email = "",
		message = "",
		website = "",
		token = "",
	} = req.body || {};

	if (website !== "") {
		return res.status(200).json({ ok: true });
	}

	const cleanName = String(name).trim();
	const cleanEmail = String(email).trim();
	const cleanMessage = String(message).trim();

	if (
		cleanName === "" ||
		cleanName.length > 100 ||
		!isValidEmail(cleanEmail) ||
		cleanEmail.length > 200 ||
		cleanMessage.length < 10 ||
		cleanMessage.length > 5000
	) {
		return res.status(400).json({ error: "Invalid input" });
	}

	try {
		if (!token) {
			return res.status(400).json({ error: "Spam mail is blocked" });
		}
		const verifyResponse = await fetch(
			"https://challenges.cloudflare.com/turnstile/v0/siteverify",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					secret: process.env.TURNSTILE_SECRET_KEY,
					response: token,
				}),
			},
		);

		const responseData = await verifyResponse.json();
		if (responseData.success !== true) {
			return res.status(403).json({ error: "Verification failed" });
		}

		const response = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				from: "Portfolio <kontakt@adelhokulic.de>",
				to: TO_EMAIL,
				reply_to: cleanEmail,
				subject: `Neue Nachricht von ${cleanName} (adelhokulic.de)`,
				text: `Name: ${cleanName}\nE-Mail: ${cleanEmail}\n\n${cleanMessage}`,
			}),
		});

		if (!response.ok) {
			return res.status(502).json({ error: "Email could not be sent" });
		}

		return res.status(200).json({ ok: true });
	} catch (error) {
		return res.status(500).json({ error: "Email could not be sent" });
	}
};
