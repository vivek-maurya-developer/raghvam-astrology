import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "./projectSlice";
import ProjectFound from "./ProjectFound";

function ProjectList() {
	const dispatch = useDispatch();
	const { items, loading, error } = useSelector((state) => state.project);

	useEffect(() => {
		dispatch(fetchProjects());
	}, [dispatch]);

	if (loading) return <p style={{ padding: 20 }}>Loading projects...</p>;
	if (error) return <p style={{ padding: 20, color: "crimson" }}>{error}</p>;

	return (
		<section style={{ maxWidth: 800, margin: "30px auto", padding: 16 }}>
			<h2>Projects</h2>
			{items.map((project) => (
				<ProjectFound key={project.id} project={project} />
			))}
		</section>
	);
}

export default ProjectList;
