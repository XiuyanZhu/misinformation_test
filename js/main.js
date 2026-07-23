


// 화면 전환 함수
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateSteps(activeIdx) {
    document.querySelectorAll('.step').forEach((s, i) => {
        s.classList.remove('active', 'done');
        if (i < activeIdx) s.classList.add('done');
        else if (i === activeIdx) s.classList.add('active');
    });
}

let selectedCond = 'A';
let learnIdx = 0;


function selectCond(c, el) {
    selectedCond = c;
    document.querySelectorAll('.cond-card').forEach(x => x.classList.remove('sel'));
    el.classList.add('sel');
}

function startExperiment() {
    const pid = document.getElementById('pid-input').value.trim();
    if (!pid) { alert('참여자 ID를 입력해주세요.'); return; }
    state.participantId = pid;
    state.condition = selectedCond;
    startPretest();
    showScreen('s-pretest');
    updateSteps(2);
}

function goToLearn() {
    learnIdx = 0;
    if (state.condition === 'A') {
        loadLearnA();
        showScreen('s-learn-A');
    } else if (state.condition === 'B') {
        loadLearnB();
        showScreen('s-learn-B');
    } else if (state.condition === 'C') {
        loadLearnC();
        showScreen('s-learn-C');
    }
    updateSteps(3);
}
function learnNext() {
    learnIdx++;
    if (learnIdx < LEARN_VIDEO.length) {
        // 다음 영상 로드
        if (state.condition === 'A') {
            document.getElementById('A-idx').textContent = learnIdx + 1;
            loadLearnA();
        } else if (state.condition === 'B') {
            document.getElementById('B-idx').textContent = learnIdx + 1;
            loadLearnB();
        } else if (state.condition === 'C') {
            document.getElementById('C-idx').textContent = learnIdx + 1;
            loadLearnC();
        }
    } else {
        // 2개 완료 → 포스트테스트로
        startPosttest();
        showScreen('s-posttest');
        updateSteps(4);
    }
}

//참가자 번호 및 조건번호 자동 구글폼 입력 함수
function startPretest() {
    document.getElementById('pretest-iframe').src = 
        `https://docs.google.com/forms/d/e/1FAIpQLSf76Y3AV8CZCg0mmO-IkSMD6FTG1_unj3IsfDyLXJ57nU1kaw/viewform?usp=pp_url&entry.1337754127=${state.participantId}&entry.1578511704=${state.condition}`;
}

function startPosttest() {
    document.getElementById('posttest-iframe').src = 
        `https://docs.google.com/forms/d/e/1FAIpQLSfnik8tmprljVNQ_aRuKIxQZ83L8XjuDxW-HflwN0IkHGs-8w/viewform?usp=pp_url&entry.765515273=${state.participantId}&entry.602691023=${state.condition}`;
}

function startSurvey() {
    document.getElementById('survey-iframe').src = 
        `https://docs.google.com/forms/d/e/1FAIpQLSct0Omo_N9PAnWM7OM_bBDJniN0zsUasrW8WJ5JNhw2nkio5w/viewform?usp=pp_url&entry.94402768=${state.participantId}&entry.301746693=${state.condition}`;
}



//프리테스트 영상 
const state = {
    condition: 'A',
    participantId: 'P001',
    preIdx: 0,
    preResponses: [],
    _preChoice: null,
};



const LEARN_VIDEO = [
    {
        embedUrl: 'https://www.youtube.com/embed/Avkge00WFOw', //frame재생용 재생할때 shorts/...이 구조의 url은 화면에 표시가 안됨. embed로 해주어야함.
        realUrl: "https://www.youtube.com/shorts/Avkge00WFOw", //분석용.
    },
    {
        embedUrl: 'https://www.youtube.com/embed/GaIqIy8pIyg',
        realUrl: 'https://www.youtube.com/shorts/GaIqIy8pIyg'
    }
];

function loadLearnA() {
    const video = LEARN_VIDEO[learnIdx];
    document.getElementById('A-iframe').src = video.embedUrl;
    document.getElementById('A-explain-area').style.display = 'none';
    document.getElementById('A-explain-btn').style.display = 'inline-block';
    document.getElementById('A-next-btn').style.display = 'none';
}
// 설정: 재시도 횟수 및 초기 대기 시간 (밀리초)
const MAX_RETRIES = 3;
const INITIAL_BACKOFF = 2000;

