const menuToggle = document.querySelector("[data-menu-toggle]");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card[data-project]");
const navLinks = document.querySelectorAll(".nav-links a");
const projectDialog = document.querySelector("[data-project-dialog]");
const dialogClose = document.querySelector("[data-dialog-close]");
const detailJumps = document.querySelectorAll("[data-detail-jump]");

const projects = {
  cook: {
    type: "팀 프로젝트 · Backend / Infra / Client",
    title: "내 요리를 부탁해 — 실시간 비대칭 협동 요리 게임",
    summary:
      "두 사용자가 서로 다른 정보로 협력하는 비대칭 요리 게임입니다. Java 백엔드 전반과 인증, 게임 데이터 저장, 배포 검증을 담당했습니다.",
    image: "./assets/ppt/image15.png",
    imageAlt: "내 요리를 부탁해 게임 화면",
    github: "https://github.com/smoothie-99/asymmetrical-cooking-game",
    tags: ["Java 17", "Spring Boot", "JPA", "PostgreSQL", "JWT", "Docker"],
    role: "Backend · Infra · Client",
    team: "6인 팀",
    domain: "Auth · Game Data · Deployment",
    architecture: [
      { label: "Unity Client", icon: "unity" },
      { label: "Nginx", icon: "nginx" },
      { label: "Spring Boot REST API", icon: "spring" },
      { label: "PostgreSQL", icon: "postgres" },
    ],
    architectureNote:
      "Spring Security·JWT 인증과 Naver SMTP 이메일 검증을 적용하고, Docker·Jenkins·AWS EC2 환경에서 실행을 확인했습니다.",
    details: {
      overview: {
        title: "프로젝트 개요",
        text: "회원가입과 로그인부터 게임 결과 저장, 요리 도감 조회까지 하나의 데이터 흐름으로 설계했습니다. 구현 후에는 Postman과 서버 로그로 정상·예외 시나리오를 확인했습니다.",
        items: [
          "JWT Access·Refresh Token 기반 인증",
          "Naver SMTP와 UUID 링크를 이용한 이메일 인증",
          "게임 결과와 사용자별 요리 도감 데이터 모델링",
          "Docker Compose 기반 서버 실행·배포 검증",
        ],
      },
      features: {
        title: "주요 구현",
        text: "UserDish 연관 엔티티로 사용자별 달성 결과를 관리하고, 기존 기록보다 높은 등급일 때만 갱신되도록 도메인 규칙을 구현했습니다.",
        items: [
          "Users·Dish·UserDish 엔티티와 LAZY 연관관계",
          "기록이 없으면 생성, 더 높은 등급일 때만 갱신",
          "BCrypt 비밀번호 암호화와 Stateless 인증",
          "회원·프로필·게임 결과·도감 API 연동",
        ],
      },
      decision: {
        title: "기술적 판단",
        text: "점수 저장과 도감 반영처럼 함께 유지되어야 하는 변경은 트랜잭션 안에서 처리했습니다. 인증은 클라이언트와 서버의 결합을 낮추기 위해 JWT 방식으로 구성했습니다.",
        items: [
          "변경 로직에 @Transactional 적용",
          "DTO로 요청·응답과 엔티티 분리",
          "낮은 등급이 높은 기록을 덮지 못하는 보호 규칙",
          "Docker Compose로 팀 실행 환경 통일",
        ],
      },
      result: {
        title: "검증 및 배운 점",
        text: "기능 구현에 그치지 않고 클라이언트 연동, 컨테이너 상태, Spring 로그까지 확인하며 백엔드 결과가 실제 서비스 동작으로 이어지는 과정을 경험했습니다.",
        items: [
          "회원가입·로그인 토큰 발급 검증",
          "게임 결과 저장과 도감 조회 검증",
          "낮은 등급 재요청 시 기존 기록 유지 확인",
          "잘못된 JWT 접근 차단과 배포 로그 확인",
        ],
      },
    },
  },
  jipchak: {
    type: "팀 프로젝트 · Infra / Backend / AI Integration",
    title: "JipChak — AI 인형뽑기 성공 확률 예측 서비스",
    summary:
      "인형뽑기 성공 가능성을 실시간으로 보여주고 게임 영상을 QR로 제공하는 서비스입니다. 카메라·AI 추론·서버·웹 사이의 데이터 흐름을 연결했습니다.",
    image: "./assets/ppt/image10.png",
    imageAlt: "JipChak 게임 영상 화면",
    github: null,
    tags: ["Spring Boot", "Redis", "RunPod", "YOLO", "RealSense", "AWS"],
    role: "Infra · Backend · AI",
    team: "5인 팀",
    domain: "Realtime AI · QR Session · Media",
    architecture: [
      { label: "RealSense Camera", icon: "intel" },
      { label: "RunPod · YOLO/Depth", icon: "python" },
      { label: "Spring Boot API", icon: "spring" },
      { label: "Redis QR Session", icon: "redis" },
      { label: "QR Video Web", icon: "chrome" },
    ],
    architectureNote:
      "게임 종료 후 녹화 영상 메타데이터와 단기 QR 세션을 연결하고 Docker·AWS 환경에서 사용자 조회 흐름을 구성했습니다.",
    details: {
      overview: {
        title: "프로젝트 개요",
        text: "RealSense D435의 영상·깊이 정보와 AI 탐지 결과를 성공 가능성으로 가공하고, 게임 종료 후에는 사용자가 QR로 영상을 확인하도록 설계했습니다.",
        items: [
          "실시간 객체 탐지와 깊이 데이터 연계",
          "집게 구조별 성공 가능성 계산",
          "게임 영상 녹화·메타데이터 관리",
          "QR 기반 결과 영상 조회",
        ],
      },
      features: {
        title: "주요 구현",
        text: "RunPod 추론 결과를 Spring Boot API가 소비하도록 연결하고, 게임 종료 시 생성되는 영상 정보와 QR 세션을 Redis 기반 조회 흐름으로 구성했습니다.",
        items: [
          "YOLO 탐지 결과와 Depth 데이터 결합",
          "AI 추론 API와 서비스 로직 연계",
          "Redis QR 세션 생성·조회",
          "영상 메타데이터와 다운로드 페이지 연결",
        ],
      },
      decision: {
        title: "기술적 판단",
        text: "AI 추론, 확률 계산, 사용자 전달을 분리해 모델이나 집게 구조가 바뀌어도 각 처리 단계를 교체할 수 있도록 했습니다. 짧게 유지되는 QR 정보에는 Redis를 사용했습니다.",
        items: [
          "추론 계층과 서비스 로직 분리",
          "단기 세션 특성에 맞춘 Redis 활용",
          "모델·집게 구조 변경 가능성 고려",
          "Docker 기반 실행 환경 통일",
        ],
      },
      result: {
        title: "문제 해결 및 배운 점",
        text: "QR 페이지의 404와 영상 연결 오류를 프론트 요청 경로, 백엔드 엔드포인트, 세션과 메타데이터 순으로 추적해 전체 흐름 관점에서 해결했습니다.",
        items: [
          "AI 결과를 실제 사용자 기능으로 연결",
          "QR 경로·세션·영상 데이터 단계별 점검",
          "백엔드·AI·인프라 인터페이스 조율",
          "미디어 조회 장애의 원인 추적 경험",
        ],
      },
    },
  },
  hearbe: {
    type: "팀 프로젝트 · Frontend / Backend API Collaboration",
    title: "HearBe — 시각장애인용 쇼핑 플랫폼",
    summary:
      "시각장애인과 저시력 사용자를 위한 쇼핑 플랫폼입니다. 화면 구현과 API 계약 검증을 담당하고, 실제 응답 누락을 찾아 백엔드 DTO까지 보완했습니다.",
    image: "./assets/ppt/image8.png",
    imageAlt: "HearBe 쇼핑 플랫폼 화면",
    github: "https://github.com/smoothie-99/visual-assistance-shopping-platform",
    tags: ["React", "Spring Boot", "Postman", "DTO", "JWT", "Redis"],
    role: "Frontend · Backend API 협업",
    team: "6인 팀",
    domain: "Accessibility · API Contract",
    architecture: [
      { label: "React B Screen", icon: "react" },
      { label: "Spring Boot REST API", icon: "spring" },
      { label: "JPA Service DB", icon: "postgres" },
    ],
    architectureNote:
      "MCP 데스크톱 앱과 FastAPI AI 서버도 동일 서비스 API에 연결되며, JWT·Redis Refresh Token과 공통 응답·예외 구조를 사용했습니다.",
    details: {
      overview: {
        title: "프로젝트 개요",
        text: "상품 탐색, 찜, 주문과 보호자 공유를 제공하는 접근성 중심 서비스입니다. 화면에 필요한 정보와 API 명세·실제 응답을 비교하며 연동 완성도를 높였습니다.",
        items: [
          "시각장애인·저시력 사용자용 화면",
          "회원·상품·찜·주문 도메인 연동",
          "요구사항·기능 명세와 API 계약 검토",
          "Postman 선검증 후 React 화면 연동",
        ],
      },
      features: {
        title: "주요 구현",
        text: "GET /orders/me와 GET /wishlist 응답을 검증해 주문 시각·플랫폼·구매 링크와 상품 이미지·가격 등의 누락을 발견하고 Response DTO를 수정했습니다.",
        items: [
          "OrderListResponse·OrderItemResponse 필드 보완",
          "WishlistResponse 이미지·가격 필드 보완",
          "@JsonProperty와 생성자 구성 정리",
          "수정 API 재검증 후 화면 재연동",
        ],
      },
      decision: {
        title: "기술적 판단",
        text: "화면 오류를 뒤늦게 추적하기보다 API 단위로 먼저 검증해 계약 차이를 조기에 발견했습니다. 역할 경계를 넘더라도 원인이 DTO에 있으면 백엔드 응답까지 직접 확인했습니다.",
        items: [
          "화면 요구사항을 기준으로 응답 완결성 점검",
          "명세·Postman·React 세 단계 비교",
          "공통 ApiResponse와 예외 구조 확인",
          "Docker 재빌드 후 동일 조건 재검증",
        ],
      },
      result: {
        title: "성과 및 배운 점",
        text: "좋은 API는 내부 구현뿐 아니라 소비자가 필요한 정보를 정확히 전달해야 한다는 점을 배웠고, 프론트와 백엔드 사이를 잇는 협업 역량을 확보했습니다.",
        items: [
          "주문·찜 화면의 데이터 누락 해소",
          "문제 재현과 수정 범위를 구체적으로 공유",
          "API 소비자 관점에서 계약 품질 개선",
          "스택 트레이스의 Caused by부터 원인 추적",
        ],
      },
    },
  },
  linkcut: {
    type: "Backend",
    title: "LinkCut — 실시간 원격 네컷사진 서비스",
    summary: "촬영 세션, 결과 저장 및 다운로드 흐름 설계",
    image: null,
    imageAlt: "",
    github: null,
    tags: ["Spring Boot", "MySQL", "Redis", "Docker"],
    role: "Backend",
    team: "2인 팀",
    domain: "Backend",
    architecture: [
      { label: "React / WebRTC·WebSocket" },
      { label: "Spring Boot" },
      { label: "Redis / MySQL" },
      { label: "결과 파일 저장" },
    ],
    architectureNote: "주요 구성 요소 및 처리 흐름",
    details: {
      overview: {
        title: "프로젝트 개요",
        text: "서로 다른 장소에서 두 사용자가 원격으로 네컷사진을 촬영하는 서비스.",
        items: [],
      },
      features: {
        title: "주요 구현 및 조치",
        text: "Spring Boot 백엔드에서 촬영 세션과 결과 저장 및 다운로드 흐름을 구성했습니다.",
        items: ["촬영 세션 관리", "결과 DB 저장", "다운로드 토큰 분리"],
      },
      decision: {
        title: "기술적 판단",
        text: "roomId, fourCutId, downloadToken을 분리하고 임시 세션은 Redis, 결과는 DB에 저장하도록 구성했습니다.",
        items: [],
      },
      result: {
        title: "검증 및 결과",
        text: "Redis 5분 TTL을 적용하고 Docker 볼륨을 사용해 결과 파일 유실 방지를 고려했습니다.",
        items: [],
      },
    },
  },
  assessment: {
    type: "Security Assessment",
    title: "공격 표면 분석 및 시스템 하드닝",
    summary: "포트 스캔 · 패치 · 서비스 비활성화 · 재진단",
    image: null,
    imageAlt: "",
    github: null,
    tags: ["Nmap", "RHEL", "firewalld"],
    role: "Security Assessment",
    team: "보안 실습",
    domain: "Security Assessment",
    architecture: [{ label: "Nmap" }, { label: "RHEL" }, { label: "firewalld" }],
    architectureNote: "주요 구성 요소 및 처리 흐름",
    details: {
      overview: {
        title: "프로젝트 개요",
        text: "실습 서버의 노출 서비스를 식별하고 불필요한 공격 표면을 줄이는 것이 목표였습니다.",
        items: [],
      },
      features: {
        title: "주요 구현 및 조치",
        text: "Nmap 포트 및 서비스 진단, 보안 패치, 불필요 서비스 비활성화 후 재스캔했습니다.",
        items: ["서비스 식별", "패치 및 비활성화", "재스캔"],
      },
      decision: {
        title: "기술적 판단",
        text: "동일 대상의 조치 전후 결과를 비교해 변경 효과를 확인했습니다.",
        items: [],
      },
      result: {
        title: "검증 및 결과",
        text: "조치 후 재스캔 결과에서 111/tcp가 나타나지 않았습니다.",
        items: [],
      },
    },
  },
  iam: {
    type: "Identity & Access",
    title: "FreeIPA 기반 중앙 집중형 접근 통제",
    summary: "HBAC · Sudo 정책 구성 및 인증 오류 분석",
    image: null,
    imageAlt: "",
    github: null,
    tags: ["FreeIPA", "SSSD", "HBAC", "Sudo"],
    role: "Identity & Access",
    team: "보안 실습",
    domain: "Identity & Access",
    architecture: [{ label: "FreeIPA" }, { label: "SSSD" }, { label: "대상 Linux 호스트" }],
    architectureNote: "주요 구성 요소 및 처리 흐름",
    details: {
      overview: {
        title: "프로젝트 개요",
        text: "직무별 서버 접근과 관리자 명령 실행 권한을 제한하는 정책을 구성했습니다.",
        items: [],
      },
      features: {
        title: "주요 구현 및 조치",
        text: "FreeIPA HBAC 및 Sudo 정책을 구성하고 사용자 그룹 누락과 SSSD 상태를 분석했습니다.",
        items: ["HBAC 정책", "Sudo 정책", "SSSD 상태 분석"],
      },
      decision: {
        title: "기술적 판단",
        text: "사용자 그룹과 호스트 기반 정책을 통해 최소 권한을 적용했습니다.",
        items: [],
      },
      result: {
        title: "검증 및 결과",
        text: "HBAC 정책 평가에서 대상 사용자의 접근 허용 결과를 확인했습니다.",
        items: [],
      },
    },
  },
  application: {
    type: "Application Security",
    title: "웹 애플리케이션 인증 및 데이터 보호",
    summary: "인증 · RLS · 서버 측 데이터 접근",
    image: null,
    imageAlt: "",
    github: null,
    tags: ["Supabase", "RLS", "Vercel"],
    role: "Application Security",
    team: "보안 실습",
    domain: "Application Security",
    architecture: [
      { label: "웹 클라이언트" },
      { label: "Vercel 서버 함수" },
      { label: "Supabase / RLS" },
    ],
    architectureNote: "주요 구성 요소 및 처리 흐름",
    details: {
      overview: {
        title: "프로젝트 개요",
        text: "정적 데이터 직접 노출 가능성을 줄이고 인증 기반 접근 구조로 개선했습니다.",
        items: [],
      },
      features: {
        title: "주요 구현 및 조치",
        text: "데이터 DB 이전, 서버 함수, RLS, 인증 및 서버 전용 환경변수를 적용했습니다.",
        items: ["서버 함수", "인증 정책", "RLS"],
      },
      decision: {
        title: "기술적 판단",
        text: "데이터 접근을 서버 함수 및 인증 정책을 통해 처리하도록 구성했습니다.",
        items: [],
      },
      result: {
        title: "검증 및 결과",
        text: "비인증 요청 HTTP 401과 삭제 후 재조회 HTTP 404를 확인했습니다.",
        items: [],
      },
    },
  },
};

