import React from "react";
import Modal, { ModalFooter } from "../common/Modal";
import Button from "../common/Button";
import useLecturerReviewForm from "../../hooks/useLecturerReviewForm";
import LecturerReviewFormFields from "./LecturerReviewFormFields";

// LecturerReviewFormModal — thin shell that wires the form hook to the Modal
// + Button primitives. All logic lives in useLecturerReviewForm, all presentation
// lives in LecturerReviewFormFields.
const LecturerReviewFormModal = ({
  lecturerId,
  lecturerName,
  user,
  onClose,
  onReviewSubmitted,
  existingReview = null,
}) => {
  const form = useLecturerReviewForm({
    lecturerId,
    user,
    existingReview,
    onSubmitted: onReviewSubmitted,
  });

  const submitDisabled =
    form.submitting ||
    form.loadingCourses ||
    !form.formData.courses ||
    form.formData.courses.length === 0;

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={form.isEdit ? "עריכת ביקורת מרצה" : "כתיבת ביקורת מרצה"}
      description={lecturerName}
      size="xl"
      className="sm:!max-w-5xl"
      contentClassName="px-4 sm:px-5 py-3 sm:py-3.5"
    >
      <LecturerReviewFormFields
        formData={form.formData}
        setField={form.setField}
        courses={form.courses}
        courseOptions={form.courseOptions}
        selectedCourseOptions={form.selectedCourseOptions}
        handleCoursesChange={form.handleCoursesChange}
        loadingCourses={form.loadingCourses}
        error={form.error}
        isEdit={form.isEdit}
        onSubmit={form.handleSubmit}
      />

      <ModalFooter className="-mx-4 sm:-mx-5 -mb-3 sm:-mb-3.5 mt-3 !py-2.5 sm:!py-3">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          disabled={form.submitting}
        >
          ביטול
        </Button>
        <Button
          type="submit"
          form="lecturer-review-form"
          variant="lecturer"
          loading={form.submitting}
          disabled={submitDisabled}
        >
          {form.isEdit ? "עדכן ביקורת" : "שלח ביקורת"}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default LecturerReviewFormModal;
