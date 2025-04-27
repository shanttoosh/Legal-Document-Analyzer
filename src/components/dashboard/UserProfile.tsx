
import React, { useState } from "react";
import { Input } from "../../components/ui/input";
import { useAuth } from "../../contexts/AuthContext";

const UserProfile: React.FC = () => {
  const { profile, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(profile || {});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedData((prevData: any) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSave = async () => {
    await updateProfile(editedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData(profile);
    setIsEditing(false);
  };

  if (!profile) {
    return (
      <div className="text-center p-8">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h2>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Personal Information</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Manage your account details and preferences.
            </p>
          </div>
          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Edit Profile
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-legal-600 hover:bg-legal-700"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
        <div className="border-t border-gray-200">
          <dl>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">First name</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {isEditing ? (
                  <Input
                    type="text"
                    name="first_name"
                    value={editedData.first_name || ''}
                    onChange={handleInputChange}
                    className="max-w-md"
                  />
                ) : (
                  profile.first_name || 'Not set'
                )}
              </dd>
            </div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Last name</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {isEditing ? (
                  <Input
                    type="text"
                    name="last_name"
                    value={editedData.last_name || ''}
                    onChange={handleInputChange}
                    className="max-w-md"
                  />
                ) : (
                  profile.last_name || 'Not set'
                )}
              </dd>
            </div>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Organization</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {isEditing ? (
                  <Input
                    type="text"
                    name="organization"
                    value={editedData.organization || ''}
                    onChange={handleInputChange}
                    className="max-w-md"
                  />
                ) : (
                  profile.organization || 'Not set'
                )}
              </dd>
            </div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Phone number</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {isEditing ? (
                  <Input
                    type="tel"
                    name="phone"
                    value={editedData.phone || ''}
                    onChange={handleInputChange}
                    className="max-w-md"
                  />
                ) : (
                  profile.phone || 'Not set'
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-8 bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="text-sm font-medium text-gray-700">Need help?</h4>
        <p className="mt-1 text-sm text-gray-500">
          Contact our support team at{' '}
          <a href="mailto:support@legallens.com" className="text-legal-600 hover:text-legal-500">
            support@legallens.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default UserProfile;
