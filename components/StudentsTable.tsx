
import React from 'react';
import type { Student } from '../types';
import { PrinterIcon } from './icons/PrinterIcon';

interface StudentsTableProps {
    students: Student[];
    onEdit: (id: number) => void;
    onDelete: (id: number) => void;
    onPrintSingle: (student: Student) => void;
    onPrintAll: () => void;
}

const StudentsTable: React.FC<StudentsTableProps> = ({ students, onEdit, onDelete, onPrintSingle, onPrintAll }) => {
    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-slate-200">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 sm:mb-0">
                    قائمة الطلاب المستخرجة (<span className="text-indigo-600">{students.length}</span>)
                </h2>
                <button
                    onClick={onPrintAll}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                    <PrinterIcon className="h-5 w-5" />
                    طباعة جميع النماذج
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-right">
                    <thead className="bg-slate-50 border-b-2 border-slate-200">
                        <tr>
                            <th className="p-4 font-bold text-slate-600">م</th>
                            <th className="p-4 font-bold text-slate-600">الاسم</th>
                            <th className="p-4 font-bold text-slate-600">الرقم القومي</th>
                            <th className="p-4 font-bold text-slate-600">تاريخ الميلاد</th>
                            <th className="p-4 font-bold text-slate-600 text-center">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {students.map((student, index) => (
                            <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 text-slate-500">{index + 1}</td>
                                <td className="p-4 font-semibold text-slate-800">{student.name}</td>
                                <td className="p-4 text-slate-600 font-mono" dir="ltr">{student.nationalId}</td>
                                <td className="p-4 text-slate-600">{student.birthDate}</td>
                                <td className="p-4">
                                    <div className="flex items-center justify-center gap-2">
                                        <button onClick={() => onPrintSingle(student)} className="text-slate-500 hover:text-indigo-600 p-2 rounded-md transition-colors" title="طباعة"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7V9h6v3z" clipRule="evenodd" /></svg></button>
                                        <button onClick={() => onEdit(student.id)} className="text-slate-500 hover:text-amber-600 p-2 rounded-md transition-colors" title="تعديل"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg></button>
                                        <button onClick={() => onDelete(student.id)} className="text-slate-500 hover:text-red-600 p-2 rounded-md transition-colors" title="حذف"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentsTable;