const highlights = {
  cook: "게임 기록·도감 갱신 검증",
  jipchak: "AI 추론과 QR 영상 연동",
  hearbe: "API 응답 누락 개선",
  linkcut: "5분 TTL 세션 관리",
  assessment: "111/tcp 미표시",
  iam: "Access Granted",
  application: "HTTP 401 / 404",
};
let activeProject = null;
let opener = null;

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuToggle?.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  menuToggle?.setAttribute("aria-expanded", String(open));
}

menuToggle?.addEventListener("click", () =>
  setMenu(!document.body.classList.contains("menu-open")),
);
navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
    projectCards.forEach((card) => {
      const categories = card.dataset.category?.split(" ") ?? [];
      card.classList.toggle("hidden", selected !== "all" && !categories.includes(selected));
    });
  });
});

function renderAllDetails(project) {
  const container = projectDialog.querySelector("[data-dialog-detail]");
  container.replaceChildren();
  Object.entries(project.details).forEach(([key, detail], index) => {
    const section = document.createElement("section");
    section.className =
      "dialog-detail-section" + (key === "result" ? " dialog-result-section" : "");
    section.id = `detail-${key}`;
    section.dataset.detailSection = key;
    const number = document.createElement("span");
    number.className = "detail-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = detail.title;
    const text = document.createElement("p");
    text.textContent = detail.text;
    const list = document.createElement("ul");
    detail.items.forEach((item) => {
      const entry = document.createElement("li");
      entry.textContent = item;
      list.append(entry);
    });
    section.append(title, text);
    if (detail.items.length) section.append(list);
    container.append(section);
  });
}

