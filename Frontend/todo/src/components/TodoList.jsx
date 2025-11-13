import { useQuery } from '@tanstack/react-query';
import { todoAPI } from '../api/client';
import { todoListSchema } from '../schemas/todoSchema';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';
import { useState } from 'react';

export default function TodoList() {
  const [editingTodo, setEditingTodo] = useState(null);

  // Fetch todos using React Query
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const response = await todoAPI.getTodos();
      // Validate response with Zod schema
      const validated = todoListSchema.parse(response.data);
      return validated.todos;
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800 font-medium">Error loading todos</p>
        <p className="text-red-600 text-sm mt-1">{error.message}</p>
        <button
          onClick={() => refetch()}
          className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  const completedCount = data?.filter((todo) => todo.completed).length || 0;
  const totalCount = data?.length || 0;

  return (
    <div className="space-y-6">
      {/* Stats Card */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">My Todos</h2>
          <div className="text-sm text-gray-600">
            <span className="font-medium text-green-600">{completedCount}</span> of{' '}
            <span className="font-medium">{totalCount}</span> completed
          </div>
        </div>

        {/* Progress Bar */}
        {totalCount > 0 && (
          <div className="mb-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(completedCount / totalCount) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Add/Edit Form */}
        <TodoForm editingTodo={editingTodo} setEditingTodo={setEditingTodo} />
      </div>

      {/* Todo List */}
      <div className="space-y-3">
        {data && data.length > 0 ? (
          data.map((todo) => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onEdit={() => setEditingTodo(todo)}
            />
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="text-gray-400 mb-4">
              <svg
                className="mx-auto h-12 w-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <p className="text-gray-500 text-lg">No todos yet</p>
            <p className="text-gray-400 text-sm mt-1">
              Create your first todo above to get started!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}