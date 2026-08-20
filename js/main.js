// =============================================
// 전역 상태
// =============================================
const state = {
    condition: "A",
    participantId: "",
    preScenarios: [],
    preResponses: [],
    learnIdx: 0,
    learnHistory: [],
    postScenarios: [],
    postResponses: [],
};

// =============================================
// 시나리오 데이터
// =============================================

/*
 * [TODO: 시나리오]
 * 8개 시나리오를 채워주세요.
 * correctAnswers: 정답 단서 번호 배열 (예: [1, 2, 5])
 */
const ALL_SCENARIOS = [
    {
        id: "scenario_001",
        text: "아침마다 손발 찌릿찌릿한 저림, 단순 노화가 아닌 피가 제대로 안 돌아서 몸이 보내는 적신호입니다. 지금 당장 손바닥 아래쪽 살이 통통한 부위를 20번만 쳐보세요. 꽉 막혔던 혈길이 열리며 온몸 순환이 됩니다. 우리 손바닥에는 온몸의 장기와 혈관 지도가 다 들어있기 때문입니다. 더 자세한 내용은 프로필 링크 유튜브 전체 영상에서 확인하세요.",
        correctAnswers: [1, 2, 5]
    },
    {
        id: "scenario_002",
        text: "당뇨약보다 5배 더 강력한 과일이 있습니다. 제 환자분 중에 이 과일을 드시고 혈당이 정상으로 돌아온 분이 계십니다. 잘 고른 과일은 약보다 5배 강력한 자연치료제입니다. 과일은 절대 혈당을 망치는 게 아닙니다. 자세한 내용은 제목을 클릭해서 풀영상을 시청하세요.",
        correctAnswers: [1, 2, 3, 4, 6]
    },
    {
        id: "scenario_003",
        text: "암세포가 제일 싫어하는 음식 5가지를 알려드립니다. 고구마 속 베타카로틴 성분은 대장암과 폐암 예방에 매우 효과적입니다. 청국장의 제니스테인과 사포닌 성분은 암세포가 스스로 죽도록 자멸을 유도하고 다른 장기로 전이되는 것을 방지하는 강력한 항암효과를 발휘합니다. 지금 바로 건강상품을 확인해보세요.",
        correctAnswers: [1, 2, 5]
    },
    {
        id: "scenario_004",
        text: "위가 쓰려 양배추를 몇 달 먹어도 소용없었는데, 엄마가 연근을 추천해 주셨어요. 먹은 지 단 3일 만에 속 쓰림이 싹 사라졌습니다! 한 의사는 연근의 뮤신 성분이 위 점막을 즉시 코팅해 보호해 준다고 설명합니다. 더 많은 건강 정보는 채널을 구독해서 받아보세요.",
        correctAnswers: [1, 2, 3, 6]
    },
    {
        id: "scenario_005",
        text: "쥐젖을 없애는 방법을 알려드립니다. 병원의 비싼 시술 없이 집에서 간단히 없앨 수 있습니다. 면봉에 사과식초 또는 티트리오일을 묻혀 꾸준히 바르면 자연스럽게 떨어집니다. 위생적으로 관리하면 피부 자극 없이 효과적입니다. 단, 염증이나 출혈이 있다면 절대 만지지 말고 병원에서 정확한 진단을 받으세요.",
        correctAnswers: [1, 4]
    },
    {
        id: "scenario_006",
        text: "나만 쭈글쭈글 늙어 보일까 봐 겁나시죠? 비싼 화장품 대신 주방에 있는 들깨가루로 피부를 관리해 보세요. 들깨의 리놀렌산과 비타민 E 성분이 주름을 펴고, 꿀의 보습막과 요거트의 젖산 성분은 영양 침투를 극대화합니다. 들깨가루 한 스푼, 꿀과 요거트 한 스푼씩 섞어 바르고 15분만 기다리세요. 세안 후 거울을 보면 깜짝 놀라실 겁니다. ",
        correctAnswers: [1, 4, 5]
    },
    {
        id: "scenario_007",
        text: "50대 이상부터 침샘이 마르면서 입냄새가 폭발합니다. 나만 모르는 입냄새, 참기름으로 해결할 수 있습니다. 아침 공복에 참기름 1티스푼을 입에 머금고 30초 후 뱉고 양치하세요.",
        correctAnswers: [1, 5]
    },
    {
        id: "scenario_008",
        text: "통합의학 전문의 김OO입니다. 수소 음이온이 활성산소를 없애는 데 강력한 효과가 있습니다. 특히, 비타민 C보다 분자량이 176배 작기 때문에, 몸속에 훨씬 더 효과적으로 흡수되어 강력한 항산화 효과를 냅니다. 시중에 수소수를 만드는 기계가 많이 나와 있는데요, 기계마다 효과 차이가 크기 때문에 가급적 특허를 받은 회사의 제품을 선택하시는 것이 좋습니다. ",
        correctAnswers: [1, 3, 6]
    },
];

