export class RatingService {
    private ratings: { teacherId: string; rating: number; comment?: string }[] = [];

    addRating(teacherId: string, rating: number, comment?: string): void {
        this.ratings.push({ teacherId, rating, comment });
    }

    getRatings(teacherId: string): { rating: number; comment?: string }[] {
        return this.ratings.filter(r => r.teacherId === teacherId).map(({ rating, comment }) => ({ rating, comment }));
    }
}