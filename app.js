// قاعدة بيانات تجريبية للأكواد الأصلية المعتمدة
const validCodes = {
  "PERFUME-12345": { name: "عطر الملكي الفاخر - 100 مل", batch: "B-9841", date: "2026-01-15" },
  "LUX-99887": { name: "عطر الياسمين العتيق - 75 مل", batch: "B-4420", date: "2025-11-20" },
  "ROSE-77788": { name: "عطر العود الملكي - 50 مل", batch: "B-1102", date: "2026-03-10" }
};

function verifyCode(codeInput) {
  const inputVal = (codeInput || "").trim().toUpperCase();
  if (!inputVal) {
    return { ok: false, message: "الرجاء إدخال كود المنتج أولاً." };
  }

  const product = validCodes[inputVal];
  if (!product) {
    return {
      ok: false,
      message: "عذراً، هذا الكود غير مسجل أو غير صحيح. يرجى التأكد من الكود أو التواصل مع خدمة العملاء."
    };
  }

  return {
    ok: true,
    message: `منتج أصلي وموثوق — الاسم: ${product.name} | التشغيلة: ${product.batch} | الإنتاج: ${product.date}`
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const statusEl = document.getElementById("status");
  const btnEl = document.getElementById("checkBtn");

  if (!statusEl || !btnEl) return;

  statusEl.textContent = "جاهز للتحقق.";

  btnEl.addEventListener("click", () => {
    const codeInputEl = document.getElementById("productCode");
    const sampleCode = codeInputEl ? codeInputEl.value : "PERFUME-12345";
    const res = verifyCode(sampleCode);
    statusEl.textContent = (res.ok ? "✅ " : "❌ ") + res.message;
  });
});