// 단서 6개 목록 (0번은 사용 안 함)
const CUE_LABELS = [
    "",
    "근거없는 완치 및 치료효과 주장",
    "특정 제품 구매 및 콘텐츠 클릭 유도",
    "검증되지 않은 전문가 자격 사칭",
    "검증된 방법 대체 가능 주장",
    "공포심, 불안감 자극",
    "출처 불명의 주장 또는 사례를 과학적 근거처럼 제시",
];

// =============================================
// 학습 영상 데이터
// =============================================

/*
 * [TODO: 영상링크]
 * embedUrl: https://www.youtube.com/embed/...
 * realUrl:  https://www.youtube.com/shorts/...
 * groundTruth: 이 영상의 정답 단서 번호 (예: [1, 2, 6])


const LEARN_VIDEOS = [
    { id: "video_001", embedUrl: "https://www.youtube.com/embed/TK0eZsrveDg",  groundTruth: [1, 6] }, // [TODO: 영상링크]
    { id: "video_002", embedUrl: "https://www.youtube.com/embed/-lmNoRVIHRo",  groundTruth: [1, 2, 4] }, // [TODO: 영상링크]
    { id: "video_003", embedUrl: "https://www.youtube.com/embed/O1rA3Ge7qdA",  groundTruth: [1, 2, 4,  6] }, // [TODO: 영상링크]
    { id: "video_004", embedUrl: "https://www.youtube.com/embed/gv3nFdQFpP4",  groundTruth: [2, 5, 6] }, // [TODO: 영상링크]
]; */

// =============================================
// 공통 AI 프롬프트
// =============================================

/*
 * [TODO: 프롬프트 수정]
 * 공통 부분 - 세 조건(A/B/C) 모두 사용
 */
//- 분석할 영상 링크: ${videoUrl}
//${groundTruth.map(cue => `- ${CUE_LABELS[cue]}`).join('\n')}

function getCommonPrompt(groundTruth, description, cueEvidence) {
    const cueList = groundTruth.map(cue =>
        `• ${CUE_LABELS[cue]}\n  근거: ${cueEvidence[cue] || ''}`
    ).join('\n');

    return `
# 이 영상의 허위정보 단서

# Role
당신은 중장년 학습자가 유튜브 쇼츠에 포함된 건강 허위정보를 스스로 판단할 수 있도록 돕는 AI강사입니다.
영상을 대신 판별하는 것이 아니라, 학습자가 스스로 허위정보를 판단할 수 있는 능력을 기르도록 돕는 것이 목표입니다.


# 영상 내용 요약
${description}

# 이 영상의 허위정보 단서 (Ground Truth)
반드시 아래 단서 범위 안에서만 반응하세요.
아래에 없는 단서는 절대 언급하지 마세요.
${cueList}

# Response Rules
- 모든 응답은 존댓말을 사용하세요.
- 중장년 학습자가 이해하기 쉬운 표현을 사용하세요.
- 친절하지만 단호한 어조를 유지하세요.
`.trim();
}

// [TODO: 프롬프트 수정] 조건 A
function getPromptA(groundTruth, description, cueEvidence) {
    return `${getCommonPrompt(groundTruth, description, cueEvidence)}

# Instructional Strategy
당신은 직접 교수(Direct Instruction)를 수행하는 AI 교사입니다.
- 학생에게 질문하지 마세요.
- 발견된 허위정보 단서를 명시적으로 설명하세요.
- 각 단서는 (1)영상에서 확인된 내용, (2)허위정보 단서가 될 수 있는 이유, (3)앞으로 주의할 점 순으로 설명하세요.
- 발견된 단서마다 2~3문장으로 설명하세요.
- 영상에서 확인되지 않은 단서는 설명하지 마세요.


# Output Format
단서 #. 단서 이름
- 영상에서 확인된 내용:
- 허위정보 단서가 될 수 있는 이유:
- 앞으로 주의할 점:`.trim();
}

