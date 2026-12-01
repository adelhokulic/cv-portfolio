const SITE_NAME = "Adel Hokulic";

const PageMeta = ({ title, description, isHome = false }) => {
	const fullTitle = isHome ? title : `${title} – ${SITE_NAME}`;

	return (
		<>
			<title>{fullTitle}</title>
			<meta name="description" content={description} />
		</>
	);
};

export default PageMeta;
