/* 프로젝트 기록 포트폴리오 (js/script.js) */

/* ===== JS 1. 요소 찾기 ===== */
const cardsBox = document.querySelector("#cards");
const filtersBox = document.querySelector("#filters");

/* ===== JS 2. 프로젝트 데이터 ===== */
const projects = [
  {
    date: "2026.09",
    type: "소개",
    title: "자기소개 페이지",
    summary: "소개, 관심사, 경험, 연락처를 구역으로 나누어 한 페이지에 담았습니다.",
    learn: "시맨틱 태그, 메뉴 이동",
    url: "https://pphattrienlike-lgtm.github.io/2026-profile-/",
  },
  {
    date: "2026.10",
    type: "모집",
    title: "스터디 모집 페이지",
    summary: "대상, 일정, 커리큘럼을 보여 주고 신청 버튼으로 이어지는 모집 안내 페이지입니다.",
    learn: "섹션 구성, 버튼 디자인",
    url: "https://jazzzgirl.github.io/2026-study-foreigner/",
  },
  {
    date: "2026.11",
    type: "웹 개발",
    title: "웹 개발 프로젝트",
    summary: "새로운 웹 개발 기술을 적용하여 프로젝트를 완성했습니다.",
    learn: "JavaScript, React",
    url: "https://pphattrienlike-lgtm.github.io/2026-silla-HACK/",
  },
  {
    date: "2026.11",
    type: "소개",
    title: "나만의 명함",
    summary: "이름과 연락처를 카드 한 장에 담은 디지털 명함입니다.",
    learn: "카드 배치, 글꼴과 색",
    url: "https://pphattrienlike-lgtm.github.io/2026-card-loe/",
  },
  {
    date: "2026.12",
    type: "재미",
    title: "오늘의 행운 뽑기",
    summary: "버튼을 누르면 무작위로 오늘의 행운 메시지를 보여 주는 페이지입니다.",
    learn: "배열, Math.random, 클릭 이벤트",
    url: "https://pphattrienlike-lgtm.github.io/2026-FORTUNE/",
  },
];

/* ===== JS 3. 카드 하나 만들기 ===== */
function makeCard(p) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = p.url;
  a.target = "_blank";
  a.rel = "noopener";

  const date = document.createElement("span");
  date.className = "date";
  date.textContent = p.date + " · " + p.type;

  const h3 = document.createElement("h3");
  h3.textContent = p.title;

  const sum = document.createElement("p");
  sum.className = "sum";
  sum.textContent = p.summary;

  const learn = document.createElement("p");
  learn.className = "learn";
  const b = document.createElement("b");
  b.textContent = "배운 것: ";
  learn.append(b, p.learn);

  const go = document.createElement("span");
  go.className = "go";
  go.textContent = "페이지 보기";

  a.append(date, h3, sum, learn, go);
  return a;
}

/* ===== JS 4. 분류에 맞는 카드만 보여 주기 ===== */
function showCards(type) {
  cardsBox.innerHTML = "";
  for (let i = 0; i < projects.length; i++) {
    if (type === "전체" || projects[i].type === type) {
      cardsBox.appendChild(makeCard(projects[i]));
    }
  }

  const buttons = filtersBox.querySelectorAll("button");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].setAttribute("aria-pressed", buttons[i].dataset.type === type);
  }
}

/* ===== JS 5. 분류 버튼 만들기 ===== */
function makeFilter() {
  const types = ["전체"];
  for (let i = 0; i < projects.length; i++) {
    if (!types.includes(projects[i].type)) {
      types.push(projects[i].type);
    }
  }
  types.forEach(function (type) {
    let n = 0;
    for (let i = 0; i < projects.length; i++) {
      if (type === "전체" || projects[i].type === type) {
        n++;
      }
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter";
    btn.dataset.type = type;
    btn.textContent = type + " " + n;
    btn.addEventListener("click", function () {
      showCards(type);
    });
    filtersBox.appendChild(btn);
  });
}

/* ===== JS 6. 화면 시작하기 ===== */
makeFilter();
showCards("전체");