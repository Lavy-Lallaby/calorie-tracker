// ==========================================================================
// addons.js — โมดูลตัวช่วยอัจฉริยะ (Whey Booster, Outdoor Mode, Dinner Tetris, ตู้เย็น & เทียบโปรตีน)
// ==========================================================================

window.pantryItems = JSON.parse(localStorage.getItem('fitTracker_pantry') || 'null') || [
    { id: 'pt_1', name: 'อกไก่ต้ม (100g)', qty: 4, unit: 'ชิ้น', lowAlert: 2 },
    { id: 'pt_2', name: 'ไข่ต้ม (1 ฟอง)', qty: 8, unit: 'ฟอง', lowAlert: 3 },
    { id: 'pt_3', name: 'เวย์โปรตีนไอโซเลต (1 สกู๊ป)', qty: 30, unit: 'สกู๊ป', lowAlert: 5 }
];

window.savedWheyBrands = JSON.parse(localStorage.getItem('fitTracker_whey_brands') || 'null') || [
    {
        id: 'wh_matell_choc',
        name: 'MATELL 100% Whey Isolate (Double Chocolate)',
        scoopGrams: 30,
        protein: 27,
        calories: 118,
        carbs: 1,
        sugar: 0,
        fat: 0,
        sodium: 85,
        waterMl: 275
    }
];

window.savedRecipes = JSON.parse(localStorage.getItem('fitTracker_recipes') || 'null') || [
    // ================= ของคาว (SAVORY) =================
    {
        id: 'rcp_krapao_water',
        name: 'กะเพราอกไก่ผัดน้ำ (คลีน)',
        category: 'savory',
        ingredients: [
            'อกไก่สับหรือหั่นชิ้น 150-200 กรัม',
            'พริกขี้หนู + กระเทียมโขลก ตามชอบ',
            'ใบกะเพรา 1 กำมือ',
            'น้ำเปล่า 3-4 ช้อนโต๊ะ (ใช้แทนน้ำมัน)',
            'ซอสหอยนางรมโลว์โซเดียม 1 ช้อนโต๊ะ',
            'ซีอิ๊วขาวโลว์โซเดียม 1 ช้อนชา',
            'น้ำตาลหล่อฮังก๊วย/หญ้าหวาน เล็กน้อย (ไม่ใส่ก็ได้)'
        ],
        steps: [
            'ตั้งกระทะเทฟลอนไฟกลาง ใส่น้ำเปล่า 2 ช้อนโต๊ะ รอเดือด',
            'ใส่พริกกระเทียมลงผัดในน้ำจนหอม',
            'ใส่อกไก่ลงรวนจนสุก ถ้าแห้งให้เติมน้ำเปล่าทีละนิด',
            'ปรุงรสด้วยซอสหอยนางรม ซีอิ๊วขาว และสารให้ความหวาน ผัดให้เข้ากัน',
            'ใส่ใบกะเพรา ปิดไฟ คลุกให้ใบสลด พร้อมตักเสิร์ฟ'
        ]
    },
    {
        id: 'rcp_garlic_chicken',
        name: 'อกไก่กระเทียมพริกไทย (10 นาทีเสร็จ)',
        category: 'savory',
        ingredients: [
            'อกไก่หั่นเต๋าหรือสไลซ์บาง 150 กรัม',
            'กระเทียมสับ 1 ช้อนโต๊ะ',
            'พริกไทยดำป่น 1 ช้อนชา',
            'ซีอิ๊วขาว 1 ช้อนชา + ซอสหอยนางรม 1 ช้อนชา',
            'น้ำเปล่าเล็กน้อยสำหรับผัด'
        ],
        steps: [
            'หมักอกไก่กับซีอิ๊วขาว ซอสหอยนางรม และพริกไทยดำ ทิ้งไว้ 5-10 นาที',
            'ตั้งกระทะไฟกลาง ใส่น้ำเปล่าเล็กน้อย แล้วใส่กระเทียมสับลงผัดให้หอม',
            'ใส่อกไก่ลงผัดจนสุกทั่วและน้ำงวดลงเล็กน้อย',
            'โรยพริกไทยดำเพิ่มก่อนตักขึ้น กินคู่กับข้าวกล้องและไข่ต้ม'
        ]
    },
    {
        id: 'rcp_tuna_omelette',
        name: 'ข้าวไข่ข้นทูน่า (เมนูวันทำงาน)',
        category: 'savory',
        ingredients: [
            'ไข่ไก่ 2 ฟอง',
            'ทูน่าในน้ำแร่/ซุปญี่ปุ่น 1/2 กระป๋อง (บีบน้ำออก)',
            'นมจืดหรือนมถั่วเหลืองไม่หวาน 2 ช้อนโต๊ะ',
            'ซีอิ๊วขาว 1/2 ช้อนชา',
            'ต้นหอมซอย (ถ้ามี)'
        ],
        steps: [
            'ตอกไข่ ตีรวมกับนมและซีอิ๊วขาวให้เข้ากัน',
            'ใส่เนื้อทูน่าที่บีบน้ำออกแล้วลงไปคนเบาๆ',
            'ตั้งกระทะเทฟลอนไฟอ่อน-กลาง (ทาน้ำมันบางๆ หรือไม่ใส่ก็ได้)',
            'เทไข่ลงกระทะ ใช้ตะหลิวคนเบาๆ จากขอบเข้าตรงกลาง พอไข่เริ่มเซ็ตตัวแบบเยิ้มๆ ให้ปิดไฟ',
            'ตักราดบนข้าวกล้องร้อนๆ โรยต้นหอมซอย'
        ]
    },
    {
        id: 'rcp_tuna_salad',
        name: 'สลัดทูน่างาดำคีโต',
        category: 'savory',
        ingredients: [
            'ผักสลัดตามชอบ 1 ชามใหญ่',
            'ซีเล็กทูน่า (ในน้ำแร่/ซุปญี่ปุ่น) 1 กระป๋อง บีบน้ำออก',
            'สลัดครีมงาดำสูตรคีโต 1-2 ช้อนโต๊ะ',
            'ไข่ต้ม 1 ฟอง หรือถั่วแระญี่ปุ่น (เพิ่มโปรตีน)'
        ],
        steps: [
            'ล้างผักสลัดให้สะอาด สะเด็ดน้ำให้แห้งเพื่อให้ผักกรอบ',
            'จัดผักใส่ชาม โปะด้วยเนื้อทูน่าที่บีบน้ำออกแล้ว และไข่ต้ม/ถั่วแระ',
            'ราดสลัดครีมงาดำคีโต คลุกเคล้าให้เข้ากันพร้อมทาน'
        ]
    },
    {
        id: 'rcp_eggroll',
        name: 'ไข่ม้วนญี่ปุ่น (นุ่มเนียน)',
        category: 'savory',
        ingredients: [
            'ไข่ไก่ 2-3 ฟอง',
            'น้ำเปล่าหรือนมจืด 1 ช้อนโต๊ะ (ช่วยให้ไข่นุ่ม)',
            'ซีอิ๊วขาวหรือผงปรุงรส เล็กน้อย',
            'น้ำมันพืชเล็กน้อย (สำหรับเช็ดกระทะ)'
        ],
        steps: [
            'ตอกไข่ใส่ชาม ใส่น้ำเปล่าและเครื่องปรุง ตีให้เข้ากัน (กรองผ่านกระชอนถ้าอยากได้เนื้อเนียน)',
            'ตั้งกระทะไฟอ่อน ทาน้ำมันบางๆ ด้วยกระดาษทิชชู่',
            'เทไข่ลงไปแค่ 1/3 ของชาม กลอกให้ทั่วกระทะ',
            'พอไข่เริ่มสุกแต่หน้ายังฉ่ำเล็กน้อย ค่อยๆ ม้วนจากฝั่งหนึ่งไปอีกฝั่ง',
            'ดันไข่ม้วนไว้ขอบกระทะ เทไข่ส่วนที่เหลือเพิ่มลงไป ยกไข่ม้วนให้ไข่ใหม่ไหลลอดใต้ฐาน แล้วม้วนทบต่อจนหมด'
        ]
    },

    // ================= ของหวาน / ของว่าง (DESSERT) =================
    {
        id: 'rcp_overnight_oats',
        name: 'Overnight Oats (เตรียมคืนนี้ กินเช้าวันทำงาน)',
        category: 'dessert',
        ingredients: [
            'ข้าวโอ๊ตแบบละเอียด (Quick Oats) 4-5 ช้อนโต๊ะ',
            'นมถั่วเหลืองไม่หวาน / นมโอ๊ต 150 ml',
            'เม็ดเจีย 1 ช้อนชา',
            'โยเกิร์ตธรรมชาติ 2 ช้อนโต๊ะ (เพิ่มความครีมมี่)',
            'กล้วยหอมหั่นแว่น หรือผลไม้ตระกูลเบอร์รี่'
        ],
        steps: [
            'ใส่ข้าวโอ๊ต เม็ดเจีย โยเกิร์ต และนมลงในแก้วหรือกระปุกที่มีฝาปิด',
            'คนให้เข้ากันดี ปิดฝาแล้วแช่ตู้เย็นทิ้งไว้ข้ามคืน (อย่างน้อย 4-6 ชั่วโมง)',
            'ตอนเช้าหยิบออกมา โปะหน้าด้วยกล้วยหอมหรือผลไม้สด ทานได้ทันที'
        ]
    },
    {
        id: 'rcp_greek_yogurt',
        name: 'กรีกโยเกิร์ตผลไม้ & อัลมอนด์',
        category: 'dessert',
        ingredients: [
            'กรีกโยเกิร์ต (รสธรรมชาติไม่เติมน้ำตาล) 1 ถ้วย',
            'ผลไม้สดหั่นเต๋า (ส้มโอ / แอปเปิ้ล / เบอร์รี่)',
            'อัลมอนด์อบหรือกราโนล่าคลีน 1 ช้อนโต๊ะ',
            'น้ำผึ้ง 1/2 ช้อนชา (ใส่หรือไม่ใส่ก็ได้)'
        ],
        steps: [
            'ตักกรีกโยเกิร์ตใส่ถ้วย',
            'วางผลไม้สดและโรยอัลมอนด์ด้านบน',
            'ราดน้ำผึ้งบางๆ เพิ่มความหอม พร้อมทานเป็นของว่างช่วงบ่าย'
        ]
    },

    // ================= เครื่องดื่ม (DRINK) =================
    {
        id: 'rcp_whey_beanwell',
        name: 'เวย์โปรตีน Beanwell + เม็ดเจีย (สูตรหลังเวท)',
        category: 'drink',
        ingredients: [
            'เวย์โปรตีน 1 สกู๊ป (~30-35 กรัม)',
            'Beanwell 1 กล่อง (แช่เย็นจัด)',
            'เม็ดเจีย 1 ช้อนโต๊ะ',
            'น้ำเย็นจัด 50-100 ml'
        ],
        steps: [
            'เท Beanwell และน้ำเย็นลงในแก้วเชคก่อน (กันผงเวย์ติดก้นแก้ว)',
            'ตักเวย์โปรตีน 1 สกู๊ปลงไป ปิดฝาแล้วเขย่าให้ละลายเนียน',
            'ใส่เม็ดเจียลงไปคนหรือเขย่าเบาๆ',
            'ทิ้งไว้ประมาณ 10-15 นาทีให้เม็ดเจียพองตัวก่อนดื่ม (หรือแช่เม็ดเจียกับน้ำไว้ก่อนเวท)'
        ]
    },
    {
        id: 'rcp_iced_americano',
        name: 'อเมริกาโน่เย็น (แก้ง่วงวันทำงาน / ช่วง IF)',
        category: 'drink',
        ingredients: [
            'กาแฟดำ (เอสเปรสโซ่ 1-2 ช็อต หรือกาแฟผง 1-2 ช้อนชา)',
            'น้ำร้อน 50 ml (สำหรับละลายกาแฟ)',
            'น้ำเย็นจัด 150 ml',
            'น้ำแข็งเต็มแก้ว'
        ],
        steps: [
            'ชงกาแฟกับน้ำร้อนให้ละลายดี',
            'ใส่น้ำแข็งเต็มแก้ว แล้วเทน้ำเย็นลงไป 3/4 ของแก้ว',
            'ค่อยๆ เทกาแฟด้านบนเพื่อแยกชั้นสวยๆ (0 kcal ดื่มช่วงฟาสติ้งได้)'
        ]
    },
    {
        id: 'rcp_matcha_soy',
        name: 'มัทฉะลาเต้นมถั่วเหลืองไม่หวาน',
        category: 'drink',
        ingredients: [
            'ผงมัทฉะแท้ 100% 1 ช้อนชา (3-4 กรัม)',
            'น้ำอุ่น (ไม่เดือดจัด) 40 ml',
            'นมถั่วเหลืองไม่หวาน / Beanwell 150 ml',
            'น้ำแข็ง'
        ],
        steps: [
            'ตีผงมัทฉะกับน้ำอุ่นจนละลายเนียนไม่มีเม็ด',
            'ใส่น้ำแข็งและเทนมถั่วเหลืองลงในแก้ว',
            'เทมัทฉะที่ตีไว้ราดด้านบน คนให้เข้ากันก่อนดื่ม'
        ]
    }
];

