import { useMutation, useQueryClient } from '@tanstack/react-query';
import { todoAPI } from '../api/client';

export default function TodoItem({ todo, onEdit }) {
  const queryClient = useQueryClient();

  // Toggle completion mutation
  const toggleMutation = useMutation({
    mutationFn: () => todoAPI.toggleTodo(todo._id),
    onSuccess: () => {
      // Refetch todos after successful toggle
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
    onError: (error) => {
      alert(error.response?.data?.error || 'Failed to toggle todo');
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: () => todoAPI.deleteTodo(todo._id),
    onSuccess: () => {
      // Refetch todos after successful deletion
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
    onError: (error) => {
      alert(error.response?.data?.error || 'Failed to delete todo');
    },
  });

  const handleToggle = () => {
    toggleMutation.mutate();
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      deleteMutation.mutate();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow border border-gray-100">
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          disabled={toggleMutation.isPending}
          className="mt-1 flex-shrink-0 focus:outline-none"
        >
          <div
            className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
              todo.completed
                ? 'bg-green-500 border-green-500'
                : 'border-gray-300 hover:border-green-500'
            } ${toggleMutation.isPending ? 'opacity-50' : ''}`}
          >
            {todo.completed && (
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            )}
          </div>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-medium transition-all ${
              todo.completed
                ? 'line-through text-gray-400'
                : 'text-gray-900'
            }`}
          >
            {todo.title}
          </h3>
          {todo.description && (
            <p
              className={`text-sm mt-1 ${
                todo.completed ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {todo.description}
            </p>
          )}
          <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Created: {new Date(todo.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={onEdit}
            className="px-3 py-1.5 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="px-3 py-1.5 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium disabled:bg-gray-100 disabled:text-gray-400"
          >
            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}