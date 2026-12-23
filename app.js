<script> // اﻟﻣﻌﺗﻣدة اﻷﺻﻠﯾﺔ ﻟﻸﻛواد وھﻣﯾﺔ ﺑﯾﺎﻧﺎت ﻗﺎﻋدة const validCodes = { "PERFUME-12345": { name:  ﻋطر" :batch: "B-9841", date: "2026-01-15" }, "LUX-99887": { name ," ﻣل 100 - اﻟﻔﺎﺧر اﻟﻣﻠﻛﻲ ﻋطر 
" اﻟﻌود ﻋطر " :batch: "B-4420", date: "2025-11-20" }, "ROSE-77788": { name ," ﻣل 75 - اﻟﻌﺗﯾق اﻟﯾﺎﺳﻣﯾ
ن ;} } "batch: "B-1102", date: "2026-03-10 ," ﻣل 50 - اﻟﻣﻠﻛ
ﻲ
function verifyCode() { const inputVal = document.getElementById('productCode').value.trim(); 
const resultDiv = document.getElementById('result'); 
if (!inputVal) { resultDiv.style.display = 'block'; resultDiv.className = 'error'; resultDiv.innerHTML  } ;return ;'. أوﻻً اﻟﻣﻧﺗﺞ ﻛود إدﺧﺎل اﻟرﺟﺎء ' 
= ;if (validCodes[inputVal]) { const product = validCodes[inputVal] اﻟﻘﺎﻋدة ﻓﻲ اﻟﻛود وﺟود ﻣن اﻟﺗﺣﻘق /
/
resultDiv.style.display = 'block'; resultDiv.className = 'success'; resultDiv.innerHTML = 
<strong>
✅ >br<}product.name{$ : اﻟﻌﻄﺮ اﺳﻢ >strong><br/<! وﻣﻮﺛﻮق أﺻﻠﻲ ﻣﻨﺘﺞ
  else } ;}product.date{$ : اﻹﻧﺘﺎج ﺗﺎرﻳﺦ >br<}product.batch{$ : اﻟﺘﺸﻐﻴﻠ