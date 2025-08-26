import { useNavigate } from 'react-router-dom';

export default function StudentDashboard() {
  const navigate = useNavigate();

  const cards = [
    { label: 'Courses', to: '/student/home/courses' },
    { label: 'Quizzes', to: '/student/home/quizzes' },
    { label: 'Performance', to: '/student/home/performance' },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Welcome to the Learning Platform</h1>
      <p className="text-gray-600">Browse and enroll in courses, take quizzes, and track your performance.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            onClick={() => navigate(card.to)}
            className="bg-white rounded shadow p-4 cursor-pointer hover:shadow-lg transition"
          >
            <div className="text-gray-500 text-sm">{card.label}</div>
            <div className="text-3xl font-bold">→</div>
          </div>
        ))}
      </div>
    </div>
  );
}
