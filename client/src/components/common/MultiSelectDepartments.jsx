import React, { useState, useEffect } from 'react';
import { Building, ChevronDown, X } from 'lucide-react';

const MultiSelectDepartments = ({ 
  departments = [], 
  selectedDepartments = [], 
  onChange, 
  placeholder = "בחר מחלקות..." 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.departments-dropdown')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleDepartmentToggle = (departmentName) => {
    const newSelected = selectedDepartments.includes(departmentName)
      ? selectedDepartments.filter(dept => dept !== departmentName)
      : [...selectedDepartments, departmentName];
    
    onChange(newSelected);
  };

  const handleRemoveDepartment = (departmentName) => {
    const newSelected = selectedDepartments.filter(dept => dept !== departmentName);
    onChange(newSelected);
  };

  // Process departments - handle both string array and object array
  const processedDepartments = departments
    .map(dept => {
      // If dept is an object with name property, extract the name
      if (typeof dept === 'object' && dept.name) {
        return dept.name;
      }
      // If dept is already a string, use it as is
      return dept;
    })
    .filter(dept => dept && dept.trim());

  return (
    <div className="relative departments-dropdown">
      {/* Main Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex min-h-[48px] w-full items-center justify-between rounded-button border border-slate-300 bg-surface-raised px-3 text-right text-base transition-colors duration-ui hover:border-slate-400 focus:outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30 sm:min-h-[44px] sm:text-sm"
      >
        <div className="flex items-center gap-2 flex-1">
          <Building className="w-4 h-4 text-slate-400" />
          <span className={selectedDepartments.length === 0 ? 'text-slate-500' : 'text-slate-900'}>
            {selectedDepartments.length === 0
              ? placeholder
              : `נבחרו ${selectedDepartments.length} מחלקות`
            }
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform duration-ui ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown with checkboxes */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface-raised border border-slate-200 rounded-card shadow-elevated z-50 max-h-64 overflow-y-auto">
          {processedDepartments.length === 0 ? (
            <div className="p-4 text-center text-slate-500">
              אין מחלקות זמינות
            </div>
          ) : (
            <div className="p-2">
              {processedDepartments.map((deptName, index) => (
                <label
                  key={`${deptName}-${index}`}
                  className="flex items-center rounded-button px-3 py-2.5 hover:bg-brand-tint cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedDepartments.includes(deptName)}
                    onChange={() => handleDepartmentToggle(deptName)}
                    className="ml-3 h-5 w-5 accent-brand"
                  />
                  <div className="flex-1 text-right">
                    <div className="font-medium text-sm">{deptName}</div>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Selected departments display */}
      {selectedDepartments.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedDepartments.map((dept, index) => (
            <span
              key={`selected-${dept}-${index}`}
              className="inline-flex items-center rounded-button bg-brand-tint px-3 py-1 text-sm font-medium text-brand"
            >
              {dept}
              <button
                type="button"
                onClick={() => handleRemoveDepartment(dept)}
                aria-label={`הסר את ${dept}`}
                className="-ml-1 mr-1 flex h-7 w-7 items-center justify-center rounded-full hover:bg-brand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <X className="w-4 h-4" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default MultiSelectDepartments;
