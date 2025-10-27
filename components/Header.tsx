
import React from 'react';
import { TableCellsIcon } from './icons/TableCellsIcon';

const Header: React.FC = () => {
    return (
        <header className="mb-8">
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-shrink-0 bg-indigo-600 text-white rounded-full h-16 w-16 flex items-center justify-center">
                    <TableCellsIcon className="h-8 w-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">نموذج الفحص الطبي للطلاب</h1>
                    <p className="text-slate-500 text-lg">استخراج البيانات بسهولة من Excel أو الصور لطباعة النماذج.</p>
                </div>
            </div>

            <div className="bg-indigo-50 border-r-4 border-indigo-500 p-6 rounded-lg">
                <h3 className="font-bold text-indigo-800 mb-2 text-lg">📌 طريقة الاستخدام:</h3>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                    <li><strong>من Excel:</strong> ارفع ملف Excel يحتوي على الأعمدة التالية بالترتيب: الاسم، الرقم القومي، تاريخ الميلاد.</li>
                    <li><strong>من صورة:</strong> ارفع صورة واضحة لقائمة الطلاب تحتوي على الاسم والرقم القومي.</li>
                    <li>بعد استخراج البيانات، يمكنك مراجعتها وتعديل أي أخطاء مباشرة في الجدول.</li>
                    <li>اضغط على زر الطباعة للحصول على نسخة PDF جاهزة من النماذج.</li>
                </ul>
            </div>
        </header>
    );
};

export default Header;
