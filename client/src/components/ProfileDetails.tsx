import { useState } from "react";
import { useMutation } from "@apollo/client";
import { UPDATE_PROFILE } from "../utils/mutations";
import { QUERY_USER } from "../utils/queries";

export interface ProfileDetailsProps {
  profile: {
    name: string;
    age: number;
    hobbies: string[];
    profilePicture?: string;
  };
  isEditable?: boolean;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ profile, isEditable = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: profile.name,
    age: profile.age,
    hobbies: profile.hobbies.join(", "),
    profilePicture: profile.profilePicture || "",
  });

  const [updateProfile, { error }] = useMutation(UPDATE_PROFILE, {
    onError: (error) => {
      console.error("Error updating profile:", error);
      console.error("GraphQL Errors:", error.graphQLErrors);
      console.error("Network Error:", error.networkError);
    },
    refetchQueries: [{ query: QUERY_USER }],
  });

  const handleEdit = async () => {
    if (isEditing) {
      try {
        const hobbies = formData.hobbies
          .split(",")
          .map((hobby) => hobby.trim())
          .filter((hobby) => hobby !== "");

        await updateProfile({
          variables: {
            profileData: {
              name: formData.name,
              age: parseInt(formData.age.toString(), 10),
              hobbies: hobbies,
              profilePicture: formData.profilePicture,
            },
          },
        });
        setIsEditing(false);
      } catch (err) {
        console.error("Error updating profile:", err);
      }
    } else {
      setIsEditing(true);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold text-white">Profile Details</h3>
        {isEditable && (
          <button
            onClick={handleEdit}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              isEditing
                ? "bg-green-500 hover:bg-green-600"
                : "bg-blue-500 hover:bg-blue-600"
            } text-white`}
          >
            {isEditing ? "Save" : "Edit"}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex justify-center md:justify-start">
          <img
            src={
              profile.profilePicture ||
              "https://t4.ftcdn.net/jpg/00/64/67/27/360_F_64672736_U5kpdGs9keUll8CRQ3p3YaEv2M6qkVY5.jpg"
            }
            alt="Profile"
            className="w-48 h-48 rounded-full object-cover border-4 border-gray-600"
          />
        </div>

        <div className="space-y-4">
          {isEditing ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: parseInt(e.target.value) })
                  }
                  className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Hobbies
                </label>
                <input
                  type="text"
                  value={formData.hobbies}
                  onChange={(e) =>
                    setFormData({ ...formData, hobbies: e.target.value })
                  }
                  className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Separate hobbies with commas"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Profile Picture URL
                </label>
                <input
                  type="text"
                  value={formData.profilePicture}
                  onChange={(e) =>
                    setFormData({ ...formData, profilePicture: e.target.value })
                  }
                  className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          ) : (
            <>
              <div className="bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-400 text-sm">Name</p>
                <p className="text-white text-lg font-semibold">{profile.name}</p>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-400 text-sm">Age</p>
                <p className="text-white text-lg font-semibold">{profile.age}</p>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-400 text-sm">Hobbies</p>
                <p className="text-white text-lg font-semibold">{profile.hobbies.join(", ")}</p>
              </div>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-900 bg-opacity-50 border border-red-700 text-red-200 rounded-lg">
          Error updating profile. Please try again.
        </div>
      )}
    </div>
  );
};

export default ProfileDetails;
