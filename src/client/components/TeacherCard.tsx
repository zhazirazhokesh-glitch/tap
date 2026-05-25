import React from 'react';

interface TeacherCardProps {
    name: string;
    subject: string;
    rating: number;
}

const TeacherCard: React.FC<TeacherCardProps> = ({ name, subject, rating }) => {
    return (
        <div className="teacher-card">
            <h2>{name}</h2>
            <p>Subject: {subject}</p>
            <p>Rating: {rating}</p>
        </div>
    );
};

export default TeacherCard;