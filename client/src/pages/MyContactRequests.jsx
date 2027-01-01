import React, { useEffect, useState } from "react";
import { MessageSquare, RefreshCw } from "lucide-react";
import Alert from "../components/common/Alert";
import Button from "../components/common/Button";
import ConfirmDialog from "../components/common/ConfirmDialog";
import ContactRequestsList from "../components/contact-requests/ContactRequestsList";
import ContactRequestDetailsModal from "../components/contact-requests/ContactRequestDetailsModal";
import ContactRequestEditModal from "../components/contact-requests/ContactRequestEditModal";
import PageLayout from "../components/common/PageLayout";
import PageHero from "../components/common/PageHero";
import { useContactRequests } from "../hooks/useContactRequests";

// MyContactRequests — thin page shell (Phase 6 refactor). Data fetching and
// the update/delete mutations are unchanged: they still flow through
// useContactRequests exactly as before. The page now only owns UI state
// (which modal is open, in-flight flags) and delegates rendering to the
// contact-requests feature components.
//
// Two intentional, UI-only behavior changes made during this pass (no logic
// touched):
//  - The blocking "success" modal is now an auto-dismissing Alert banner,
//    consistent with how the rest of the design system surfaces success
//    messages (still shown for the same 3 seconds).
//  - The edit form's validation message and the delete/update failure
//    messages now render via the shared Alert component instead of native
//    window.alert() popups.
const MyContactRequests = ({ user }) => {
  const { requests, loading, error, refetch, updateRequest, deleteRequest } =
    useContactRequests();

  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [editingRequest, setEditingRequest] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    document.title = "הפניות שלי - Course4Me";
    return () => {
      document.title = "Course4Me";
    };
  }, []);

  useEffect(() => {
    if (!successMessage) return undefined;
    const timeout = setTimeout(() => setSuccessMessage(""), 3000);
    return () => clearTimeout(timeout);
  }, [successMessage]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  };

  const handleEditSubmit = async (payload) => {
    if (!editingRequest) return;
    setSaving(true);
    setActionError("");
    try {
      const updated = await updateRequest(editingRequest._id, payload);
      if (selectedRequest && selectedRequest._id === editingRequest._id) {
        setSelectedRequest(updated);
      }
      setEditingRequest(null);
      setSuccessMessage("הפנייה עודכנה בהצלחה!");
    } catch (err) {
      setActionError("שגיאה בעדכון הפנייה: " + (err?.message || ""));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTargetId) return;
    setDeleting(true);
    setActionError("");
    try {
      await deleteRequest(deleteTargetId);
      if (selectedRequest && selectedRequest._id === deleteTargetId) {
        setSelectedRequest(null);
      }
    } catch (err) {
      setActionError("שגיאה במחיקת הפנייה: " + (err?.message || ""));
    } finally {
      setDeleteTargetId(null);
      setDeleting(false);
    }
  };

  const countByStatus = (status) => requests.filter((request) => request.status === status).length;
  const statusSummary = `${countByStatus("answered")} נענו · ${countByStatus("in_progress")} בטיפול · ${countByStatus("pending")} ממתינות`;

  const hero = (
    <PageHero
      icon={MessageSquare}
      title="הפניות שלי"
      subtitle="עקבו אחר הפניות שלכם לצוות התמיכה וסטטוס הטיפול בהן"
      badge={`נמצאו ${requests.length} פניות`}
    />
  );

  return (
    <PageLayout header={hero}>
        {(error || actionError) && (
          <Alert
            type="error"
            message={error || actionError}
            onDismiss={actionError ? () => setActionError("") : undefined}
            className="mb-4"
          />
        )}

        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            onDismiss={() => setSuccessMessage("")}
            className="mb-4"
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-slate-700">{statusSummary}</p>
          <Button variant="secondary" leftIcon={RefreshCw} loading={refreshing} onClick={handleRefresh}>
            {refreshing ? "מרענן..." : "רענן"}
          </Button>
        </div>

        <ContactRequestsList
          requests={requests}
          loading={loading}
          onEdit={setEditingRequest}
          onDelete={setDeleteTargetId}
          onView={setSelectedRequest}
        />

      {selectedRequest && (
        <ContactRequestDetailsModal
          request={selectedRequest}
          user={user}
          onClose={() => setSelectedRequest(null)}
        />
      )}

      {editingRequest && (
        <ContactRequestEditModal
          request={editingRequest}
          submitting={saving}
          error={actionError}
          onClose={() => setEditingRequest(null)}
          onSubmit={handleEditSubmit}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="מחיקת פנייה"
        message="האם אתה בטוח שברצונך למחוק את הפנייה? לא ניתן יהיה לשחזר אותה לאחר המחיקה."
        confirmLabel="מחק סופית"
        variant="danger"
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteTargetId(null)}
      />
    </PageLayout>
  );
};

export default MyContactRequests;