function renderArchitecture(project) {
  const flow = projectDialog.querySelector("[data-dialog-architecture]");
  flow.replaceChildren();
  project.architecture.forEach((item, index) => {
    const node = document.createElement("span");
    node.className = "architecture-node";
    const label = document.createElement("strong");
    label.textContent = item.label;
    node.append(label);
    flow.append(node);
    if (index < project.architecture.length - 1) {
      const arrow = document.createElement("b");
      arrow.className = "architecture-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      flow.append(arrow);
    }
  });
  projectDialog.querySelector("[data-dialog-architecture-note]").textContent =
    project.architectureNote;
}

function openProject(projectKey) {
  activeProject = projects[projectKey];
  if (!activeProject || !projectDialog) return;
  projectDialog.querySelector("[data-dialog-type]").textContent = activeProject.type;
  projectDialog.querySelector("[data-dialog-title]").textContent = activeProject.title;
  projectDialog.querySelector("[data-dialog-summary]").textContent = activeProject.summary;
  projectDialog.querySelector("[data-dialog-role]").textContent = activeProject.role;
  projectDialog.querySelector("[data-dialog-team]").textContent = activeProject.team;
  projectDialog.querySelector("[data-dialog-domain]").textContent = activeProject.domain;

  const tagList = projectDialog.querySelector("[data-dialog-tags]");
  tagList.replaceChildren();
  activeProject.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    tagList.append(item);
  });

  const image = projectDialog.querySelector("[data-dialog-image]");
  image.hidden = !activeProject.image;
  image.closest(".dialog-visual").hidden = !activeProject.image;
  if (activeProject.image) {
    image.src = activeProject.image;
    image.alt = activeProject.imageAlt;
  } else {
    image.removeAttribute("src");
    image.alt = "";
  }

  const github = projectDialog.querySelector("[data-dialog-github]");
  github.replaceChildren();
  github.hidden = !activeProject.github;
  if (activeProject.github) {
    const link = document.createElement("a");
    link.className = "dialog-github";
    link.href = activeProject.github;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "GitHub 저장소 ↗";
    github.append(link);
  }

  const resultBox = projectDialog.querySelector("[data-dialog-result]");
  resultBox.replaceChildren();
  const metric = document.createElement("strong");
  metric.textContent = highlights[projectKey];
  resultBox.append(metric);
  renderArchitecture(activeProject);
  renderAllDetails(activeProject);
  detailJumps.forEach((item) =>
    item.classList.toggle("active", item.dataset.detailJump === "overview"),
  );
  if (!projectDialog.open) {
    opener = document.activeElement;
    projectDialog.showModal();
  }
  projectDialog.scrollTop = 0;
  document.body.classList.add("dialog-open");
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => openProject(card.dataset.project));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card.dataset.project);
    }
  });
});

