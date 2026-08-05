// Expanded Database with Search Keywords
const npicData = {
    home: { 
        title: "ទំព័រដើម - វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា", 
        category: "ទូទៅ",
        keywords: ["npic", "home", "ទំព័រដើម", "សាលា", "វិទ្យាស្ថាន", "cambodia"],
        html: "<p>សូមស្វាគមន៍មកកាន់វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា (NPIC)! យើងជាមជ្ឈមណ្ឌលបណ្តុះបណ្តាលបច្ចេកទេស និងវិស្វកម្មឈានមុខគេ ដែលបំពាក់ដោយឧបករណ៍ និងបន្ទប់អនុវត្តទំនើបស្របតាមស្តង់ដារអន្តរជាតិ។</p>" 
    },
    about: { 
        title: "អំពី NPIC (National Polytechnic Institute of Cambodia)", 
        category: "ព័ត៌មាន",
        keywords: ["about", "អំពីយើង", "ប្រវត្តិ", "koica", "កូរ៉េ", "ទីតាំង"],
        html: `<p><strong>ប្រវត្តិបង្កើត៖</strong> ត្រូវបានបង្កើតឡើងក្នុងឆ្នាំ ២០០៥ ក្រោមការឧបត្ថម្ភគាំទ្រ និងសហប្រតិបត្តិការរវាងរាជរដ្ឋាភិបាលកម្ពុជា និងសាធារណរដ្ឋកូរ៉េ (KOICA)។</p>
               <p><strong>ទីតាំង៖</strong>, ភូមិស្រែរាចាស់, សង្កាត់សំរោងក្រោម, ផ្លូវទំនប់កប់ស្រូវ, ភ្នំពេញ </p>` 
    },
    location: {
        title: "📍 ទីតាំង និងផែនទី Google Maps NPIC",
        category: "ទីតាំង",
        keywords: ["map", "location", "google map", "ទីតាំង", "ផ្លូវទំនប់កប់ស្រូវ", "សំរោងក្រោម", "ស្រែរាចាស់", "អាសយដ្ឋាន", "កប់ស្រូវ"],
        html: `<p><strong> Plus Code:</strong>Phnom Penh</p>
               <p><strong>អាសយដ្ឋានពេញលេញ៖</strong> ភូមិស្រែរាចាស់, សង្កាត់សំរោងក្រោម, ផ្លូវទំនប់កប់ស្រូវ, ខណ្ឌពោធិ៍សែនជ័យ, រាជធានីភ្នំពេញ </p>
               <p><strong>ចំណុចសម្គាល់៖</strong> ស្ថិតនៅលើផ្លូវទំនប់កប់ស្រូវ ជិតស្តុបព្រែកព្នៅ និងតំបន់សេដ្ឋកិច្ចពិសេស។</p>`
    },
    majors: { 
        title: "កម្រិតសិក្សា និងកម្រិតសញ្ញាបត្រ", 
        category: "ការសិក្សា",
        keywords: ["degree", "bachelor", "diploma", "បរិញ្ញាបត្រ", "សញ្ញាបត្រ", "ថ្នាក់សិក្សា", "វគ្គខ្លី"],
        html: "<p>NPIC ផ្តល់ជូនការសិក្សាជាច្រើនកម្រិត៖</p><ul><li><strong>ថ្នាក់បរិញ្ញាបត្រវិស្វកម្ម (Bachelor Degree):</strong> រយៈពេល ៤ ឆ្នាំ</li><li><strong>ថ្នាក់បរិញ្ញាបត្ររង/បច្ចេកទេស (Higher Diploma):</strong> រយៈពេល ២ ឆ្នាំ</li><li><strong>វគ្គបណ្តុះបណ្តាលខ្លីៗ (Short Courses):</strong> ១ខែ ទៅ ៦ខែ</li></ul>" 
    },
    admission: { 
        title: "លក្ខខណ្ឌ និងការចុះឈ្មោះចូលរៀន", 
        category: "ការចុះឈ្មោះ",
        keywords: ["admission", "apply", "register", "ចុះឈ្មោះ", "ចូលរៀន", "បាក់ឌុប", "លក្ខខណ្ឌ"],
        html: "<p><strong>លក្ខខណ្ឌជ្រើសរើស៖</strong></p><ul><li>សិស្សដែលប្រឡងជាប់ ឬធ្លាក់សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)</li><li>មានបំណងចង់រៀនជំនាញបច្ចេកទេស និងវិស្វកម្មពិតប្រាកដ</li></ul><p><strong>ឯកសារត្រូវយកមក៖</strong> សញ្ញាបត្រ ឬលិខិតបញ្ជាក់ការសិក្សា, សំបុត្រកំណើត, និងរូបថត 4x6 (៤ សន្លឹក)។</p>" 
    },
    contact: { 
        title: "ព័ត៌មានទំនាក់ទំនង NPIC", 
        category: "ទំនាក់ទំនង",
        keywords: ["contact", "phone", "email", "លេខទូរស័ព្ទ", "ទំនាក់ទំនង", "អ៊ីមែល", "facebook", "website"],
        html: `<p>📍 <strong>អាសយដ្ឋាន៖</strong>  ភូមិស្រែរាចាស់, សង្កាត់សំរោងក្រោម, ផ្លូវទំនប់កប់ស្រូវ, ភ្នំពេញ</p>
               <p>📞 <strong>លេខទូរស័ព្ទ៖</strong> 023 353 562 / 012 888 999</p>
               <p>🌐 <strong>គេហទំព័រ៖</strong> www.npic.edu.kh</p>
               <p>📧 <strong>អ៊ីមែល៖</strong> info@npic.edu.kh</p>` 
    },
    it: { 
        title: "💻 ដេប៉ាតឺម៉ង់ បច្ចេកវិទ្យាព័ត៌មាន (IT)", 
        category: "ជំនាញ",
        keywords: ["it", "computer", "software", "web", "html", "css", "js", "python", "network", "cybersecurity", "mobile app", "coding", "កុំព្យូទ័រ"],
        html: "<p>បណ្តុះបណ្តាលលើជំនាញស្នូលទំនើបៗ៖</p><ul><li><strong>Software & Web Development:</strong> HTML/CSS, JavaScript, Python, PHP, Database</li><li><strong>Network & Cyber Security:</strong> ការរៀបចំប្រព័ន្ធ Internet, Cisco Router/Switch</li><li><strong>Mobile App Development:</strong> អភិវឌ្ឍន៍កម្មវិធីលើ Android & iOS</li></ul>" 
    },
    elec: { 
        title: "⚡ ដេប៉ាតឺម៉ង់ អគ្គិសនី និង អេឡិចត្រូនិក", 
        category: "ជំនាញ",
        keywords: ["elec", "electrical", "electronic", "plc", "automation", "iot", "arduino", "esp32", "robotics", "អគ្គិសនី", "អេឡិចត្រូនិក", "ប្រព័ន្ធបញ្ជា"],
        html: "<p>បណ្តុះបណ្តាលលើជំនាញអនុវត្តជាក់ស្តែង៖</p><ul><li><strong>Industrial Automation:</strong> ប្រព័ន្ធបញ្ជា PLC, SCADA, និង Sensor</li><li><strong>Microcontrollers & IoT:</strong> Arduino, ESP32, STM32, និងការបង្កើត Smart System</li><li><strong>Electrical Power:</strong> ការតដំឡើងបណ្តាញអគ្គិសនីក្នុងអគារ និងរោងចក្រ</li></ul>" 
    },
    mech: { 
        title: "🛠️ ដេប៉ាតឺម៉ង់ វិស្វកម្មមេកានិច", 
        category: "ជំនាញ",
        keywords: ["mech", "mechanical", "auto", "car", "cad", "cam", "cnc", "solidworks", "autocad", "មេកានិច", "រថយន្ត", "គ្រឿងយន្ត", "ផ្សារ"],
        html: "<p>ផ្តោតលើបច្ចេកវិទ្យាគ្រឿងយន្ត និងរោងចក្រ៖</p><ul><li><strong>Automotive Engineering:</strong> មេកានិច និងប្រព័ន្ធអេឡិចត្រូនិករថយន្តទំនើប</li><li><strong>CAD/CAM Design:</strong> ការរចនាគ្រោងឆ្អឹងគ្រឿងយន្តតាម SolidWorks/AutoCAD</li><li><strong>CNC Machining & Welding:</strong> ការបញ្ជាម៉ាស៊ីន CNC និងការផ្សារកម្រិតខ្ពស់</li></ul>" 
    },
    civil: { 
        title: "🏗️ ដេប៉ាតឺម៉ង់ សំណង់ស៊ីវិល និងស្ថាបត្យកម្ម", 
        category: "ជំនាញ",
        keywords: ["civil", "architecture", "structure", "survey", "autocad", "revit", "សំណង់", "ស្ថាបត្យកម្ម", "គូរផ្លង់", "វាស់វែង"],
        html: "<p>ជំនាញសំខាន់ៗក្នុងវិស័យសំណង់៖</p><ul><li><strong>Civil Engineering:</strong> គណនាគ្រឿងបង្គុំសំណង់ (Structure Design)</li><li><strong>Architecture:</strong> ការគូសប្លង់អគារ 2D/3D (AutoCAD & Revit)</li><li><strong>Surveying:</strong> ការវាស់វែងដីធ្លីដោយប្រើឧបករណ៍ Total Station</li></ul>" 
    },
    scholarship: { 
        title: "🎓 ព័ត៌មានអាហារូបករណ៍ NPIC", 
        category: "អាហារូបករណ៍",
        keywords: ["scholarship", "free", "discount", "អាហារូបករណ៍", "រៀនហ្វ្រី", "និទ្ទេស a", "ថវិកាជំនួយ"],
        html: "<p>វិទ្យាស្ថាន NPIC ផ្តល់ជូនអាហារូបករណ៍ជាច្រើនប្រភេទ៖</p><ul><li><strong>អាហារូបករណ៍ ១០០%៖</strong> សម្រាប់សិស្សប្រឡងបាននិទ្ទេស A, B, C</li><li><strong>អាហារូបករណ៍រាជរដ្ឋាភិបាល៖</strong> សម្រាប់សិស្សក្រីក្រ និងសិស្សមកពីខេត្តឆ្ងាយៗ</li><li><strong>អាហារូបករណ៍ពិសេស៖</strong> ពីក្រុមហ៊ុន និងដៃគូសហការកូរ៉េ</li></ul>" 
    },
    short_courses: {
        title: "⏱️ វគ្គបណ្តុះបណ្តាលខ្លីៗ (Short Courses)",
        category: "វគ្គខ្លី",
        keywords: ["short course", "វគ្គខ្លី", "plc", "arduino", "autocad", "python", "graphic design", "វគ្គពិសេស"],
        html: "<p>NPIC មានបើកបង្រៀនវគ្គខ្លីនៅចុងសប្តាហ៍ និងពេលល្ងាច៖</p><ul><li>ការបញ្ជា PLC និង Industrial Automation</li><li>ការបង្កើត Smart IoT Device ដោយប្រើ ESP32/Arduino</li><li>ការប្រើប្រាស់ AutoCAD 2D/3D & Revit</li><li>វគ្គ Python Programming & Web Design</li></ul>"
    }
};

