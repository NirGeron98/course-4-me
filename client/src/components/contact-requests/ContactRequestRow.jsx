import React from "react";
import { CheckCircle2, Eye, Pencil, Trash2 } from "lucide-react";
import { getStatusDisplay, getSubjectDisplay, formatDate } from "./contactRequestDisplay";

const ACTION_CLASS =
  "flex h-10 w-10 items-center justify-center rounded-button text-slate-500 transition-colors duration-ui hover:bg-brand-tint hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand";

// ContactRequestRow — presentational card for a single request in the list.
const ContactRequestRow = ({ request, onEdit, onDelete, onView }) => {
  const { text, icon: StatusIcon, color } = getStatusDisplay(request.status);

  return (
    <article className="rounded-card-lg border border-slate-200 bg-surface-raised p-5">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-bold text-slate-900">{getSubjectDisplay(request.subject)}</h3>
          <p className="text-sm text-muted">{formatDate(request.createdAt)}</p>
        </div>
        <span className={`inline-flex items-center gap-1.5 rounded-button px-3 py-1 text-sm font-semibold ${color}`}>
          <StatusIcon className="h-4 w-4" aria-hidden="true" />
          {text}
        </span>
      </div>

      <p className="mt-3 line-clamp-2 break-words leading-relaxed text-slate-700">{request.description}</p>

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-sm font-medium text-brand">
          {request.adminResponse && (
            <>
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              קיבלת תגובה מהצוות
            </>
          )}
        </span>
        <div className="flex items-center gap-1">
          {request.status !== "answered" && (
            <button type="button" onClick={() => onEdit(request)} className={ACTION_CLASS} title="ערוך פנייה" aria-label="ערוך פנייה">
              <Pencil className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onDelete(request._id)}
            className={`${ACTION_CLASS} hover:!bg-danger-soft hover:!text-danger focus-visible:!ring-danger`}
            title="מחק פנייה"
            aria-label="מחק פנייה"
          >
            <Trash2 className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => onView(request)} className={ACTION_CLASS} title="הצג פרטים" aria-label="הצג פרטים">
            <Eye className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ContactRequestRow;
