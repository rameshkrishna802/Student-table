import { useState, useEffect } from 'react';
import { Plus, Download, GraduationCap } from 'lucide-react';
import { Student, StudentFormData } from './types/student';
import { StudentTable } from './components/StudentTable';
import { StudentForm } from './components/StudentForm';
import { DeleteConfirmation } from './components/DeleteConfirmation';
import { exportToExcel } from './utils/exportExcel';

const initialStudents: Student[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 20,
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    age: 22,
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    age: 21,
  },
];

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | undefined>(undefined);
  const [deletingStudent, setDeletingStudent] = useState<Student | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setStudents(initialStudents);
      setLoading(false);
    }, 800);
  }, []);

  const handleAddStudent = (formData: StudentFormData) => {
    const newStudent: Student = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      age: parseInt(formData.age),
    };

    setStudents(prev => [...prev, newStudent]);
    setIsFormOpen(false);
  };

  const handleEditStudent = (formData: StudentFormData) => {
    if (!editingStudent) return;

    setStudents(prev =>
      prev.map(student =>
        student.id === editingStudent.id
          ? {
              ...student,
              name: formData.name,
              email: formData.email,
              age: parseInt(formData.age),
            }
          : student
      )
    );

    setIsFormOpen(false);
    setEditingStudent(undefined);
  };

  const handleDeleteStudent = () => {
    if (!deletingStudent) return;

    setStudents(prev => prev.filter(student => student.id !== deletingStudent.id));
    setIsDeleteOpen(false);
    setDeletingStudent(null);
  };

  const openAddForm = () => {
    setEditingStudent(undefined);
    setIsFormOpen(true);
  };

  const openEditForm = (student: Student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const openDeleteDialog = (student: Student) => {
    setDeletingStudent(student);
    setIsDeleteOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingStudent(undefined);
  };

  const closeDeleteDialog = () => {
    setIsDeleteOpen(false);
    setDeletingStudent(null);
  };

  const handleExport = () => {
    exportToExcel(students);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <GraduationCap className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Student Management System</h1>
          </div>
          <p className="text-gray-600 ml-14">Manage student records with ease</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={openAddForm}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 shadow-sm"
          >
            <Plus size={20} />
            Add New Student
          </button>

          <button
            onClick={handleExport}
            disabled={students.length === 0}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={20} />
            Export to Excel
          </button>
        </div>

        <StudentTable
          students={students}
          onEdit={openEditForm}
          onDelete={openDeleteDialog}
          loading={loading}
        />

        <StudentForm
          student={editingStudent}
          onSubmit={editingStudent ? handleEditStudent : handleAddStudent}
          onCancel={closeForm}
          isOpen={isFormOpen}
        />

        <DeleteConfirmation
          student={deletingStudent}
          onConfirm={handleDeleteStudent}
          onCancel={closeDeleteDialog}
          isOpen={isDeleteOpen}
        />
      </div>
    </div>
  );
}

export default App;
