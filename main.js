// ==========================================================================
// منطق التنقل بين التبويبات (Tab Navigation Logic)
// هذا الجزء مسؤول عن إظهار وإخفاء المحتوى عند الضغط على تبويبات DOM و BOM.
// ==========================================================================

/**
 * دالة لتبديل عرض التبويبات.
 * @param {Event} evt - كائن الحدث (عادةً حدث الضغط على الزر).
 * @param {string} tabName - اسم التبويب المراد عرضه (مثال: 'DOM' أو 'BOM').
 */
const openTab = (evt, tabName) => {
    // بنجيب كل العناصر اللي ليها الكلاس "tab-content" (وهي محتوى التبويبات).
    const tabcontent = document.getElementsByClassName("tab-content");
    // بنلف على كل محتوى تبويب ونخفيه.
    for (let i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // بنجيب كل الأزرار اللي ليها الكلاس "tab-link" (وهي أزرار التبويبات).
    const tablinks = document.getElementsByClassName("tab-link");
    // بنلف على كل زر تبويب ونشيل منه الكلاس "active" عشان نشيل التظليل بتاعه.
    for (let i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // بنعرض التبويب اللي الـ ID بتاعه بيساوي tabName (التبويب اللي المستخدم داس عليه).
    document.getElementById(tabName).style.display = "block";
    // بنضيف الكلاس "active" للزر اللي المستخدم داس عليه عشان يتظلل.
    evt.currentTarget.className += " active";

    // بنغير لون عنوان الصفحة الرئيسي بناءً على التبويب المفتوح.
    const header = document.querySelector(".main-header h1");
    // لو التبويب المفتوح هو DOM، بنستخدم اللون الأساسي بتاع DOM، وإلا بنستخدم لون BOM.
    header.style.color = tabName === 'DOM' ? 'var(--dom-primary)' : 'var(--bom-primary)';
};

// ==========================================================================
// تهيئة الصفحة عند التحميل (Initialization on DOMContentLoaded)
// هذا الجزء بيضمن أن الكود هيشتغل بعد ما كل عناصر الـ HTML تكون اتحملت.
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // بنشغل دالة تهيئة الساعة أول ما الصفحة تحمل.
    initializeClock();
    // بنشغل دالة تهيئة معلومات الشاشة والمتصفح أول ما الصفحة تحمل.
    initializeInfo();

    // بنخلي تبويب DOM هو اللي مفتوح أول ما الصفحة تفتح.
    // بنجيب أول زر تبويب (اللي هو DOM) وبنعمل عليه click وهمي.
    document.querySelector(".tab-link").click();
});

// ==========================================================================
// منطق DOM (Document Object Model Logic)
// هذا الجزء بيتعامل مع عناصر الـ HTML نفسها وتغييرها أو التفاعل معاها.
// ==========================================================================

// --- مثال: تغيير محتوى فقرة (Changing Paragraph Content) ---
// بنجيب العنصر اللي الـ ID بتاعه "myParagraph" ونخزنه في متغير ثابت (const).
const myParagraph = document.getElementById("myParagraph");

/**
 * دالة لتغيير النص داخل الفقرة.
 * بتغير الـ textContent بتاع الفقرة لـ "المحتوى اتغير!".
 */
const changeContent = () => {
    myParagraph.textContent = "المحتوى اتغير!";
};

/**
 * دالة لإرجاع النص الأصلي للفقرة.
 * بترجع الـ textContent بتاع الفقرة لـ "أهلاً بك في عالم الـ DOM!".
 */
const backchange = () => {
    myParagraph.textContent = "أهلاً بك في عالم الـ DOM!";
};

// --- مثال: إضافة وحذف عناصر قائمة (Adding and Removing List Items) ---
/**
 * دالة لإضافة عنصر جديد إلى القائمة.
 * بتنشئ عنصر قائمة (li) جديد وزر حذف خاص بيه.
 */
const addItem = () => {
    // بنجيب القائمة اللي الـ ID بتاعها "myList".
    const list = document.getElementById("myList");
    // بننشئ عنصر قائمة جديد (<li>).
    const newItem = document.createElement('li');
    // بنحط نص جوه العنصر الجديد، وبنستخدم `template literals` عشان نضيف رقم العنصر.
    newItem.textContent = `عنصر ${list.children.length++}`;

    // بننشئ زرار جديد للحذف.
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "حذف";
    // بنضيف كلاس "secondary" للزرار عشان ياخد ستايل معين.
    deleteButton.className = 'secondary';
    // بنضيف مسافة على اليمين للزرار عشان ميبقاش لازق في النص.
    deleteButton.style.marginRight = '10px';
    // بنضيف event listener للزرار عشان لما ندوس عليه يمسح العنصر الأب بتاعه (اللي هو الـ li).
    deleteButton.onclick = () => list.removeChild(newItem);

    // بنضيف زرار الحذف في بداية عنصر القائمة الجديد.
    newItem.prepend(deleteButton);
    // بنضيف عنصر القائمة الجديد (مع زر الحذف اللي جواه) للقائمة الأصلية.
    list.appendChild(newItem);
};