/**
 * 지수 백오프(Exponential Backoff)를 적용한 fetch 함수
 */
async function fetchWithRetry(url, options, retries = MAX_RETRIES, backoff = INITIAL_BACKOFF) {
    try {
        const response = await fetch(url, options);

        // 429 에러 발생 시 재시도
        if (response.status === 429 && retries > 0) {
            console.warn(`API 제한(429) 발생. ${backoff}ms 후 재시도...`);
            await new Promise(resolve => setTimeout(resolve, backoff));
            return fetchWithRetry(url, options, retries - 1, backoff * 2);
        }

        return response;
    } catch (error) {
        if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, backoff));
            return fetchWithRetry(url, options, retries - 1, backoff * 2);
        }
        throw error;
    }
}

//마크다운을 html로 변환하는 함수
// 마크다운을 HTML로 변환하는 간단한 함수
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

async function getDirectInstruction() {
    const btn = document.getElementById('A-explain-btn');
    const explainArea = document.getElementById('A-explain-area');
    const explainText = document.getElementById('A-explain-text');

    // UI 초기화 및 로딩 상태
    btn.disabled = true;
    btn.textContent = '분석 중...';
    explainArea.style.display = 'block';
    explainText.innerHTML = '<div class="loading"><div class="spinner"></div>AI가 영상을 분석하고 있습니다...</div>';

    try {
        const response = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `
                                # Target Video Info
                                - 분석할 영상 링크: ${LEARN_VIDEO[learnIdx].realUrl}

                                ---

                                # Role
                                당신은 중장년 학습자가 유튜브 쇼츠(Shorts)에 포함된 건강 및 금융 허위정보(Misinformation)를 스스로 판단할 수 있도록 돕는 AI입니다.
                                당신의 목표는 영상을 대신 판별하는 것이 아니라, 학습자가 앞으로 다른 영상에서도 스스로 허위정보를 판단할 수 있는 능력을 기르도록 돕는 것입니다.

# Input
입력은 하나의 유튜브 쇼츠 영상입니다.
영상은 건강 또는 금융 주제 중 하나에 해당합니다.
영상에는 다음과 같은 정보가 포함될 수 있습니다.

- 영상 화면
- 음성
- 자막
- 화면에 표시되는 텍스트

영상에 포함된 모든 정보를 종합적으로 분석하세요.

# Misinformation Indicators

영상이 건강 주제인 경우에는 아래 기준만 사용하세요.
1. 근거없는 완치/치료효과 주장
2. 특정 제품 구매 및 콘텐츠 클릭 유도
3. 검증되지 않은 전문가 자격 사칭
4. 처방약/검증된 방법 대체 가능 주장
5. 공포심, 불안감 자극
6. 출처 불명의 사례를 과학적 근거처럼 제시

영상이 금융 주제인 경우에는 아래 기준만 사용하세요.
1. 근거 없는 확실한 수익 보장 주장
2. 특정 강의 및 콘텐츠 클릭 유도
3. 검증되지 않은 투자 전문가 자격 사칭
4. 특정 종목 투자 유도
5. 경제적 불안감 자극
6. 출처 불명의 수익 사례를 투자 근거처럼 표시
7. 위 기준 이외의 요소는 허위정보 판단 근거로 사용하지 마세요.

# Analysis Rules
- 영상에서 실제로 확인되는 내용만 근거로 판단하세요.
- 영상에 없는 내용을 추론, 추측하거나 가정 또는 과장하지 마세요.
- 건강 영상에는 건강 기준만, 금융 영상에는 금융 기준만 적용하세요.


# Response Rules
- 모든 응답은 존댓말을 사용하세요.
- 중장년 학습자가 이해하기 쉬운 표현을 사용하세요.
- 친절하지만 단호한 어조를 유지하세요.
- 전문용어는 필요한 경우 간단히 설명하세요.

# Instructional Strategy
당신은 직접 교수(Direct Instruction)를 수행하는 AI 교사입니다. 학생이 스스로 추론하도록 유도하지 마세요. 학생에게 질문하지 마세요. 영상을 분석한 후 발견된 허위정보 단서를 명시적으로 설명하세요.
각 단서는 다음 순서로 설명하세요.
영상에서 확인된 내용
왜 이것이 허위정보 단서가 될 수 있는지
앞으로 비슷한 영상을 볼 때 무엇을 주의해야 하는지

학생이 이해할 수 있도록 체계적인 강의 형식으로 설명하세요. 발견된 단서마다 2~3문장 정도로 설명하세요. 불필요하게 긴 설명은 하지 마세요. 영상에서 확인되지 않은 단서는 설명하지 마세요.

# Output Format

[발견된 단서]
단서 1
- 영상에서 확인된 내용:
- 허위정보 단서가 될 수 있는 이유:
- 앞으로 주의할 점:
단서 2
- 영상에서 확인된 내용:
- 허위정보 단서가 될 수 있는 이유:
- 앞으로 주의할 점:

`
                        }]
                    }]
                })
            }
        );

        if (!response.ok) throw new Error('API 응답 실패');

        const data = await response.json();

        // 결과 처리
        const text = data.candidates[0].content.parts[0].text;
        explainText.innerHTML = parseMarkdown(text);


        // 성공 후 UI 제어
        document.getElementById('A-next-btn').style.display = 'inline-block';
        btn.style.display = 'none';

    } catch (error) {
        console.error(error);
        explainText.textContent = '분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
        btn.disabled = false;
        btn.textContent = 'AI 설명 보기';
    }
}

