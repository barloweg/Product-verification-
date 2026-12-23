let validCodes = {};

async function loadDatabase() {
  try {
    const response = await fetch("./products.json");
    if (!response.ok) throw new Error("فشل تحميل البيانات");
    validCodes = await response.json();
  } catch (error) {
    console.error("خطأ في تحميل قاعدة البيانات:", error);
  }
}

function verifyCode(codeInput) {
  const inputVal = (codeInput || "").trim().toUpperCase();
  if (!inputVal) {
    return { ok: false, message: "الرجاء إدخال كود المنتج أولاً." };
  }

  const product = validCodes[inputVal];
  if (!product) {
    return {
      ok: false,
      message: "عذراً، هذا الكود غير مسجل أو غير صحيح."
    };
  }

  return {
    ok: true,
    message: `منتج أصلي وموثوق — الاسم: ${product.name} | التشغيلة: ${product.batch} | الإنتاج: ${product.date}`
  };
}

// قراءة الكود من رابط الصفحة (مثلاً: ?code=PERFUME-12345)
function checkUrlParam() {
  const params = new URLSearchParams(window.location.search);
  const codeParam = params.get("code");
  if (codeParam) {
    const codeInputEl = document.getElementById("productCode");
    if (codeInputEl) codeInputEl.value = codeParam;
    return codeParam;
  }
  return null;
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadDatabase();

  const statusEl = document.getElementById("status");
  const btnEl = document.getElementById("checkBtn");
  const codeInputEl = document.getElementById("productCode");

  if (!statusEl || !btnEl) return;

  // التحقق التلقائي إذا كان الرابط يحتوي على كود
  const urlCode = checkUrlParam();
  if (urlCode) {
    statusEl.textContent = "جاري التحقق من الكود...";
    const res = verifyCode(urlCode);
    statusEl.textContent = (res.ok ? "✅ " : "❌ ") + res.message;
  } else {
    statusEl.textContent = "جاهز للتحقق.";
  }

  btnEl.addEventListener("click", () => {
    const sampleCode = codeInputEl ? codeInputEl.value : "";
    const res = verifyCode(sampleCode);
    statusEl.textContent = (res.ok ? "✅ " : "❌ ") + res.message;
  });
});