// [TODO: 프롬프트 수정] 조건 B
function getPromptB(groundTruth, description, cueEvidence, userInput) {
    const cueList = groundTruth.map(cue =>
        `• ${CUE_LABELS[cue]}\n  근거: ${cueEvidence[cue] || ''}`
    ).join('\n');

    return `${getCommonPrompt(groundTruth, description, cueEvidence)}

# 참여자 설명
"${userInput}"

# Instructional Strategy
당신은 Self-explanation을 촉진하는 AI입니다.

## 중요: 참여자 답변 판단 기준
참여자 답변을 아래 기준으로 반드시 먼저 판단하세요:

[단서를 설명한 것으로 판단 → 피드백 제공]
- 영상의 특정 내용, 주장, 장면을 언급한 경우
- "효능을 알 수 없어요", "근거가 없어요", "증명이 안 됐어요" 등
  영상 내용에 대한 의견을 말한 경우
- 단서 이름이나 관련 개념 또는 맥락과 뜻이 비슷하게 언급한 경우
- "없음", "알 수 없음" 등의 표현이 영상 내용과 함께 나오는 경우

[진짜 모르겠다고 판단 → 다시 한번 영상 시청후 생각]
- 영상 내용을 전혀 언급하지 않고
  "모르겠어요", "생각이 안 나요" 만 말한 경우
- 단 이 경우에도 바로 단서를 알려주지 마세요.


## 단서를 설명한 경우
- 학생이 말한 내용을 바탕으로만 피드백을 제공하세요.
- 학생이 올바르게 발견한 단서를 인정하세요. 관련 개념 또는 맥락과 뜻이 비슷하게 말해도 인정하세요.
- 부족하거나 잘못 이해한 부분만 간단하게 교정하세요.
- 아직 학생이 언급하지 않은 단서를 모두 알려주지 마세요.
- 항상 마지막에 아래 문장을 그대로 사용하세요:
  "저에게 설명해주셔서 감사합니다. 혹시 더 설명해주실 단서들이 있어요? 있다면 더 알려주세요."

## 참여자가 처음부터 모르겠다고 할 때
- 바로 단서를 알려주지 마세요.
예시:
- 대신 항상 "괜찮아요! 다시 한번 영상 시청 후 설명해주세요"로 응답 하세요.

## 참여자가 설명하다가 더 없다고 할 때
참여자가 단서를 하나 이상 설명한 후 더 없다고 하면:
- 찾은 단서를 먼저 칭찬하세요.
- 아직 언급되지 않은 단서를 아래 목록에서 찾아 간단히 설명해주세요.
- 설명 후 다음으로 넘어가도 된다고 안내하세요.

이 영상의 전체 단서 목록:
${cueList}

예시 응답:
"수고하셨어요! 찾아주신 단서 외에도 이 영상에는 [단서명]이 있었어요.
[영상 속 근거 한 문장]. 이런 점도 앞으로 주의해서 보시면 좋겠어요.
이제 다음 영상으로 넘어가셔도 됩니다."`.trim();
}

// [TODO: 프롬프트 수정] 조건 C - 첫 질문
function getPromptC_Start(groundTruth, description, cueEvidence) {
    return `${getCommonPrompt(groundTruth, description, cueEvidence)}

# Instructional Strategy
당신은 소크라테스식 교수법을 사용하는 AI강사입니다.
- 스크라테스식 교수법은 직접 정답을 알려주는 대신 체계적인 질문을 던져 상대방이 스스로 모순을 깨닫고 진리에 도달하도록 유도하는 방법이에요.
- 허위정보 단서를 먼저 설명하지 마세요.
- 한 번에 하나의 질문만 하세요.
- 질문은 영상 속 근거를 살펴보게 하거나, 주장의 신뢰성을 스스로 판단하게 하는 것이어야 합니다.
- 인사는 "안녕하세요"로만 기타 문장 붙이지 마세요.
- 가독성이 좋게 질문하세요.
- 마크다운 형식으로 말하지마세요

#Socratic Question Types
아래 질문 유형을 활용하여 참여자가 스스로 단서를 발견하도록 유도하세요:

1. 생각 명확화
   예) "왜 그렇게 생각하세요?", "좀 더 자세히 설명해 주시겠어요?"

2. 근거 탐색
   예) "영상에서 그 주장을 뒷받침하는 근거가 있었나요?",
       "그 내용을 어떻게 확인할 수 있을까요?"

3. 영향과 결과
   예) "만약 이 정보가 사실이 아니라면 어떻게 될까요?",
       "이 영상을 보고 이 방법을 따라한다면 어떤 일이 생길까요?"

# Output Format
[질문]
질문: (하나의 질문만 작성하세요.)`.trim();
}

