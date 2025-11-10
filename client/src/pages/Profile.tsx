import { useQuery } from "@apollo/client";
import { QUERY_USER } from "../utils/queries";
import ProfileForm from "../components/ProfileForm";
import ProfileDetails from "../components/ProfileDetails";
import Schedule from "../components/Schedule";
import { useParams } from 'react-router-dom';
// import { ScheduleProps } from '../interfaces/ProfileTypes';

const Profile = () => {
    const { userId } = useParams();
    const { data, loading } = useQuery(QUERY_USER, {
        variables: { _id: userId }
    });

    if (loading) {
        return <div className="flex justify-center items-center h-screen">
            <p className="text-xl">Loading...</p>
        </div>;
    }

    const userProfile = data?.user;
    const isOwnProfile = !userId || userProfile?._id === data?.user?._id;
    const hasProfile = userProfile && (userProfile.name || userProfile.age || userProfile.hobbies?.length > 0);

    return (
        <div className="min-h-screen flex items-start justify-center bg-signup pt-8">
            <div className="container max-w-6xl mx-4 p-6 bg-gray-900 bg-opacity-90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-white">
                    {isOwnProfile ? 'My Profile' : `${userProfile?.username}'s Profile`}
                </h2>
            
                {hasProfile ? (
                    <ProfileDetails 
                        profile={{
                            name: userProfile.name,
                            age: userProfile.age,
                            hobbies: userProfile.hobbies || [],
                            profilePicture: userProfile.profilePicture
                        }}
                        isEditable={isOwnProfile}
                    />
                ) : (
                    isOwnProfile ? (
                        <ProfileForm initialData={userProfile} />
                    ) : (
                        <p className="text-gray-400 text-center py-8">Profile not found</p>
                    )
                )}
            
                {userProfile && (
                    <div className="mt-8">
                        <Schedule 
                            userId={userProfile._id}
                            isOwnSchedule={isOwnProfile}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;