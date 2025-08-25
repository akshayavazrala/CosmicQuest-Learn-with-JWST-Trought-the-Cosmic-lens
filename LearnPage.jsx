import React from "react";

const styles = {
	page: {
		minHeight: "100vh",
		background: "linear-gradient(135deg, #0a0f2c 0%, #1b2347 60%, #000 100%)",
		color: "#fff",
		fontFamily: "'Montserrat', 'Segoe UI', Arial, sans-serif",
		padding: "0 20px",
		display: "flex",
		flexDirection: "column",
		alignItems: "center"
	},
	header: {
		fontSize: "2.2rem",
		fontWeight: "900",
		color: "#e3f2fd",
		margin: "2rem 0 1rem 0",
		letterSpacing: "1px",
		textAlign: "center"
	},
	cardRow: {
		display: "flex",
		gap: "2rem",
		flexWrap: "wrap",
		justifyContent: "center",
		margin: "2rem 0"
	},
	card: {
		background: "rgba(20, 30, 60, 0.95)",
		borderRadius: "18px",
		boxShadow: "0 2px 24px #0a0f2c88",
		padding: "1.5rem 1.2rem",
		minWidth: "220px",
		maxWidth: "260px",
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
		border: "2px solid #26335a",
		cursor: "pointer"
	},
	cardHover: {
		transform: "scale(1.06)",
		boxShadow: "0 6px 32px #1565c0cc, 0 0 24px #0d47a1cc",
		borderColor: "#fff"
	},
	cardIcon: {
		width: "70px",
		height: "70px",
		borderRadius: "12px",
		objectFit: "cover",
		marginBottom: "1rem",
		boxShadow: "0 2px 12px #1565c088",
		background: "#fff"
	},
	cardTitle: {
		fontWeight: "700",
		fontSize: "1.15rem",
		marginBottom: "0.5rem",
		textAlign: "center"
	},
	cardDetects: {
		fontSize: "1rem",
		color: "#bbdefb",
		marginBottom: "0.5rem",
		textAlign: "center"
	},
	cardExample: {
		fontSize: "0.95rem",
		color: "#90caf9",
		textAlign: "center",
		marginBottom: "0.5rem"
	},
	section: {
		maxWidth: "900px",
		width: "100%",
		margin: "2rem 0",
		background: "rgba(10, 15, 44, 0.85)",
		borderRadius: "18px",
		boxShadow: "0 2px 24px #0a0f2c88",
		padding: "2rem"
	},
	jwstHighlight: {
		background: "linear-gradient(90deg, #1565c0 0%, #0d47a1 100%)",
		borderRadius: "18px",
		padding: "2rem",
		margin: "2rem 0",
		color: "#fff",
		boxShadow: "0 2px 24px #1565c088",
		display: "flex",
		flexDirection: "column",
		alignItems: "center"
	},
	telescopeImages: {
		display: "flex",
		gap: "2rem",
		justifyContent: "center",
		margin: "2rem 0",
		flexWrap: "wrap"
	},
	telescopeImg: {
		width: "160px",
		height: "120px",
		objectFit: "cover",
		borderRadius: "12px",
		boxShadow: "0 2px 16px #1565c088",
		background: "#fff"
	},
	jwstTitle: {
		fontSize: "1.5rem",
		fontWeight: "700",
		color: "#e3f2fd",
		marginBottom: "1rem",
		textAlign: "center"
	},
	jwstText: {
		fontSize: "1.1rem",
		color: "#bbdefb",
		marginBottom: "1.2rem",
		lineHeight: "1.7",
		textAlign: "center"
	},
	funFact: {
		background: "#26335a",
		color: "#fff",
		borderRadius: "10px",
		padding: "1rem",
		margin: "1.5rem 0",
		fontWeight: "600",
		fontSize: "1.1rem",
		display: "flex",
		alignItems: "center",
		gap: "0.7rem",
		justifyContent: "center"
	},
	cta: {
		marginTop: "2.5rem",
		textAlign: "center",
		fontWeight: "700",
		fontSize: "1.2rem",
		color: "#e3f2fd"
	},
	playBtn: {
		marginTop: "1.2rem",
		background: "linear-gradient(90deg, #1565c0 0%, #0d47a1 100%)",
		color: "#fff",
		border: "none",
		borderRadius: "18px",
		padding: "1rem 2.5rem",
		fontSize: "1.15rem",
		fontWeight: "700",
		letterSpacing: "1px",
		boxShadow: "0 2px 16px #1565c088",
		cursor: "pointer",
		transition: "transform 0.2s, box-shadow 0.2s, background 0.2s"
	},
	playBtnHover: {
		transform: "scale(1.08)",
		boxShadow: "0 6px 32px #1565c0cc, 0 0 24px #0d47a1cc",
		background: "linear-gradient(90deg, #0d47a1 0%, #1565c0 100%)"
	}
};

const telescopeTypes = [
	{
		type: "Optical Telescope",
		detects: "Visible light (what our eyes see)",
		example: "Hubble Space Telescope",
		icon: "https://upload.wikimedia.org/wikipedia/commons/3/3f/HST-SM4.jpeg",
		color: "#2196f3"
	},
	{
		type: "Radio Telescope",
		detects: "Radio waves from space",
		example: "Arecibo, FAST",
		icon: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Arecibo_Radio_Telescope.jpg",
		color: "#00bcd4"
	},
	{
		type: "Infrared Telescope",
		detects: "Heat/infrared radiation",
		example: "Spitzer, JWST",
		icon: "https://upload.wikimedia.org/wikipedia/commons/4/4e/JWST_spacecraft_model.png",
		color: "#ff9800"
	},
	{
		type: "X-ray Telescope",
		detects: "High-energy cosmic X-rays",
		example: "Chandra X-ray Observatory",
		icon: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Chandra_X-ray_Observatory.jpg",
		color: "#9c27b0"
	},
	{
		type: "Gamma-ray Telescope",
		detects: "Gamma rays from black holes, neutron stars",
		example: "Fermi Gamma-ray Space Telescope",
		icon: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Fermi_Gamma-ray_Space_Telescope.jpg",
		color: "#f44336"
	}
];

