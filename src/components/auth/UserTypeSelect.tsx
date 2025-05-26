
import React from "react";

interface UserTypeSelectProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const UserTypeSelect: React.FC<UserTypeSelectProps> = ({ value, onChange }) => {
  return (
    <div className="group">
      <label htmlFor="userType" className="block text-sm font-medium text-gray-700 mb-2">
        Account Type
      </label>
      <select
        id="userType"
        name="userType"
        value={value}
        onChange={onChange}
        className="block w-full px-4 py-3 text-base border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-legal-500 focus:border-legal-500 transition-all duration-300 hover:border-legal-400"
      >
        <option value="individual">Individual / Business</option>
        <option value="government">Government Staff</option>
      </select>
    </div>
  );
};

export default UserTypeSelect;
