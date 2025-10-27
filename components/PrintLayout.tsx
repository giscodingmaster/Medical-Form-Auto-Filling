
import React from 'react';
import type { Student } from '../types';

interface PrintLayoutProps {
    students: Student[];
    classGrade: string;
}

const FormPage: React.FC<{ student: Student, classGrade: string, isLast: boolean }> = ({ student, classGrade, isLast }) => {
    return (
        <div className={`page ${!isLast ? 'page-break' : ''}`} style={{
            width: '210mm', minHeight: '297mm', margin: '10mm auto', background: 'white',
            padding: '15px 25px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', fontFamily: 'Arial, sans-serif',
            fontSize: '13px', lineHeight: 1.25
        }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ textAlign: 'right', flex: 1, paddingRight: '15px' }}>
                    <h1 style={{ fontSize: '16px', marginBottom: '3px', fontWeight: 'bold', color: '#000' }}>الهيئة العامة للتأمين الصحي</h1>
                    <h2 style={{ fontSize: '14px', fontWeight: 'normal' }}>الإدارة العامة لطب الأطفال وطلاب المدارس</h2>
                </div>
            </div>
            <div style={{ borderBottom: '1px solid #000', padding: '2px 0', marginBottom: '8px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                <label>تاريخ الفحص :</label> 
                <span style={{width: '25px', borderBottom: '1px solid #000', textAlign: 'center', margin: '0 2px'}}>&nbsp;</span> / <span style={{width: '25px', borderBottom: '1px solid #000', textAlign: 'center', margin: '0 2px'}}>&nbsp;</span> / <span style={{width: '40px', borderBottom: '1px solid #000', textAlign: 'center', margin: '0 2px'}}>&nbsp;</span>
            </div>
            <h2 style={{ textAlign: 'center', fontSize: '18px', fontWeight: 'bold', margin: '10px 0', textDecoration: 'underline' }}>نموذج الفحص</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '10px' }}>
                <div>
                    <div className="info-line"><label>الفرع :</label><input type="text" value="الغربية" readOnly /></div>
                    <div className="info-line"><label>الاسم ( رباعي ) :</label><input type="text" value={student.name || ''} readOnly /></div>
                    <div className="info-line"><label>الرقم القومى :</label><input type="text" value={student.nationalId || ''} readOnly /></div>
                    <div className="info-line"><label>العنوان :</label><input type="text" value="مسجدوصيف" readOnly /></div>
                    <div className="info-line" style={{ border: 'none' }}><label>اسم المدرسة :</label><input type="text" value="الشهيد عبدالرحمن محسب خطابي" readOnly /></div>
                </div>
                <div>
                    <div className="info-line"><label>المنطقة :</label><input type="text" value="الثالثة" readOnly /></div>
                    <div className="info-line"><label>تاريخ الميلاد :</label><input type="text" value={student.birthDate || ''} readOnly /></div>
                    <div className="info-line"><label>النوع :</label><input type="text" readOnly /></div>
                    <div className="info-line"><label>رقم موبايل ولي الامر :</label><input type="text" readOnly /></div>
                    <div className="info-line" style={{ border: 'none' }}><label>الفصل الدراسي :</label><input type="text" value={classGrade || ''} readOnly /></div>
                </div>
            </div>
            <h3 className="section-title">الفحص الشامل</h3>
            <div className="measurements">
                <div className="field"><label>الطول :</label><input type="text" readOnly /></div>
                <div className="field"><label>الوزن :</label><input type="text" readOnly /></div>
            </div>
            <table className="vision-table">
                <tbody>
                    <tr><td rowSpan={2} className="label">الفحص</td><td colSpan={2}>العين اليمنى</td><td colSpan={2}>العين اليسرى</td></tr>
                    <tr><td>بدون نظارة</td><td>نظارة</td><td>بدون نظارة</td><td>نظارة</td></tr>
                    <tr><td style={{ height: '25px' }}></td><td></td><td></td><td></td><td></td></tr>
                </tbody>
            </table>
            <div className="eye-conditions">
                <span>أمراض العيون :</span><span className="condition-box">حول</span><span className="condition-box">ارتخاء بالجفن</span><span className="condition-box">بروز بالعينين</span><span className="condition-box">عتامة بالقرنية</span><span className="condition-box">كتاراكت</span>
            </div>
            <h3 className="section-title">الفحص الإكلينيكى</h3>
            <div className="clinical-section">
                <div className="exam-item"><span className="label">١ - الحالة العامة :</span><span className="option-box">جيدة</span><span className="option-box">نحافة</span><span className="option-box">بدانة</span><span className="option-box">وجة شاحب</span><span className="option-box">وجة منتوي</span></div>
                <div className="exam-item"><span className="label">٢ الرأس :</span><span className="option-box">حشرات</span><span className="option-box">قراع</span><div className="subsection"><span>حجم الرأس :</span><span className="option-box">طبيعي</span><span className="option-box">غير طبيعي</span></div></div>
                <div className="exam-item"><span className="label">٣ - المنطق والتخاطب :</span><span className="option-box">تلعثم او تهتهة</span><span className="option-box">خفيف</span></div>
                <div className="exam-item"><span className="label">٤ - الفم والبلوزتين والحلق :</span><span className="option-box">شفة أرنبية</span><span className="option-box">شق بالحلق</span><span className="option-box">تضخم بالوزتين</span><span className="option-box">افرحات بالسان</span><span className="option-box">التصاق بالسان</span></div>
                <div className="exam-item"><span className="label">٥ - الاذن :</span><span className="option-box">صعف بالسمع</span><span className="option-box">افرازات بالاذن</span></div>
                <div className="exam-item"><span className="label">٦ - الرقبة :</span><span className="option-box">تضخم بالغدة الدرقية</span><span className="option-box">تضخم بالغدد الليمفاوية</span></div>
                <div className="exam-item"><span className="label">٧ الصدر :</span><span className="option-box">القصبة الهوائية مركزية ومتوسطة بالرقبة</span><span className="option-box">أصوات غير طبيعية</span></div>
                <div className="exam-item"><span className="label">٨ - القلب :</span><span className="option-box">نبض سريع</span><span className="option-box">ضربات القلب غير منتظمة</span><span className="option-box">لغط بالقلب</span></div>
                <div className="exam-item"><span className="label">٩ - البطن :</span><span className="option-box">فتق بجدار البطن</span><span className="option-box">تضخم بالكبد</span><span className="option-box">تضخم بالطحال</span><span className="option-box">استسقاء بالبطن</span></div>
                <div className="exam-item"><span className="label">١٠ - الجهاز البولى التناسلي :</span><span className="option-box">تبول لا ارادى</span><div className="subsection"><span>بالنسبة للاناث :</span><span className="option-box">الدورة الشهرية منتظمة</span></div></div>
                <div className="exam-item" style={{ marginRight: '230px' }}><span>بالنسبة للذكور :</span><span className="option-box">خصية معلقة</span><span className="option-box">فتق في كيس الصفن</span></div>
                <div className="exam-item"><span className="label">١١ - الجهاز الحركى والعصبي والعضلات :</span><span className="option-box">عيوب بالمشي</span><span className="option-box">ضعف بالعضلات</span><span className="option-box">تشوه بالعضلات</span></div>
                <div className="exam-item" style={{ marginRight: '295px' }}><span className="option-box">حركات لا ارادية</span><span className="option-box">تشنجات متكررة</span><span className="option-box">تشوهات بالأطراف</span><span className="option-box">انحناء او تقوس بالعمود الفقرى</span></div>
                <div className="exam-item"><span className="label">١٢ - الجلد :</span><span className="option-box">طفح بالجلد</span><span className="option-box">بهاق</span><span className="option-box">لون الجلد اصفر</span></div>
                <div className="exam-item"><span className="label">١٣ : أجهزة تعويضية :</span><span className="option-box">نظارة طبية</span><span className="option-box">سماعة اذن</span><span className="option-box">أطراف صناعية</span></div>
                <div className="exam-item"><span className="label">- التشخيص المبدئى :</span><span className="option-box">سليم</span><span className="option-box">مريض</span><div className="subsection"><span>نوع المرض</span><input type="text" style={{ border: 'none', borderBottom: '1px solid #000', width: '150px', marginRight: '5px' }} readOnly /></div></div>
            </div>
            <div className="bottom-section">
                <div className="bottom-field"><label>: أمراض مزمنة</label><input type="text" readOnly/></div>
                <div className="signature-area"><label>توقيع الطبيب</label><div className="box"></div></div>
            </div>
            
            <style jsx>{`
                .info-line { display: flex; border-bottom: 1px solid #000; padding: 3px 0; margin-bottom: 1px; align-items: center; }
                .info-line label { margin-left: 8px; white-space: nowrap; font-size: 13px; }
                .info-line input { border: none; flex: 1; background: transparent; font-size: 13px; outline: none; text-align: right; }
                .section-title { text-align: center; font-size: 16px; font-weight: bold; margin: 15px 0 10px 0; text-decoration: underline; }
                .measurements { display: flex; gap: 80px; margin: 8px 0; }
                .measurements .field { display: flex; align-items: center; }
                .measurements label { margin-left: 8px; }
                .measurements input { width: 120px; border: none; border-bottom: 1px solid #000; text-align: right; padding-right: 5px; }
                .vision-table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                .vision-table td { border: 1px solid #000; padding: 4px; text-align: center; font-size: 12px; }
                .eye-conditions { display: flex; align-items: center; gap: 3px; margin: 8px 0; flex-wrap: wrap; }
                .condition-box { border: 1px solid #000; padding: 3px 8px; font-size: 12px; }
                .clinical-section { margin: 8px 0 0 0; }
                .exam-item { display: flex; align-items: flex-start; margin: 4px 0; gap: 3px; flex-wrap: wrap; }
                .exam-item .label { margin-left: 5px; font-size: 13px; }
                .option-box { border: 1px solid #000; padding: 2px 6px; font-size: 12px; }
                .subsection { display: flex; align-items: center; gap: 3px; flex-wrap: wrap; margin-right: 15px; }
                .bottom-section { margin-top: 12px; display: flex; justify-content: space-between; align-items: flex-start; }
                .bottom-field { display: flex; align-items: center; gap: 5px; }
                .bottom-field input { border: none; border-bottom: 1px solid #000; width: 200px; }
                .signature-area label { display: block; margin-bottom: 3px; font-weight: bold; }
                .signature-area .box { border-bottom: 1px solid #000; height: 20px; width: 200px; }
            `}</style>
        </div>
    );
};

const PrintLayout: React.FC<PrintLayoutProps> = ({ students, classGrade }) => {
    return (
        <div id="print-section">
            {students.map((student, index) => (
                <FormPage 
                    key={student.id} 
                    student={student} 
                    classGrade={classGrade} 
                    isLast={index === students.length - 1} 
                />
            ))}
        </div>
    );
};

export default PrintLayout;
