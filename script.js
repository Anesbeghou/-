const fileInput = document.getElementById('fileInput');
const feed = document.getElementById('feed');
const ADMIN_PASS = "A";

function addPost() {
    const file = fileInput.files[0];
    if (!file) return alert("الرجاء اختيار ملف أولاً (صورة، فيديو، أو PDF)");

    // طلب كلمة السر للنشر
    const password = prompt("أدخل كلمة السر للنشر:");
    if (password !== ADMIN_PASS) {
        alert("كلمة السر خاطئة!");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        let fileType = '';
        if (file.type.includes('image')) fileType = 'image';
        else if (file.type.includes('video')) fileType = 'video';
        else if (file.type.includes('pdf')) fileType = 'pdf';

        const newPost = {
            id: Date.now(),
            src: e.target.result, // رابط البيانات للملف
            type: fileType,
            fileName: file.name,
            likes: 0,
            comments: []
        };

        savePost(newPost);
        renderPost(newPost);
        fileInput.value = ''; // تفريغ الخانة بعد النجاح
    };
    
    reader.readAsDataURL(file);
}

function renderPost(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.id = `post-${post.id}`;

    let mediaContent = '';
    
    // تحديد كيفية عرض الملف بناءً على نوعه
    if (post.type === 'image') {
        mediaContent = `<img src="${post.src}" style="width:100%; border-radius:8px;">`;
    } else if (post.type === 'video') {
        mediaContent = `<video src="${post.src}" controls style="width:100%; border-radius:8px;"></video>`;
    } else if (post.type === 'pdf') {
        mediaContent = `
            <div style="background: #333; padding: 15px; border-radius: 8px; text-align: center;">
                <p style="color: #00ff00;">📄 ملف PDF: ${post.fileName}</p>
                <iframe src="${post.src}" style="width:100%; height:300px; border:none; border-radius:4px;"></iframe>
                <br>
                <a href="${post.src}" target="_blank" style="display:inline-block; margin-top:10px; color:#fff; background:#28a745; padding:5px 10px; text-decoration:none; border-radius:4px;">فتح في نافذة جديدة</a>
            </div>`;
    }

    postDiv.innerHTML = `
        ${mediaContent}
        <div class="post-actions" style="margin-top:10px; display:flex; justify-content:space-between;">
            <button onclick="likePost(${post.id})">❤️ <span id="likes-${post.id}">${post.likes}</span></button>
            <button onclick="deletePost(${post.id})" style="background:#ff4d4d; color:white;">حذف 🗑️</button>
        </div>
        <div class="comment-section" style="margin-top:10px; border-top:1px solid #444; padding-top:10px;">
            <div id="comments-${post.id}">${post.comments.map(c => `<p>💬 ${c}</p>`).join('')}</div>
            <input type="text" class="comment-input" placeholder="تعليق..." onkeypress="if(event.key==='Enter') addComment(this, ${post.id})" style="width:100%; background:#222; color:#fff; border:1px solid #444; padding:5px;">
        </div>
    `;
    feed.prepend(postDiv);
}

// دوال المساعدة (حفظ، حذف، إعجاب)
function savePost(post) {
    const posts = JSON.parse(localStorage.getItem('myPosts') || '[]');
    posts.push(post);
    localStorage.setItem('myPosts', JSON.stringify(posts));
}

function deletePost(id) {
    if (prompt("أدخل كلمة السر للحذف:") === ADMIN_PASS) {
        let posts = JSON.parse(localStorage.getItem('myPosts') || '[]');
        posts = posts.filter(p => p.id !== id);
        localStorage.setItem('myPosts', JSON.stringify(posts));
        document.getElementById(`post-${id}`).remove();
    } else {
        alert("خطأ في كلمة السر!");
    }
}

function likePost(id) {
    let posts = JSON.parse(localStorage.getItem('myPosts') || '[]');
    const post = posts.find(p => p.id === id);
    if(post) {
        post.likes++;
        localStorage.setItem('myPosts', JSON.stringify(posts));
        document.getElementById(`likes-${id}`).innerText = post.likes;
    }
}

function addComment(input, id) {
    if(!input.value) return;
    let posts = JSON.parse(localStorage.getItem('myPosts') || '[]');
    const post = posts.find(p => p.id === id);
    if(post) {
        post.comments.push(input.value);
        localStorage.setItem('myPosts', JSON.stringify(posts));
        document.getElementById(`comments-${id}`).innerHTML += `<p>💬 ${input.value}</p>`;
        input.value = '';
    }
}

// تحميل المنشورات عند البدء
window.onload = () => {
    const savedPosts = JSON.parse(localStorage.getItem('myPosts') || '[]');
    savedPosts.forEach(renderPost);
};


