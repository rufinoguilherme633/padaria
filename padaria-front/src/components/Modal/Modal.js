import Button from "../Button/Button";
import styles from "./Modal.module.css";

function Modal({

  isOpen,
  children,
  extra_class_container, // segunda classe opcional para container
  extra_class_content, // segunda classe opcional para conteúdo
}) {
  if (!isOpen) return null;
  return (
    <div className={`${styles.container_modal} ${extra_class_container || ""}`}>
      <div className={`${styles.modal_content} ${extra_class_content || ""}`}>
        {children}
      </div>
    </div>
  );
}

export default Modal;