// --- مثال: التفاعل مع المدخلات (Interacting with Inputs) ---
// بنجيب مربع الإدخال اللي الـ ID بتاعه "myInput".
const myInput = document.getElementById("myInput");
// بنجيب العنصر اللي هنعرض فيه الناتج.
const outputParagraph = document.getElementById("output");

// بنضيف event listener لمربع الإدخال عشان نراقب حدث "input" (أي تغيير في محتوى المربع).
// بنستخدم `if(myInput)` عشان نتأكد إن العنصر موجود قبل ما نحاول نضيف عليه event listener.
if(myInput) {
    myInput.addEventListener("input", () => {
        // بنغير الـ textContent بتاع فقرة الناتج عشان يبقى نفس قيمة مربع الإدخال.
        outputParagraph.textContent = myInput.value;
    });
}

// --- مثال: التعامل مع النماذج (Handling Forms) ---
// بنجيب العنصر اللي الـ ID بتاعه "nameInput" (مربع إدخال الاسم).
const nameInput = document.getElementById("nameInput");
// بنجيب العنصر اللي الـ ID بتاعه "formOutput" (فقرة عرض الناتج).
const formOutput = document.getElementById("formOutput");

/**
 * دالة لمعالجة إرسال النموذج.
 * بتجيب الاسم من مربع الإدخال وبتعرض رسالة ترحيب.
 */
const submitForm = () => {
    // بنجيب القيمة اللي المستخدم كتبها في مربع إدخال الاسم.
    const name = nameInput.value;
    // بنعرض رسالة ترحيب في فقرة الناتج. لو الاسم فاضي، بنعرض نص فاضي.
    formOutput.textContent = name ? `أهلاً يا ${name}!` : "";
};

// --- مثال: إنشاء عناصر متعددة (Creating Multiple Elements) ---
// بنجيب الحاوية اللي الـ ID بتاعها "container" اللي هنضيف فيها العناصر الجديدة.
const elementsContainer = document.getElementById("container");

/**
 * دالة لإنشاء 20 فقرة جديدة وإضافتها للصفحة.
 */
const createElements = () => {
    // بنمسح أي عناصر موجودة جوه الحاوية قبل ما نضيف عناصر جديدة عشان ميتكرروش.
    elementsContainer.innerHTML = '';
    // بنعمل حلقة تكرارية من 1 لـ 20.
    for (let i = 1; i <= 20; i++) {
        // بننشئ عنصر فقرة جديد (p) في كل لفة.
        const newElement = document.createElement("p");
        // بنحط نص جوه الفقرة الجديدة مع رقمها.
        newElement.textContent = `فقرة رقم ${i}`;
        // بنضيف الفقرة الجديدة للحاوية.
        elementsContainer.appendChild(newElement);
    }
};

// --- مثال: تغيير الأنماط (Changing Styles) ---
// بنجيب الفقرة اللي الـ ID بتاعها "styleParagraph".
const styleParagraph = document.getElementById("styleParagraph");

/**
 * دالة لتغيير بعض الأنماط (CSS properties) لفقرة معينة.
 */
const changeStyle = () => {
    // بنغير لون الخلفية للون الأساسي بتاع DOM.
    styleParagraph.style.backgroundColor = "var(--dom-primary)";
    // بنغير لون النص للأبيض.
    styleParagraph.style.color = "white";
    // بنضيف مسافة داخلية (padding).
    styleParagraph.style.padding = "10px";
    // بنعمل حواف دائرية.
    styleParagraph.style.borderRadius = "8px";
};

/**
 * دالة لإعادة الأنماط الأصلية للفقرة.
 * بنمسح القيم اللي غيرناها عشان ترجع للقيم الافتراضية أو اللي في الـ CSS الأصلي.
 */
const resetStyle = () => {
    styleParagraph.style.backgroundColor = "";
    styleParagraph.style.color = "";
    styleParagraph.style.padding = "";
    styleParagraph.style.borderRadius = "";
};

// --- مثال: تبديل الكلاس (Toggling Class) ---
// بنجيب الفقرة اللي الـ ID بتاعها "toggleClassParagraph".
const toggleClassParagraph = document.getElementById("toggleClassParagraph");

