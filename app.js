// ===== Chain Korean Web — Vanilla JS App =====

// App State
let activeUnit = null;
let visibleNodesCount = 1;
let quizSelections = {}; // { nodeId: selectedOption }
let currentView = 'home'; // 'home', 'learning', 'review'

// Review State
let isReviewMode = false;
let matchLeftSelected = null; // { id, text }
let matchRightSelected = null; // { id, text }
let matchedIds = new Set();
let reviewData = { left: [], right: [] };

// ===== SVG Icons =====
const speakerSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
</svg>`;

// ===== Helper Functions =====

function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex != 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

function renderKoreanHTML(node) {
    if (node.koreanSegments) {
        return node.koreanSegments.map(seg => {
            let cls = '';
            if (seg.color === 'red') cls = 'korean-red';
            if (seg.color === 'green') cls = 'korean-green';
            if (seg.color === 'grey') cls = 'korean-grey';
            return `<span class="${cls}">${seg.text}</span>`;
        }).join('');
    }
    const cls = node.nodeType === 'word' ? 'korean-red' : 'korean-green';
    return `<span class="${cls}">${node.korean}</span>`;
}

function audioButtonHTML(text, small) {
    if (!text) return '';
    const cls = small ? 'audio-btn small' : 'audio-btn';
    return `<button class="${cls}" onclick="event.stopPropagation(); playKoreanAudio('${text.replace(/'/g, "\\'")}')" title="Play audio">${speakerSvg}</button>`;
}

// ===== Render Functions =====

function renderHome() {
    let unitCards = units.map(unit => {
        return `
            <div class="glass-panel unit-card" onclick="selectUnit(${unit.id})">
                <h2>${unit.title}</h2>
                <p>5 Words</p>
                <div class="unit-card-footer">
                    <button class="btn-secondary" onclick="event.stopPropagation(); startReview(${unit.id})">Review</button>
                    <button class="btn-start">Start Learning</button>
                </div>
            </div>
        `;
    }).join('');

    return `
        <div class="home-container">
            <header class="home-header">
                <h1>Chain Korean</h1>
                <p>Master Korean through chained learning</p>
            </header>
            <div class="unit-list">
                ${unitCards}
            </div>
        </div>
    `;
}

function renderStudyCard(node, isLastVisible, hasMore) {
    let examplesHTML = '';
    if (node.examples && node.examples.length > 0) {
        const exItems = node.examples.map(ex => `
            <li class="example-item">
                <div class="example-korean-row">
                    <span class="example-korean">${ex.korean}</span>
                    ${audioButtonHTML(ex.korean, true)}
                </div>
                <span class="example-meaning">${ex.meaning}</span>
            </li>
        `).join('');
        examplesHTML = `
            <div>
                <h4 class="examples-header">Related / Examples</h4>
                <ul>${exItems}</ul>
            </div>
        `;
    }

    let nextBtnHTML = '';
    if (isLastVisible && hasMore) {
        nextBtnHTML = `
            <div class="next-btn-wrapper">
                <button class="btn-next" onclick="handleNextStudy()">Got it, next! ↓</button>
            </div>
        `;
    }

    return `
        <div class="glass-panel study-card fade-in">
            <div class="study-card-inner">
                <div class="study-card-left">
                    <div class="study-korean-row">
                        <h2>${renderKoreanHTML(node)}</h2>
                        ${audioButtonHTML(node.korean)}
                    </div>
                    ${node.pronunciation ? `<div class="study-pronunciation">${node.pronunciation}</div>` : ''}
                    <div class="study-meaning">${node.meaning}</div>
                </div>
                <div class="study-card-right">
                    <p class="study-details">${node.details}</p>
                    ${examplesHTML}
                </div>
            </div>
        </div>
        ${nextBtnHTML}
    `;
}

