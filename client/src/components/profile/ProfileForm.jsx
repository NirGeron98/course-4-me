import React from 'react';
import { User, Mail, Shield, Calendar, Save, Pencil, X } from 'lucide-react';
import MessageAlert from './MessageAlert';
import Button from '../common/Button';
import Input from '../common/Input';

const ProfileForm = ({
  userProfile,
  editedProfile,
  setEditedProfile,
  isEditing,
  setIsEditing,
  handleProfileUpdate,
  loading,
  messages,
  formatDate
}) => {
  const handleEditToggle = () => {
    if (isEditing) {
      setEditedProfile(userProfile);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="rounded-card-lg border border-slate-200 bg-surface-raised p-5 sm:p-7">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
          פרטים אישיים
        </h2>
        <Button variant={isEditing ? 'secondary' : 'soft'} leftIcon={isEditing ? X : Pencil} onClick={handleEditToggle}>
          {isEditing ? 'ביטול' : 'עריכה'}
        </Button>
      </div>

      <MessageAlert message={messages.profile} />

      <form onSubmit={handleProfileUpdate} className="space-y-5">
        <Input
          label="שם מלא"
          leftIcon={User}
          type="text"
          value={isEditing ? editedProfile.fullName || "" : userProfile.fullName}
          onChange={(e) => setEditedProfile(prev => ({ ...prev, fullName: e.target.value }))}
          disabled={!isEditing}
          placeholder="הכנס שם מלא"
        />

        <Input
          label="כתובת אימייל"
          leftIcon={Mail}
          type="email"
          value={isEditing ? editedProfile.email || "" : userProfile.email}
          onChange={(e) => setEditedProfile(prev => ({ ...prev, email: e.target.value }))}
          disabled={!isEditing}
          placeholder="הכנס כתובת אימייל"
        />

        <Input
          label="מוסד אקדמי"
          type="text"
          value={isEditing ? editedProfile.academicInstitution || "" : userProfile.academicInstitution || "מכללת אפקה"}
          onChange={(e) => setEditedProfile(prev => ({ ...prev, academicInstitution: e.target.value }))}
          disabled={!isEditing}
          placeholder="הכנס מוסד אקדמי"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="block text-sm font-medium text-slate-700 mb-1.5">
              תפקיד
            </span>
            <div className="flex items-center gap-2 min-h-[44px] rounded-button bg-surface-sunken px-4">
              {userProfile.role === 'admin' ? (
                <>
                  <Shield className="w-5 h-5 text-brand" aria-hidden="true" />
                  <span className="font-medium text-slate-800">מנהל מערכת</span>
                </>
              ) : (
                <>
                  <User className="w-5 h-5 text-brand" aria-hidden="true" />
                  <span className="font-medium text-slate-800">משתמש</span>
                </>
              )}
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-700 mb-1.5">
              תאריך הצטרפות
            </span>
            <div className="flex items-center gap-2 min-h-[44px] rounded-button bg-surface-sunken px-4">
              <Calendar className="w-5 h-5 text-slate-400" aria-hidden="true" />
              <span className="text-slate-700">
                {userProfile.createdAt ? formatDate(userProfile.createdAt) : "לא זמין"}
              </span>
            </div>
          </div>
        </div>

        {isEditing && (
          <Button
            type="submit"
            fullWidth
            loading={loading.updateProfile}
            leftIcon={Save}
          >
            {loading.updateProfile ? "שומר..." : "שמור שינויים"}
          </Button>
        )}
      </form>
    </div>
  );
};

export default ProfileForm;
