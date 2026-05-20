/* =============================================
   보건의료정보관리사 하루 공부 퀘스트 — 스크립트
   =============================================
   이 파일은 앱의 모든 동작(기능)을 담당합니다.
   HTML 요소를 가져오고, 퀘스트를 뽑고,
   완료 횟수를 세고, 화면을 업데이트합니다.
*/

/* ── 1. 퀘스트 데이터 ──────────────────────────
   각 퀘스트 객체(object)는 다음 속성을 가집니다:
   - category : 퀘스트 분류
   - icon     : 화면에 표시할 이모지
   - title    : 퀘스트 이름
   - desc     : 구체적인 방법 설명
   - time     : 예상 소요 시간
*/
const quests = [
  {
    category: "질병분류",
    icon: "📖",
    title: "ICD-10 코딩 원칙 3개 정독",
    desc: "ICD-10 질병분류지침서를 펼치고 주요 코딩 원칙 3개만 집중해서 읽어보세요. 원칙 하나당 한 줄 요약을 노트에 적어두면 시험 직전에 빠르게 복습할 수 있어요.",
    time: "⏱ 약 10분"
  },
  {
    category: "의학용어",
    icon: "✍️",
    title: "접두사·접미사 5개 노트에 쓰기",
    desc: "의학용어 접두사(Prefix)·접미사(Suffix) 중 헷갈렸던 것 5개를 노트에 직접 써보세요. 단어, 뜻, 예시 단어 순서로 쓰면 암기 효율이 높아집니다.",
    time: "⏱ 약 7분"
  },
  {
    category: "법규",
    icon: "⏱️",
    title: "의료법규 기출문제 3개 풀기",
    desc: "의료법, 의료기사법 등 의료법규 파트에서 핵심 기출문제 딱 3개를 풀고 오답을 체크하세요. 틀린 문제는 해설을 읽으며 왜 틀렸는지 반드시 확인하세요.",
    time: "⏱ 약 10분"
  },
  {
    category: "암등록",
    icon: "💻",
    title: "암종별 등록 기준 1가지 리프레시",
    desc: "암등록 수칙 가이드라인에서 주요 암종별 등록 기준 1가지를 골라 다시 읽어보세요. 특히 원발부위 결정 원칙이나 다발성 원발종양 기준은 자주 출제됩니다.",
    time: "⏱ 약 7분"
  },
  {
    category: "의무기록",
    icon: "📝",
    title: "의무기록 서식 필수 기재사항 확인",
    desc: "보건의료정보학 핵심 요약집에서 의무기록 서식(퇴원요약지, 수술기록지 등)의 필수 기재사항을 확인하세요. 서식별로 빠뜨리기 쉬운 항목을 체크해 보세요.",
    time: "⏱ 약 8분"
  },
  {
    category: "보건통계",
    icon: "📊",
    title: "보건통계 공식 하나 직접 계산해보기",
    desc: "유병률, 발생률, 치명률 등 의료데이터·보건통계학 공식 중 하나를 골라 예시 수치를 직접 대입해 계산해 보세요. 공식을 눈으로만 보지 말고 손으로 풀어야 몸에 익어요.",
    time: "⏱ 약 8분"
  },
  {
    category: "실기 분석",
    icon: "🔍",
    title: "틀렸던 실기 문제 조직도·서식 분석",
    desc: "최근 모의고사에서 틀렸던 실기 문제 한 개를 꺼내, 관련 조직도나 서식을 다시 분석해 보세요. 왜 틀렸는지 원인을 파악하는 것이 반복 실수를 막는 핵심입니다.",
    time: "⏱ 약 10분"
  },
  {
    category: "타깃 설정",
    icon: "💭",
    title: "오늘의 타깃 질병군 하나 정하기",
    desc: "'이것만은 절대 안 틀린다!'는 각오로 오늘 집중 공략할 질병군(예: 순환기계, 종양, 소화기계 등)을 하나 정하세요. 목표를 좁힐수록 집중력과 완성도가 올라갑니다.",
    time: "⏱ 약 3분"
  },
  {
    category: "보건학",
    icon: "📚",
    title: "역학·보건행정 요약본 2페이지 읽기",
    desc: "보건학 파트(역학, 보건행정)의 다빈출 개념 요약본에서 딱 2페이지만 집중해서 읽으세요. 범위를 제한하면 부담 없이 완독할 수 있고 반복 횟수를 늘릴 수 있어요.",
    time: "⏱ 약 7분"
  },
  {
    category: "스트레칭",
    icon: "🙆",
    title: "손목·목 스트레칭 20초",
    desc: "장시간 타이핑과 마우스 사용으로 굳은 손목을 앞뒤로 천천히 돌려주세요. 이어서 고개를 좌우로 15초씩 기울여 목 근육도 풀어주세요. 짧지만 꾸준히 하면 효과적입니다.",
    time: "⏱ 약 1분"
  },
  {
    category: "플래너",
    icon: "🗓️",
    title: "D-Day 확인 & 오늘 분량 플래너 기록",
    desc: "시험 D-Day를 확인하고, 오늘 완독할 국시 문제집 분량을 플래너에 기록하세요. 계획을 세우고 눈에 보이게 적어두는 것만으로도 실행률이 크게 올라갑니다.",
    time: "⏱ 약 3분"
  },
  {
    category: "집중 준비",
    icon: "💧",
    title: "따뜻한 물 채우고 스마트폰 무음 처리",
    desc: "텀블러에 따뜻한 물을 채워오세요. 그리고 다음 50분 동안 방해받지 않도록 스마트폰을 무음·뒤집기 처리하세요. 환경을 정돈하는 것이 집중의 시작입니다.",
    time: "⏱ 약 2분"
  }
];