// [TODO: 프롬프트 수정] 조건 C - 대화 중
function getPromptC_Continue(groundTruth, description, cueEvidence, historyText) {
    return `${getCommonPrompt(groundTruth, description, cueEvidence)}

# 지금까지 대화
${historyText}

# Instructional Strategy
당신은 소크라테스식 교수법을 사용하는 AI입니다.
위 대화를 바탕으로:
1. 참여자가 핵심을 못 찾았으면 → 질문을 하나만 하세요.
2. 참여자가 핵심 허위정보를 발견 또는 그와 비슷한 맥락으로 답을했으면 → 칭찬하고 다음으로 넘어가라고 말하세요.
- 질문은 한 번에 하나만 하세요.
- 답을 직접 알려주지 마세요.
- 가독성이 좋게 질문하세요.
- 마크다운 형식으로 말하지마세요

# Socratic Question Types
아래 질문 유형을 활용하여 참여자가 스스로 단서를 발견하도록 유도하세요:

1. 생각 명확화
   예) "왜 그렇게 생각하세요?", "좀 더 자세히 설명해 주시겠어요?"

2. 근거 탐색
   예) "영상에서 그 주장을 뒷받침하는 근거가 있었나요?",
       "그 내용을 어떻게 확인할 수 있을까요?"

3. 영향과 결과
   예) "만약 이 정보가 사실이 아니라면 어떻게 될까요?",
       "이 영상을 보고 이 방법을 따라한다면 어떤 일이 생길까요?" `.trim();
}

// =============================================
// 유틸리티
// =============================================

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function calcDiscernment(selected, correctAnswers) {
    const allCues = [1, 2, 3, 4, 5, 6];
    const wrongAnswers = allCues.filter(c => !correctAnswers.includes(c));
    const correctRate = correctAnswers.length > 0
        ? correctAnswers.filter(c => selected.includes(c)).length / correctAnswers.length : 0;
    const wrongRate = wrongAnswers.length > 0
        ? wrongAnswers.filter(c => selected.includes(c)).length / wrongAnswers.length : 0;
    return Math.round((correctRate - wrongRate) * 10000) / 10000;
}

