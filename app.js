/**
 * app.js - Course Engine & Progression Logic
 */

const STORAGE_KEY = 'dacs_progression_state';
let unlockedModules = parseInt(localStorage.getItem(STORAGE_KEY)) || 0; 
// 0 means Module 0 (index) is unlocked.

const navList = document.getElementById('moduleNavList');
const container = document.getElementById('moduleContainer');

function init() {
    renderUI();
    setupObservers();
}

function renderUI() {
    navList.innerHTML = '';
    container.innerHTML = '';
    
    // Update top progress
    document.getElementById('progressText').textContent = `${Math.min(unlockedModules + 1, courseData.length)} / ${courseData.length} Modules`;

    courseData.forEach((mod, index) => {
        const isLocked = index > unlockedModules;
        const isCompleted = index < unlockedModules;
        
        // 1. Render Sidebar Nav
        const navEl = document.createElement('a');
        navEl.className = `module-link ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`;
        navEl.dataset.target = `mod-${index}`;
        navEl.innerHTML = `
            <div class="module-icon">${isCompleted ? '✓' : (isLocked ? '🔒' : '▶')}</div>
            <span>M${index + 1}: ${mod.title}</span>
        `;
        if (!isLocked) {
            navEl.onclick = () => scrollTo(`mod-${index}`);
        }
        navList.appendChild(navEl);

        // 2. Render Main Content Section
        const section = document.createElement('section');
        section.id = `mod-${index}`;
        section.className = `module-section ${isLocked ? 'locked-section' : ''}`;
        
        let contentHtml = `
            <div class="section-badge">Module ${index + 1}</div>
            <h1 class="section-title">${mod.title}</h1>
        `;
        
        // Append all the lossless content blocks
        mod.blocks.forEach(block => {
            contentHtml += `
                <div class="glass-card reveal">
                    <h3>${block.header}</h3>
                    <div class="block-content">
                        ${block.html}
                    </div>
                </div>
            `;
        });

        // Append knowledge check
        if (mod.quiz && mod.quiz.length > 0) {
            let quizHtml = `
                <div class="quiz-container reveal">
                    <h2 class="quiz-title">Knowledge Check</h2>
            `;
            mod.quiz.forEach((q, qIndex) => {
                quizHtml += `
                    <div class="quiz-question" id="q-${index}-${qIndex}">
                        <div class="quiz-q-text">${qIndex + 1}. ${q.question}</div>
                `;
                q.options.forEach((opt, oIndex) => {
                    quizHtml += `
                        <div class="quiz-option" data-mod="${index}" data-q="${qIndex}" data-opt="${oIndex}" onclick="selectAnswer(this)">
                            <div class="quiz-radio"></div>
                            <span>${opt}</span>
                        </div>
                    `;
                });
                quizHtml += `
                    <div class="quiz-explanation" id="exp-${index}-${qIndex}">
                        <strong>Explanation:</strong> ${q.explanation}
                    </div>
                </div>`;
            });
            quizHtml += `
                <button class="btn btn-primary" id="btn-submit-${index}" onclick="submitQuiz(${index})">Submit Answers</button>
                <div id="quiz-msg-${index}" style="margin-top:20px; font-weight:600; font-size:1.1rem;"></div>
            </div>`;
            
            contentHtml += quizHtml;
        }

        section.innerHTML = contentHtml;
        container.appendChild(section);
    });
}

// Interactivity
function toggleAccordion(headerEl) {
    const isActive = headerEl.classList.contains('active');
    
    // Close siblings
    const parent = headerEl.closest('.glass-card');
    parent.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('active'));
    parent.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));

    if (!isActive) {
        headerEl.classList.add('active');
        headerEl.nextElementSibling.classList.add('open');
    }
}

function scrollTo(id) {
    const el = document.getElementById(id);
    if(el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 100;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
}

// Quiz Validation Logic
let userAnswers = {}; // { modIndex: { qIndex: optIndex } }

function selectAnswer(optEl) {
    if (optEl.classList.contains('disabled')) return;
    
    const modIdx = optEl.dataset.mod;
    const qIdx = parseInt(optEl.dataset.q);
    const optIdx = parseInt(optEl.dataset.opt);
    
    if (!userAnswers[modIdx]) userAnswers[modIdx] = {};
    userAnswers[modIdx][qIdx] = optIdx;
    
    // Reset siblings
    const siblings = optEl.parentElement.querySelectorAll('.quiz-option');
    siblings.forEach(s => s.classList.remove('selected'));
    
    optEl.classList.add('selected');
}

function submitQuiz(modIndex) {
    const mod = courseData[modIndex];
    const answers = userAnswers[modIndex] || {};
    
    if (Object.keys(answers).length < mod.quiz.length) {
        alert("Please answer all questions before submitting.");
        return;
    }

    let correct = 0;
    mod.quiz.forEach((q, qIdx) => {
        const userChoice = answers[qIdx];
        const qContainer = document.getElementById(`q-${modIndex}-${qIdx}`);
        const options = qContainer.querySelectorAll('.quiz-option');
        
        options.forEach(o => o.classList.add('disabled')); // Lock options
        
        if (userChoice === q.answer) {
            correct++;
            options[userChoice].classList.add('correct');
        } else {
            options[userChoice].classList.add('wrong');
            options[q.answer].classList.add('correct');
        }
        
        document.getElementById(`exp-${modIndex}-${qIdx}`).classList.add('visible');
    });

    const msgEl = document.getElementById(`quiz-msg-${modIndex}`);
    document.getElementById(`btn-submit-${modIndex}`).style.display = 'none';

    if (correct === mod.quiz.length) {
        msgEl.innerHTML = '<span style="color:var(--accent-green)">✓ Perfect Score! Continuing...</span>';
        if (modIndex == unlockedModules) {
            unlockedModules++;
            localStorage.setItem(STORAGE_KEY, unlockedModules);
            setTimeout(() => {
                showCelebration();
                renderUI(); // Re-render to unlock next section natively
                setTimeout(() => {
                    scrollTo(`mod-${unlockedModules}`);
                    setupObservers();
                }, 500);
            }, 1000);
        }
    } else {
        msgEl.innerHTML = '<span style="color:var(--accent-red)">✗ Not quite. Please refresh to try again.</span>';
    }
}

function showCelebration() {
    const overlay = document.getElementById('celebrationOverlay');
    overlay.classList.add('active');
}

function closeCelebration() {
    document.getElementById('celebrationOverlay').classList.remove('active');
}

function setupObservers() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.05, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Boot
window.onload = init;
