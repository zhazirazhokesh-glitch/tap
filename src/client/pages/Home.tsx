import React from 'react';
import TeacherList from '../components/TeacherList';

const Home: React.FC = () => {
    return (
        <div>
            <h1>Teacher Ratings</h1>
            <TeacherList />
        </div>
    );
};

export default Home;