import React, { useState } from 'react';
import { Check, Send } from 'lucide-react';
import Button from './Button';
import Modal from './Modal';
import Select from './Select';

const ContactModal = ({ isOpen, onClose, user }) => {
  const [formData, setFormData] = useState({
    subject: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const subjectOptions = [
    { value: 'add_lecturer_to_course', label: 'שיוך מרצה לקורס' },
    { value: 'add_course_to_lecturer', label: 'שיוך קורס למרצה' },
    { value: 'add_course_to_system', label: 'הוספת קורס למערכת' },
    { value: 'add_lecturer_to_system', label: 'הוספת מרצה למערכת' },
    { value: 'general_inquiry', label: 'נושא כללי' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.subject || !formData.description.trim()) {
      setError('נושא ותיאור הם שדות חובה');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/contact-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'שגיאה בשליחת הפנייה');
      }

      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setFormData({ subject: '', description: '' });
      }, 2000);

    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      setFormData({ subject: '', description: '' });
      setError('');
      setSuccess(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="פתיחת פנייה חדשה"
      description={success ? undefined : 'שלח לנו פנייה ונחזור אליך בהקדם'}
      size="lg"
    >
      {success ? (
        <div className="py-8 text-center" role="status">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-card bg-brand-tint text-brand">
            <Check className="h-7 w-7" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-bold text-slate-900">הפנייה נשלחה בהצלחה!</h3>
          <p className="mt-1 text-muted">תקבל עדכון כאשר נענה על פנייתך</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <Select
            label="נושא הפנייה"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            required
          >
            <option value="">בחר נושא...</option>
            {subjectOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>

          <div>
            <label htmlFor="contact-description" className="mb-1.5 block text-sm font-medium text-slate-700">
              תיאור הבקשה <span className="text-danger" aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="תאר את בקשתך בפירוט..."
              rows={5}
              maxLength={1000}
              required
              className="w-full resize-none rounded-button border border-slate-300 bg-surface-raised px-4 py-3 text-base leading-relaxed text-slate-900 placeholder-slate-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
            <p className="mt-1 text-left text-sm text-muted">{formData.description.length}/1000 תווים</p>
          </div>

          {error && (
            <p role="alert" className="rounded-button bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <Button variant="secondary" size="lg" onClick={handleClose} disabled={isSubmitting} className="flex-1">
              ביטול
            </Button>
            <Button
              type="submit"
              size="lg"
              loading={isSubmitting}
              leftIcon={Send}
              disabled={isSubmitting || !formData.subject || !formData.description.trim()}
              className="flex-1"
            >
              {isSubmitting ? 'שולח...' : 'שלח פנייה'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default ContactModal;
