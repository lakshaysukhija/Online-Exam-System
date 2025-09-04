import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, XCircle, Clock, BarChart3, ArrowLeft, Download, Share2 } from 'lucide-react';

interface ExamResult {
  examId: string;
  examTitle: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeTaken: number;
  completedAt: string;
  questions: QuestionResult[];
}

interface QuestionResult {
  id: string;
  text: string;
  options: string[];
  userAnswer: number;
  correctAnswer: number;
  isCorrect: boolean;
}

const ExamResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [result, setResult] = useState<ExamResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get result data from URL params or simulate API call
    const examId = searchParams.get('examId');
    const score = searchParams.get('score');
    const total = searchParams.get('total');
    const correct = searchParams.get('correct');

    if (examId && score && total && correct) {
      // Simulate API call to get detailed results
      setTimeout(() => {
        const mockResult: ExamResult = {
          examId,
          examTitle: 'JavaScript Fundamentals',
          score: parseFloat(score),
          totalQuestions: parseInt(total),
          correctAnswers: parseInt(correct),
          timeTaken: 45, // minutes
          completedAt: new Date().toISOString(),
          questions: [
            {
              id: '1',
              text: 'What is the correct way to declare a variable in JavaScript?',
              options: [
                'var x = 5;',
                'variable x = 5;',
                'v x = 5;',
                'declare x = 5;'
              ],
              userAnswer: 0,
              correctAnswer: 0,
              isCorrect: true
            },
            {
              id: '2',
              text: 'Which method is used to add an element to the end of an array?',
              options: [
                'push()',
                'pop()',
                'shift()',
                'unshift()'
              ],
              userAnswer: 0,
              correctAnswer: 0,
              isCorrect: true
            },
            {
              id: '3',
              text: 'What does the typeof operator return for an array?',
              options: [
                'array',
                'object',
                'Array',
                'undefined'
              ],
              userAnswer: 2,
              correctAnswer: 1,
              isCorrect: false
            },
            {
              id: '4',
              text: 'How do you create a function in JavaScript?',
              options: [
                'function myFunction()',
                'function:myFunction()',
                'function = myFunction()',
                'function => myFunction()'
              ],
              userAnswer: 0,
              correctAnswer: 0,
              isCorrect: true
            },
            {
              id: '5',
              text: 'What is the result of 2 + "2" in JavaScript?',
              options: [
                '4',
                '22',
                'NaN',
                'Error'
              ],
              userAnswer: 1,
              correctAnswer: 1,
              isCorrect: true
            }
          ]
        };
        setResult(mockResult);
        setLoading(false);
      }, 1000);
    } else {
      setLoading(false);
    }
  }, [searchParams]);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 90) return 'Excellent! Outstanding performance!';
    if (score >= 80) return 'Great job! Well done!';
    if (score >= 70) return 'Good work! Keep it up!';
    if (score >= 60) return 'Not bad! Room for improvement.';
    return 'Keep practicing! You can do better next time.';
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${remainingMinutes}m`;
    }
    return `${remainingMinutes}m`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center py-12">
        <XCircle className="mx-auto h-12 w-12 text-red-500" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No results found</h3>
        <p className="mt-1 text-sm text-gray-500">
          The exam results you're looking for don't exist.
        </p>
        <Link
          to="/exams"
          className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          Browse Exams
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/exams"
          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Exams
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Exam Results</h1>
        <p className="mt-2 text-gray-600">
          {result.examTitle} - Completed on {formatDate(result.completedAt)}
        </p>
      </div>

      {/* Score Overview */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <div className="text-center">
          <div className={`text-6xl font-bold ${getScoreColor(result.score)} mb-4`}>
            {result.score.toFixed(1)}%
          </div>
          <p className="text-lg text-gray-600 mb-2">{getScoreMessage(result.score)}</p>
          <p className="text-sm text-gray-500">
            {result.correctAnswers} out of {result.totalQuestions} questions correct
          </p>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Score</p>
              <p className="text-2xl font-semibold text-gray-900">{result.score.toFixed(1)}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Correct Answers</p>
              <p className="text-2xl font-semibold text-gray-900">{result.correctAnswers}/{result.totalQuestions}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Time Taken</p>
              <p className="text-2xl font-semibold text-gray-900">{formatTime(result.timeTaken)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Question Review */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Question Review</h3>
            <div className="flex space-x-2">
              <button className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </button>
              <button className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </button>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {result.questions.map((question, index) => (
              <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium text-gray-900">
                    Question {index + 1}
                  </h4>
                  <div className="flex items-center">
                    {question.isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4">{question.text}</p>
                
                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className={`p-3 rounded-lg border-2 ${
                        optionIndex === question.correctAnswer
                          ? 'border-green-500 bg-green-50'
                          : optionIndex === question.userAnswer && !question.isCorrect
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                          optionIndex === question.correctAnswer
                            ? 'border-green-500 bg-green-500'
                            : optionIndex === question.userAnswer && !question.isCorrect
                            ? 'border-red-500 bg-red-500'
                            : 'border-gray-300'
                        }`}>
                          {optionIndex === question.correctAnswer && (
                            <div className="w-1.5 h-1.5 bg-white rounded-full mx-auto mt-0.5"></div>
                          )}
                          {optionIndex === question.userAnswer && !question.isCorrect && (
                            <div className="w-1.5 h-1.5 bg-white rounded-full mx-auto mt-0.5"></div>
                          )}
                        </div>
                        <span className={`${
                          optionIndex === question.correctAnswer
                            ? 'text-green-800 font-medium'
                            : optionIndex === question.userAnswer && !question.isCorrect
                            ? 'text-red-800 font-medium'
                            : 'text-gray-700'
                        }`}>
                          {option}
                        </span>
                        {optionIndex === question.correctAnswer && (
                          <span className="ml-2 text-xs text-green-600 font-medium">Correct Answer</span>
                        )}
                        {optionIndex === question.userAnswer && !question.isCorrect && (
                          <span className="ml-2 text-xs text-red-600 font-medium">Your Answer</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Link
          to="/exams"
          className="flex-1 sm:flex-none inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          Take Another Exam
        </Link>
        <Link
          to="/results"
          className="flex-1 sm:flex-none inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          View All Results
        </Link>
      </div>
    </div>
  );
};

export default ExamResults;