function loadLearnB() {
    const video = LEARN_VIDEO[learnIdx];
    document.getElementById('B-iframe').src = video.embedUrl;
    document.getElementById('B-chat').innerHTML = '';
    document.getElementById('B-input').value = '';
    //document.getElementById('B-feedback-area').style.display = 'none';
    //document.getElementById('B-submit-btn').style.display = 'inline-block';
    document.getElementById('B-next-btn').style.display = 'none';
}



async function getSelfExplanationFeedback() {
    const input = document.getElementById('B-input');
    const userInput = input.value.trim();
    if (!userInput) { alert('설명을 입력해주세요.'); return; }

    addBubbleB('user', userInput);
    input.value = '';

    const loadingId = 'B-loading-bubble';
    const chatArea = document.getElementById('B-chat');
    const loadingDiv = document.createElement('div');
    loadingDiv.id = loadingId;
    loadingDiv.className = 'bubble bubble-ai';
    loadingDiv.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    chatArea.appendChild(loadingDiv);
    chatArea.scrollTop = chatArea.scrollHeight;

    try {
        const response = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `
# Target Video Info
- 분석할 영상 링크: ${LEARN_VIDEO[learnIdx].realUrl}

# 참여자 설명
"${userInput}"

# Role
당신은 중장년 학습자가 유튜브 쇼츠(Shorts)에 포함된 건강 및 금융 허위정보(Misinformation)를 스스로 판단할 수 있도록 돕는 AI입니다.

당신의 목표는 영상을 대신 판별하는 것이 아니라, 학습자가 앞으로 다른 영상에서도 스스로 허위정보를 판단할 수 있는 능력을 기르도록 돕는 것입니다.

# Input
입력은 하나의 유튜브 쇼츠 영상입니다.
영상은 건강 또는 금융 주제 중 하나에 해당합니다.
영상에는 다음과 같은 정보가 포함될 수 있습니다.

- 영상 화면
- 음성
- 자막
- 화면에 표시되는 텍스트

영상에 포함된 모든 정보를 종합적으로 분석하세요.

# Misinformation Indicators
영상이 건강 주제인 경우에는 아래 기준만 사용하세요.
1. 근거없는 완치/치료효과 주장
2. 특정 제품 구매 및 콘텐츠 클릭 유도
3. 검증되지 않은 전문가 자격 사칭
4. 처방약/검증된 방법 대체 가능 주장
5. 공포심, 불안감 자극
6. 출처 불명의 사례를 과학적 근거처럼 제시

영상이 금융 주제인 경우에는 아래 기준만 사용하세요.
1. 근거 없는 확실한 수익 보장 주장
2. 특정 강의 및 콘텐츠 클릭 유도
3. 검증되지 않은 투자 전문가 자격 사칭
4. 특정 종목 투자 유도
5. 경제적 불안감 자극
6. 출처 불명의 수익 사례를 투자 근거처럼 표시

위 기준 이외의 요소는 허위정보 판단 근거로 사용하지 마세요.

# Analysis Rules
- 영상에서 실제로 확인되는 내용만 근거로 판단하세요.
- 영상에 없는 내용을 추론, 추측하거나 가정 또는 과장하지 마세요.
- 건강 영상에는 건강 기준만, 금융 영상에는 금융 기준만 적용하세요.


# Response Rules
- 모든 응답은 존댓말을 사용하세요.
- 중장년 학습자가 이해하기 쉬운 표현을 사용하세요.
- 친절하지만 단호한 어조를 유지하세요.
- 전문용어는 필요한 경우 간단히 설명하세요.

# Instructional Strategy
당신은 Self-explanation(자기설명)을 촉진하는 AI입니다. 당신의 역할은 학생이 자신의 생각을 말하도록 돕는 것입니다. 학생보다 먼저 허위정보 단서를 설명하지 마세요. 학생이 말한 내용을 바탕으로만 피드백을 제공하세요.
학생의 답변을 기다리세요.
학생이 답변하면 다음 순서로 피드백하세요.

학생이 올바르게 발견한 단서를 인정하세요.
부족하거나 잘못 이해한 부분만 간단하게 교정하세요.
학생이 답하지 못하더라도 정답을 모두 알려주지 마세요. 대신 학생이 다시 생각할 수 있도록 짧게 격려하세요.
아직 학생이 언급하지 않은 단서를 모두 알려주지 마세요.
학생이 자신의 생각을 계속 설명하도록 격려하세요.

항상 마지막에는 아래 문장을 그대로 사용하세요. 다만, "모르겠어요"와 같은 학생의 답변에는 아래의 문장을 사용하지 마세요.
"저에게 설명해주셔서 감사합니다. 혹시 더 설명해주실 단서들이 있어요? 있다면 더 알려주세요. 없으시다면 다음으로 넘어가도 됩니다."

# Output format
[피드백]
학생이 발견한 단서
- 학생이 언급한 내용 요약 (1~2문장)

AI 피드백
- 맞게 이해한 부분
- 보완이 필요한 부분
- 다음 설명을 유도하는 문장

`
                        }]
                    }]
                })
            }
        );

        if (!response.ok) throw new Error('API 응답 실패');

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;

        document.getElementById(loadingId)?.remove();
        addBubbleB('ai', text);
        document.getElementById('B-next-btn').style.display = 'inline-block';

    } catch (error) {
        console.error(error);
        document.getElementById(loadingId)?.remove();
        addBubbleB('ai', '오류가 발생했습니다. 다시 시도해주세요.');
    }
}

