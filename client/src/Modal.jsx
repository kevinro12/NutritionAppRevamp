import { useEffect } from "react";
import { X } from "lucide-react";


function Modal({ title, onClose, children }) {

    useEffect(() => {
        function handleKey(e)
        {
            if (e.key === 'Escape') {
                onClose();
            }
        }
        document.addEventListener('keydown', handleKey);
        return ()=> document.removeEventListener('keydown', handleKey);
    }, [onClose]);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        }
    }, []);
    return(
        <div className="modal-overlay" onClick={onClose}>
            <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
                <h3>{title}
                </h3>
                <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
                </div>

                <div className="modal-body">
                    {children}
                </div>


            </div>
        </div>
    )
}

export default Modal;