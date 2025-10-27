
import React, { useRef } from 'react';
import { DocumentArrowDownIcon } from './icons/DocumentArrowDownIcon';
import { PhotoIcon } from './icons/PhotoIcon';

interface UploadSectionProps {
    onExcelUpload: (file: File) => void;
    onImageUpload: (file: File) => void;
    imagePreview: string | null;
    isLoading: boolean;
}

const UploadBox: React.FC<{
    icon: React.ReactNode;
    title: string;
    description: string;
    buttonText: string;
    buttonClass: string;
    onBoxClick: () => void;
    extraButton?: React.ReactNode;
}> = ({ icon, title, description, buttonText, buttonClass, onBoxClick, extraButton }) => (
    <div 
        className="bg-white p-6 rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-300 cursor-pointer text-center flex flex-col items-center justify-between"
        onClick={onBoxClick}
    >
        <div>
            <div className="mb-4 text-indigo-500">{icon}</div>
            <h3 className="text-xl font-bold text-slate-800">{title}</h3>
            <p className="text-slate-500 mt-1 mb-4">{description}</p>
        </div>
        <div className="flex flex-col items-center gap-2">
            <button className={`w-full font-bold py-2 px-4 rounded-lg transition-transform transform hover:scale-105 ${buttonClass}`}>
                {buttonText}
            </button>
            {extraButton}
        </div>
    </div>
);


const UploadSection: React.FC<UploadSectionProps> = ({ onExcelUpload, onImageUpload, imagePreview, isLoading }) => {
    const excelInputRef = useRef<HTMLInputElement>(null);
    const imageInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, handler: (file: File) => void) => {
        if (e.target.files && e.target.files[0]) {
            handler(e.target.files[0]);
        }
        e.target.value = ''; // Reset for re-uploading the same file
    };

    const downloadTemplate = (e: React.MouseEvent) => {
        e.stopPropagation();
        const ws = (window as any).XLSX.utils.aoa_to_sheet([
            ['الاسم', 'الرقم القومي', 'تاريخ الميلاد'],
            ['إبراهيم أحمد إبراهيم السيد', '31309171604458', '2013/09/17'],
            ['إبراهيم خالد عبدالله عبد الحاج', '31305061601795', '2013/05/06'],
        ]);
        const wb = (window as any).XLSX.utils.book_new();
        (window as any).XLSX.utils.book_append_sheet(wb, ws, 'الطلاب');
        (window as any).XLSX.writeFile(wb, 'نموذج_بيانات_الطلاب.xlsx');
    };

    return (
        <section>
            <div className="grid md:grid-cols-2 gap-8 mb-6">
                <UploadBox
                    icon={<DocumentArrowDownIcon className="h-12 w-12 mx-auto" />}
                    title="استيراد من Excel"
                    description="ارفع ملف Excel (.xlsx, .xls)"
                    buttonText="اختر ملف Excel"
                    buttonClass="bg-emerald-500 text-white hover:bg-emerald-600"
                    onBoxClick={() => !isLoading && excelInputRef.current?.click()}
                    extraButton={
                        <button 
                            onClick={downloadTemplate}
                            className="text-sm text-emerald-600 hover:text-emerald-800 font-semibold mt-2"
                        >
                            تحميل ملف نموذجي
                        </button>
                    }
                />
                <input
                    type="file"
                    ref={excelInputRef}
                    className="hidden"
                    accept=".xlsx,.xls"
                    onChange={(e) => handleFileChange(e, onExcelUpload)}
                    disabled={isLoading}
                />

                <UploadBox
                    icon={<PhotoIcon className="h-12 w-12 mx-auto" />}
                    title="استيراد من صورة"
                    description="ارفع صورة واضحة لقائمة الطلاب"
                    buttonText="اختر صورة"
                    buttonClass="bg-indigo-600 text-white hover:bg-indigo-700"
                    onBoxClick={() => !isLoading && imageInputRef.current?.click()}
                    extraButton={<p className="text-xs text-slate-400 mt-2">يدعم: JPG, PNG</p>}
                />
                 <input
                    type="file"
                    ref={imageInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, onImageUpload)}
                    disabled={isLoading}
                />
            </div>
            {imagePreview && (
                <div className="mt-8 p-4 bg-white rounded-lg shadow-sm border text-center">
                    <h3 className="font-bold mb-4">معاينة الصورة المرفوعة:</h3>
                    <img src={imagePreview} alt="معاينة الصورة" className="max-w-full max-h-96 mx-auto rounded-md border" />
                </div>
            )}
        </section>
    );
};

export default UploadSection;