function addPost() {
    // 1. الوصول للعنصر والملف أولاً
    const fileInput = document.getElementById('fileInput');
    const selectedFile = fileInput.files[0];

    // 2. التحقق فوراً: هل اختار المستخدم ملفاً؟
    if (!selectedFile) {
        alert("خطأ: لم تقم باختيار أي ملف! يرجى الضغط على 'Choose File' أولاً.");
        return;
    }

    // 3. الآن نطلب كلمة السر بعد التأكد من وجود الملف
    const password = prompt("أدخل كلمة السر للنشر :");
    if (password !== "A") {
        alert("كلمة السر خاطئة!");
        return;
    }

    // 4. البدء في عملية القراءة والرفع
    const reader = new FileReader();
    
    // إظهار رسالة بسيطة في الكونسول للتأكد من أن العملية بدأت
    console.log("جاري معالجة الملف: " + selectedFile.name);

    reader.onload = function(e) {
        let fileType = '';
        if (selectedFile.type.includes('image')) fileType = 'image';
        else if (selectedFile.type.includes('video')) fileType = 'video';
        else if (selectedFile.type.includes('pdf')) fileType = 'pdf';

        const newPost = {
            id: Date.now(),
            src: e.target.result,
            type: fileType,
            fileName: selectedFile.name,
            likes: 0,
            comments: []
        };

        savePost(newPost);
        renderPost(newPost);
        
        // تفريغ المدخل بعد النجاح
        fileInput.value = '';
        alert("تم النشر بنجاح! 🎉");
    };

    reader.onerror = function() {
        alert("حدث خطأ أثناء قراءة الملف!");
    };

    reader.readAsDataURL(selectedFile);
}



const ADMIN_KEY = "A";

function handleUpload() {
    // 1. الإمساك بالعنصر والملف
    const input = document.getElementById('mainFileInput');
    const file = input.files[0];

    // 2. التحقق من الاختيار
    if (!file) {
        alert("يا صديقي، اختر الملف أولاً ثم اضغط نشر!");
        return;
    }

    // 3. التحقق من الهوية
    const pass = prompt("أدخل كلمة السر  للنشر:");
    if (pass !== ADMIN_KEY) {
        alert("كلمة سر خاطئة!");
        return;
    }

    // 4. معالجة الملف
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = function(e) {
        const fileData = e.target.result;
        let type = "";

        if (file.type.includes("image")) type = "img";
        else if (file.type.includes("video")) type = "vid";
        else if (file.type.includes("pdf")) type = "pdf";

        const post = {
            id: Date.now(),
            data: fileData,
            type: type,
            name: file.name
        };

        // حفظ وعرض
        saveToLocal(post);
        renderToUI(post);
        
        // إعادة تهيئة المدخل
        input.value = "";
        alert("تم النشر بنجاح!");
    };
}

function renderToUI(post) {
    const area = document.getElementById('displayArea');
    const div = document.createElement('div');
    div.style = "margin: 20px; border: 1px solid #444; padding: 10px; border-radius: 8px;";
    div.id = "p-" + post.id;

    let content = "";
    if (post.type === "img") content = `<img src="${post.data}" style="width:100%">`;
    else if (post.type === "vid") content = `<video src="${post.data}" controls style="width:100%"></video>`;
    else if (post.type === "pdf") content = `<embed src="${post.data}" type="application/pdf" width="100%" height="400px" />`;

    div.innerHTML = `
        ${content}
        <p style="color:gray">${post.name}</p>
        <button onclick="deleteMe(${post.id})" style="background:red; color:white; border:none; padding:5px; cursor:pointer">حذف 🗑️</button>
    `;
    area.prepend(div);
}

function saveToLocal(post) {
    let posts = JSON.parse(localStorage.getItem('myPosts') || '[]');
    posts.push(post);
    localStorage.setItem('myPosts', JSON.stringify(posts));
}

function deleteMe(id) {
    if (prompt("كلمة سر الحذف:") === ADMIN_KEY) {
        let posts = JSON.parse(localStorage.getItem('myPosts') || '[]');
        posts = posts.filter(p => p.id !== id);
        localStorage.setItem('myPosts', JSON.stringify(posts));
        document.getElementById("p-" + id).remove();
    }
}

// تحميل عند البداية
window.onload = () => {
    const saved = JSON.parse(localStorage.getItem('myPosts') || '[]');
    saved.forEach(renderToUI);
};





