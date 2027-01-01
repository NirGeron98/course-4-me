import React from "react";
import Modal, { ModalFooter } from "../common/Modal";
import Button from "../common/Button";
import { getStatusDisplay, getSubjectDisplay, formatDate } from "./contactRequestDisplay";

const Message = ({ author, date, text, fromStaff = false }) => (
  <div>
    <p className="mb-1.5 text-sm text-muted">
      <span className="font-bold text-slate-900">{author}</span> · {formatDate(date)}
    </p>
    <p
      className={`whitespace-pre-line break-words rounded-card p-4 leading-relaxed text-slate-800 ${
        fromStaff ? "bg-brand-tint" : "bg-surface-sunken"
      }`}
    >
      {text}
    </p>
  </div>
);

// ContactRequestDetailsModal — read-only view of a single request.
const ContactRequestDetailsModal = ({ request, user, onClose }) => {
  if (!request) return null;

  const statusDisplay = getStatusDisplay(request.status);
  const StatusIcon = statusDisplay.icon;

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={getSubjectDisplay(request.subject)}
      description={`פנייה מתאריך ${formatDate(request.createdAt)}`}
      size="lg"
    >
      <div className="space-y-5">
        <Message
          author={user?.user?.fullName || user?.fullName || "את/ה"}
          date={request.createdAt}
          text={request.description}
        />
        {request.adminResponse ? (
          <Message
            author={request.respondedBy?.fullName || "צוות התמיכה"}
            date={request.respondedAt}
            text={request.adminResponse}
            fromStaff
          />
        ) : (
          <p className="text-muted">ממתין לתגובת הצוות. נחזור אליך בהקדם האפשרי.</p>
        )}
      </div>

      <ModalFooter className="-mx-4 sm:-mx-6 -mb-4 sm:-mb-5 mt-6">
        <span
          className={`inline-flex items-center gap-1.5 self-center rounded-button px-3 py-1.5 text-sm font-semibold ${statusDisplay.color}`}
        >
          <StatusIcon className="h-4 w-4" aria-hidden="true" />
          {statusDisplay.text}
        </span>
        <div className="flex-1" />
        <Button type="button" variant="secondary" onClick={onClose}>
          סגור
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default ContactRequestDetailsModal;