let activeRecipeCategory = 'all';
let recipeSearchQuery = '';
let isRecipeFormOpen = false;
let editingRecipeId = null;
let expandedRecipeId = null;
let selectedWheyId = localStorage.getItem('fitTracker_selected_whey') || window.savedWheyBrands[0]?.id || '';
let isAddingWheyFormOpen = false;
let savedProteinDeals = JSON.parse(localStorage.getItem('fitTracker_pvs_deals') || '[]');
let tetrisSeed = 0;

// ------------------------------------------
// 1. Entry Point สำหรับ Render หน้า Add-ons ทั้งหมด
// ------------------------------------------
function renderAddonsPage() {
    renderRecipeBookCard();
    renderWheyBoosterCard();
    renderOutdoorTripCard();
    renderDinnerTetrisCard();
    renderPantryCard();
    renderSavedProteinDeals();
}

function saveAddonsAndSync() {
    localStorage.setItem('fitTracker_recipes', JSON.stringify(window.savedRecipes)); // <-- เพิ่มบรรทัดนี้
    localStorage.setItem('fitTracker_pantry', JSON.stringify(window.pantryItems));
    localStorage.setItem('fitTracker_whey_brands', JSON.stringify(window.savedWheyBrands));
    localStorage.setItem('fitTracker_selected_whey', selectedWheyId);
    localStorage.setItem('fitTracker_pvs_deals', JSON.stringify(savedProteinDeals));
    if (typeof saveDataAndSync === 'function') saveDataAndSync();
}

// ------------------------------------------
// 1.5 ตัวคำนวณเวย์โปรตีนเติมเต็ม (Smart Whey Booster)
// ------------------------------------------
function getRemainingProteinToday() {
    const dayData = getDayData(currentDateKey);
    let usedProt = 0;
    Object.values(dayData.meals || {}).forEach(list => {
        (list || []).forEach(i => { usedProt += Number(i.protein || 0); });
    });
    const targetProt = Number(userGoals.proteinMin) || 96;
    return Math.max(0, fmtPrecise(targetProt - usedProt, 1));
}

function selectWheyBrand(id) {
    selectedWheyId = id;
    saveAddonsAndSync();
    renderWheyBoosterCard();
}

function toggleAddWheyForm() {
    isAddingWheyFormOpen = !isAddingWheyFormOpen;
    renderWheyBoosterCard();
}

function fillMissingProteinToWhey() {
    const rem = getRemainingProteinToday();
    const input = document.getElementById('whey-target-prot');
    if (input) {
        input.value = rem > 0 ? rem : 27;
        calcWheyBooster();
    }
}

function deleteSavedWheyBrand(id) {
    if (window.savedWheyBrands.length <= 1) {
        alert('ควรมีเวย์เก็บไว้อย่างน้อย 1 รายการครับ');
        return;
    }
    window.savedWheyBrands = window.savedWheyBrands.filter(w => w.id !== id);
    if (selectedWheyId === id) selectedWheyId = window.savedWheyBrands[0].id;
    saveAddonsAndSync();
    renderWheyBoosterCard();
}

function saveNewWheyBrand() {
    const name = (document.getElementById('new-wh-name')?.value || '').trim();
    const scoopGrams = Math.max(1, parseFloat(document.getElementById('new-wh-grams')?.value) || 30);
    const protein = Math.max(1, parseFloat(document.getElementById('new-wh-prot')?.value) || 25);
    const calories = Math.max(0, parseFloat(document.getElementById('new-wh-cal')?.value) || Math.round(protein * 4.5));
    const carbs = Math.max(0, parseFloat(document.getElementById('new-wh-carbs')?.value) || 1);
    const sugar = Math.max(0, parseFloat(document.getElementById('new-wh-sugar')?.value) || 0);
    const fat = Math.max(0, parseFloat(document.getElementById('new-wh-fat')?.value) || 0);
    const sodium = Math.max(0, parseFloat(document.getElementById('new-wh-sodium')?.value) || 80);
    const waterMl = Math.max(50, parseFloat(document.getElementById('new-wh-water')?.value) || 275);

    if (!name) {
        alert('กรุณาใส่ชื่อยี่ห้อ / รสชาติเวย์ก่อนบันทึกครับ');
        return;
    }

    const newBrand = {
        id: 'wh_' + Date.now(),
        name,
        scoopGrams,
        protein,
        calories,
        carbs,
        sugar,
        fat,
        sodium,
        waterMl
    };

    window.savedWheyBrands.unshift(newBrand);
    selectedWheyId = newBrand.id;
    isAddingWheyFormOpen = false;
    saveAddonsAndSync();
    renderWheyBoosterCard();
}

