import { AlertTriangle } from 'lucide-react';
import { Student } from '../types/student';

interface DeleteConfirmationProps {
  student: Student | null;
  onConfirm: () => void;
  onCancel: () => void;
  isOpen: boolean;
}

export const DeleteConfirmation = ({ student, onConfirm, onCancel, isOpen }: DeleteConfirmationProps) => {
  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
            <AlertTriangle className="text-red-600" size={24} />
          </div>

          <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">
            Delete Student
          </h3>

          <p className="text-gray-600 text-center mb-6">
            Are you sure you want to delete <span className="font-semibold">{student.name}</span>? This action cannot be undone.
          </p>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