function handleUpload() {
    const input = document.getElementById('mainFileInput');
    const file = input.files[0];

    // 1. التحقق من وجود الملف
    if (!file) {
        alert("يرجى اختيار ملف أولاً!");
        return;
    }

    // 2. التحقق من كلمة السر
    const pass = prompt("أدخل كلمة السر :");
    if (pass !== ADMIN_KEY) {
        alert("كلمة السر خاطئة!");
        return;
    }

    const reader = new FileReader();
    
    reader.onload = function(e) {
        const fileData = e.target.result;
        let fileType = "";

        // فحص نوع الملف بدقة
        if (file.type.startsWith("image/")) {
            fileType = "img";
        } else if (file.type.startsWith("video/")) {
            fileType = "vid";
        } else if (file.type === "application/pdf") {
            fileType = "pdf";
        } else {
            alert("نوع الملف غير مدعوم!");
            return;
        }

        const post = {
            id: Date.now(),
            data: fileData,
            type: fileType,
            name: file.name
        };

        savePost(post);
        renderPost(post);
        input.value = ""; // تفريغ الخانة
    };

    reader.readAsDataURL(file);
}

function renderPost(post) {
    const area = document.getElementById('displayArea');
    const div = document.createElement('div');
    div.id = "p-" + post.id;
    div.style = "border: 1px solid #ccc; margin: 10px; padding: 10px; border-radius: 8px;";

    let htmlContent = "";

    // عرض المحتوى بناءً على النوع المكتشف
    if (post.type === "img") {
        htmlContent = `<img src="${post.data}" style="width:100%;">`;
    } else if (post.type === "vid") {
        htmlContent = `<video src="${post.data}" controls style="width:100%;"></video>`;
    } else if (post.type === "pdf") {
        // عرض الـ PDF داخل إطار أو رابط
        htmlContent = `
            <div style="background: #eee; padding: 10px; text-align: center;">
                <p>📄 مستند PDF: ${post.name}</p>
                <embed src="${post.data}" type="application/pdf" width="100%" height="400px" />
                <br>
                <a href="${post.data}" target="_blank" style="color: blue;">فتح في نافذة جديدة</a>
            </div>`;
    }

    div.innerHTML = `
        ${htmlContent}
        <div style="margin-top: 10px;">
            <button onclick="deletePost(${post.id})" style="background: red; color: white;">حذف 🗑️</button>
        </div>
    `;
    area.prepend(div);
}

// دالتين الحفظ والحذف (بدونهما لن يعمل الكود)
function savePost(post) {
    let posts = JSON.parse(localStorage.getItem('allMedia') || '[]');
    posts.push(post);
    localStorage.setItem('allMedia', JSON.stringify(posts));
}

function deletePost(id) {
    if (prompt("كلمة سر الحذف:") === ADMIN_KEY) {
        let posts = JSON.parse(localStorage.getItem('allMedia') || '[]');
        posts = posts.filter(p => p.id !== id);
        localStorage.setItem('allMedia', JSON.stringify(posts));
        document.getElementById("p-" + id).remove();
    }
}

// تحميل البيانات عند فتح الصفحة
window.onload = () => {
    const saved = JSON.parse(localStorage.getItem('allMedia') || '[]');
    saved.forEach(renderPost);
};





function handleUpload() {
    const input = document.getElementById('mainFileInput');
    const file = input.files[0];

    if (!file) return alert("اختر ملفاً أولاً!");
    if (prompt("كلمة السر للنشر:") !== ADMIN_KEY) return alert("خطأ!");

    const reader = new FileReader();
    reader.onload = function(e) {
        let type = "";
        if (file.type.startsWith("image/")) type = "img";
        else if (file.type.startsWith("video/")) type = "vid";
        else if (file.type === "application/pdf") type = "pdf";

        const post = {
            id: Date.now(),
            data: e.target.result,
            type: type,
            name: file.name,
            likes: 0,        // إعداد العداد ليكون 0 عند النشر
            comments: []      // إعداد مصفوفة فارغة للتعليقات
        };

        savePost(post);
        renderPost(post);
        input.value = "";
    };
    reader.readAsDataURL(file);
}

function renderPost(post) {
    const area = document.getElementById('displayArea');
    const div = document.createElement('div');
    div.id = "p-" + post.id;
    div.style = "border: 1px solid #444; margin: 20px 0; padding: 15px; border-radius: 10px; background: #fff;";

    let media = "";
    if (post.type === "img") media = `<img src="${post.data}" style="width:100%">`;
    else if (post.type === "vid") media = `<video src="${post.data}" controls style="width:100%"></video>`;
    else if (post.type === "pdf") media = `<embed src="${post.data}" type="application/pdf" width="100%" height="300px">`;

    div.innerHTML = `
        ${media}
        <p><strong>${post.name}</strong></p>
        
        <div style="margin: 10px 0;">
            <button onclick="likePost(${post.id})" style="cursor:pointer">❤️ <span id="l-${post.id}">${post.likes}</span></button>
            <button onclick="deletePost(${post.id})" style="background:red; color:white; margin-left:10px;">حذف 🗑️</button>
        </div>

        <div style="background: #f9f9f9; padding: 10px; border-radius: 5px;">
            <div id="c-list-${post.id}" style="max-height: 100px; overflow-y: auto; margin-bottom: 10px;">
                ${post.comments.map(c => `<p style="border-bottom: 1px dotted #ccc; margin: 5px 0;">💬 ${c}</p>`).join('')}
            </div>
            <input type="text" id="c-input-${post.id}" placeholder="اكتب تعليقاً..." style="width: 70%;">
            <button onclick="addComment(${post.id})">إرسال</button>
        </div>
    `;
    area.prepend(div);
}