detailJumps.forEach((button) => {
  button.addEventListener("click", () => {
    const target = projectDialog.querySelector(`#detail-${button.dataset.detailJump}`);
    if (!target) return;
    detailJumps.forEach((item) => item.classList.toggle("active", item === button));
    const top =
      target.getBoundingClientRect().top -
      projectDialog.getBoundingClientRect().top +
      projectDialog.scrollTop -
      62;
    projectDialog.scrollTo({
      top,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  });
});

function syncDetailNavigation() {
  if (!projectDialog?.open) return;
  const sections = [...projectDialog.querySelectorAll("[data-detail-section]")];
  const dialogTop = projectDialog.getBoundingClientRect().top + 96;
  let current = sections[0]?.dataset.detailSection;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= dialogTop) current = section.dataset.detailSection;
  });
  detailJumps.forEach((item) =>
    item.classList.toggle("active", item.dataset.detailJump === current),
  );
}

projectDialog?.addEventListener("scroll", syncDetailNavigation, { passive: true });

function closeDialog() {
  projectDialog?.close();
  document.body.classList.remove("dialog-open");
}

dialogClose?.addEventListener("click", closeDialog);
projectDialog?.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  opener?.focus();
});
// A dialog's padding and backdrop can both target the dialog itself.
function isBackdropPoint(event) {
  if (event.target !== projectDialog) return false;
  const rect = projectDialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX >= rect.right ||
    event.clientY < rect.top ||
    event.clientY >= rect.bottom
  );
}

let backdropPress = false;
projectDialog?.addEventListener("pointerdown", (event) => {
  backdropPress = event.isPrimary && event.button === 0 && isBackdropPoint(event);
});
projectDialog?.addEventListener("pointercancel", () => {
  backdropPress = false;
});
projectDialog?.addEventListener("click", (event) => {
  const shouldClose = backdropPress && isBackdropPoint(event);
  backdropPress = false;
  if (shouldClose) closeDialog();
});
projectDialog?.addEventListener("close", () => {
  backdropPress = false;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !projectDialog?.open) setMenu(false);
});