function renderQuizCard(node, index) {
    const selected = quizSelections[node.id] || null;

    const optionBtns = node.options.map((opt, i) => {
        let extraClass = '';
        let disabled = '';

        if (selected) {
            disabled = 'disabled';
            if (selected === opt) {
                extraClass = opt === node.correctOption ? 'correct' : 'wrong';
            } else if (opt === node.correctOption) {
                extraClass = 'highlight-correct';
            }
        }

        return `<button class="quiz-option-btn ${extraClass}" ${disabled}
                    onclick="handleQuizSelect('${node.id}', '${opt.replace(/'/g, "\\'")}', ${index})"
                >${opt}</button>`;
    }).join('');

    let feedbackHTML = '';
    if (selected) {
        const isCorrect = selected === node.correctOption;
        feedbackHTML = `
            <div class="quiz-feedback">
                <span class="quiz-feedback-text ${isCorrect ? 'correct' : 'wrong'}">
                    ${isCorrect ? '✨ Correct!' : '❌ Try again next time.'}
                </span>
                ${!isCorrect ? `<button class="btn-continue" onclick="handleQuizContinue(${index})">Continue ↓</button>` : ''}
            </div>
        `;
    }

    return `
        <div class="glass-panel quiz-card fade-in">
            <div class="quiz-card-inner">
                <div class="quiz-left">
                    <h2>${renderKoreanHTML(node)}</h2>
                    ${audioButtonHTML(node.korean)}
                </div>
                <div class="quiz-options">
                    ${optionBtns}
                </div>
            </div>
            ${feedbackHTML}
        </div>
    `;
}

function renderLearningContainer() {
    const unit = activeUnit;
    return `
        <div class="learning-container">
            <button class="btn-back" onclick="goHome()">← Back to Units</button>
            <h1 class="learning-title">${unit.title}</h1>
            <div class="learning-chain"></div>
            <div id="completion-container"></div>
            <div id="end-of-list"></div>
        </div>
    `;
}