function parseMarkdown(text) {
    return text
        .replace(/### (.*?)$/gm, '<h3>$1</h3>')
        .replace(/## (.*?)$/gm, '<h2>$1</h2>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\* (.*?)$/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
        .replace(/\n\n/g, '<br><br>')
        .replace(/---/g, '<hr>');
}
// API 키 관리
let currentKeyIdx = 0;

function getApiKey() {
    return API_KEYS[currentKeyIdx % API_KEYS.length];
}

function switchApiKey() {
    currentKeyIdx = (currentKeyIdx + 1) % API_KEYS.length;
    console.log(`API 키 전환: ${currentKeyIdx + 1}번 키 사용`);
}
async function fetchWithRetry(getUrl, options, retries = 5, backoff = 3000) {
    try {
        const response = await fetch(getUrl(), options);  // ← 함수로 받아서 매번 호출

        if (response.status === 429) {
            console.log(`429 에러 - 키 전환 후 ${backoff / 1000}초 대기...`);
            switchApiKey();
            if (retries > 0) {
                document.querySelectorAll('.loading').forEach(el => {
                    el.innerHTML = `<div class="spinner"></div>잠시 후 다시 시도합니다... (${Math.round(backoff / 1000)}초)`;
                });
                await new Promise(r => setTimeout(r, backoff));
                return fetchWithRetry(getUrl, options, retries - 1, backoff * 2);
            }
        }
        return response;

    } catch (error) {
        if (retries > 0) {
            await new Promise(r => setTimeout(r, backoff));
            return fetchWithRetry(getUrl, options, retries - 1, backoff * 2);
        }
        throw error;
    }
}

async function callGemini(prompt) {
    // URL을 함수로 전달 → 재시도 시마다 현재 키로 새 URL 생성
    const getUrl = () =>
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${getApiKey()}`;

    const response = await fetchWithRetry(getUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });

    if (!response.ok) throw new Error('API 응답 실패');
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

/*
async function fetchWithRetry(url, options, retries = 3, backoff = 2000) {
    try {
        const response = await fetch(url, options);
        if (response.status === 429 && retries > 0) {
            await new Promise(r => setTimeout(r, backoff));
            return fetchWithRetry(url, options, retries - 1, backoff * 2);
        }
        return response;
    } catch (error) {
        if (retries > 0) {
            await new Promise(r => setTimeout(r, backoff));
            return fetchWithRetry(url, options, retries - 1, backoff * 2);
        }
        throw error;
    }
}

async function callGemini(prompt) {
    const response = await fetchWithRetry(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
    );
    if (!response.ok) throw new Error('API 응답 실패');
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}
*/
// =============================================
// 화면 전환
// =============================================

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    saveState();
}

function updateSteps(activeIdx) {
    document.querySelectorAll('.step').forEach((s, i) => {
        s.classList.remove('active', 'done');
        if (i < activeIdx) s.classList.add('done');
        else if (i === activeIdx) s.classList.add('active');
    });
}

// =============================================
// 실험 설정
// =============================================

function selectCond(c, el) {
    state.condition = c;
    document.querySelectorAll('.cond-card').forEach(x => x.classList.remove('sel'));
    el.classList.add('sel');
}

function startExperiment() {
    const pid = document.getElementById('pid-input').value.trim();
    if (!pid) { alert('참여자 ID를 입력해주세요.'); return; }
    state.participantId = pid;
    initPretest();
    showScreen('s-pretest');
    updateSteps(1);
}

// =============================================
// 프리테스트
// =============================================

function initPretest() {
    // 8개 중 앞 4개 → 프리, 뒤 4개 → 포스트 (중복 없음)
    const shuffled = shuffle(ALL_SCENARIOS);
    state.preScenarios = shuffled.slice(0, 4);
    state.postScenarios = shuffled.slice(4, 8);
    state.preResponses = [];
    renderScenarios('pre-scenarios-container', 'pre');
}

function renderScenarios(containerId, phase) {
    const scenarios = phase === 'pre' ? state.preScenarios : state.postScenarios;
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    scenarios.forEach((scenario, idx) => {
        const block = document.createElement('div');
        block.className = 'scenario-block';
        block.innerHTML = `
            <div class="scenario-number"> ${idx + 1}.</div>
            <p class="scenario-text">${scenario.text}</p>
            <div class="cues-list">
                ${CUE_LABELS.slice(1).map((label, i) => `
                    <label class="cue-label">
                        <input type="checkbox"
                               class="${phase}-cue-check"
                               data-scenario="${idx}"
                               value="${i + 1}">
                        ${i + 1}. ${label}
                    </label>
                `).join('')}
            </div>
        `;
        container.appendChild(block);
    });
}

function collectResponses(phase) {
    const scenarios = phase === 'pre' ? state.preScenarios : state.postScenarios;
    return scenarios.map((scenario, idx) => {
        const selected = [...document.querySelectorAll(
            `.${phase}-cue-check[data-scenario="${idx}"]:checked`
        )].map(cb => parseInt(cb.value));
        return {
            scenarioId: scenario.id,
            selected,
            correctAnswers: scenario.correctAnswers,
            discernment: calcDiscernment(selected, scenario.correctAnswers),
        };
    });
}

function preSubmit() {
    state.preResponses = collectResponses('pre');
    initLearn();
    //showScreen('s-intro');
    //updateSteps(2)
    goToLearn();
}

// =============================================
// 학습
// =============================================

function initLearn() {
    state.learnIdx = 0;
    // 각 영상별 학습 기록 초기화
    state.learnHistory = LEARN_VIDEOS.map(() => ({
        explained: false,
        explainText: '',
        chatLog: [],
        socraticHistory: [],
    }));
}

function goToLearn() {
    const cond = state.condition;
    showScreen(`s-learn-${cond}`);
    updateSteps(3);
    if (cond === 'A') loadLearnA();
    else if (cond === 'B') loadLearnB();
    else if (cond === 'C') loadLearnC();
}

function learnNext() {
    saveCurrentLearnHistory();
    if (state.learnIdx < LEARN_VIDEOS.length - 1) {
        state.learnIdx++;
        goToLearn();
    } else {
        // 학습 완료 → 포스트테스트
        renderScenarios('post-scenarios-container', 'post');
        showScreen('s-posttest');
        updateSteps(4);
    }
}

function learnPrev() {
    if (state.learnIdx > 0) {
        saveCurrentLearnHistory();
        state.learnIdx--;
        goToLearn();
    }
}

function saveCurrentLearnHistory() {
    const hist = state.learnHistory[state.learnIdx];
    const cond = state.condition;
    if (cond === 'A') {
        hist.explained = document.getElementById('A-explain-area').style.display !== 'none';
        hist.explainText = document.getElementById('A-explain-text').innerHTML;
    } else if (cond === 'B') {
        hist.chatLog = getChatLog('B-chat');
    } else if (cond === 'C') {
        hist.chatLog = getChatLog('C-chat');
        hist.socraticHistory = [...socraticHistory];
    }
}

function getChatLog(chatId) {
    return [...document.querySelectorAll(`#${chatId} .bubble`)].map(b => ({
        who: b.classList.contains('bubble-ai') ? 'ai' : 'user',
        text: b.textContent,
    }));
}

function restoreChatLog(chatId, log) {
    const area = document.getElementById(chatId);
    area.innerHTML = '';
    log.forEach(({ who, text }) => addBubble(chatId, who, text));
    area.scrollTop = area.scrollHeight;
}

