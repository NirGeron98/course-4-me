import React from "react";
import { MessageSquare } from "lucide-react";
import ElegantLoadingSpinner from "../common/ElegantLoadingSpinner";
import EmptyState from "../common/EmptyState";
import ContactRequestRow from "./ContactRequestRow";

// ContactRequestsList — loading, empty or list state of the user's requests.
// All data and handlers are passed down from the page shell.
const ContactRequestsList = ({ requests, loading, onEdit, onDelete, onView }) => {
  if (loading && requests.length === 0) {
    return <ElegantLoadingSpinner message="טוען את הפניות שלך..." size="large" />;
  }
  if (requests.length === 0) {
    return <EmptyState icon={MessageSquare} title="אין פניות עדיין" description="לא יצרת עדיין פניות למערכת" />;
  }
  return (
    <div className="space-y-3">
      {requests.map((request) => (
        <ContactRequestRow
          key={request._id}
          request={request}
          onEdit={onEdit}
          onDelete={onDelete}
          onView={onView}
        />
      ))}
    </div>
  );
};

export default ContactRequestsList;
