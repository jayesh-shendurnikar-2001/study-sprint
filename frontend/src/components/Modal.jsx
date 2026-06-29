import { X } from "lucide-react";

export default function Modal({ title, children, onClose }) {
  return <div className="modal-wrap" onMouseDown={onClose}>
    <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
      <div className="modal-head"><h2>{title}</h2><button className="icon-btn" onClick={onClose}><X /></button></div>
      {children}
    </div>
  </div>;
}