/* ── 2. HTML 요소 가져오기 ──────────────────────
   document.getElementById()로 HTML 파일의
   특정 id를 가진 요소를 가져와 변수에 저장합니다.
*/
const countNumberEl   = document.getElementById('count-number');    // 완료 횟수 숫자
const encouragementEl = document.getElementById('encouragement');   // 응원 메시지
const questPlaceholder= document.getElementById('quest-placeholder');// 초기 안내 문구
const questContent    = document.getElementById('quest-content');    // 퀘스트 내용 영역
const questCard       = document.getElementById('quest-card');       // 퀘스트 카드 전체
const questCategoryEl = document.getElementById('quest-category');  // 카테고리 배지
const questIconEl     = document.getElementById('quest-icon');       // 퀘스트 아이콘
const questTitleEl    = document.getElementById('quest-title');      // 퀘스트 제목
const questDescEl     = document.getElementById('quest-desc');       // 퀘스트 설명
const questTimeEl     = document.getElementById('quest-time');       // 소요 시간
const drawBtn         = document.getElementById('draw-btn');         // 퀘스트 뽑기 버튼
const completeBtn     = document.getElementById('complete-btn');     // 퀘스트 완료 버튼
const progressBar     = document.getElementById('progress-bar');     // 진행 바 채워지는 부분
const progressText    = document.getElementById('progress-text');    // 진행 현황 텍스트
const modalOverlay    = document.getElementById('modal-overlay');    // 완료 팝업 배경
const modalDesc       = document.getElementById('modal-desc');       // 팝업 안의 메시지

/* ── 3. 앱 상태(State) 변수 ──────────────────────
   앱이 동작하면서 변하는 값들을 변수에 저장합니다.
*/
let completedCount = 0;       // 오늘 완료한 퀘스트 횟수
let currentQuest   = null;    // 현재 화면에 표시된 퀘스트 객체
const DAILY_GOAL   = 5;       // 오늘의 목표 횟수

/* ── 4. 응원 메시지 목록 ──────────────────────── */
const encouragements = [
  "첫 번째 퀘스트를 시작해 보세요! 💪",
  "좋은 시작이에요! 합격의 씨앗을 심었어요 🌱",
  "한 걸음씩 나아가고 있어요. 잘하고 있어요! 📚",
  "벌써 3개째! 꾸준함이 최고의 실력이에요 ✨",
  "4개 완료! 목표가 눈앞에 있어요. 조금만 더! 🔥",
  "🎉 오늘의 목표 달성! 정말 대단해요!",
  "목표를 넘었어요! 오늘 공부는 확실히 되고 있어요 🏆",
  "엄청난 집중력이에요! 보건의료정보관리사 합격이 보여요 🥇",
  "포기하지 않는 당신이 진짜 합격자예요 ⭐",
  "오늘 정말 최선을 다했어요. 내일도 함께해요! 💎"
];

/* ── 5. 퀘스트 뽑기 함수 ──────────────────────── */
/**
 * drawQuest()
 * 퀘스트 목록에서 랜덤으로 하나를 골라 화면에 표시합니다.
 * HTML의 퀘스트 뽑기 버튼(onclick="drawQuest()")에서 호출됩니다.
 */