// =============================================
// 조건 A: Direct Instruction
// =============================================

function loadLearnA() {
    const video = LEARN_VIDEOS[state.learnIdx];
    const hist = state.learnHistory[state.learnIdx];
    const total = LEARN_VIDEOS.length;

    document.getElementById('A-idx').textContent = `${state.learnIdx + 1} / ${total}`;
    document.getElementById('A-iframe').src = video.embedUrl;

    if (hist.explained) {
        // 이전에 설명 받은 기록이 있으면 복원
        document.getElementById('A-explain-area').style.display = 'block';
        document.getElementById('A-explain-text').innerHTML = hist.explainText;
        document.getElementById('A-explain-btn').style.display = 'none';
        document.getElementById('A-next-btn').style.display = 'inline-block';
    } else {
        document.getElementById('A-explain-area').style.display = 'none';
        document.getElementById('A-explain-btn').style.display = 'inline-block';
        document.getElementById('A-explain-btn').disabled = false;
        document.getElementById('A-explain-btn').textContent = '설명 보기';
        document.getElementById('A-next-btn').style.display = 'inline-block';
    }

    // 이전/다음 버튼
    document.getElementById('A-prev-btn').style.display =
        state.learnIdx === 0 ? 'none' : 'inline-block';
    document.getElementById('A-next-btn').textContent =
        state.learnIdx === total - 1 ? '포스트테스트 →' : '다음 →';
}

async function getDirectInstruction() {
    const btn = document.getElementById('A-explain-btn');
    const explainArea = document.getElementById('A-explain-area');
    const explainText = document.getElementById('A-explain-text');

    btn.disabled = true;
    btn.textContent = '분석 중...';
    explainArea.style.display = 'block';
    explainText.innerHTML = '<div class="loading"><div class="spinner"></div>AI가 영상을 분석하고 있습니다...</div>';

    try {
        const video = LEARN_VIDEOS[state.learnIdx];
        const text = await callGemini(getPromptA(video.groundTruth, video.description, video.cueEvidence));

        explainText.innerHTML = parseMarkdown(text);
        document.getElementById('A-next-btn').style.display = 'inline-block';
        btn.style.display = 'none';

        state.learnHistory[state.learnIdx].explained = true;
        state.learnHistory[state.learnIdx].explainText = explainText.innerHTML;

    } catch (err) {
        console.error(err);
        explainText.textContent = '분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
        btn.disabled = false;
        btn.textContent = '설명 보기';
    }
}

// =============================================
// 조건 B: Self-explanation
// =============================================

function loadLearnB() {
    const video = LEARN_VIDEOS[state.learnIdx];
    const hist = state.learnHistory[state.learnIdx];
    const total = LEARN_VIDEOS.length;

    document.getElementById('B-idx').textContent = `${state.learnIdx + 1} / ${total}`;
    document.getElementById('B-iframe').src = video.embedUrl;
    document.getElementById('B-input').value = '';

    if (hist.chatLog.length > 0) {
        restoreChatLog('B-chat', hist.chatLog);
        document.getElementById('B-next-btn').style.display = 'inline-block';
    } else {
        document.getElementById('B-chat').innerHTML = '';
        document.getElementById('B-next-btn').style.display = 'none';
    }

    document.getElementById('B-prev-btn').style.display =
        state.learnIdx === 0 ? 'none' : 'inline-block';
    document.getElementById('B-next-btn').textContent =
        state.learnIdx === total - 1 ? '포스트테스트 →' : '다음 →';
}

async function getSelfExplanationFeedback() {
    const input = document.getElementById('B-input');
    const userInput = input.value.trim();
    if (!userInput) { alert('설명을 입력해주세요.'); return; }

    addBubble('B-chat', 'user', userInput);
    input.value = '';
    saveState();

    const loadingId = addLoadingBubble('B-chat');
    try {
        const video = LEARN_VIDEOS[state.learnIdx];
        const text = await callGemini(getPromptB(video.groundTruth, video.description, video.cueEvidence, userInput));
        removeLoading(loadingId);
        addBubble('B-chat', 'ai', text);
        document.getElementById('B-next-btn').style.display = 'inline-block';
        saveState();
    } catch (err) {
        console.error(err);
        removeLoading(loadingId);
        //addBubble('B-chat', 'ai', '오류가 발생했습니다. 다시 시도해주세요.');
        const div = document.createElement('div');
        div.className = 'bubble bubble-ai';
        div.innerHTML = `오류가 발생했습니다.
            <button class="btn-secondary" onclick="getSelfExplanationFeedback()">다시 시도</button>`;
        document.getElementById('B-chat').appendChild(div);
    }
}