// Elements Selection
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const suggestionsBox = document.getElementById('suggestionsBox');

// Live Auto-Suggestion Logic
searchInput.addEventListener('input', function() {
    const query = this.value.trim().toLowerCase();
    suggestionsBox.innerHTML = '';

    if (query.length === 0) {
        suggestionsBox.style.display = 'none';
        return;
    }

    const matches = [];
    for (let key in npicData) {
        const item = npicData[key];
        const titleMatch = item.title.toLowerCase().includes(query);
        const keywordMatch = item.keywords.some(k => k.toLowerCase().includes(query));

        if (titleMatch || keywordMatch) {
            matches.push({ key: key, ...item });
        }
    }

    if (matches.length > 0) {
        matches.forEach(match => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.innerHTML = `<div>${match.title}</div><span class="cat">${match.category}</span>`;
            div.onclick = () => {
                showModal(match.title, match.html);
                suggestionsBox.style.display = 'none';
                searchInput.value = '';
            };
            suggestionsBox.appendChild(div);
        });
        suggestionsBox.style.display = 'block';
    } else {
        suggestionsBox.style.display = 'none';
    }
});

// Hide dropdown on outside click
document.addEventListener('click', function(e) {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.style.display = 'none';
    }
});

// Search Action
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    suggestionsBox.style.display = 'none';

    if (!query) {
        alert("សូមវាយបញ្ចូលពាក្យគន្លឹះដើម្បីស្វែងរក! (ឧទាហរណ៍៖ IT, ទីតាំង, អាហារូបករណ៍, PLC, Arduino, សំណង់)");
        return;
    }

    let resultsHTML = "";
    let matchCount = 0;

    for (let key in npicData) {
        const item = npicData[key];
        const titleMatch = item.title.toLowerCase().includes(query);
        const keywordMatch = item.keywords.some(k => k.toLowerCase().includes(query));
        const contentMatch = item.html.toLowerCase().includes(query);

        if (titleMatch || keywordMatch || contentMatch) {
            matchCount++;
            resultsHTML += `<div style="margin-bottom:20px; padding:12px; background:rgba(255,114,0,0.1); border-left:3px solid #ff7200; border-radius:5px;">
                <h4 style="color:#ff7200; font-size:16px; margin-bottom:6px;">${item.title}</h4>
                <div>${item.html}</div>
            </div>`;
        }
    }

    if (matchCount > 0) {
        showModal(`លទ្ធផលស្វែងរក៖ "${query}" (រកឃើញ ${matchCount})`, resultsHTML);
    } else {
        showModal(`លទ្ធផលស្វែងរក៖ "${query}"`, `<p style="color:#ff4d4d;">រកមិនឃើញទិន្នន័យដែលទាក់ទងនឹង "${query}" ទេ។</p><p>ពាក្យគន្លឹះដែលអ្នកអាចស្វែងរកបាន៖ <strong>IT, អគ្គិសនី, មេកានិច, សំណង់, ទីតាំង, ផ្លូវទំនប់កប់ស្រូវ, អាហារូបករណ៍, ចុះឈ្មោះ, វគ្គខ្លី, Arduino, PLC, លេខទូរស័ព្ទ</strong></p>`);
    }
}

searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') performSearch(); });

// Navigation links handler
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const key = link.getAttribute('data-key');
        if(npicData[key]) showModal(npicData[key].title, npicData[key].html);
    });
});

function openDept(deptKey) {
    if(npicData[deptKey]) showModal(npicData[deptKey].title, npicData[deptKey].html);
}

document.getElementById('logoBtn')?.addEventListener('click', () => location.reload());
document.getElementById('applyBtn')?.addEventListener('click', () => showModal(npicData.admission.title, npicData.admission.html));
document.getElementById('scholarshipBtn')?.addEventListener('click', () => showModal(npicData.scholarship.title, npicData.scholarship.html));
document.getElementById('registerBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    showModal("បង្កើតគណនីនិស្សិតថ្មី", "<p>សូមអញ្ជើញមកកាន់ការិយាល័យព័ត៌មានវិទ្យានៃ NPIC ឬបំពេញទម្រង់បែបបទនិស្សិតថ្មីដើម្បីទទួលបានគណនី Student Portal។</p>");
});

const loginForm = document.getElementById('loginForm');
loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('userEmail').value;
    showModal("ការចូលប្រព័ន្ធជោគជ័យ", `<p style="color:#4BB543;">សូមស្វាគមន៍មកកាន់ NPIC Student Portal!</p><p>អត្តលេខ/អ៊ីមែល៖ <strong>${email}</strong></p>`);
    loginForm.reset();
});

function showModal(title, bodyHtml) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('infoModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('infoModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('infoModal');
    if (event.target == modal) closeModal();
}