import React from 'react';

const UserDetailsPage = async({params}) => {
    const {userid}= await params
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userid}`)
    const user = await res.json();
    return (
        <div>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p></p>
        </div>
    );
};

export default UserDetailsPage;