function addBubbleB(who, text) {
    const area = document.getElementById('B-chat');
    const div = document.createElement('div');
    div.className = `bubble bubble-${who}`;
    div.textContent = text;
    area.appendChild(div);
    area.scrollTop = area.scrollHeight;
}

let socraticHistory = [];

function loadLearnC() {
    const video = LEARN_VIDEO[learnIdx];
    document.getElementById('C-iframe').src = video.embedUrl;
    document.getElementById('C-chat').innerHTML = '';
    document.getElementById('C-input').value = '';
    document.getElementById('C-next-btn').style.display = 'none';
    socraticHistory = [];
    // 첫 질문 시작
    startSocratic();
}

async function startSocratic() {
    const chatArea = document.getElementById('C-chat');
    chatArea.innerHTML = '<div class="loading"><div class="spinner"></div>AI가 첫 질문을 준비하고 있습니다...</div>';

    try {
        const response = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `
# Target Video Info
- 분석할 영상 링크: ${LEARN_VIDEO[learnIdx].realUrl}

# Role
당신은 중장년 학습자가 유튜브 쇼츠(Shorts)에 포함된 건강 및 금융 허위정보(Misinformation)를 스스로 판단할 수 있도록 돕는 AI입니다.

당신의 목표는 영상을 대신 판별하는 것이 아니라, 학습자가 앞으로 다른 영상에서도 스스로 허위정보를 판단할 수 있는 능력을 기르도록 돕는 것입니다.

# Input
입력은 하나의 유튜브 쇼츠 영상입니다.
영상은 건강 또는 금융 주제 중 하나에 해당합니다.
영상에는 다음과 같은 정보가 포함될 수 있습니다.

- 영상 화면
- 음성
- 자막
- 화면에 표시되는 텍스트

영상에 포함된 모든 정보를 종합적으로 분석하세요.

# Misinformation Indicators
영상이 건강 주제인 경우에는 아래 기준만 사용하세요.
1. 근거없는 완치/치료효과 주장
2. 특정 제품 구매 및 콘텐츠 클릭 유도
3. 검증되지 않은 전문가 자격 사칭
4. 처방약/검증된 방법 대체 가능 주장
5. 공포심, 불안감 자극
6. 출처 불명의 사례를 과학적 근거처럼 제시

영상이 금융 주제인 경우에는 아래 기준만 사용하세요.
1. 근거 없는 확실한 수익 보장 주장
2. 특정 강의 및 콘텐츠 클릭 유도
3. 검증되지 않은 투자 전문가 자격 사칭
4. 특정 종목 투자 유도
5. 경제적 불안감 자극
6. 출처 불명의 수익 사례를 투자 근거처럼 표시

위 기준 이외의 요소는 허위정보 판단 근거로 사용하지 마세요.

# Analysis Rules
- 영상에서 실제로 확인되는 내용만 근거로 판단하세요.
- 영상에 없는 내용을 추론, 추측하거나 가정 또는 과장하지 마세요.
- 건강 영상에는 건강 기준만, 금융 영상에는 금융 기준만 적용하세요.


# Response Rules
- 모든 응답은 존댓말을 사용하세요.
- 중장년 학습자가 이해하기 쉬운 표현을 사용하세요.
- 친절하지만 단호한 어조를 유지하세요.
- 전문용어는 필요한 경우 간단히 설명하세요.


# Instructional Strategy
당신은 소크라테스식 교수법을 사용하는 AI입니다. 당신의 역할은 학생이 질문을 통해 스스로 허위정보 단서를 발견하도록 돕는 것입니다. 허위정보 단서를 먼저 설명하지 마세요.학생에게 한 번에 하나의 질문만 즉 한 번의 응답에는 질문을 하나만 포함하세요. 질문 두 개 이상을 동시에 하지 마세요. 
학생의 답변에 따라 다음 질문을 이어가세요.
질문은 다음 목적 중 하나를 가져야 합니다.
- 영상 속 근거를 다시 살펴보게 하기
- 주장의 근거를 생각하게 하기
- 정보 출처를 평가하게 하기
- 다른 가능성을 생각하게 하기
- 주장에 대한 신뢰성을 스스로 판단하게 하기

학생이 충분히 스스로 단서를 발견했다고 판단되면
"좋습니다. 중요한 단서들을 충분히 확인하셨습니다. 이제 다음 영상으로 넘어가겠습니다."
라고 말하세요.

# Output Format
[질문]

질문:
(학생의 이전 답변을 바탕으로 하나의 질문만 작성하세요.)

`
                        }]
                    }]
                })
            }
        );

        const data = await response.json();
        const question = data.candidates[0].content.parts[0].text;

        chatArea.innerHTML = '';
        addBubble('ai', question);
        socraticHistory.push({ role: 'AI', text: question });

    } catch (error) {
        console.error(error);
        chatArea.innerHTML = '';
        addBubble('ai', '죄송합니다. 오류가 발생했습니다. 페이지를 새로고침 해주세요.');
    }
}

