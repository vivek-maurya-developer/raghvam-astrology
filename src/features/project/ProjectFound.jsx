function ProjectFound({ project }) {
	return (
		<article
			style={{
				border: "1px solid #e7cfa3",
				borderRadius: 8,
				padding: 12,
				marginBottom: 10,
				background: "#fff9f0",
			}}
		>
			<h3 style={{ margin: 0 }}>{project.name}</h3>
			<p style={{ marginBottom: 0, textTransform: "capitalize" }}>
				Status: {project.status}
			</p>
		</article>
	);
}

export default ProjectFound;