async function handleWheyScanFile(inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;

    const statusEl = document.getElementById('whey-scan-status');
    if (statusEl) {
        statusEl.classList.remove('hidden');
        statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin text-purple-400"></i> กำลังอ่านข้อมูลฉลาก/บาร์โค้ดเวย์...`;
    }

    // 1. ลองสแกนบาร์โค้ดจากรูปภาพผ่าน BarcodeDetector + OpenFoodFacts
    let barcodeFound = '';
    if ('BarcodeDetector' in window) {
        try {
            const bitmap = await createImageBitmap(file);
            const detector = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
            const barcodes = await detector.detect(bitmap);
            if (barcodes && barcodes.length > 0) {
                barcodeFound = barcodes[0].rawValue;
                if (statusEl) statusEl.innerHTML = `<i class="fa-solid fa-barcode text-emerald-400"></i> พบบาร์โค้ด ${barcodeFound} กำลังดึงข้อมูล...`;
                const res = await fetch(`https://world.openfoodfacts.org/api/v0/product/${barcodeFound}.json`);
                const json = await res.json();
                if (json.status === 1 && json.product) {
                    const p = json.product;
                    const n = p.nutriments || {};
                    const srv = parseFloat(p.serving_quantity) || 30;
                    const ratio = srv / 100;
                    if (document.getElementById('new-wh-name')) document.getElementById('new-wh-name').value = p.product_name_th || p.product_name || `Whey (${barcodeFound})`;
                    if (document.getElementById('new-wh-grams')) document.getElementById('new-wh-grams').value = srv;
                    if (n.proteins_100g && document.getElementById('new-wh-prot')) document.getElementById('new-wh-prot').value = fmtPrecise(n.proteins_100g * ratio, 1);
                    if (n['energy-kcal_100g'] && document.getElementById('new-wh-cal')) document.getElementById('new-wh-cal').value = Math.round(n['energy-kcal_100g'] * ratio);
                    if (n.carbohydrates_100g && document.getElementById('new-wh-carbs')) document.getElementById('new-wh-carbs').value = fmtPrecise(n.carbohydrates_100g * ratio, 1);
                    if (n.sugars_100g && document.getElementById('new-wh-sugar')) document.getElementById('new-wh-sugar').value = fmtPrecise(n.sugars_100g * ratio, 1);
                    if (n.fat_100g && document.getElementById('new-wh-fat')) document.getElementById('new-wh-fat').value = fmtPrecise(n.fat_100g * ratio, 1);
                    if (statusEl) statusEl.innerHTML = `✅ ดึงข้อมูลจากบาร์โค้ด <b>${barcodeFound}</b> สำเร็จ! ตรวจสอบตัวเลขแล้วกดบันทึกได้เลย`;
                    return;
                }
            }
        } catch (err) {
            console.warn('Barcode scan fallback:', err);
        }
    }

    // 2. Fallback: ใช้ Gemini Vision API อ่านฉลากโภชนาการจากรูปภาพ
    try {
        const apiKey = (localStorage.getItem('fitTracker_gemini_key') || (typeof GEMINI_API_KEY !== 'undefined' ? GEMINI_API_KEY : '')).trim();
        if (apiKey) {
            const base64 = await resizeImageToBase64(file, 800);
            const modelName = (typeof resolveWorkingGeminiModel === 'function')
                ? await resolveWorkingGeminiModel(apiKey)
                : 'gemini-2.5-flash';

            const prompt = `อ่านข้อมูลฉลากโภชนาการเวย์โปรตีนในรูปนี้ แล้วตอบเป็น JSON เท่านั้น ห้ามมีข้อความอื่น: {"name":"ชื่อยี่ห้อ/รส","scoopGrams":30,"protein":27,"calories":120,"carbs":1,"sugar":0,"fat":0,"sodium":80}`;
            const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: 'image/jpeg', data: base64 } }] }],
                    generationConfig: { response_mime_type: "application/json" }
                })
            });

            const rawText = await resp.text();
            const data = JSON.parse(rawText);
            if (!resp.ok) throw new Error(data?.error?.message || `HTTP ${resp.status}`);

            const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const jsonMatch = txt.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const parsed = JSON.parse(jsonMatch[0]);
                if (parsed.name && document.getElementById('new-wh-name')) document.getElementById('new-wh-name').value = parsed.name;
                if (parsed.scoopGrams && document.getElementById('new-wh-grams')) document.getElementById('new-wh-grams').value = parsed.scoopGrams;
                if (parsed.protein && document.getElementById('new-wh-prot')) document.getElementById('new-wh-prot').value = parsed.protein;
                if (parsed.calories && document.getElementById('new-wh-cal')) document.getElementById('new-wh-cal').value = parsed.calories;
                if (parsed.carbs !== undefined && document.getElementById('new-wh-carbs')) document.getElementById('new-wh-carbs').value = parsed.carbs;
                if (parsed.sugar !== undefined && document.getElementById('new-wh-sugar')) document.getElementById('new-wh-sugar').value = parsed.sugar;
                if (parsed.fat !== undefined && document.getElementById('new-wh-fat')) document.getElementById('new-wh-fat').value = parsed.fat;
                if (parsed.sodium !== undefined && document.getElementById('new-wh-sodium')) document.getElementById('new-wh-sodium').value = parsed.sodium;
                if (statusEl) statusEl.innerHTML = `✅ AI อ่านข้อมูลฉลากเรียบร้อย! ตรวจสอบความถูกต้องแล้วกดบันทึกได้เลย`;
                return;
            }
        }
    } catch (e) {
        console.warn('Vision label scan error:', e);
        if (statusEl) {
            statusEl.innerHTML = `⚠️ อ่านฉลากอัตโนมัติไม่สำเร็จ (${e.message}) — กรอกค่าโปรตีน/สกู๊ปด้านล่าง 1 ครั้ง ระบบจะจำไว้ให้เลือกใช้ตลอดครับ`;
            return;
        }
    }

    if (statusEl) {
        statusEl.innerHTML = `⚠️ ไม่พบข้อมูลอัตโนมัติ (หรือยังไม่ได้ใส่ Gemini API Key) กรุณากรอกค่าโปรตีน/สกู๊ปด้านล่าง 1 ครั้ง ระบบจะจำไว้ให้ตลอดครับ`;
    }
}

function calcWheyBooster() {
    const brand = window.savedWheyBrands.find(w => w.id === selectedWheyId) || window.savedWheyBrands[0];
    const targetProt = parseFloat(document.getElementById('whey-target-prot')?.value);
    const resultEl = document.getElementById('whey-calc-result');
    if (!brand || !resultEl) return;

    if (!targetProt || targetProt <= 0) {
        resultEl.innerHTML = `<div class="text-center text-slate-400 py-1">ระบุปริมาณโปรตีนที่ต้องการ หรือกดปุ่ม <b>"ดึงโปรตีนที่ขาดวันนี้"</b> ด้านบน</div>`;
        return;
    }

    const scoops = fmtPrecise(targetProt / brand.protein, 2);
    const grams = Math.round(scoops * brand.scoopGrams);
    const water = Math.round(scoops * (brand.waterMl || 275));
    const cal = fmtPrecise(scoops * brand.calories, 1);
    const carbs = fmtPrecise(scoops * (brand.carbs || 0), 1);
    const sugar = fmtPrecise(scoops * (brand.sugar || 0), 1);
    const fat = fmtPrecise(scoops * (brand.fat || 0), 1);

    resultEl.innerHTML = `
        <div class="space-y-2.5">
            <div class="grid grid-cols-3 gap-1.5 text-center">
                <div class="bg-purple-950/60 border border-purple-500/40 rounded-xl p-2">
                    <span class="text-[10px] text-purple-300 block">ปริมาณตัก</span>
                    <b class="text-base text-white">${scoops}</b>
                    <span class="text-[10px] text-purple-200 block">สกู๊ป</span>
                </div>
                <div class="bg-slate-900 border border-slate-700 rounded-xl p-2">
                    <span class="text-[10px] text-slate-400 block">ชั่งผงเวย์</span>
                    <b class="text-base text-emerald-400">${grams}</b>
                    <span class="text-[10px] text-slate-300 block">กรัม (g)</span>
                </div>
                <div class="bg-slate-900 border border-slate-700 rounded-xl p-2">
                    <span class="text-[10px] text-slate-400 block">ผสมน้ำเปล่า</span>
                    <b class="text-base text-sky-400">${water}</b>
                    <span class="text-[10px] text-slate-300 block">ml</span>
                </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] bg-slate-900/90 px-2.5 py-1.5 rounded-xl border border-slate-800 text-slate-300">
                <span>ได้รับ: <b class="text-emerald-400">โปรตีน ${fmtPrecise(targetProt, 1)}g</b></span>
                <span>พลังงาน <b class="text-white">${cal} kcal</b></span>
                <span>C ${carbs}g • น้ำตาล ${sugar}g • F ${fat}g</span>
            </div>

            <div class="flex items-center gap-2 pt-0.5">
                <select id="whey-target-meal" class="bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white font-semibold focus:outline-none">
                    <option value="มื้อเย็น">ลงมื้อเย็น</option>
                    <option value="ของว่าง">ลงของว่าง</option>
                    <option value="มื้อเที่ยง">ลงมื้อเที่ยง</option>
                    <option value="มื้อเช้า">ลงมื้อเช้า</option>
                </select>
                <button type="button" onclick="confirmSendWheyToNutrition()"
                    class="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold py-2 px-3 rounded-xl shadow-md shadow-purple-500/20">
                    ✅ ยืนยัน & ส่งไปหน้าสารอาหาร
                </button>
            </div>
        </div>
    `;
}