// دالة الإعجاب (Like)
function likePost(id) {
    let posts = JSON.parse(localStorage.getItem('myMedia') || '[]');
    const post = posts.find(p => p.id === id);
    if (post) {
        post.likes++;
        localStorage.setItem('myMedia', JSON.stringify(posts));
        document.getElementById(`l-${id}`).innerText = post.likes;
    }
}

// دالة التعليق (Comment)
function addComment(id) {
    const input = document.getElementById(`c-input-${id}`);
    if (!input.value) return;

    let posts = JSON.parse(localStorage.getItem('myMedia') || '[]');
    const post = posts.find(p => p.id === id);
    if (post) {
        post.comments.push(input.value);
        localStorage.setItem('myMedia', JSON.stringify(posts));
        
        // تحديث الواجهة فوراً
        const list = document.getElementById(`c-list-${id}`);
        list.innerHTML += `<p style="border-bottom: 1px dotted #ccc; margin: 5px 0;">💬 ${input.value}</p>`;
        input.value = "";
    }
}

// دالة الحفظ والحذف
function savePost(post) {
    let posts = JSON.parse(localStorage.getItem('myMedia') || '[]');
    posts.push(post);
    localStorage.setItem('myMedia', JSON.stringify(posts));
}

function deletePost(id) {
    if (prompt("كلمة سر الحذف:") === ADMIN_KEY) {
        let posts = JSON.parse(localStorage.getItem('myMedia') || '[]');
        posts = posts.filter(p => p.id !== id);
        localStorage.setItem('myMedia', JSON.stringify(posts));
        document.getElementById("p-" + id).remove();
    }
}

window.onload = () => {
    const saved = JSON.parse(localStorage.getItem('myMedia') || '[]');
    saved.forEach(renderPost);
};



function renderPost(post) {
    const area = document.getElementById('displayArea');
    const div = document.createElement('div');
    div.id = "p-" + post.id;
    // تصميم البطاقة
    div.style = "border: 1px solid #444; margin: 20px 0; padding: 15px; border-radius: 12px; background: #fff; box-shadow: 0 4px 8px rgba(0,0,0,0.1);";

    let media = "";
    if (post.type === "img") media = `<img src="${post.data}" style="width:100%; border-radius: 8px;">`;
    else if (post.type === "vid") media = `<video src="${post.data}" controls style="width:100%; border-radius: 8px;"></video>`;
    else if (post.type === "pdf") media = `<embed src="${post.data}" type="application/pdf" width="100%" height="300px" style="border-radius: 8px;">`;

    div.innerHTML = `
        ${media}
        <p style="margin: 10px 0; font-weight: bold; color: #333;">${post.name}</p>
        
        <div style="display: flex; gap: 10px; margin-bottom: 15px;">
            <button onclick="likePost(${post.id})" style="padding: 5px 10px; cursor: pointer; border: 1px solid #ddd; border-radius: 5px; background: #f8f9fa;">❤️ <span id="l-${post.id}">${post.likes}</span></button>
            
            <a href="${post.data}" download="${post.name}" style="text-decoration: none;">
                <button style="padding: 5px 10px; cursor: pointer; border: none; border-radius: 5px; background: #007bff; color: white;">تحميل 📥</button>
            </a>

            <button onclick="deletePost(${post.id})" style="padding: 5px 10px; cursor: pointer; border: none; border-radius: 5px; background: #dc3545; color: white;">حذف 🗑️</button>
        </div>

        <div style="background: #f1f1f1; padding: 10px; border-radius: 8px;">
            <div id="c-list-${post.id}" style="max-height: 120px; overflow-y: auto; margin-bottom: 10px; font-size: 0.9em;">
                ${post.comments.map(c => `<p style="background: white; padding: 5px; border-radius: 4px; margin: 3px 0; border-left: 3px solid #28a745;">💬 ${c}</p>`).join('')}
            </div>
            <div style="display: flex; gap: 5px;">
                <input type="text" id="c-input-${post.id}" placeholder="اكتب تعليقاً..." style="flex: 1; padding: 5px; border: 1px solid #ddd; border-radius: 4px;">
                <button onclick="addComment(${post.id})" style="padding: 5px 10px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer;">إرسال</button>
            </div>
        </div>
    `;
    area.prepend(div);
}