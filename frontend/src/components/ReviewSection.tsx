import React, { useState } from 'react';
import { Star, User } from 'lucide-react';
import type { Review } from '../types';

interface ReviewSectionProps {
  hotelId: number;
}

// Mock reviews - в реальном приложении это будет API запрос
const mockReviews: Review[] = [
  {
    id: 1,
    hotel_id: 1,
    user_id: 1,
    rating: 5,
    comment: 'Отличный отель! Очень чисто, комфортно, хорошее обслуживание.',
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    hotel_id: 1,
    user_id: 2,
    rating: 4,
    comment: 'Хороший отель, но завтрак можно было бы улучшить.',
    created_at: new Date().toISOString(),
  },
];

export const ReviewSection: React.FC<ReviewSectionProps> = ({ hotelId }) => {
  const [reviews] = useState<Review[]>(mockReviews);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  // В реальном приложении здесь будет API вызов
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    // Здесь будет вызов API для создания отзыва
    alert('Функция отзывов будет доступна после подключения к API');
    setShowReviewForm(false);
    setNewReview({ rating: 5, comment: '' });
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Отзывы</h2>
          <div className="flex items-center">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= Math.round(averageRating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-gray-600">
              {averageRating.toFixed(1)} ({reviews.length} отзывов)
            </span>
          </div>
        </div>
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
        >
          Написать отзыв
        </button>
      </div>

      {showReviewForm && (
        <form onSubmit={handleSubmitReview} className="mb-6 pb-6 border-b">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Оценка
            </label>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNewReview({ ...newReview, rating: star })}
                  className="mr-1"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= newReview.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Комментарий
            </label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              rows={4}
              required
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
            >
              Отправить
            </button>
            <button
              type="button"
              onClick={() => {
                setShowReviewForm(false);
                setNewReview({ rating: 5, comment: '' });
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Отмена
            </button>
          </div>
        </form>
      )}

      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="border-b pb-6 last:border-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                  <User className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Пользователь #{review.user_id}</p>
                  <p className="text-sm text-gray-500">
                    {review.created_at &&
                      new Date(review.created_at).toLocaleDateString('ru-RU')}
                  </p>
                </div>
              </div>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= review.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-gray-700">{review.comment}</p>
          </div>
        ))}
      </div>

      {reviews.length === 0 && (
        <p className="text-gray-500 text-center py-8">Пока нет отзывов. Будьте первым!</p>
      )}
    </div>
  );
};