function confirmSendWheyToNutrition() {
    const brand = window.savedWheyBrands.find(w => w.id === selectedWheyId) || window.savedWheyBrands[0];
    const targetProt = parseFloat(document.getElementById('whey-target-prot')?.value);
    const mealName = document.getElementById('whey-target-meal')?.value || 'มื้อเย็น';

    if (!brand || !targetProt || targetProt <= 0) return;

    const scoops = fmtPrecise(targetProt / brand.protein, 2);
    const grams = Math.round(scoops * brand.scoopGrams);
    const dayData = getDayData(currentDateKey);
    if (!dayData.meals[mealName]) dayData.meals[mealName] = [];

    dayData.meals[mealName].push({
        name: `🥤 ${brand.name} (${scoops} สกู๊ป / ${grams}g)`,
        qty: 1,
        photo: null,
        calories: fmtPrecise(scoops * brand.calories, 1),
        protein: fmtPrecise(targetProt, 2),
        carbs: fmtPrecise(scoops * (brand.carbs || 0), 2),
        sugar: fmtPrecise(scoops * (brand.sugar || 0), 2),
        fiber: 0,
        fat: fmtPrecise(scoops * (brand.fat || 0), 2),
        satFat: 0,
        transFat: 0,
        sodium: fmtPrecise(scoops * (brand.sodium || 80), 1),
        potassium: 0,
        cholesterol: 0
    });

    // ตัดสต็อกเวย์ในตู้เย็นอัตโนมัติ (ถ้ามีรายการเวย์อยู่ในตู้เย็น)
    if (Array.isArray(window.pantryItems)) {
        const wheyPantryIdx = window.pantryItems.findIndex(p => p.name.includes('เวย์') || p.name.toLowerCase().includes('whey'));
        if (wheyPantryIdx > -1) {
            window.pantryItems[wheyPantryIdx].qty = Math.max(0, fmtPrecise(window.pantryItems[wheyPantryIdx].qty - scoops, 2));
        }
    }

    saveAddonsAndSync();
    renderWheyBoosterCard();
    renderPantryCard();

    alert(`บันทึก "${brand.name}" (${scoops} สกู๊ป / โปรตีน +${fmtPrecise(targetProt, 1)}g) เข้า "${mealName}" เรียบร้อย!`);

   // สลับกลับไปหน้าอาหาร (FoodTrack) อัตโนมัติ
    if (typeof loadPageModule === 'function') {
        loadPageModule('foodtrack');
    }
}

