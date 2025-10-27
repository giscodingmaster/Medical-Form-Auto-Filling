
import React, { useState, useCallback, useEffect } from 'react';
import type { Student, AlertInfo } from './types';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import StudentsTable from './components/StudentsTable';
import Alert from './components/Alert';
import Spinner from './components/Spinner';
import PrintLayout from './components/PrintLayout';

// Make Tesseract and XLSX globally available from CDN
declare const Tesseract: any;
declare const XLSX: any;

const App: React.FC = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('جاري معالجة البيانات...');
    const [alert, setAlert] = useState<AlertInfo | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const [printData, setPrintData] = useState<{ students: Student[], classGrade: string } | null>(null);

    useEffect(() => {
        if (printData) {
            window.print();
            setPrintData(null); // Reset after printing
        }
    }, [printData]);

    const showAlert = (type: 'success' | 'error' | 'info', message: string) => {
        setAlert({ type, message });
    };

    const handleExcelUpload = useCallback(async (file: File) => {
        setLoading(true);
        setLoadingMessage('جاري قراءة ملف Excel...');
        setImagePreview(null);
        setAlert(null);

        try {
            const data = await file.arrayBuffer();
            const workbook = XLSX.read(data);
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });

            const newStudents: Student[] = [];
            for (let i = 1; i < jsonData.length; i++) {
                const row = jsonData[i];
                if (row && row.length >= 2) {
                    const name = String(row[0] || '').trim();
                    const nationalId = String(row[1] || '').trim();
                    let birthDate = row[2];
                    
                    if (typeof birthDate === 'number') { // Handle Excel date format
                        const date = XLSX.SSF.parse_date_code(birthDate);
                        birthDate = `${date.y}/${String(date.m).padStart(2, '0')}/${String(date.d).padStart(2, '0')}`;
                    } else {
                        birthDate = String(birthDate || '').trim();
                    }

                    if (name && nationalId) {
                        newStudents.push({ id: Date.now() + i, name, nationalId, birthDate });
                    }
                }
            }

            if (newStudents.length === 0) {
                showAlert('error', 'لم يتم العثور على بيانات صالحة في ملف Excel.');
            } else {
                setStudents(newStudents);
                showAlert('success', `تم استخراج ${newStudents.length} طالب بنجاح ✓`);
            }
        } catch (err) {
            console.error('Excel Error:', err);
            showAlert('error', 'حدث خطأ في قراءة ملف Excel. تأكد من صحة التنسيق.');
        } finally {
            setLoading(false);
        }
    }, []);
    
    const handleImageUpload = useCallback(async (file: File) => {
        setLoading(true);
        setLoadingMessage('جاري قراءة الصورة واستخراج النصوص...');
        setAlert(null);

        const reader = new FileReader();
        reader.onload = (e) => setImagePreview(e.target?.result as string);
        reader.readAsDataURL(file);

        try {
            const worker = await Tesseract.createWorker('ara');
            const { data: { text } } = await worker.recognize(file);
            await worker.terminate();

            const lines = text.split('\n');
            const extractedStudents: Student[] = [];
            const nationalIdPattern = /\b\d{14}\b/g;
            const hasArabic = /[\u0600-\u06FF]/;

            lines.forEach((line, index) => {
                const trimmedLine = line.trim();
                const nationalIds = trimmedLine.match(nationalIdPattern);

                if (nationalIds && nationalIds[0]) {
                    const nationalId = nationalIds[0];
                    let name = trimmedLine.split(nationalId)[0].trim();
                    // Clean up name
                    name = name.replace(/^\d+[\s.-]*/, '').replace(/[|]/g, '').trim();

                    if (name && name.length > 5 && hasArabic.test(name)) {
                         // Basic date extraction from ID
                        const century = nationalId.startsWith('2') ? '19' : '20';
                        const year = century + nationalId.substring(1, 3);
                        const month = nationalId.substring(3, 5);
                        const day = nationalId.substring(5, 7);
                        const birthDate = `${year}/${month}/${day}`;

                        extractedStudents.push({ id: Date.now() + index, name, nationalId, birthDate });
                    }
                }
            });

            if (extractedStudents.length === 0) {
                showAlert('error', 'لم يتم التعرف على بيانات طلاب. تأكد من وضوح الصورة وجودتها.');
            } else {
                setStudents(extractedStudents);
                showAlert('success', `تم استخراج ${extractedStudents.length} طالب بنجاح ✓`);
            }
        } catch (err) {
            console.error('OCR Error:', err);
            showAlert('error', 'حدث خطأ أثناء التعرف على النص في الصورة.');
        } finally {
            setLoading(false);
        }
    }, []);

    const handleEditStudent = (id: number) => {
        const student = students.find(s => s.id === id);
        if (!student) return;

        const newName = prompt('تعديل الاسم:', student.name);
        if (newName === null) return;

        const newNationalId = prompt('تعديل الرقم القومي:', student.nationalId);
        if (newNationalId === null) return;
        
        const newBirthDate = prompt('تعديل تاريخ الميلاد:', student.birthDate);
        if (newBirthDate === null) return;

        setStudents(students.map(s => s.id === id ? { ...s, name: newName.trim(), nationalId: newNationalId.trim(), birthDate: newBirthDate.trim() } : s));
    };

    const handleDeleteStudent = (id: number) => {
        if (window.confirm('هل أنت متأكد من حذف هذا الطالب؟')) {
            setStudents(students.filter(s => s.id !== id));
        }
    };

    const handlePrint = (studentsToPrint: Student[]) => {
        const classGrade = prompt('الرجاء إدخال الفصل الدراسي للطباعة:', 'الأول الابتدائي');
        if (classGrade !== null) {
            setPrintData({ students: studentsToPrint, classGrade: classGrade.trim() });
        }
    };
    
    return (
        <div className="bg-slate-50 min-h-screen text-slate-800">
            <main className="container mx-auto p-4 md:p-8">
                <Header />
                <UploadSection 
                    onExcelUpload={handleExcelUpload} 
                    onImageUpload={handleImageUpload} 
                    imagePreview={imagePreview}
                    isLoading={loading}
                />
                {loading && <Spinner message={loadingMessage} />}

                <div className="mt-4 h-16">
                  {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
                </div>

                {students.length > 0 && (
                    <StudentsTable
                        students={students}
                        onEdit={handleEditStudent}
                        onDelete={handleDeleteStudent}
                        onPrintSingle={(student) => handlePrint([student])}
                        onPrintAll={() => handlePrint(students)}
                    />
                )}
            </main>
            {printData && <PrintLayout students={printData.students} classGrade={printData.classGrade} />}
        </div>
    );
};

export default App;