const jwstImg = "https://upload.wikimedia.org/wikipedia/commons/4/4e/JWST_spacecraft_model.png";
const hubbleImg = "https://upload.wikimedia.org/wikipedia/commons/3/3f/HST-SM4.jpeg";
const spitzerImg = "https://upload.wikimedia.org/wikipedia/commons/6/6e/Spitzer_Space_Telescope.jpg";
const chandraImg = "https://upload.wikimedia.org/wikipedia/commons/2/2e/Chandra_X-ray_Observatory.jpg";

function LearnPage() {
	const [hoveredCard, setHoveredCard] = React.useState(-1);
	const [playHover, setPlayHover] = React.useState(false);
	return (
		<div style={styles.page}>
			<div style={styles.header}>What is a Telescope?</div>
			<div style={styles.cardRow}>
				<div
					style={{
						...styles.card,
						...(hoveredCard === 0 ? styles.cardHover : {}),
					}}
					onMouseEnter={() => setHoveredCard(0)}
					onMouseLeave={() => setHoveredCard(-1)}
				>
					<div style={styles.cardTitle}>A telescope collects light from space and magnifies distant objects.</div>
					<div style={styles.cardDetects}>Lets us study planets, stars, galaxies, and beyond.</div>
					<div style={styles.cardExample}><strong>Purpose:</strong> Explore the universe, detect invisible phenomena, and understand cosmic origins.</div>
					<img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/JWST_spacecraft_model.png" alt="Telescope" style={styles.cardIcon} />
				</div>
				<div
					style={{
						...styles.card,
						...(hoveredCard === 1 ? styles.cardHover : {}),
					}}
					onMouseEnter={() => setHoveredCard(1)}
					onMouseLeave={() => setHoveredCard(-1)}
				>
					<div style={styles.cardTitle}>Types of Light Telescopes Capture</div>
					<div style={styles.cardDetects}>Visible, Infrared, Ultraviolet, X-rays, Radio waves</div>
					<div style={styles.cardExample}>Each reveals a different view of the universe!</div>
					<img src="https://upload.wikimedia.org/wikipedia/commons/3/3f/HST-SM4.jpeg" alt="Light Types" style={styles.cardIcon} />
				</div>
			</div>

			<div style={styles.header}>Types of Telescopes</div>
			<div style={styles.cardRow}>
				{telescopeTypes.map((tel, idx) => (
					<div
						key={idx}
						style={{
							...styles.card,
							borderColor: tel.color,
							...(hoveredCard === idx + 2 ? styles.cardHover : {}),
						}}
						onMouseEnter={() => setHoveredCard(idx + 2)}
						onMouseLeave={() => setHoveredCard(-1)}
					>
						<img src={tel.icon} alt={tel.type} style={styles.cardIcon} />
						<div style={{ ...styles.cardTitle, color: tel.color }}>{tel.type}</div>
						<div style={styles.cardDetects}>{tel.detects}</div>
						<div style={styles.cardExample}><strong>Example:</strong> {tel.example}</div>
					</div>
				))}
			</div>

			<div style={styles.jwstHighlight}>
				<div style={styles.jwstTitle}>Why is JWST Special?</div>
				<div style={styles.telescopeImages}>
					<img src={jwstImg} alt="JWST" style={styles.telescopeImg} />
					<img src={hubbleImg} alt="Hubble" style={styles.telescopeImg} />
					<img src={spitzerImg} alt="Spitzer" style={styles.telescopeImg} />
					<img src={chandraImg} alt="Chandra" style={styles.telescopeImg} />
				</div>
				<div style={styles.jwstText}>
					<strong>World’s most powerful space telescope – successor to Hubble.</strong><br />
					<strong>Infrared Vision:</strong> Can look through cosmic dust and see very distant galaxies.<br />
					<strong>Huge Mirror:</strong> 6.5 meters (3x larger than Hubble’s), collects more light → sharper images.<br />
					<strong>Advanced Sunshield:</strong> Size of a tennis court, keeps instruments cold so they can detect faint heat signals.<br />
					<strong>Orbit Location:</strong> 1.5 million km away (L2 point), very stable for deep space observations.<br /><br />
					<strong>Science Goals:</strong><br />
					• Study the first galaxies formed after the Big Bang.<br />
					• Analyze atmospheres of exoplanets → search for signs of habitability.<br />
					• Investigate star and planet formation inside dusty nebulae.
				</div>
				<div style={styles.funFact}>
					<span role="img" aria-label="bumblebee">🐝</span>
					JWST is so sensitive, it could detect the heat signature of a bumblebee at the distance of the Moon!
					<span role="img" aria-label="moon">🌙</span>
				</div>
			</div>

			<div style={styles.cta}>
				Now that you know the basics of telescopes and why JWST is special, test your knowledge and explore with our games!
				<br />
				<button
					style={{
						...styles.playBtn,
						...(playHover ? styles.playBtnHover : {}),
					}}
					onMouseEnter={() => setPlayHover(true)}
					onMouseLeave={() => setPlayHover(false)}
					onClick={() => window.location.href = "/arcade"}
				>
					Play Now 🚀
				</button>
			</div>
		</div>
	);
}

export default LearnPage;
