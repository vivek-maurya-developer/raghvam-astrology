function Loader({ label = "Loading..." }) {
	return <p aria-live="polite">{label}</p>;
}

export default Loader;