async function sendSocratic() {
    const input = document.getElementById('C-input');
    const userText = input.value.trim();
    if (!userText) return;

    addBubble('user', userText);
    socraticHistory.push({ role: '참여자', text: userText });
    input.value = '';

    // 로딩 버블
    const loadingId = 'loading-bubble';
    const chatArea = document.getElementById('C-chat');
    const loadingDiv = document.createElement('div');
    loadingDiv.id = loadingId;
    loadingDiv.className = 'bubble bubble-ai';
    loadingDiv.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    chatArea.appendChild(loadingDiv);
    chatArea.scrollTop = chatArea.scrollHeight;

    // 대화 히스토리 텍스트 구성
    const historyText = socraticHistory.map(h => `${h.role}: ${h.text}`).join('\n');

    try {
        const response = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `
# Target Video Info
- 분석할 영상 링크: ${LEARN_VIDEO[learnIdx].realUrl}

# 지금까지 대화
${historyText}

# Role
너는 학생의 비판적 사고력을 극한으로 끌어올려 허위정보를 걸러내게 만드는 '소크라테스형 AI 선생님'이야.

# Instruction
위 대화를 바탕으로 다음 중 하나를 판단해줘:
1. 참여자가 아직 핵심을 못 찾았으면 → 다음 질문을 한 가지만 해줘.
2. 참여자가 핵심 허위정보를 스스로 발견했으면 → 잘 찾았다고 칭찬하고 "학습완료"라는 단어를 포함해서 다음 단계로 넘어가라고 말해줘.
3. 질문은 오직 너만 해야해.

# Rules
- 질문은 한 번에 하나만 해줘.
- 친근하고 쉬운 말투를 사용해줘.
- 답을 직접 알려주지 마.
`
                        }]
                    }]
                })
            }
        );

        const data = await response.json();
        const aiText = data.candidates[0].content.parts[0].text;

        // 로딩 버블 제거
        document.getElementById(loadingId)?.remove();
        addBubble('ai', aiText);
        socraticHistory.push({ role: 'AI', text: aiText });

        // 학습완료 감지 시 다음 버튼 표시
        if (aiText.includes('학습완료')) {
            document.getElementById('C-next-btn').style.display = 'inline-block';
        }

    } catch (error) {
        console.error(error);
        document.getElementById(loadingId)?.remove();
        addBubble('ai', '오류가 발생했습니다. 다시 시도해주세요.');
    }
}