function updateLearningChainUI() {
    const chainEl = document.querySelector('.learning-chain');
    if (!chainEl) return;

    const existingCardsCount = chainEl.children.length;
    const unit = activeUnit;

    // Append or update cards from existingCount up to visibleNodesCount
    for (let i = 0; i < visibleNodesCount; i++) {
        const node = unit.nodes[i];
        const isLastVisible = (i === visibleNodesCount - 1);
        const hasMore = (i < unit.nodes.length - 1);

        // If the card doesn't exist yet, append it
        if (i >= existingCardsCount) {
            const cardWrapper = document.createElement('div');
            cardWrapper.id = `node-wrapper-${i}`;

            let cardHTML = '';
            if (node.type === 'study') {
                cardHTML = renderStudyCard(node, isLastVisible, hasMore);
            } else {
                cardHTML = renderQuizCard(node, i);
            }

            let connector = '';
            if (i < visibleNodesCount - 1) {
                connector = '<div class="chain-connector"></div>';
            }

            cardWrapper.innerHTML = `${cardHTML}${connector}`;
            chainEl.appendChild(cardWrapper);
        } else {
            // If it exists, we might need to update its "LastVisible" state (e.g. adding/removing next button or feedback)
            const cardWrapper = document.getElementById(`node-wrapper-${i}`);
            if (cardWrapper) {
                // For Study Cards, we need to hide the "Next" button if it's no longer the last visible
                if (node.type === 'study') {
                    cardWrapper.innerHTML = renderStudyCard(node, isLastVisible, hasMore) + (hasMore && !isLastVisible ? '<div class="chain-connector"></div>' : '');
                } else {
                    // For Quiz Cards, we re-render if it's the current one being interactive
                    cardWrapper.innerHTML = renderQuizCard(node, i) + (hasMore && !isLastVisible ? '<div class="chain-connector"></div>' : '');
                }
            }
        }
    }

    // Handle completion card
    const completionContainer = document.getElementById('completion-container');
    if (completionContainer) {
        if (visibleNodesCount === unit.nodes.length) {
            if (completionContainer.innerHTML === '') {
                completionContainer.innerHTML = `
                    <div class="glass-panel completion-card fade-in">
                        <h2>🎉 Unit Completed!</h2>
                        <p>You have successfully chained your way through these concepts.</p>
                        <div style="margin-top: 1.5rem; display: flex; justify-content: center; gap: 1rem;">
                            <button class="btn-secondary" style="margin-right: 0;" onclick="startReview(${unit.id})">Go to Review</button>
                            <button class="btn-return" style="margin-top: 0;" onclick="goHome()">Return to Home</button>
                        </div>
                    </div>
                `;
            }
        } else {
            completionContainer.innerHTML = '';
        }
    }

    // Scroll to end
    setTimeout(() => {
        const endEl = document.getElementById('end-of-list');
        if (endEl) endEl.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function renderReviewContainer() {
    return `
        <div class="review-container">
            <button class="btn-back" onclick="goHome()">← Back to Home</button>
            <div id="review-content-area"></div>
        </div>
    `;
}

function updateReviewUI() {
    const area = document.getElementById('review-content-area');
    if (!area) return;

    const isComplete = matchedIds.size === reviewData.left.length;

    if (isComplete) {
        area.innerHTML = `
            <div class="glass-panel review-completion fade-in">
                <h2>🎉 Review Complete!</h2>
                <p>You've successfully matched all the words in this unit.</p>
                <button class="btn-return" onclick="goHome()">Return to Home</button>
            </div>
        `;
        return;
    }

    // If matching grid is not rendered yet, render the structure
    if (!document.querySelector('.matching-grid')) {
        area.innerHTML = `
            <header class="review-header">
                <h1>Vocabulary Matching</h1>
                <p>Match the Korean word with its meaning</p>
            </header>
            <div class="matching-grid fade-in">
                <div class="matching-column" id="matching-left"></div>
                <div class="matching-column" id="matching-right"></div>
            </div>
        `;
    }

    const leftCol = document.getElementById('matching-left');
    const rightCol = document.getElementById('matching-right');

    const leftHTML = reviewData.left.map(item => {
        const selected = matchLeftSelected && matchLeftSelected.id === item.id;
        const paired = matchedIds.has(item.id);
        const stateClass = paired ? 'paired' : (selected ? 'selected' : '');
        return `<button class="matching-item ${stateClass}" data-id="${item.id}" onclick="handleMatchClick('${item.id}', 'left')">${item.text}</button>`;
    }).join('');

    const rightHTML = reviewData.right.map(item => {
        const selected = matchRightSelected && matchRightSelected.id === item.id;
        const paired = matchedIds.has(item.id);
        const stateClass = paired ? 'paired' : (selected ? 'selected' : '');
        return `<button class="matching-item ${stateClass}" data-id="${item.id}" onclick="handleMatchClick('${item.id}', 'right')">${item.text}</button>`;
    }).join('');

    // Compare and update only if content changed to minimize jitter, 
    // but in vanilla JS innerHTML on children is simple enough as long as we don't blow away the whole container.
    if (leftCol.innerHTML !== leftHTML) leftCol.innerHTML = leftHTML;
    if (rightCol.innerHTML !== rightHTML) rightCol.innerHTML = rightHTML;
}

// ===== App Entry & Render =====

function render(viewChange = false) {
    const app = document.getElementById('app');

    if (isReviewMode) {
        if (currentView !== 'review' || viewChange) {
            app.innerHTML = renderReviewContainer();
            currentView = 'review';
        }
        updateReviewUI();
    } else if (!activeUnit) {
        if (currentView !== 'home' || viewChange) {
            app.innerHTML = renderHome();
            currentView = 'home';
        }
    } else {
        if (currentView !== 'learning' || viewChange) {
            app.innerHTML = renderLearningContainer();
            currentView = 'learning';
        }
        updateLearningChainUI();
    }
}

// ===== Action Handlers =====

function selectUnit(unitId) {
    initAudio();
    activeUnit = units.find(u => u.id === unitId);
    visibleNodesCount = 1;
    quizSelections = {};
    isReviewMode = false;
    render(true);
    // Auto-play the first node's audio
    autoPlayCurrentNode();
}

function startReview(unitId) {
    initAudio();
    activeUnit = units.find(u => u.id === unitId);
    isReviewMode = true;
    matchedIds = new Set();
    matchLeftSelected = null;
    matchRightSelected = null;

    // Filter only words (no phrases)
    const words = activeUnit.nodes.filter(n => n.type === 'study' && n.nodeType === 'word');

    // Prepare shuffle data
    reviewData.left = shuffle(words.map(w => ({ id: w.id, text: w.korean })));
    reviewData.right = shuffle(words.map(w => ({ id: w.id, text: w.meaning })));

    render(true);
}

function handleMatchClick(id, side) {
    if (matchedIds.has(id)) return;

    if (side === 'left') {
        matchLeftSelected = reviewData.left.find(i => i.id === id);
        playKoreanAudio(matchLeftSelected.text);
    } else {
        matchRightSelected = reviewData.right.find(i => i.id === id);
    }

    // Check for match
    if (matchLeftSelected && matchRightSelected) {
        if (matchLeftSelected.id === matchRightSelected.id) {
            // Correct match
            matchedIds.add(matchLeftSelected.id);
            matchLeftSelected = null;
            matchRightSelected = null;

            updateReviewUI();
        } else {
            // Wrong match - visual feedback then reset
            const leftItems = document.querySelectorAll('#matching-left .matching-item');
            const rightItems = document.querySelectorAll('#matching-right .matching-item');

            let selectedLeftEl, selectedRightEl;
            leftItems.forEach(el => { if (el.getAttribute('data-id') === matchLeftSelected.id) selectedLeftEl = el; });
            rightItems.forEach(el => { if (el.getAttribute('data-id') === matchRightSelected.id) selectedRightEl = el; });

            if (selectedLeftEl) selectedLeftEl.classList.add('wrong');
            if (selectedRightEl) selectedRightEl.classList.add('wrong');

            setTimeout(() => {
                matchLeftSelected = null;
                matchRightSelected = null;
                updateReviewUI();
            }, 600);
        }
    } else {
        updateReviewUI();
    }
}

function goHome() {
    activeUnit = null;
    visibleNodesCount = 1;
    quizSelections = {};
    isReviewMode = false;
    render(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleNextStudy() {
    if (visibleNodesCount < activeUnit.nodes.length) {
        visibleNodesCount++;
        updateLearningChainUI();
        autoPlayCurrentNode();
    }
}

function handleQuizSelect(nodeId, option, index) {
    if (quizSelections[nodeId]) return; // Already answered
    quizSelections[nodeId] = option;

    const node = activeUnit.nodes.find(n => n.id === nodeId);
    if (node && option === node.correctOption) {
        // Correct! Reveal next after a brief delay
        setTimeout(() => {
            if (index === visibleNodesCount - 1 && visibleNodesCount < activeUnit.nodes.length) {
                visibleNodesCount++;
            }
            updateLearningChainUI();
            autoPlayCurrentNode();
        }, 800);
    }

    // Re-render only the current quiz card to show feedback
    updateLearningChainUI();
}

function handleQuizContinue(index) {
    if (index === visibleNodesCount - 1 && visibleNodesCount < activeUnit.nodes.length) {
        visibleNodesCount++;
    }
    updateLearningChainUI();
    autoPlayCurrentNode();
}

function autoPlayCurrentNode() {
    if (!activeUnit) return;
    const lastNode = activeUnit.nodes[visibleNodesCount - 1];
    if (lastNode && lastNode.korean) {
        playKoreanAudio(lastNode.korean);
    }
}

// ===== Initial Render =====
document.addEventListener('DOMContentLoaded', () => render(true));