function renderWheyBoosterCard() {
    const card = document.getElementById('addon-whey-card');
    if (!card) return;

    const brand = window.savedWheyBrands.find(w => w.id === selectedWheyId) || window.savedWheyBrands[0];
    const remProt = getRemainingProteinToday();

    card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
            <div>
                <h3 class="text-sm font-bold text-white flex items-center gap-1.5">
                    <i class="fa-solid fa-blender text-purple-400"></i> ตัวคำนวณเวย์เติมโปรตีนเสริม
                </h3>
                <span class="text-[10px] text-slate-400">คำนวณสกู๊ป/กรัม/น้ำ สำหรับเติมโปรตีนวันที่กินหลักไม่ครบ</span>
            </div>
            <button type="button" onclick="toggleAddWheyForm()"
                class="text-[11px] bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-purple-200 font-bold px-2.5 py-1.5 rounded-xl shrink-0">
                ${isAddingWheyFormOpen ? '✕ ปิดฟอร์ม' : '+ เพิ่มเวย์ / สแกนฉลาก'}
            </button>
        </div>

        ${isAddingWheyFormOpen ? `
            <div class="bg-slate-950 border border-purple-500/40 rounded-2xl p-3 space-y-2.5 text-xs">
                <div class="flex items-center justify-between">
                    <span class="font-bold text-purple-300">เพิ่มข้อมูลเวย์กระปุกใหม่ (บันทึกไว้เลือกใช้ทีหลัง)</span>
                    <label class="cursor-pointer bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1">
                        <i class="fa-solid fa-barcode"></i> ถ่ายบาร์โค้ด / ฉลาก
                        <input type="file" accept="image/*" capture="environment" onchange="handleWheyScanFile(this)" class="hidden" />
                    </label>
                </div>

                <div id="whey-scan-status" class="hidden text-[11px] bg-slate-900 px-2.5 py-1.5 rounded-xl border border-slate-800 text-slate-300"></div>

                <div class="grid grid-cols-2 gap-2">
                    <div class="col-span-2">
                        <label class="text-[10px] text-slate-400">ชื่อยี่ห้อ & รสชาติ</label>
                        <input type="text" id="new-wh-name" placeholder="เช่น MATELL Isolate Double Choc"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white mt-0.5" />
                    </div>
                    <div>
                        <label class="text-[10px] text-slate-400">1 สกู๊ป หนักกี่กรัม (g)</label>
                        <input type="number" step="any" id="new-wh-grams" value="30"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white font-bold mt-0.5" />
                    </div>
                    <div>
                        <label class="text-[10px] text-emerald-300">โปรตีนต่อ 1 สกู๊ป (g)</label>
                        <input type="number" step="any" id="new-wh-prot" value="27"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-emerald-400 font-bold mt-0.5" />
                    </div>
                    <div>
                        <label class="text-[10px] text-slate-400">พลังงาน/สกู๊ป (kcal)</label>
                        <input type="number" step="any" id="new-wh-cal" value="120"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white mt-0.5" />
                    </div>
                    <div>
                        <label class="text-[10px] text-sky-300">น้ำแนะนำต่อ 1 สกู๊ป (ml)</label>
                        <input type="number" step="any" id="new-wh-water" value="275"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-sky-300 font-bold mt-0.5" />
                    </div>
                    <div>
                        <label class="text-[10px] text-slate-400">คาร์บ / น้ำตาล (g)</label>
                        <div class="flex gap-1 mt-0.5">
                            <input type="number" step="any" id="new-wh-carbs" value="1" placeholder="C" class="w-1/2 bg-slate-900 border border-slate-800 rounded-xl px-2 py-1.5 text-white text-center" />
                            <input type="number" step="any" id="new-wh-sugar" value="0" placeholder="Sugar" class="w-1/2 bg-slate-900 border border-slate-800 rounded-xl px-2 py-1.5 text-white text-center" />
                        </div>
                    </div>
                    <div>
                        <label class="text-[10px] text-slate-400">ไขมัน (g) / โซเดียม (mg)</label>
                        <div class="flex gap-1 mt-0.5">
                            <input type="number" step="any" id="new-wh-fat" value="0" placeholder="Fat" class="w-1/2 bg-slate-900 border border-slate-800 rounded-xl px-2 py-1.5 text-white text-center" />
                            <input type="number" step="any" id="new-wh-sodium" value="80" placeholder="Na" class="w-1/2 bg-slate-900 border border-slate-800 rounded-xl px-2 py-1.5 text-white text-center" />
                        </div>
                    </div>
                </div>
                <button type="button" onclick="saveNewWheyBrand()" class="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 rounded-xl">
                    💾 บันทึกเวย์ตัวนี้ไว้ในรายการ
                </button>
            </div>
        ` : ''}

        <div class="space-y-2 text-xs">
            <div class="flex items-center gap-1.5">
                <select onchange="selectWheyBrand(this.value)"
                    class="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:border-purple-500">
                    ${window.savedWheyBrands.map(w => `
                        <option value="${w.id}" ${w.id === brand?.id ? 'selected' : ''}>
                            ${w.name} (${w.protein}g / ${w.scoopGrams}g)
                        </option>
                    `).join('')}
                </select>
                ${window.savedWheyBrands.length > 1 ? `
                    <button type="button" onclick="deleteSavedWheyBrand('${brand.id}')" title="ลบเวย์ตัวนี้ออก"
                        class="bg-slate-950 border border-slate-800 text-rose-400 px-2.5 py-2 rounded-xl hover:bg-rose-950/40">
                        <i class="fa-solid fa-trash text-[11px]"></i>
                    </button>
                ` : ''}
            </div>

            <div class="bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex items-center justify-between gap-2">
                <div class="flex-1">
                    <span class="text-[10px] text-slate-400 block">ต้องการโปรตีนเพิ่มอีกเท่าไร (กรัม)?</span>
                    <input type="number" step="any" id="whey-target-prot" oninput="calcWheyBooster()"
                        value="${remProt > 0 ? remProt : ''}" placeholder="เช่น 20"
                        class="w-full bg-transparent text-white text-base font-bold mt-0.5 focus:outline-none" />
                </div>
                <button type="button" onclick="fillMissingProteinToWhey()"
                    class="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold px-3 py-2 rounded-xl shrink-0 text-right">
                    ⚡ ดึงโปรตีนที่ขาดวันนี้<br><span class="text-white">(${remProt}g)</span>
                </button>
            </div>
        </div>

        <div id="whey-calc-result" class="bg-slate-950/90 border border-slate-800 rounded-2xl p-3 text-xs"></div>
    `;

    calcWheyBooster();
}

// ------------------------------------------
// 2. โหมดทริปปีนเขา & เที่ยวทะเล (Outdoor & Trip Mode)
// ------------------------------------------
function toggleOutdoorTripMode() {
    const dayData = getDayData(currentDateKey);
    if (!dayData.outdoorMode) {
        dayData.outdoorMode = { active: true, activityName: 'เดินป่า / ปีนเขา', altitude: '', distanceKm: '', extraBurn: 350 };
    } else {
        dayData.outdoorMode.active = !dayData.outdoorMode.active;
    }
    saveAddonsAndSync();
    renderOutdoorTripCard();
}

function updateOutdoorField(field, val) {
    const dayData = getDayData(currentDateKey);
    if (!dayData.outdoorMode) dayData.outdoorMode = { active: true, activityName: 'เดินป่า / ปีนเขา', altitude: '', distanceKm: '', extraBurn: 350 };
    dayData.outdoorMode[field] = val;
    saveAddonsAndSync();
}

function logOutdoorBurnToWorkout() {
    const dayData = getDayData(currentDateKey);
    const om = dayData.outdoorMode || {};
    const burn = Math.max(50, Number(om.extraBurn) || 350);
    const title = `🏔️ ${om.activityName || 'ทริปเดินป่า/กิจกรรมหนัก'}${om.distanceKm ? ` (${om.distanceKm} กม.)` : ''}${om.altitude ? ` สูง ${om.altitude}m` : ''}`;
    dayData.workouts.push({ type: title, duration: 90, calories: burn });
    saveAddonsAndSync();
    alert(`บันทึก "${title}" เผาผลาญ -${burn} kcal ลงตารางวันนี้เรียบร้อย!`);
}

function renderOutdoorTripCard() {
    const card = document.getElementById('addon-outdoor-card');
    if (!card) return;

    const dayData = getDayData(currentDateKey);
    const om = dayData.outdoorMode || { active: false, activityName: 'เดินป่า / ปีนเขา', altitude: '', distanceKm: '', extraBurn: 350 };

    card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
            <div>
                <h3 class="text-sm font-bold text-white flex items-center gap-1.5">
                    <i class="fa-solid fa-mountain-sun text-teal-400"></i> โหมดทริปปีนเขา & เที่ยวทะเล
                </h3>
                <span class="text-[10px] text-slate-400">ปลดล็อกเพดานคาร์บ +100g & โซเดียม +1,000mg วันใช้แรงหนัก</span>
            </div>
            <button type="button" onclick="toggleOutdoorTripMode()"
                class="text-xs px-3 py-1.5 rounded-full font-bold border transition shrink-0 ${om.active
                    ? 'bg-teal-500/25 border-teal-400 text-teal-200 shadow-md shadow-teal-500/20'
                    : 'bg-slate-950 border-slate-700 text-slate-400 hover:text-white'}">
                ${om.active ? '🏔️ เปิดโหมดทริปอยู่' : 'ปิดอยู่'}
            </button>
        </div>

        ${om.active ? `
            <div class="bg-slate-950/80 border border-teal-500/30 rounded-2xl p-3 space-y-2.5 text-xs">
                <div class="text-[11px] text-teal-300 font-semibold">
                    ✅ ปลดล็อกโควตาพิเศษวันนี้แล้ว: คาร์บเพิ่มเป็น <b>${(Number(userGoals.carbsMax) || 150) + 100}g</b> • โซเดียมไม่เกิน <b>${(Number(userGoals.sodiumMax) || 2000) + 1000}mg</b>
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <div class="col-span-2">
                        <label class="text-[10px] text-slate-400">ชื่อกิจกรรม / สถานที่</label>
                        <input type="text" value="${om.activityName || ''}" onchange="updateOutdoorField('activityName', this.value)"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white mt-0.5" />
                    </div>
                    <div>
                        <label class="text-[10px] text-slate-400">ระดับความสูง (เมตร)</label>
                        <input type="number" value="${om.altitude || ''}" onchange="updateOutdoorField('altitude', this.value)" placeholder="เช่น 1300"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white mt-0.5" />
                    </div>
                    <div>
                        <label class="text-[10px] text-slate-400">ระยะทางเดินป่า (กม.)</label>
                        <input type="number" step="0.1" value="${om.distanceKm || ''}" onchange="updateOutdoorField('distanceKm', this.value)" placeholder="เช่น 6.5"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white mt-0.5" />
                    </div>
                </div>
                <div class="flex items-center justify-between gap-2 pt-1">
                    <div class="flex items-center gap-1.5 text-[11px]">
                        <span class="text-slate-400">เผาผลาญพิเศษ:</span>
                        <input type="number" value="${om.extraBurn || 350}" onchange="updateOutdoorField('extraBurn', this.value)"
                            class="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-orange-300 font-bold text-center" />
                        <span class="text-slate-400">kcal</span>
                    </div>
                    <button type="button" onclick="logOutdoorBurnToWorkout()" class="bg-teal-600 hover:bg-teal-500 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl">
                        + บันทึกเผาผลาญวันนี้
                    </button>
                </div>
            </div>
        ` : `<div class="text-[11px] text-slate-400">กดเปิดโหมดนี้ในวันที่ไปเดินป่า ปีนเขา ดำน้ำ หรือเที่ยวหนัก เพื่อป้องกันระบบเตือนโซเดียม/คาร์บเกินและบันทึกสถิติจาก HUAWEI Watch</div>`}
    `;
}

// ------------------------------------------
// 3. จำลองมื้อเย็นอัตโนมัติ (Smart Dinner Tetris)
// ------------------------------------------
let currentTetrisCombo = [];

function shuffleDinnerTetris() {
    tetrisSeed++;
    renderDinnerTetrisCard();
}

function applyTetrisComboToMeal() {
    if (currentTetrisCombo.length === 0) return;
    const dayData = getDayData(currentDateKey);
    currentTetrisCombo.forEach(item => {
        dayData.meals["มื้อเย็น"].push({
            name: item.name,
            qty: item.qty || 1,
            photo: item.photo || null,
            calories: fmtPrecise(item.calories * (item.qty || 1), 1),
            protein: fmtPrecise(item.protein * (item.qty || 1), 2),
            carbs: fmtPrecise(item.carbs * (item.qty || 1), 2),
            sugar: fmtPrecise(item.sugar * (item.qty || 1), 2),
            fiber: fmtPrecise(item.fiber * (item.qty || 1), 2),
            fat: fmtPrecise(item.fat * (item.qty || 1), 2),
            satFat: fmtPrecise(item.satFat * (item.qty || 1), 2),
            transFat: fmtPrecise(item.transFat * (item.qty || 1), 2),
            sodium: fmtPrecise(item.sodium * (item.qty || 1), 1),
            potassium: fmtPrecise(item.potassium * (item.qty || 1), 1),
            cholesterol: fmtPrecise(item.cholesterol * (item.qty || 1), 1)
        });
    });
    saveAddonsAndSync();
    alert(`ลงรายการทั้ง ${currentTetrisCombo.length} อย่างเข้า "มื้อเย็น" ของวันนี้เรียบร้อยแล้ว!`);
}