/**
 * دالة لتبديل كلاس "highlight" على الفقرة.
 * لو الكلاس موجود بيتشال، ولو مش موجود بيضاف.
 */
const toggleClass = () => {
    toggleClassParagraph.classList.toggle("highlight");
};

// --- مثال: أحداث الماوس (Mouse Events) ---
// بنجيب العنصر اللي الـ ID بتاعه "mouseEventBox".
const mouseEventBox = document.getElementById("mouseEventBox");

// بنضيف event listener لحدث "mouseover" (لما الماوس يدخل على العنصر).
mouseEventBox.addEventListener("mouseover", () => {
    // بنضيف كلاس "styled" عشان نغير شكل العنصر.
    mouseEventBox.classList.add("styled");
    // بنغير النص اللي جوه العنصر.
    mouseEventBox.textContent = "الماوس دخل!";
});

// بنضيف event listener لحدث "mouseout" (لما الماوس يخرج من العنصر).
mouseEventBox.addEventListener("mouseout", () => {
    // بنشيل كلاس "styled" عشان نرجع الشكل الأصلي.
    mouseEventBox.classList.remove("styled");
    // بنرجع النص الأصلي.
    mouseEventBox.textContent = "مرر الماوس فوقي!";
});

// --- مثال: التعامل مع الـ Attributes (Handling Attributes) ---
// بنجيب الفقرة اللي الـ ID بتاعها "attributeParagraph".
const attributeParagraph = document.getElementById("attributeParagraph");
// بنجيب الفقرة اللي الـ ID بتاعها "attributeOutput" لعرض الناتج.
const attributeOutput = document.getElementById("attributeOutput");

/**
 * دالة لجلب قيمة attribute معين من عنصر.
 * بتجيب قيمة الـ "data-info" attribute وبتعرضها.
 */
const getAttribute = () => {
    // بنستخدم `getAttribute()` عشان نجيب قيمة الـ attribute.
    const info = attributeParagraph.getAttribute("data-info");
    attributeOutput.textContent = `قيمة الـ Attribute هي: ${info}`;
};

/**
 * دالة لتغيير قيمة attribute معين لعنصر.
 * بتغير قيمة الـ "data-info" attribute.
 */
const setAttribute = () => {
    // بنستخدم `setAttribute()` عشان نغير قيمة الـ attribute.
    attributeParagraph.setAttribute("data-info", "تم تغيير المعلومة!");
    attributeOutput.textContent = "تم تحديث قيمة الـ Attribute.";
};

// --- مثال: التنقل في الـ DOM (DOM Traversal) ---
// بنجيب العنصر اللي الـ ID بتاعه "child2" (الابن المستهدف).
const child2 = document.getElementById("child2");

/**
 * دالة لتظليل العنصر الأب للعنصر المستهدف.
 * بتستخدم `parentElement` عشان توصل للأب.
 */
const highlightParent = () => {
    // بنوصل للعنصر الأب وبنبدل عليه كلاس "highlight".
    child2.parentElement.classList.toggle("highlight");
};

/**
 * دالة لتظليل العناصر الأخوة للعنصر المستهدف.
 * بتلف على كل الأبناء بتوع الأب وبتستثني العنصر المستهدف.
 */
const highlightSiblings = () => {
    // بنجيب العنصر الأب للعنصر المستهدف.
    const parent = child2.parentElement;
    // بنلف على كل الأبناء بتوع الأب.
    for (const child of parent.children) {
        // لو العنصر الحالي مش هو العنصر المستهدف (child2)، بنبدل عليه كلاس "highlight".
        if (child.id !== 'child2') {
            child.classList.toggle("highlight");
        }
    }
};

// --- مثال: إنشاء وحذف عناصر متقدمة (Creating and Removing Advanced Elements) ---
// بنجيب الحاوية اللي الـ ID بتاعها "newElementsContainer".
const newElementsContainer = document.getElementById("newElementsContainer");

/**
 * دالة لإنشاء عنصر `div` جديد يحتوي على عنوان وزر حذف.
 */
const createAdvancedElement = () => {
    // بننشئ عنصر `div` جديد.
    const newDiv = document.createElement("div");
    // بنضيفله كلاس عشان ياخد ستايل معين.
    newDiv.className = "advanced-element";
    // بنحط محتوى HTML جوه الـ `div` باستخدام `innerHTML`.
    newDiv.innerHTML = `<h3>عنصر متقدم</h3><p>تم إنشاؤه بالـ JS.</p>`;

    // بننشئ زرار للحذف.
    const removeButton = document.createElement("button");
    removeButton.textContent = "إزالة";
    removeButton.className = 'secondary';
    // لما ندوس على الزرار، بنمسح الـ `div` كله من الـ DOM باستخدام `remove()`.
    removeButton.onclick = () => newDiv.remove();

    // بنضيف زرار الحذف جوه الـ `div` الجديد.
    newDiv.appendChild(removeButton);
    // بنضيف الـ `div` الجديد (مع كل اللي جواه) للحاوية الرئيسية.
    newElementsContainer.appendChild(newDiv);
};