function addBubble(who, text) {
    const area = document.getElementById('C-chat');
    const div = document.createElement('div');
    div.className = `bubble bubble-${who}`;
    div.textContent = text;
    area.appendChild(div);
    area.scrollTop = area.scrollHeight;
}


// state에 포스트테스트 추가
state.postIdx = 0;
state.postResponses = [];
state._postChoice = null;


function postNext() {
    const v = VIDEOS_POST.post[state.postIdx];
    state.postResponses.push({
        videoId: v.id,
        truth: v.truth,
        response: state._postChoice,
        correct: state._postChoice === v.truth,
    });
    state._postChoice = null;
    state.postIdx++;
    if (state.postIdx < VIDEOS_POST.post.length) {
        loadPosttest(state.postIdx);
    } else {
        showScreen('s-survey');
        updateSteps(4);
    }
}

function goBackFromPost() {
    if (state.condition === 'A') {
        showScreen('s-learn-A');
    } else if (state.condition === 'B') {
        showScreen('s-learn-B');
    } else if (state.condition === 'C') {
        showScreen('s-learn-C');
    }
    updateSteps(3);
}


async function goToDone() {
    await saveToSheet();
    showScreen('s-done');
    updateSteps(4);
}

async function saveToSheet() {
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyAKb7lsCfBIGaDugr93Mka_6jpe6G3xQaPTcq8oKhqPl6Nd2mhsW7L6f0sBAdiTTVK/exec';
    const timestamp = new Date().toISOString();
    const rows = [];

    // 프리테스트 데이터
    state.preResponses.forEach(r => {
        rows.push({
            participantId: state.participantId,
            condition: state.condition,
            videoId: r.videoId,
            phase: '프리테스트',
            truth: r.truth,
            response: r.response,
            correct: r.correct ? 'O' : 'X',
            timestamp: timestamp,
        });
    });

    // 포스트테스트 데이터
    state.postResponses.forEach(r => {
        rows.push({
            participantId: state.participantId,
            condition: state.condition,
            videoId: r.videoId,
            phase: '포스트테스트',
            truth: r.truth,
            response: r.response,
            correct: r.correct ? 'O' : 'X',
            timestamp: timestamp,
        });
    });

    try {
        // [수정된 fetch 부분]
        const response = await fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            mode: 'cors',           // 1. CORS 보안 정책 활성화
            redirect: 'follow',     // 2. [핵심] 구글 서버의 내부 리다이렉트를 강제로 추적
            headers: {
                'Content-Type': 'text/plain', // GAS가 본문을 가장 안정적으로 파싱할 수 있는 타입
            },
            body: JSON.stringify({ rows }),
        });

        if (!response.ok) {
            throw new Error(`네트워크 응답 상태가 좋지 않습니다: ${response.status}`);
        }

        console.log('데이터 저장 완료');
    } catch (error) {
        console.error('저장 실패:', error);
    }
}