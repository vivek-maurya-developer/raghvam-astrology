function Modal({ title, children, isOpen, onClose }) {
	if (!isOpen) return null;

	return (
		<div role="dialog" aria-modal="true" aria-label={title}>
			<div>
				<h3>{title}</h3>
				<button type="button" onClick={onClose} aria-label="Close modal">
					Close
				</button>
			</div>
			<div>{children}</div>
		</div>
	);
}

export default Modal;
