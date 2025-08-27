import React from 'react';

const ProfileInfo = () => {
    const userProfile = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        bio: 'Software Developer with a passion for building scalable applications.'
    };

    return (
        <div className="profile-info">
            <h2>{userProfile.name}</h2>
            <p>Email: {userProfile.email}</p>
            <p>Bio: {userProfile.bio}</p>
        </div>
    );
};

export default ProfileInfo;