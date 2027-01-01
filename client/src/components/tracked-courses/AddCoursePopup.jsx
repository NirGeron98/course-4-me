import React, { useState, useEffect } from "react";
import { apiFetch } from "../../hooks/useApi";
import { Search, BookOpen, Loader2 } from "lucide-react";
import CourseItem from "./CourseItem";
import Alert from "../common/Alert";
import Input from "../common/Input";
import Modal from "../common/Modal";
import EmptyState from "../common/EmptyState";

const AddCoursePopup = ({ onClose, onCourseAdded, user }) => {
  const [allCourses, setAllCourses] = useState([]);
  const [trackedCourseIds, setTrackedCourseIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [error, setError] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const getLecturerName = (lecturers) => {
    if (!Array.isArray(lecturers) || lecturers.length === 0) return "";
    const first = lecturers[0];
    if (typeof first === "object" && first.name) return first.name;
    return "";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        // Fetch all courses
        const coursesData = await apiFetch(`/api/courses`, { auth: false });

        // Fetch user's tracked courses
        const trackedData = await apiFetch(`/api/tracked-courses`);

        const trackedIds = trackedData.map(tc => tc.course._id || tc.course);

        setAllCourses(coursesData);
        setTrackedCourseIds(trackedIds);

        // Filter out already tracked courses
        const availableCourses = coursesData.filter(course =>
          !trackedIds.includes(course._id)
        );
        
        setFilteredCourses(availableCourses);
      } catch (err) {
        console.error(err);
        setError("שגיאה בטעינת הקורסים");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, []);

  useEffect(() => {
    // Filter available courses (not tracked) by search term
    const availableCourses = allCourses.filter(course => 
      !trackedCourseIds.includes(course._id)
    );

    if (searchTerm.length === 0) {
      setFilteredCourses(availableCourses);
      return;
    }

    const filtered = availableCourses.filter((course) => {
      const searchLower = searchTerm.toLowerCase();

      return (
        course.title?.toLowerCase().includes(searchLower) ||
        course.name?.toLowerCase().includes(searchLower) ||
        course.courseNumber?.toLowerCase().includes(searchLower) ||
        getLecturerName(course.lecturers).toLowerCase().includes(searchLower) ||
        course.department?.toLowerCase().includes(searchLower) ||
        course.description?.toLowerCase().includes(searchLower)
      );
    });

    setFilteredCourses(filtered);
  }, [searchTerm, allCourses, trackedCourseIds]);

  const handleAddCourse = async (course) => {
    setIsAdding(true);
    setError("");
    try {
      // Add course to tracked courses
      await apiFetch(`/api/tracked-courses`, {
        method: "POST",
        body: { courseId: course._id },
      });

      // Update tracked course IDs to remove this course from available list
      setTrackedCourseIds(prev => [...prev, course._id]);

      // Notify other tabs/components about tracked course addition
      const trackingEvent = new CustomEvent('trackedCourseAdded', {
        detail: { courseId: course._id, timestamp: Date.now() }
      });
      window.dispatchEvent(trackingEvent);

      // Update localStorage for cross-tab synchronization
      localStorage.setItem('trackedCourseChanged', JSON.stringify({
        courseId: course._id,
        action: 'added',
        timestamp: Date.now()
      }));

      // Update TrackedCourses cache
      try {
        const trackedCoursesCache = localStorage.getItem('tracked_courses_data');
        if (trackedCoursesCache) {
          const cacheData = JSON.parse(trackedCoursesCache);
          // Fetch latest course data to ensure we have complete information
          const fresh = await apiFetch(`/api/tracked-courses/${course._id}`).catch(() => null);

          if (fresh) {
            // Add the new course to cache
            cacheData.trackedCourses.push(fresh);
            cacheData.timestamp = Date.now();
            localStorage.setItem('tracked_courses_data', JSON.stringify(cacheData));
          } else {
            // If we couldn't get the specific course details, invalidate cache
            localStorage.removeItem('tracked_courses_data');
          }
        }
      } catch (error) {
        // If there's any error, invalidate the cache
        localStorage.removeItem('tracked_courses_data');
      }

      // Clear dashboard cache so it refreshes on next visit
      const dashboardCacheItem = localStorage.getItem('dashboard_tracked_courses');
      if (dashboardCacheItem) {
        localStorage.removeItem('dashboard_tracked_courses');
        localStorage.removeItem('dashboard_tracked_courses_timestamp');
      }
      
      // Refresh dashboard data if the global function is available
      if (window.refreshDashboardData) {
        window.refreshDashboardData();
      }
      
      // Call parent callback
      onCourseAdded();
      onClose();
    } catch (err) {
      console.error("Error adding course:", err);
      if (err.status === 400 && err.message) {
        setError(err.message);
      } else {
        setError("שגיאה בהוספת הקורס");
      }
    } finally {
      setIsAdding(false);
    }
  };

  const handleClose = () => {
    if (!isAdding) onClose();
  };

  return (
    <Modal
      isOpen
      onClose={handleClose}
      title="הוסף קורס למעקב"
      description="חפש ובחר את הקורס שברצונך לעקוב אחריו"
      size="lg"
      closeOnBackdrop={!isAdding}
    >
      <Input
        type="search"
        aria-label="חיפוש קורס"
        leftIcon={Search}
        placeholder="שם קורס, מספר, מרצה או מחלקה..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setError("");
        }}
        autoFocus
        disabled={isAdding}
      />

      {!isLoading && !error && (
        <p className="mb-2 mt-3 text-sm text-muted" role="status">
          {filteredCourses.length} קורסים זמינים להוספה
        </p>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center gap-2 py-12 text-muted" role="status">
          <Loader2 className="h-6 w-6 animate-spin text-brand" aria-hidden="true" />
          טוען קורסים...
        </div>
      ) : error ? (
        <Alert type="error" message={error} className="mt-4" />
      ) : filteredCourses.length === 0 ? (
        <EmptyState
          icon={searchTerm ? Search : BookOpen}
          title={searchTerm ? "לא נמצאו קורסים התואמים לחיפוש" : "אתה עוקב אחרי כל הקורסים!"}
          description={searchTerm ? "נסה מילות חיפוש אחרות" : "אין קורסים נוספים להוספה"}
          className="border-0"
        />
      ) : (
        <div className="space-y-2">
          {filteredCourses.map((course) => (
            <CourseItem key={course._id} course={course} onAdd={handleAddCourse} isAdding={isAdding} />
          ))}
        </div>
      )}
    </Modal>
  );
};

export default AddCoursePopup;
