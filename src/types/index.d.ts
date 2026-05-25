interface Teacher {
    id: string;
    name: string;
    subject: string;
    ratings: Rating[];
}

interface Rating {
    id: string;
    teacherId: string;
    score: number;
    comment?: string;
    createdAt: Date;
}

interface CreateTeacherInput {
    name: string;
    subject: string;
}

interface UpdateTeacherInput {
    id: string;
    name?: string;
    subject?: string;
}

interface CreateRatingInput {
    teacherId: string;
    score: number;
    comment?: string;
}