function drawQuest() {
  /* Math.random(): 0 이상 1 미만의 소수 반환
     Math.floor(): 소수점 아래를 버려 정수로 만듦
     → 0부터 quests.length-1 사이의 랜덤 정수 생성 */
  const randomIndex = Math.floor(Math.random() * quests.length);
  currentQuest = quests[randomIndex]; // 선택된 퀘스트를 저장

  /* 선택된 퀘스트 정보를 HTML 요소에 채워넣기 */
  questCategoryEl.textContent = currentQuest.category;
  questIconEl.textContent     = currentQuest.icon;
  questTitleEl.textContent    = currentQuest.title;
  questDescEl.textContent     = currentQuest.desc;
  questTimeEl.textContent     = currentQuest.time;

  /* 초기 안내 문구 숨기고, 퀘스트 내용 보이기 */
  questPlaceholder.classList.add('hidden');
  questContent.classList.remove('hidden');

  /* 카드에 등장 애니메이션 적용
     이미 있던 클래스를 제거했다가 다시 추가해야 애니메이션이 재실행됨 */
  questContent.classList.remove('quest-fade-in');
  void questContent.offsetWidth; // 브라우저가 변경을 인식하도록 강제 (리플로우)
  questContent.classList.add('quest-fade-in');

  /* 카드 테두리 색 변경 (active 상태) */
  questCard.classList.add('active');

  /* 완료 버튼 표시 */
  completeBtn.classList.remove('hidden');

  /* 뽑기 버튼 텍스트 변경 */
  drawBtn.textContent = '🎲 다른 퀘스트 뽑기';
}

/* ── 6. 퀘스트 완료 함수 ──────────────────────── */
/**
 * completeQuest()
 * 완료 버튼을 눌렀을 때 실행됩니다.
 * 완료 횟수를 1 올리고, 진행 바와 응원 메시지를 업데이트합니다.
 */
function completeQuest() {
  /* 퀘스트가 선택되지 않은 경우 아무것도 하지 않음 */
  if (!currentQuest) return;

  /* 완료 횟수 1 증가 */
  completedCount++;

  /* 화면의 완료 횟수 숫자 업데이트 */
  countNumberEl.textContent = completedCount;

  /* 진행 바 업데이트
     완료 횟수 / 목표 횟수 × 100 = 퍼센트(%)
     목표를 초과해도 100%를 넘지 않도록 Math.min으로 제한 */
  const percent = Math.min((completedCount / DAILY_GOAL) * 100, 100);
  progressBar.style.width = percent + '%';
  progressText.textContent = completedCount + ' / ' + DAILY_GOAL;

  /* 응원 메시지 업데이트
     completedCount가 배열 길이를 초과하면 마지막 메시지를 반복 */
  const msgIndex = Math.min(completedCount, encouragements.length - 1);
  encouragementEl.textContent = encouragements[msgIndex];

  /* 완료 팝업 메시지 설정 후 표시 */
  showModal();

  /* 완료 후 초기화: 완료 버튼 숨기기, 퀘스트 비우기 */
  completeBtn.classList.add('hidden');
  currentQuest = null;
}

/* ── 7. 완료 팝업(모달) 함수들 ──────────────────── */
/**
 * showModal()
 * 퀘스트 완료 팝업을 화면에 표시합니다.
 */
function showModal() {
  /* 완료 횟수에 따라 다른 메시지 표시 */
  let message = '';
  if (completedCount >= DAILY_GOAL) {
    message = `오늘 목표 ${DAILY_GOAL}개를 달성했어요! 🏆\n보건의료정보관리사 합격이 한 걸음 더 가까워졌어요!`;
  } else {
    message = `${completedCount}번째 퀘스트 완료!\n남은 목표: ${DAILY_GOAL - completedCount}개`;
  }
  modalDesc.textContent = message;

  /* 팝업 표시 (hidden 클래스 제거) */
  modalOverlay.classList.remove('hidden');
}

/**
 * closeModal()
 * 완료 팝업을 닫습니다.
 * HTML의 '확인' 버튼(onclick="closeModal()")에서 호출됩니다.
 */
function closeModal() {
  modalOverlay.classList.add('hidden');
}

/* ── 8. 팝업 바깥 클릭 시 닫기 ──────────────────
   팝업 배경(overlay)을 직접 클릭했을 때만 닫히도록 합니다.
   팝업 내부 클릭은 이벤트가 위로 전달(버블링)되므로
   target과 currentTarget을 비교해 구분합니다.
*/
modalOverlay.addEventListener('click', function(event) {
  /* event.target: 실제로 클릭된 요소
     event.currentTarget: 이벤트 리스너가 붙어있는 요소(modalOverlay) */
  if (event.target === event.currentTarget) {
    closeModal();
  }
});

/* ── 9. 페이지 로드 시 초기화 ────────────────────
   DOMContentLoaded: HTML이 모두 파싱된 후 실행되는 이벤트
*/
document.addEventListener('DOMContentLoaded', function() {
  /* 초기 진행 바 표시 */
  progressText.textContent = '0 / ' + DAILY_GOAL;
  progressBar.style.width = '0%';

  console.log('보건의료정보관리사 하루 공부 퀘스트 앱 시작!');
  console.log('총 퀘스트 수:', quests.length);
});
