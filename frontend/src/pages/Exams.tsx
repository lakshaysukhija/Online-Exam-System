import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Clock, BookOpen, Users } from 'lucide-react';

interface Exam {
  id: string;
  title: string;
  description: string;
  duration: number;
  totalQuestions: number;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'active' | 'completed';
  category: string;
}

const Exams: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Mock data - replace with actual API call
  const exams: Exam[] = [
    {
      id: '1',
      title: 'JavaScript Fundamentals',
      description: 'Test your knowledge of JavaScript basics including variables, functions, and DOM manipulation.',
      duration: 60,
      totalQuestions: 30,
      startDate: '2024-01-15T10:00:00Z',
      endDate: '2024-01-15T11:00:00Z',
      status: 'upcoming',
      category: 'Programming'
    },
    {
      id: '2',
      title: 'React Basics',
      description: 'Evaluate your understanding of React components, state, and props.',
      duration: 45,
      totalQuestions: 25,
      startDate: '2024-01-14T14:00:00Z',
      endDate: '2024-01-14T14:45:00Z',
      status: 'active',
      category: 'Programming'
    },
    {
      id: '3',
      title: 'Database Design',
      description: 'Test your knowledge of database normalization, ER diagrams, and SQL queries.',
      duration: 90,
      totalQuestions: 40,
      startDate: '2024-01-16T09:00:00Z',
      endDate: '2024-01-16T10:30:00Z',
      status: 'upcoming',
      category: 'Database'
    },
    {
      id: '4',
      title: 'Web Security',
      description: 'Assess your understanding of common web vulnerabilities and security best practices.',
      duration: 75,
      totalQuestions: 35,
      startDate: '2024-01-13T13:00:00Z',
      endDate: '2024-01-13T14:15:00Z',
      status: 'completed',
      category: 'Security'
    }
  ];

  const categories = ['all', 'Programming', 'Database', 'Security', 'Networking'];
  const statuses = ['all', 'upcoming', 'active', 'completed'];

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || exam.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || exam.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Available Exams</h1>
        <p className="mt-2 text-gray-600">
          Browse and take exams to test your knowledge in various subjects.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search exams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map(exam => (
          <div key={exam.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{exam.title}</h3>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(exam.status)}`}>
                  {exam.status.charAt(0).toUpperCase() + exam.status.slice(1)}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{exam.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{exam.duration} minutes</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <BookOpen className="h-4 w-4 mr-2" />
                  <span>{exam.totalQuestions} questions</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Users className="h-4 w-4 mr-2" />
                  <span>{exam.category}</span>
                </div>
              </div>

              <div className="text-sm text-gray-500 mb-4">
                <p>Start: {formatDate(exam.startDate)}</p>
                <p>End: {formatDate(exam.endDate)}</p>
              </div>

              <div className="flex space-x-2">
                {exam.status === 'active' && (
                  <Link
                    to={`/exam/${exam.id}`}
                    className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Start Exam
                  </Link>
                )}
                {exam.status === 'upcoming' && (
                  <button
                    disabled
                    className="flex-1 bg-gray-300 text-gray-500 text-center py-2 px-4 rounded-lg cursor-not-allowed"
                  >
                    Not Available Yet
                  </button>
                )}
                {exam.status === 'completed' && (
                  <Link
                    to={`/results?examId=${exam.id}`}
                    className="flex-1 bg-green-600 text-white text-center py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    View Results
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredExams.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No exams found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default Exams;