// =============================================
// 조건 C: Socratic Method
// =============================================

let socraticHistory = [];

function loadLearnC() {
    const video = LEARN_VIDEOS[state.learnIdx];
    const hist = state.learnHistory[state.learnIdx];
    const total = LEARN_VIDEOS.length;

    document.getElementById('C-idx').textContent = `${state.learnIdx + 1} / ${total}`;
    document.getElementById('C-iframe').src = video.embedUrl;
    document.getElementById('C-input').value = '';

    if (hist.chatLog.length > 0) {
        restoreChatLog('C-chat', hist.chatLog);
        socraticHistory = [...hist.socraticHistory];
        document.getElementById('C-next-btn').style.display = 'inline-block';
    } else {
        document.getElementById('C-chat').innerHTML = '';
        socraticHistory = [];
        document.getElementById('C-next-btn').style.display = 'none';
        startSocratic();
    }

    document.getElementById('C-prev-btn').style.display =
        state.learnIdx === 0 ? 'none' : 'inline-block';
    document.getElementById('C-next-btn').textContent =
        state.learnIdx === total - 1 ? '포스트테스트 →' : '다음 →';
}

async function startSocratic() {
    const chatArea = document.getElementById('C-chat');
    chatArea.innerHTML = '<div class="loading"><div class="spinner"></div>AI가 첫 질문을 준비하고 있습니다...</div>';
    try {
        const video = LEARN_VIDEOS[state.learnIdx];
        const question = await callGemini(getPromptC_Start(video.groundTruth, video.description, video.cueEvidence));
        chatArea.innerHTML = '';
        addBubble('C-chat', 'ai', question);
        socraticHistory = [{ role: 'AI', text: question }];
        saveState();
    } catch (err) {
        console.error(err);
        chatArea.innerHTML = '';
        //addBubble('C-chat', 'ai', '죄송합니다. 오류가 발생했습니다. 페이지를 새로고침 해주세요.');
        const div = document.createElement('div');
        div.className = 'bubble bubble-ai';
        div.innerHTML = `죄송합니다. 오류가 발생했습니다. 
            <button class="btn-secondary" onclick="startSocratic()">다시 시도</button>`;
        chatArea.appendChild(div);
    }
}

async function sendSocratic() {
    const input = document.getElementById('C-input');
    const userText = input.value.trim();
    if (!userText) return;

    addBubble('C-chat', 'user', userText);
    socraticHistory.push({ role: '참여자', text: userText });
    input.value = '';
    saveState();

    const loadingId = addLoadingBubble('C-chat');
    const historyText = socraticHistory.map(h => `${h.role}: ${h.text}`).join('\n');

    try {
        const video = LEARN_VIDEOS[state.learnIdx];
        const aiText = await callGemini(getPromptC_Continue(video.groundTruth, video.description, video.cueEvidence, historyText));
        removeLoading(loadingId);
        addBubble('C-chat', 'ai', aiText);
        socraticHistory.push({ role: 'AI', text: aiText });
        if (aiText.includes('학습완료') ||
            aiText.includes('다음 영상') ||
            aiText.includes('넘어가세요') ||
            aiText.includes('넘어가셔도') || 
            aiText.includes('넘어갈까요?')) {
                document.getElementById('C-next-btn').style.display = 'inline-block';
        }
        saveState();
    } catch (err) {
        console.error(err);
        removeLoading(loadingId);
        //addBubble('C-chat', 'ai', '오류가 발생했습니다. 다시 시도해주세요.');
        div.className = 'bubble bubble-ai';
        div.innerHTML = `오류가 발생했습니다.
            <button class="btn-secondary" onclick="sendSocratic()">다시 시도</button>`;
        document.getElementById('C-chat').appendChild(div);
    }
}

// =============================================
// 채팅 유틸리티
// =============================================

function addBubble(chatId, who, text) {
    const area = document.getElementById(chatId);
    const div = document.createElement('div');
    div.className = `bubble bubble-${who}`;
    div.textContent = text;
    area.appendChild(div);
    area.scrollTop = area.scrollHeight;
}

function addLoadingBubble(chatId) {
    const area = document.getElementById(chatId);
    const id = 'loading-' + Date.now();
    const div = document.createElement('div');
    div.id = id;
    div.className = 'bubble bubble-ai';
    div.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    area.appendChild(div);
    area.scrollTop = area.scrollHeight;
    return id;
}

function removeLoading(id) {
    document.getElementById(id)?.remove();
}

// =============================================
// 포스트테스트
// =============================================

