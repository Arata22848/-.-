let experienceList = [];
let educationList = [];

const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const goToStyleBtn = document.getElementById('goToStyleBtn');
const backToFormBtn = document.getElementById('backToFormBtn');
const expContainer = document.getElementById('experienceContainer');
const eduContainer = document.getElementById('educationContainer');
const addExpBtn = document.getElementById('addExpBtn');
const addEduBtn = document.getElementById('addEduBtn');

const fullName = document.getElementById('fullName');
const jobTitle = document.getElementById('jobTitle');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const city = document.getElementById('city');
const birthDate = document.getElementById('birthDate');
const workSchedule = document.getElementById('workSchedule');
const travelReady = document.getElementById('travelReady');
const employment = document.getElementById('employment');
const skills = document.getElementById('skillsInput');
const languages = document.getElementById('languagesInput');
const driving = document.getElementById('drivingLicense');
const aboutMore = document.getElementById('aboutMore');

let currentTemplate = 1;
let currentFont = 'inter';

function escapeHtml(str) { if(!str) return ''; return str.replace(/[&<>]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[m])); }

function formatPeriod(start, end) {
    if(!start && !end) return '';
    const startStr = start ? start.replace('-', '/') : '';
    const endStr = end ? end.replace('-', '/') : 'настоящее время';
    if(start && end) return `${startStr} — ${endStr}`;
    if(start) return `с ${startStr}`;
    if(end) return `до ${endStr}`;
    return '';
}

function renderExpForm() {
    expContainer.innerHTML = '';
    experienceList.forEach((exp, idx) => {
        const card = document.createElement('div');
        card.className = 'exp-card';
        card.innerHTML = `
            <div class="exp-header">
                <input type="text" class="exp-title-field" placeholder="Должность (например: Ведущий разработчик)" value="${escapeHtml(exp.title)}" data-idx="${idx}">
                <input type="text" class="exp-company-field" placeholder="Компания (например: ООО «ТехКом»)" value="${escapeHtml(exp.company)}" data-idx="${idx}">
            </div>
            <div class="exp-dates">
                <input type="month" class="exp-date-input" placeholder="Дата начала" value="${exp.startDate || ''}" data-idx="${idx}">
                <input type="month" class="exp-date-input" placeholder="Дата окончания" value="${exp.endDate || ''}" data-idx="${idx}">
            </div>
            <textarea class="exp-desc-field" rows="2" placeholder="Обязанности и достижения (например: Разработка SPA на React, оптимизация производительности)" data-idx="${idx}">${escapeHtml(exp.description)}</textarea>
            <div style="display: flex; justify-content: flex-end;">
                <button class="remove-exp-btn" data-idx="${idx}"><i class="fas fa-trash-alt"></i> Удалить</button>
            </div>
        `;
        expContainer.appendChild(card);
    });
    attachExpEvents();
}

function attachExpEvents() {
    document.querySelectorAll('.exp-title-field').forEach(inp => inp.addEventListener('change', e => { experienceList[e.target.dataset.idx].title = e.target.value; updateResume(); }));
    document.querySelectorAll('.exp-company-field').forEach(inp => inp.addEventListener('change', e => { experienceList[e.target.dataset.idx].company = e.target.value; updateResume(); }));
    document.querySelectorAll('.exp-date-input').forEach(inp => inp.addEventListener('change', e => { 
        const idx = e.target.dataset.idx;
        const isStart = e.target.placeholder === 'Дата начала';
        if(isStart) experienceList[idx].startDate = e.target.value;
        else experienceList[idx].endDate = e.target.value;
        updateResume();
    }));
    document.querySelectorAll('.exp-desc-field').forEach(inp => inp.addEventListener('change', e => { experienceList[e.target.dataset.idx].description = e.target.value; updateResume(); }));
    document.querySelectorAll('.remove-exp-btn').forEach(btn => btn.addEventListener('click', e => { experienceList.splice(parseInt(btn.dataset.idx),1); renderExpForm(); updateResume(); }));
}

