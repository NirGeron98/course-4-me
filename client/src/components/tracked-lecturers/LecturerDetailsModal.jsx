import React from "react";
import { Building, Mail, Hash, Calendar } from "lucide-react";
import Modal from "../common/Modal";

const LecturerDetailsModal = ({ lecturer, onClose }) => {
  if (!lecturer) return null;

  return (
    <Modal isOpen onClose={onClose} title={lecturer.name} size="md">
      <div className="space-y-3 text-slate-800">
        <div className="flex items-center gap-2">
          <Building className="w-4 h-4 shrink-0 text-accent-lecturer" />
          <span>מחלקה: {lecturer.department}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 shrink-0 text-accent-lecturer" />
          <span>אימייל: {lecturer.email}</span>
        </div>
        {lecturer.academicInstitution && (
          <div className="flex items-center gap-2">
            <Hash className="w-4 h-4 shrink-0 text-accent-lecturer" />
            <span>מוסד אקדמי: {lecturer.academicInstitution}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 shrink-0 text-accent-lecturer" />
          <span>
            נוצר בתאריך:{" "}
            {new Date(lecturer.createdAt).toLocaleDateString("he-IL")}
          </span>
        </div>
      </div>
    </Modal>
  );
};

export default LecturerDetailsModal;
