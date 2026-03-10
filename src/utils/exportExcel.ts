import { Student } from '../types/student';

export const exportToExcel = (students: Student[], filename: string = 'students.csv') => {
  const headers = ['Name', 'Email', 'Age'];
  const csvContent = [
    headers.join(','),
    ...students.map(student =>
      [student.name, student.email, student.age].join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