function renderEduForm() {
    eduContainer.innerHTML = '';
    educationList.forEach((edu, idx) => {
        const card = document.createElement('div');
        card.className = 'edu-card';
        card.innerHTML = `
            <div class="exp-header">
                <input type="text" class="edu-degree-field" placeholder="Специальность/Степень (например: Бакалавр прикладной информатики)" value="${escapeHtml(edu.degree)}" data-idx="${idx}">
                <input type="text" class="edu-institution-field" placeholder="Учебное заведение (например: ИТМО)" value="${escapeHtml(edu.institution)}" data-idx="${idx}">
            </div>
            <div class="exp-dates">
                <input type="month" class="edu-date-input" placeholder="Год начала" value="${edu.startDate || ''}" data-idx="${idx}">
                <input type="month" class="edu-date-input" placeholder="Год окончания" value="${edu.endDate || ''}" data-idx="${idx}">
            </div>
            <div style="display: flex; justify-content: flex-end;">
                <button class="remove-edu-btn" data-idx="${idx}"><i class="fas fa-trash-alt"></i> Удалить</button>
            </div>
        `;
        eduContainer.appendChild(card);
    });
    attachEduEvents();
}

function attachEduEvents() {
    document.querySelectorAll('.edu-degree-field').forEach(inp => inp.addEventListener('change', e => { educationList[e.target.dataset.idx].degree = e.target.value; updateResume(); }));
    document.querySelectorAll('.edu-institution-field').forEach(inp => inp.addEventListener('change', e => { educationList[e.target.dataset.idx].institution = e.target.value; updateResume(); }));
    document.querySelectorAll('.edu-date-input').forEach(inp => inp.addEventListener('change', e => {
        const idx = e.target.dataset.idx;
        const isStart = e.target.placeholder === 'Год начала';
        if(isStart) educationList[idx].startDate = e.target.value;
        else educationList[idx].endDate = e.target.value;
        updateResume();
    }));
    document.querySelectorAll('.remove-edu-btn').forEach(btn => btn.addEventListener('click', e => { educationList.splice(parseInt(btn.dataset.idx),1); renderEduForm(); updateResume(); }));
}

function getCurrentResumeHTML() {
    const nameVal = fullName.value.trim() || "Имя не указано";
    const jobVal = jobTitle.value.trim() || "Должность";
    const emailVal = email.value.trim();
    const phoneVal = phone.value.trim();
    const cityVal = city.value.trim();
    const birthVal = birthDate.value ? `Дата рождения: ${birthDate.value}` : '';
    const schedule = workSchedule.value;
    const travel = travelReady.value;
    const employ = employment.value;
    
    const skillsRaw = skills.value.trim();
    let skillsHtml = '';
    if (skillsRaw) {
        const skillsArray = skillsRaw.split(',').map(s => s.trim()).filter(s => s);
        if (skillsArray.length > 0) {
            skillsHtml = `<div class="skill-list">${skillsArray.map(s => `<span class="skill-badge">${escapeHtml(s)}</span>`).join('')}</div>`;
        } else {
            skillsHtml = '<p>—</p>';
        }
    } else {
        skillsHtml = '<p>—</p>';
    }
    
    const langVal = languages.value.trim() || "—";
    const driveVal = driving.value.trim() || "—";
    const aboutVal = aboutMore.value.trim() || "—";

    let expHtml = '';
    experienceList.forEach(exp => {
        const period = formatPeriod(exp.startDate, exp.endDate);
        expHtml += `<div class="job-item"><div class="job-title">${escapeHtml(exp.title)} • ${escapeHtml(exp.company)}</div>${period ? `<div class="job-date">${escapeHtml(period)}</div>` : ''}<div>${escapeHtml(exp.description)}</div></div>`;
    });
    let eduHtml = '';
    educationList.forEach(edu => {
        const period = formatPeriod(edu.startDate, edu.endDate);
        eduHtml += `<div class="job-item"><div class="job-title">${escapeHtml(edu.degree)}</div><div class="job-date">${escapeHtml(edu.institution)} ${period ? '• '+escapeHtml(period) : ''}</div></div>`;
    });
    
    let extraHtml = '';
    if((schedule && schedule !== 'Выберите') || (travel && travel !== 'Выберите') || (employ && employ !== 'Выберите')) {
        extraHtml = `<div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:12px;">
            ${schedule && schedule !== 'Выберите' ? `<span class="info-chip"><i class="fas fa-calendar-alt"></i> ${escapeHtml(schedule)}</span>` : ''}
            ${travel && travel !== 'Выберите' ? `<span class="info-chip"><i class="fas fa-plane"></i> Командировки: ${escapeHtml(travel)}</span>` : ''}
            ${employ && employ !== 'Выберите' ? `<span class="info-chip"><i class="fas fa-briefcase"></i> Занятость: ${escapeHtml(employ)}</span>` : ''}
        </div>`;
    }

    return `
        <div class="resume-header">
            <h1>${escapeHtml(nameVal)}</h1>
            <div class="resume-tagline">${escapeHtml(jobVal)}</div>
            <div class="contact-line">
                ${emailVal ? `<span><i class="far fa-envelope"></i> ${escapeHtml(emailVal)}</span>` : ''}
                ${phoneVal ? `<span><i class="fas fa-phone-alt"></i> ${escapeHtml(phoneVal)}</span>` : ''}
                ${cityVal ? `<span><i class="fas fa-map-marker-alt"></i> ${escapeHtml(cityVal)}</span>` : ''}
                ${birthVal ? `<span><i class="fas fa-birthday-cake"></i> ${escapeHtml(birthVal)}</span>` : ''}
            </div>
            ${extraHtml}
        </div>
        <div class="section-title"><i class="fas fa-user"></i> О себе</div>
        <p>${escapeHtml(aboutVal)}</p>
        <div class="section-title"><i class="fas fa-briefcase"></i> Опыт работы</div>
        ${expHtml || '<p>Нет опыта</p>'}
        <div class="section-title"><i class="fas fa-graduation-cap"></i> Образование</div>
        ${eduHtml || '<p>—</p>'}
        <div class="section-title"><i class="fas fa-cogs"></i> Технические навыки</div>
        ${skillsHtml}
        <div class="section-title"><i class="fas fa-language"></i> Иностранные языки</div>
        <p>${escapeHtml(langVal)}</p>
        <div class="section-title"><i class="fas fa-car"></i> Водительские права</div>
        <p>${escapeHtml(driveVal)}</p>
    `;
}