function renderDinnerTetrisCard() {
    const card = document.getElementById('addon-tetris-card');
    if (!card) return;

    const dayData = getDayData(currentDateKey);
    let usedCal = 0, usedProt = 0;
    Object.values(dayData.meals || {}).forEach(list => list.forEach(i => {
        usedCal += Number(i.calories || 0);
        usedProt += Number(i.protein || 0);
    }));

    const { totalBurn } = getTotalBurned(dayData);
    const adj = getCalorieAdjustment(currentDateKey);
    const remCal = Math.max(0, Math.round((adj.safeTarget + totalBurn) - usedCal));
    const remProt = Math.max(0, fmtPrecise((Number(userGoals.proteinMin) || 96) - usedProt, 1));

    const pool = (foodCatalog || []).filter(f => Number(f.calories) > 0 && Number(f.calories) <= Math.max(200, remCal));
    currentTetrisCombo = [];

    if (pool.length > 0 && remCal >= 80) {
        let budgetCal = remCal;
        let needProt = remProt;
        const sorted = [...pool].sort((a, b) => (b.protein / Math.max(1, b.calories)) - (a.protein / Math.max(1, a.calories)));

        for (let i = 0; i < sorted.length && currentTetrisCombo.length < 3; i++) {
            const idx = (i + tetrisSeed) % sorted.length;
            const item = sorted[idx];
            if (item.calories <= budgetCal) {
                currentTetrisCombo.push({ ...item, qty: 1 });
                budgetCal -= item.calories;
                needProt -= item.protein;
                if (needProt <= 0 && budgetCal < 150) break;
            }
        }
    }

    const comboCal = fmtPrecise(currentTetrisCombo.reduce((s, i) => s + Number(i.calories), 0), 1);
    const comboProt = fmtPrecise(currentTetrisCombo.reduce((s, i) => s + Number(i.protein), 0), 1);

    card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
            <div>
                <h3 class="text-sm font-bold text-white flex items-center gap-1.5">
                    <i class="fa-solid fa-puzzle-piece text-indigo-400"></i> จำลองมื้อเย็นอัตโนมัติ (Dinner Tetris)
                </h3>
                <span class="text-[10px] text-slate-400">งบคงเหลือวันนี้: <b class="text-white">${remCal} kcal</b> • ขาดโปรตีน <b class="text-emerald-400">${remProt}g</b></span>
            </div>
            <button type="button" onclick="shuffleDinnerTetris()" class="bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-700 shrink-0">
                <i class="fa-solid fa-shuffle"></i> สุ่มเซต
            </button>
        </div>

        ${currentTetrisCombo.length > 0 ? `
            <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-3 space-y-2">
                <div class="space-y-1">
                    ${currentTetrisCombo.map(item => `
                        <div class="flex justify-between items-center text-xs py-1 border-b border-slate-800/60 last:border-none">
                            <span class="text-slate-100 font-medium">• ${item.name}</span>
                            <span class="text-[11px] text-slate-400">${fmtPrecise(item.calories, 1)} kcal • <b class="text-emerald-400">P ${fmtPrecise(item.protein, 1)}g</b></span>
                        </div>
                    `).join('')}
                </div>
                <div class="flex items-center justify-between pt-1">
                    <div class="text-[11px] text-amber-300 font-bold">รวมเซตนี้: ${comboCal} kcal • โปรตีน ${comboProt}g</div>
                    <button type="button" onclick="applyTetrisComboToMeal()" class="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                        + ใส่มื้อเย็นครบเซต
                    </button>
                </div>
            </div>
        ` : `<div class="text-xs text-slate-400 bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-center">งบแคลอรีวันนี้ครบตามเป้าแล้ว หรือยังไม่มีเมนูในคลังที่พอดีกับงบที่เหลือครับ</div>`}
    `;
}

// ------------------------------------------
// 4. ตู้เย็น & คลังเสบียงส่วนตัว (ตัดสต็อกอัตโนมัติ)
// ------------------------------------------
function addPantryItem() {
    const nameEl = document.getElementById('pantry-new-name');
    const qtyEl = document.getElementById('pantry-new-qty');
    const unitEl = document.getElementById('pantry-new-unit');
    const name = (nameEl?.value || '').trim();
    const qty = Math.max(1, parseFloat(qtyEl?.value) || 1);
    const unit = (unitEl?.value || 'ชิ้น').trim();
    if (!name) return;

    window.pantryItems.unshift({ id: 'pt_' + Date.now(), name, qty, unit, lowAlert: 2 });
    saveAddonsAndSync();
    renderPantryCard();
}

function adjustPantryQty(idx, delta) {
    if (!window.pantryItems[idx]) return;
    window.pantryItems[idx].qty = Math.max(0, fmtPrecise(window.pantryItems[idx].qty + delta, 2));
    saveAddonsAndSync();
    renderPantryCard();
}

function deletePantryItem(idx) {
    window.pantryItems.splice(idx, 1);
    saveAddonsAndSync();
    renderPantryCard();
}

function renderPantryCard() {
    const card = document.getElementById('addon-pantry-card');
    if (!card) return;

    const lowCount = window.pantryItems.filter(p => p.qty <= (p.lowAlert || 2)).length;

    card.innerHTML = `
        <div class="flex items-center justify-between">
            <div>
                <h3 class="text-sm font-bold text-white flex items-center gap-1.5">
                    <i class="fa-solid fa-snowflake text-sky-400"></i> ตู้เย็น & คลังเสบียงส่วนตัว
                </h3>
                <span class="text-[10px] text-slate-400">ตัดสต็อกอัตโนมัติเมื่อบันทึกชื่ออาหารที่ตรงกัน</span>
            </div>
            ${lowCount > 0 ? `<span class="text-[10px] bg-rose-950 text-rose-300 border border-rose-700/50 px-2.5 py-0.5 rounded-full font-bold">ใกล้หมด ${lowCount} อย่าง</span>` : ''}
        </div>

        <div class="space-y-1.5">
            ${window.pantryItems.map((p, idx) => {
                const isLow = p.qty <= (p.lowAlert || 2);
                return `
                    <div class="flex items-center justify-between gap-2 bg-slate-950/90 px-3 py-2 rounded-xl border ${isLow ? 'border-rose-500/50' : 'border-slate-800'} text-xs">
                        <div class="min-w-0">
                            <div class="font-semibold text-white truncate">${p.name}</div>
                            <div class="text-[10px] ${isLow ? 'text-rose-400 font-bold' : 'text-slate-400'}">
                                เหลือ: ${p.qty} ${p.unit} ${isLow ? '⚠️ ควรซื้อเติม' : ''}
                            </div>
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                            <button type="button" onclick="adjustPantryQty(${idx}, -1)" class="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold">-1</button>
                            <button type="button" onclick="adjustPantryQty(${idx}, 1)" class="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold">+1</button>
                            <button type="button" onclick="deletePantryItem(${idx})" class="w-6 h-6 rounded-lg bg-slate-900 text-rose-400 ml-1"><i class="fa-solid fa-trash text-[10px]"></i></button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>

        <div class="flex gap-1.5 pt-1 text-xs">
            <input type="text" id="pantry-new-name" placeholder="+ เพิ่มเสบียง (เช่น อกไก่, ไข่ต้ม)"
                class="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white placeholder-slate-500" />
            <input type="number" id="pantry-new-qty" value="5" class="w-14 bg-slate-950 border border-slate-800 rounded-xl px-2 py-1.5 text-white text-center font-bold" />
            <input type="text" id="pantry-new-unit" value="ชิ้น" class="w-14 bg-slate-950 border border-slate-800 rounded-xl px-2 py-1.5 text-slate-300 text-center" />
            <button type="button" onclick="addPantryItem()" class="bg-sky-600 hover:bg-sky-500 text-white font-bold px-3 py-1.5 rounded-xl">เพิ่ม</button>
        </div>
    `;
}

// ------------------------------------------
// 5. เทียบความคุ้มค่าโปรตีน (Protein Value Scanner)
// ------------------------------------------
function calcProteinValue() {
    const name = (document.getElementById('pvs-name')?.value || '').trim() || 'สินค้านี้';
    const price = parseFloat(document.getElementById('pvs-price')?.value);
    const prot = parseFloat(document.getElementById('pvs-prot')?.value);
    const cal = parseFloat(document.getElementById('pvs-cal')?.value);
    const box = document.getElementById('pvs-result-box');
    if (!box) return;

    if (!price || !prot || price <= 0 || prot <= 0) {
        box.innerHTML = `<span class="text-slate-400">กรอกราคาและปริมาณโปรตีนเพื่อคำนวณความคุ้มค่าทันที</span>`;
        return;
    }

    const bahtPerGram = fmtPrecise(price / prot, 2);
    const protCalPct = (!isNaN(cal) && cal > 0) ? Math.round(((prot * 4) / cal) * 100) : null;

    let gradeBadge = `<span class="bg-amber-950 text-amber-300 border border-amber-700/50 px-2 py-0.5 rounded-full text-[10px] font-bold">คุ้มค่าปานกลาง</span>`;
    if (bahtPerGram <= 1.6) gradeBadge = `<span class="bg-emerald-950 text-emerald-300 border border-emerald-700/50 px-2 py-0.5 rounded-full text-[10px] font-bold">🔥 โคตรคุ้มค่า!</span>`;
    else if (bahtPerGram > 2.6) gradeBadge = `<span class="bg-rose-950 text-rose-300 border border-rose-700/50 px-2 py-0.5 rounded-full text-[10px] font-bold">ราคาค่อนข้างสูง</span>`;

    box.innerHTML = `
        <div class="space-y-2 text-left">
            <div class="flex justify-between items-center">
                <span class="text-slate-300">ต้นทุนโปรตีน: <b class="text-lg text-amber-300">${bahtPerGram} บาท</b> / โปรตีน 1g</span>
                ${gradeBadge}
            </div>
            ${protCalPct !== null ? `<div class="text-[11px] text-slate-300">ความคลีน: ได้พลังงานจากโปรตีน <b class="text-emerald-400">${protCalPct}%</b> ของแคลอรีทั้งหมด</div>` : ''}
            <button type="button" onclick="saveCurrentProteinDeal('${name.replace(/'/g, "\\'")}', ${price}, ${prot}, ${bahtPerGram}, ${protCalPct || 0})"
                class="w-full bg-amber-600/30 hover:bg-amber-600/50 border border-amber-500/40 text-amber-200 text-[11px] font-bold py-1.5 rounded-xl">
                + บันทึกเก็บไว้เปรียบเทียบ
            </button>
        </div>
    `;
}

function saveCurrentProteinDeal(name, price, prot, bahtPerGram, protCalPct) {
    savedProteinDeals.unshift({ name, price, prot, bahtPerGram, protCalPct });
    savedProteinDeals.sort((a, b) => a.bahtPerGram - b.bahtPerGram);
    saveAddonsAndSync();
    renderSavedProteinDeals();
}

function deleteProteinDeal(idx) {
    savedProteinDeals.splice(idx, 1);
    saveAddonsAndSync();
    renderSavedProteinDeals();
}

function renderSavedProteinDeals() {
    const listEl = document.getElementById('pvs-saved-list');
    if (!listEl) return;
    if (savedProteinDeals.length === 0) { listEl.innerHTML = ''; return; }

    listEl.innerHTML = `
        <div class="text-[11px] font-bold text-slate-300 pt-1">อันดับความคุ้มค่าที่บันทึกไว้ (เรียงจากถูกสุด):</div>
        ${savedProteinDeals.map((d, i) => `
            <div class="flex justify-between items-center bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800 text-xs">
                <div>
                    <span class="text-amber-400 font-bold mr-1">#${i + 1}</span>
                    <span class="text-white font-medium">${d.name}</span>
                    <span class="text-[10px] text-slate-400 block">${d.price} บ. • โปรตีน ${d.prot}g ${d.protCalPct ? `• คลีน ${d.protCalPct}%` : ''}</span>
                </div>
                <div class="flex items-center gap-2">
                    <b class="text-emerald-400">${d.bahtPerGram} บ./g</b>
                    <button type="button" onclick="deleteProteinDeal(${i})" class="text-slate-500 hover:text-rose-400"><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>
        `).join('')}
    `;
}

// ------------------------------------------
// 6. Hook เชื่อมระบบอัตโนมัติ (ตัดสต็อกตู้เย็น & โหมดทริป)
// ------------------------------------------
// 6.1 ตัดสต็อกในตู้เย็นอัตโนมัติเมื่อบันทึกอาหาร
if (typeof handleFoodSubmit === 'function') {
    const _origHandleFoodSubmit = handleFoodSubmit;
    handleFoodSubmit = async function(e) {
        const rawName = (document.getElementById('food-name')?.value || '').trim().toLowerCase();
        const qtyNum = Math.max(0.01, parseFloat(document.getElementById('food-qty')?.value) || 1);
        const isNewItem = (document.getElementById('edit-item-index')?.value === '');

        await _origHandleFoodSubmit(e);

        if (isNewItem && rawName && Array.isArray(window.pantryItems)) {
            const matchIdx = window.pantryItems.findIndex(p => rawName.includes(p.name.toLowerCase()) || p.name.toLowerCase().includes(rawName));
            if (matchIdx > -1) {
                window.pantryItems[matchIdx].qty = Math.max(0, fmtPrecise(window.pantryItems[matchIdx].qty - qtyNum, 2));
                localStorage.setItem('fitTracker_pantry', JSON.stringify(window.pantryItems));
            }
        }
    };
}

// 6.2 ปลดล็อกเพดานคาร์บและโซเดียมอัตโนมัติเมื่อเปิดโหมดทริปปีนเขา/เที่ยวทะเล
if (typeof getNutrientAdjustments === 'function') {
    const _origGetNutrientAdj = getNutrientAdjustments;
    getNutrientAdjustments = function(dateKey) {
        const res = _origGetNutrientAdj(dateKey);
        const dayObj = allMealsHistory[dateKey];
        if (dayObj?.outdoorMode?.active) {
            if (res.carbs) res.carbs.adjustedMax = fmtPrecise(res.carbs.adjustedMax + 100, 2);
            if (res.sodium) res.sodium.adjustedMax = fmtPrecise(res.sodium.adjustedMax + 1000, 1);
        }
        return res;
    };
}

// ------------------------------------------
// 7. ตำราอาหารส่วนตัว (คาว / หวาน / เครื่องดื่ม)
// ------------------------------------------
const RECIPE_CATS = {
    all:     { label: 'ทั้งหมด',    icon: '📖', badge: 'bg-slate-800 text-slate-300' },
    savory:  { label: 'ของคาว',     icon: '🍳', badge: 'bg-orange-950/80 text-orange-300 border border-orange-500/30' },
    dessert: { label: 'ของหวาน',    icon: '🍰', badge: 'bg-pink-950/80 text-pink-300 border border-pink-500/30' },
    drink:   { label: 'เครื่องดื่ม', icon: '🥤', badge: 'bg-sky-950/80 text-sky-300 border border-sky-500/30' }
};

function setRecipeCategory(cat) {
    activeRecipeCategory = cat;
    renderRecipeBookCard();
}

function setRecipeSearch(val) {
    recipeSearchQuery = val || '';
    renderRecipeBookCard();
}

function toggleRecipeForm(editId = null) {
    if (editId) {
        editingRecipeId = editId;
        isRecipeFormOpen = true;
    } else {
        editingRecipeId = null;
        isRecipeFormOpen = !isRecipeFormOpen;
    }
    renderRecipeBookCard();
}

function toggleExpandRecipe(id) {
    expandedRecipeId = (expandedRecipeId === id) ? null : id;
    renderRecipeBookCard();
}

function saveRecipeItem() {
    const name = (document.getElementById('rcp-name')?.value || '').trim();
    const category = document.getElementById('rcp-category')?.value || 'savory';
    const rawIng = (document.getElementById('rcp-ingredients')?.value || '').trim();
    const rawSteps = (document.getElementById('rcp-steps')?.value || '').trim();

    if (!name) {
        alert('กรุณาใส่ชื่อเมนูก่อนบันทึกครับ');
        return;
    }

    const ingredients = rawIng.split('\n').map(s => s.replace(/^\d+[\.\)\-\s]+/, '').trim()).filter(Boolean);
    const steps = rawSteps.split('\n').map(s => s.replace(/^\d+[\.\)\-\s]+/, '').trim()).filter(Boolean);

    if (editingRecipeId) {
        const idx = window.savedRecipes.findIndex(r => r.id === editingRecipeId);
        if (idx > -1) {
            window.savedRecipes[idx] = { ...window.savedRecipes[idx], name, category, ingredients, steps };
        }
        expandedRecipeId = editingRecipeId;
    } else {
        const newId = 'rcp_' + Date.now();
        window.savedRecipes.unshift({ id: newId, name, category, ingredients, steps });
        expandedRecipeId = newId;
    }

    isRecipeFormOpen = false;
    editingRecipeId = null;
    saveAddonsAndSync();
    renderRecipeBookCard();
}

function deleteRecipeItem(id) {
    if (!confirm('ต้องการลบสูตรอาหารนี้ใช่ไหม?')) return;
    window.savedRecipes = window.savedRecipes.filter(r => r.id !== id);
    if (expandedRecipeId === id) expandedRecipeId = null;
    saveAddonsAndSync();
    renderRecipeBookCard();
}

function renderRecipeBookCard() {
    const card = document.getElementById('addon-recipe-card');
    if (!card) return;

    const editingItem = editingRecipeId ? window.savedRecipes.find(r => r.id === editingRecipeId) : null;
    const filtered = (window.savedRecipes || []).filter(r => {
        const matchCat = (activeRecipeCategory === 'all') || (r.category === activeRecipeCategory);
        const q = recipeSearchQuery.trim().toLowerCase();
        const matchQ = !q || r.name.toLowerCase().includes(q) || (r.ingredients || []).some(i => i.toLowerCase().includes(q));
        return matchCat && matchQ;
    });

    card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
            <div>
                <h3 class="text-sm font-bold text-white flex items-center gap-1.5">
                    <i class="fa-solid fa-book-open text-emerald-400"></i> ตำราอาหารส่วนตัว
                </h3>
                <span class="text-[10px] text-slate-400">เก็บสูตรของคาว ของหวาน เครื่องดื่ม พร้อมวัตถุดิบและวิธีทำ</span>
            </div>
            <button type="button" onclick="toggleRecipeForm()"
                class="text-[11px] bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 font-bold px-2.5 py-1.5 rounded-xl shrink-0">
                ${isRecipeFormOpen ? '✕ ปิดฟอร์ม' : '+ เพิ่มสูตรใหม่'}
            </button>
        </div>

        ${isRecipeFormOpen ? `
            <div class="bg-slate-950 border border-emerald-500/40 rounded-2xl p-3 space-y-2.5 text-xs">
                <div class="font-bold text-emerald-300">${editingItem ? '✏️ แก้ไขสูตรอาหาร' : '📝 เพิ่มสูตรอาหารใหม่'}</div>
                <div class="grid grid-cols-3 gap-2">
                    <div class="col-span-2">
                        <label class="text-[10px] text-slate-400">ชื่อเมนู</label>
                        <input type="text" id="rcp-name" value="${editingItem ? editingItem.name : ''}" placeholder="เช่น ไข่ม้วน, กะเพราผัดน้ำ"
                            class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white mt-0.5 focus:outline-none focus:border-emerald-500" />
                    </div>
                    <div>
                        <label class="text-[10px] text-slate-400">หมวดหมู่</label>
                        <select id="rcp-category" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2 py-1.5 text-white mt-0.5 focus:outline-none">
                            <option value="savory"  ${editingItem?.category === 'savory'  ? 'selected' : ''}>🍳 ของคาว</option>
                            <option value="dessert" ${editingItem?.category === 'dessert' ? 'selected' : ''}>🍰 ของหวาน</option>
                            <option value="drink"   ${editingItem?.category === 'drink'   ? 'selected' : ''}>🥤 เครื่องดื่ม</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label class="text-[10px] text-slate-400">วัตถุดิบ (พิมพ์ 1 บรรทัดต่อ 1 อย่าง — ระบบรันเลขให้เอง)</label>
                    <textarea id="rcp-ingredients" rows="3" placeholder="ไข่ไก่ 2 ฟอง&#10;ผงปรุงรส"
                        class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white mt-0.5 focus:outline-none focus:border-emerald-500">${editingItem ? (editingItem.ingredients || []).join('\n') : ''}</textarea>
                </div>
                <div>
                    <label class="text-[10px] text-slate-400">วิธีทำ (พิมพ์ 1 บรรทัดต่อ 1 ขั้นตอน — ระบบรันเลขให้เอง)</label>
                    <textarea id="rcp-steps" rows="5" placeholder="ตอกไข่ใส่ภาชนะ&#10;ตีไข่ให้เนียนเข้ากัน&#10;ปรุงรส"
                        class="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white mt-0.5 focus:outline-none focus:border-emerald-500">${editingItem ? (editingItem.steps || []).join('\n') : ''}</textarea>
                </div>
                <button type="button" onclick="saveRecipeItem()" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-xl">
                    💾 บันทึกสูตรอาหาร
                </button>
            </div>
        ` : ''}

        <!-- แถบหมวดหมู่ & ช่องค้นหา -->
        <div class="space-y-2">
            <div class="grid grid-cols-4 gap-1.5 text-[11px]">
                ${Object.entries(RECIPE_CATS).map(([key, cfg]) => `
                    <button type="button" onclick="setRecipeCategory('${key}')"
                        class="py-1.5 rounded-xl font-semibold border transition ${activeRecipeCategory === key
                            ? 'bg-emerald-600/25 border-emerald-400 text-emerald-200'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'}">
                        ${cfg.icon} ${cfg.label}
                    </button>
                `).join('')}
            </div>

            <input type="text" value="${recipeSearchQuery}" oninput="setRecipeSearch(this.value)"
                placeholder="🔍 ค้นหาชื่อเมนู หรือวัตถุดิบ..."
                class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
        </div>

        <!-- รายการสูตรอาหาร -->
        <div class="space-y-2">
            ${filtered.length === 0 ? `
                <div class="text-xs text-slate-400 bg-slate-950/70 p-4 rounded-xl border border-slate-800 text-center">
                    ยังไม่มีสูตรในหมวดหมู่นี้ กด <b>"+ เพิ่มสูตรใหม่"</b> ด้านบนได้เลยครับ
                </div>
            ` : filtered.map(r => {
                const cat = RECIPE_CATS[r.category] || RECIPE_CATS.savory;
                const isOpen = (expandedRecipeId === r.id);
                return `
                    <div class="bg-slate-950/90 border ${isOpen ? 'border-emerald-500/50' : 'border-slate-800'} rounded-2xl overflow-hidden transition">
                        <button type="button" onclick="toggleExpandRecipe('${r.id}')"
                            class="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-900/60">
                            <div class="min-w-0">
                                <div class="flex items-center gap-1.5">
                                    <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold ${cat.badge}">${cat.icon} ${cat.label}</span>
                                    <span class="text-xs font-bold text-white truncate">${r.name}</span>
                                </div>
                                <div class="text-[10px] text-slate-400 mt-0.5">
                                    วัตถุดิบ ${(r.ingredients || []).length} อย่าง • วิธีทำ ${(r.steps || []).length} ขั้นตอน
                                </div>
                            </div>
                            <i class="fa-solid fa-chevron-${isOpen ? 'up text-emerald-400' : 'down text-slate-500'} text-xs shrink-0"></i>
                        </button>

                        ${isOpen ? `
                            <div class="px-3 pb-3 pt-1 border-t border-slate-800/80 space-y-2.5 text-xs">
                                <div>
                                    <div class="text-[11px] font-bold text-amber-300 mb-1">🧺 วัตถุดิบ</div>
                                    <ol class="list-decimal list-inside space-y-0.5 text-slate-200 pl-1">
                                        ${(r.ingredients || []).map(ing => `<li>${ing}</li>`).join('')}
                                    </ol>
                                </div>
                                <div>
                                    <div class="text-[11px] font-bold text-emerald-300 mb-1">👨‍🍳 วิธีทำ</div>
                                    <ol class="list-decimal list-inside space-y-1 text-slate-200 pl-1 leading-relaxed">
                                        ${(r.steps || []).map(st => `<li>${st}</li>`).join('')}
                                    </ol>
                                </div>
                                <div class="flex justify-end gap-1.5 pt-1 border-t border-slate-800/60">
                                    <button type="button" onclick="toggleRecipeForm('${r.id}')"
                                        class="text-[11px] bg-slate-800 hover:bg-slate-700 text-sky-300 px-2.5 py-1 rounded-lg font-semibold">
                                        <i class="fa-solid fa-pen mr-1"></i>แก้ไข
                                    </button>
                                    <button type="button" onclick="deleteRecipeItem('${r.id}')"
                                        class="text-[11px] bg-slate-800 hover:bg-rose-950/60 text-rose-400 px-2.5 py-1 rounded-lg font-semibold">
                                        <i class="fa-solid fa-trash mr-1"></i>ลบ
                                    </button>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('')}
        </div>
    `;
}
