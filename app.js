// قاعدة بيانات وهمية للأكواد الأصلية المعتمدة
const validCodes = {
    "PERFUME-12345": { name: "عطر الملكي الفاخر - 100 مل", batch: "B-9841", date: "2026-01-15" },
    "LUX-99887": { name: "عطر الياسمين العتيق - 75 مل", batch: "B-4420", date: "2025-11-20" },
    "ROSE-77788": { name: "عطر العود الملكي - 50 مل", batch: "B-1102", date: "2026-03-10" }
};

function verifyCode() {
    const inputVal = document.getElementById('productCode').value.trim();
    const resultDiv = document.getElementById('result');

    if (!inputVal) {
        resultDiv.style.display = 'block';
        resultDiv.className = 'error';
        resultDiv.innerHTML = 'الرجاء إدخال كود المنتج أولاً.';
        return;
    }

    // التحقق من وجود الكود في القاعدة
    if (validCodes[inputVal]) {
        const product = validCodes[inputVal];
        resultDiv.style.display = 'block';
        resultDiv.className = 'success';
        resultDiv.innerHTML = `&lt;strong&gt;✅ منتج أصلي وموثوق!&lt;/strong&gt;&lt;br&gt; اسم العطر: ${product.name}&lt;br&gt; رقم التشغيلة: ${product.batch}&lt;br&gt; تاريخ الإنتاج: ${product.date}`;
    } else {
        resultDiv.style.display = 'block';
        resultDiv.className = 'error';
        resultDiv.innerHTML = '❌ عذراً، هذا الكود غير مسجل أو غير صحيح. يرجى التأكد من الكود أو التواصل مع خدمة العملاء.';
    }
}