function updateResume() {
    document.getElementById('resumeContent').innerHTML = getCurrentResumeHTML();
    document.getElementById('resumeContent').className = `resume-content template-${currentTemplate} font-${currentFont}`;
}

function setTemplate(tmpl) { currentTemplate = tmpl; updateResume(); document.querySelectorAll('.template-btn').forEach(btn => { if(parseInt(btn.dataset.template) === tmpl) btn.classList.add('active'); else btn.classList.remove('active'); }); }
function setFont(font) { currentFont = font; updateResume(); document.querySelectorAll('.font-btn').forEach(btn => { if(btn.dataset.font === font) btn.classList.add('active'); else btn.classList.remove('active'); }); }

function bindAll() {
    const inputs = [fullName, jobTitle, email, phone, city, birthDate, skills, languages, driving, aboutMore, workSchedule, travelReady, employment];
    inputs.forEach(inp => {
        if (inp) {
            inp.addEventListener('input', () => updateResume());
            inp.addEventListener('change', () => updateResume());
        }
    });
}

async function downloadPDF() {
    const btn = document.getElementById('downloadPDFBtn');
    const originalText = btn.innerHTML;
    let exportWrapper = null;
    btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Генерация PDF...';
    btn.disabled = true;
    
    try {
        exportWrapper = document.createElement('div');
        exportWrapper.style.position = 'absolute';
        exportWrapper.style.left = '0';
        exportWrapper.style.top = '0';
        exportWrapper.style.width = '800px';
        exportWrapper.style.backgroundColor = '#ffffff';
        exportWrapper.style.opacity = '0.01';
        exportWrapper.style.pointerEvents = 'none';
        exportWrapper.style.zIndex = '-1';
        exportWrapper.innerHTML = `<div class="resume-content template-${currentTemplate} font-${currentFont}">${getCurrentResumeHTML()}</div>`;
        document.body.appendChild(exportWrapper);

        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

        const exportOptions = {
            margin: [0.5, 0.5, 0.5, 0.5],
            filename: `Rezuuum_${Date.now()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, backgroundColor: '#ffffff', logging: false, useCORS: true, letterRendering: true },
            jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
        };

        await html2pdf().set(exportOptions).from(exportWrapper.firstElementChild).save();
        return;

        const contentHtml = getCurrentResumeHTML();
        const fontName = currentFont === 'inter' ? 'Inter' : currentFont === 'roboto' ? 'Roboto' : currentFont === 'playfair' ? 'Playfair Display' : currentFont === 'montserrat' ? 'Montserrat' : 'Poppins';
        
        const pdfDocument = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Rezuuum - Резюме</title>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
            <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
            <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
            <style>
                * { margin:0; padding:0; box-sizing:border-box; }
                body { background:white; padding:40px 20px; font-family:'${fontName}', sans-serif; display:flex; justify-content:center; }
                .resume-pdf { max-width:800px; width:100%; background:white; margin:0 auto; }
                .resume-content { padding:40px 35px; background:#ffffff; color:#1a2c3e; }
                .resume-content.template-1 .resume-header { border-bottom:3px solid #2c7da0; margin-bottom:20px; }
                .resume-content.template-1 .section-title { border-left:4px solid #2c7da0; padding-left:12px; margin:20px 0 12px; font-weight:600; }
                .resume-content.template-2 .section-title { background:#ecf9ff; display:inline-block; padding:4px 16px; border-radius:40px; margin:16px 0 12px; font-weight:500; }
                .resume-content.template-3 .section-title { color:#c25b2c; border-bottom:2px dashed #ffcd94; padding-bottom:5px; margin-top:18px; font-weight:600; }
                .resume-content .contact-line { display:flex; flex-wrap:wrap; gap:18px; font-size:0.8rem; margin-bottom:12px; color:#4a627a; }
                .resume-content .skill-list { display:flex; flex-wrap:wrap; gap:8px; margin-top:8px; }
                .resume-content .skill-badge { background:#ecf9ff; padding:6px 14px; border-radius:30px; font-size:0.85rem; font-weight:500; color:#1a2c3e; display:inline-block; }
                .resume-content .info-chip { background:#ecf9ff; border-radius:12px; padding:4px 12px; display:inline-block; margin-right:8px; margin-bottom:6px; font-size:0.8rem; }
                .resume-content .job-item { margin-bottom:16px; }
                .resume-content .job-title { font-weight:700; margin-bottom:4px; font-size:1rem; }
                .resume-content .job-date { font-size:0.75rem; color:#6c86a0; margin-bottom:4px; }
                .resume-content h1 { font-size:1.9rem; margin-bottom:4px; font-weight:700; }
                .resume-content .resume-tagline { color:#4a627a; margin-bottom:16px; font-weight:500; font-size:1rem; }
                .resume-content p { margin-bottom:8px; line-height:1.5; }
            </style>
        </head>
        <body>
            <div class="resume-pdf">
                <div class="resume-content template-${currentTemplate}">
                    ${contentHtml}
                </div>
            </div>
        </body>
        </html>
        `;
        
        const tempDiv = document.createElement('div');
        tempDiv.style.position = 'fixed';
        tempDiv.style.top = '-9999px';
        tempDiv.style.left = '-9999px';
        tempDiv.style.width = '800px';
        tempDiv.style.backgroundColor = 'white';
        tempDiv.innerHTML = pdfDocument;
        document.body.appendChild(tempDiv);
        
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const opt = {
            margin: [0.5, 0.5, 0.5, 0.5],
            filename: `Rezuuum_${Date.now()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, backgroundColor: '#ffffff', logging: false, useCORS: true, letterRendering: true },
            jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
        };
        
        await html2pdf().set(opt).from(tempDiv).save();
        document.body.removeChild(tempDiv);
        
    } catch (error) {
        console.error('PDF generation error:', error);
        alert('Ошибка при создании PDF. Попробуйте ещё раз.');
    } finally {
        if (exportWrapper) {
            exportWrapper.remove();
        }
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

goToStyleBtn.onclick = () => { updateResume(); page1.classList.add('hidden-page'); page2.classList.remove('hidden-page'); };
backToFormBtn.onclick = () => { page2.classList.add('hidden-page'); page1.classList.remove('hidden-page'); };

const themeBtn = document.getElementById('themeToggleBtn');
themeBtn.onclick = () => { document.body.classList.toggle('light'); document.body.classList.toggle('dark'); };

function init() {
    renderExpForm(); 
    renderEduForm(); 
    bindAll(); 
    setTemplate(1); 
    setFont('inter');
    document.querySelectorAll('.template-btn').forEach(btn => btn.onclick = () => setTemplate(parseInt(btn.dataset.template)));
    document.querySelectorAll('.font-btn').forEach(btn => btn.onclick = () => setFont(btn.dataset.font));
    document.getElementById('downloadPDFBtn').onclick = downloadPDF;
    addExpBtn.onclick = () => { experienceList.push({ title: "", company: "", startDate: "", endDate: "", description: "" }); renderExpForm(); updateResume(); };
    addEduBtn.onclick = () => { educationList.push({ degree: "", institution: "", startDate: "", endDate: "" }); renderEduForm(); updateResume(); };
    updateResume();
}
init();