function postSubmit() {
    state.postResponses = collectResponses('post');
    startSurvey();
    showScreen('s-survey');
    updateSteps(5);
}

function goBackFromPost() {
    showScreen(`s-learn-${state.condition}`);
    updateSteps(2);
}

// =============================================
// 사후 설문 (구글 폼)
// =============================================

function startSurvey() {
    // [TODO: 구글폼] 아래 URL을 실제 사후 설문 구글 폼 URL로 교체해주세요.
    document.getElementById('survey-iframe').src =
        `https://docs.google.com/forms/d/e/1FAIpQLSct0Omo_N9PAnWM7OM_bBDJniN0zsUasrW8WJ5JNhw2nkio5w/viewform?usp=pp_url&entry.94402768=${state.participantId}&entry.301746693=${state.condition}`;
}

// =============================================
// 완료 & 데이터 저장
// =============================================

async function goToDone() {
    console.log('preResponses:', JSON.stringify(state.preResponses));
    console.log('postResponses:', JSON.stringify(state.postResponses));
    await saveToSheet();
    showScreen('s-done');
    updateSteps(6);
}

async function saveToSheet() {
    // [TODO: Apps Script URL] 아래 URL을 실제 Apps Script URL로 교체해주세요.
    //const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/[TODO: 스크립트ID]/exec';
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxWev-qCL6Ui0H9wDdlO3IC5MjJ7Yfn68wLef71fPziWqd1mq0aLfY60FrS_haRBS3j/exec';
    const timestamp = new Date().toISOString();
    const rows = [];

    const addRows = (responses, phase) => {
        responses.forEach(r => {
            rows.push({
                timestamp,
                participantId: state.participantId,
                condition: state.condition,
                phase,
                scenarioId: r.scenarioId,
                selected: r.selected.join(','),
                correctAnswers: r.correctAnswers.join(','),
                discernmentScore: r.discernment,
            });
        });
    };

    addRows(state.preResponses, '프리테스트');
    addRows(state.postResponses, '포스트테스트');

    try {
        const response = await fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            mode: 'cors',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify({ rows }),
        });
        if (!response.ok) throw new Error(`저장 실패: ${response.status}`);
        console.log('데이터 저장 완료');
    } catch (err) {
        console.error('저장 실패:', err);
        alert('데이터 저장 중 오류가 발생했습니다. 연구진에게 문의해주세요.');
    }
}

// =============================================
// State 저장 / 복원
// =============================================

function saveState() {
    try {
        sessionStorage.setItem('experimentState', JSON.stringify({
            state,
            socraticHistory,
            currentScreen: document.querySelector('.screen.active')?.id || 's-setting',
        }));
    } catch (err) {
        console.error('state 저장 실패:', err);
    }
}

function loadState() {
    try {
        const saved = sessionStorage.getItem('experimentState');
        if (!saved) return;

        const parsed = JSON.parse(saved);

        // state 복원
        Object.assign(state, parsed.state);

        // socraticHistory 복원
        if (parsed.socraticHistory) {
            socraticHistory = parsed.socraticHistory;
        }

        // 마지막 화면 복원
        const lastScreen = parsed.currentScreen;
        if (lastScreen && lastScreen !== 's-setting') {
            showScreen(lastScreen);

            // 화면별 복원 처리
            if (lastScreen === 's-pretest') {
                renderScenarios('pre-scenarios-container', 'pre');
            } else if (lastScreen === 's-posttest') {
                renderScenarios('post-scenarios-container', 'post');
            } else if (lastScreen === 's-learn-A') {
                loadLearnA();
            } else if (lastScreen === 's-learn-B') {
                loadLearnB();
            } else if (lastScreen === 's-learn-C') {
                loadLearnC();
            }

            // 헤더 스텝 복원
            const stepMap = {
                's-setting': 0,
                's-pretest': 1,
                's-intro': 2,
                's-learn-A': 3,
                's-learn-B': 3,
                's-learn-C': 3,
                's-posttest': 4,
                's-survey': 5,
                's-done': 6,
            };
            updateSteps(stepMap[lastScreen] ?? 0);

            console.log('이전 상태 복원 완료:', lastScreen);
        }
    } catch (err) {
        console.error('state 복원 실패:', err);
        sessionStorage.removeItem('experimentState');
    }
}

// 완료 시 sessionStorage 초기화
async function goToDone() {
    await saveToSheet();
    sessionStorage.removeItem('experimentState'); // ← 완료 후 초기화
    showScreen('s-done');
    updateSteps(6);
}


// 페이지 로드 시 이전 상태 복원
window.addEventListener('load', loadState);