// ==========================================================================
// منطق BOM (Browser Object Model Logic)
// هذا الجزء بيتعامل مع خصائص المتصفح نفسه، زي النافذة، التاريخ، الموقع، وهكذا.
// ==========================================================================

// --- مثال: الساعة الديجيتال (Digital Clock) ---
// بنجيب العنصر اللي الـ ID بتاعه "clock".
const clockElement = document.getElementById('clock');

/**
 * دالة لتهيئة الساعة الديجيتال.
 * بتحدث الوقت كل ثانية باستخدام `setInterval`.
 */
const initializeClock = () => {
    // بنتأكد إن العنصر موجود في الصفحة قبل ما نحاول نستخدمه.
    if (clockElement) {
        // بنستخدم `setInterval` عشان ننفذ دالة معينة كل فترة زمنية (هنا 1000 ميللي ثانية = 1 ثانية).
        setInterval(() => {
            // بنجيب الوقت والتاريخ الحالي.
            const now = new Date();
            // دالة مساعدة عشان نضيف صفر في الأول لو الرقم أقل من 10 (مثال: 05 بدلاً من 5).
            const format = (num) => String(num).padStart(2, '0');
            // بنعرض الوقت في صيغة "ساعات:دقائق:ثواني" باستخدام `template literals`.
            clockElement.textContent = `${format(now.getHours())}:${format(now.getMinutes())}:${format(now.getSeconds())}`;
        }, 1000);
    }
};

// --- مثال: معلومات الشاشة والمتصفح (Screen and Navigator Info) ---
// بنجيب الحاويات اللي هنعرض فيها المعلومات.
const screenInfoContainer = document.getElementById('screen-info-container');
const navigatorInfoContainer = document.getElementById('navigator-info-container');
const locationInfo = document.getElementById('location-info');

/**
 * دالة لتهيئة وعرض معلومات عن الشاشة والمتصفح والموقع الحالي.
 * بتستخدم كائنات `screen`, `navigator`, و `location`.
 */
const initializeInfo = () => {
    // بنعرض معلومات الشاشة.
    if (screenInfoContainer) {
        // بنحط معلومات الشاشة مباشرة جوه الـ HTML بتاع الحاوية.
        screenInfoContainer.innerHTML = `
            <div class="info-item">عرض الشاشة: <strong>${screen.width}px</strong></div>
            <div class="info-item">طول الشاشة: <strong>${screen.height}px</strong></div>
        `;
    }

    // بنعرض معلومات المتصفح.
    if (navigatorInfoContainer) {
        navigatorInfoContainer.innerHTML = `
            <div class="info-item">لغة المتصفح: <strong>${navigator.language}</strong></div>
            <div class="info-item">الكوكيز مفعلة: <strong>${navigator.cookieEnabled ? 'نعم' : 'لا'}</strong></div>
        `;
    }

    // بنعرض معلومات عن الرابط الحالي.
    if (locationInfo) {
        locationInfo.innerHTML = `<strong>الرابط:</strong> ${location.hostname}`;
    }
};

// --- مثال: دوال التحكم بالنافذة (Window Control Functions) ---
// متغير لتخزين مرجع للنافذة الجديدة اللي هنفتحها.
let newWindow;

/**
 * دالة لفتح نافذة متصفح جديدة.
 * بتستخدم `window.open()` لفتح نافذة بأبعاد محددة وكتابة محتوى بداخلها.
 */
const openNewWindow = () => {
    // `window.open(URL, name, features)`
    // هنا بنفتح نافذة فاضية، وبنديها اسم "newWindow"، وبنحدد عرضها وطولها.
    newWindow = window.open('', 'newWindow', 'width=400,height=300');
    // بنكتب محتوى HTML جوه النافذة الجديدة.
    newWindow.document.write('<h1>نافذة جديدة!</h1><button onclick="window.close()">اغلقني</button>');
};

/**
 * دالة لإغلاق النافذة الحالية.
 * بتستخدم `window.close()`.
 * ملاحظة: قد لا تعمل في كل المتصفحات أو على كل النوافذ لأسباب أمنية (فقط النوافذ اللي تم فتحها بالـ JS).
 */
