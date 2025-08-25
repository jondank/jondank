import React from 'react';

const FormField = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false,
  options = [],
  className = "",
  error = null,
  rows = 3
}) => {
  const baseInputClasses = "w-full px-4 py-3 bg-black border border-gray-700 text-white rounded focus:border-white focus:outline-none";
  const errorClasses = error ? "border-red-500" : "";

  const renderInput = () => {
    switch (type) {
      case 'textarea':
        return (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            rows={rows}
            className={`${baseInputClasses} ${errorClasses} resize-vertical`}
          />
        );
      
      case 'select':
        return (
          <select
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className={`${baseInputClasses} ${errorClasses}`}
          >
            <option value="">Select {label}</option>
            {options.map(option => (
              <option 
                key={typeof option === 'string' ? option : option.value} 
                value={typeof option === 'string' ? option : option.value}
              >
                {typeof option === 'string' ? option : option.label}
              </option>
            ))}
          </select>
        );
      
      case 'checkbox':
        return (
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              name={name}
              checked={value}
              onChange={onChange}
              className="w-4 h-4 text-white bg-black border-gray-700 rounded focus:ring-white"
            />
            <span>{label}</span>
          </label>
        );
      
      case 'number':
        return (
          <input
            type="number"
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            step="0.01"
            min="0"
            className={`${baseInputClasses} ${errorClasses}`}
          />
        );
      
      default:
        return (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={`${baseInputClasses} ${errorClasses}`}
          />
        );
    }
  };

  if (type === 'checkbox') {
    return (
      <div className={`space-y-2 ${className}`}>
        {renderInput()}
        {error && <p className="text-red-400 text-sm">{error}</p>}
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-gray-300">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {renderInput()}
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </div>
  );
};

export default FormField;