const closeCurrentWindow = () => {
    window.close();
};

/**
 * دالة لتغيير حجم النافذة الجديدة.
 * بتستخدم `resizeTo()` لتغيير أبعاد النافذة.
 */
const resizeWindow = () => {
    // بنتأكد إن فيه نافذة جديدة مفتوحة قبل ما نحاول نغير حجمها.
    if (newWindow) {
        // `resizeTo(width, height)` بتغير حجم النافذة لأبعاد معينة.
        newWindow.resizeTo(600, 400);
        // `focus()` بتخلي النافذة دي هي اللي في الواجهة (active).
        newWindow.focus();
    }
};

// --- مثال: دوال التحكم بالرابط (Location Control Functions) ---
/**
 * دالة لإعادة تحميل الصفحة الحالية.
 * بتستخدم `location.reload()`.
 */
const reloadPage = () => {
    location.reload();
};

/**
 * دالة للتوجه إلى موقع جوجل.
 * بتغير الـ URL بتاع الصفحة الحالية لـ `https://www.google.com`.
 */
const redirectToGoogle = () => {
    location.href = 'https://www.google.com';
};

// --- مثال: دوال سجل التصفح (History Control Functions) ---
/**
 * دالة للرجوع إلى الصفحة السابقة في سجل التصفح.
 * بتستخدم `history.back()`.
 */
const goBack = () => {
    history.back();
};

/**
 * دالة للذهاب إلى الصفحة التالية في سجل التصفح.
 * بتستخدم `history.forward()`.
 */
const goForward = () => {
    history.forward();
};

// --- مثال: دوال النوافذ المنبثقة (Popup Functions) ---
// بنجيب العنصر اللي الـ ID بتاعه "popup-output" لعرض ناتج التفاعلات.
const popupOutput = document.getElementById('popup-output');

/**
 * دالة لعرض نافذة تنبيه (Alert).
 * بتعرض رسالة بسيطة للمستخدم ولا تتطلب منه إدخال.
 */
const showSimpleAlert = () => {
    // `window.alert()` بتعرض رسالة للمستخدم ولازم يدوس OK عشان تختفي.
    window.alert('هذا تنبيه بسيط!');
    // بنعرض رسالة في فقرة الناتج عشان نوضح إن التنبيه ظهر.
    if(popupOutput) popupOutput.textContent = 'تم عرض تنبيه Alert.';
};

/**
 * دالة لعرض نافذة تأكيد (Confirm).
 * بتعرض رسالة للمستخدم مع زرين (OK و Cancel) وبتجيب ناتج اختياره.
 */
const showConfirmBox = () => {
    // `window.confirm()` بتعرض رسالة مع زرين OK و Cancel. بترجع `true` لو داس OK و `false` لو داس Cancel.
    const result = window.confirm('هل أنت متأكد؟');
    // بنعرض النتيجة في فقرة الناتج بناءً على اختيار المستخدم.
    if(popupOutput) popupOutput.textContent = result ? 'لقد ضغطت على OK.' : 'لقد ضغطت على Cancel.';
};

/**
 * دالة لعرض نافذة إدخال (Prompt).
 * بتعرض رسالة للمستخدم مع مربع نص لإدخال بيانات.
 */
const showPromptBox = () => {
    // `window.prompt()` بتعرض رسالة مع مربع نص. بترجع النص اللي المستخدم كتبه أو `null` لو داس Cancel.
    const name = window.prompt('من فضلك أدخل اسمك:', 'زائر'); // "زائر" هي القيمة الافتراضية.
    if (popupOutput) {
        // بنتحقق لو المستخدم كتب اسم (مش null ومش نص فاضي).
        if (name != null && name !== "") {
            popupOutput.textContent = `أهلاً بك يا ${name}!`;
        } else {
            popupOutput.textContent = 'لم تقم بإدخال اسم.';
        }
    }
};

// --- مثال: دوال الأحداث المؤقتة (Timing Events Functions) ---
// بنجيب الفقرة اللي الـ ID بتاعها "timed-message".
const timedMessage = document.getElementById('timed-message');

/**
 * دالة لعرض رسالة بعد فترة زمنية محددة.
 * بتستخدم `setTimeout()`.
 */
const delayedMessage = () => {
    if(timedMessage) {
        timedMessage.textContent = 'انتظر 3 ثواني...';
        // `setTimeout()` بتنفذ دالة معينة مرة واحدة بعد فترة زمنية محددة (هنا 3000 ميللي ثانية = 3 ثواني).
        setTimeout(() => {
            timedMessage.textContent = 'ظهرت الرسالة بعد 3 ثواني!';
        }, 3000);
    }
};