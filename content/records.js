// 서버 일지 — 기록 데이터
// 공개용으로 다시 쓴 기록. 사실이 바뀌면 원래 기록을 먼저 고치고, 여기도 따라 고친다.
// 진행 중인 일도 올린다(NOW 는 첫 화면에 짧게). 일정이나 조건이 바뀌면 덮어쓰지 않고, 해당 기록의 log 에 날짜 · 무엇이 바뀌었나(전 → 후)를 더한다. log 는 글 안 「바뀐 과정」에만 보인다.
// 공개 전 지울 것: 공인 IP · 내부 주소 · 시리얼 · 계정/프로젝트 ID · 버킷 이름 · 집 주소.
// 회사 일(where: 'work')은 글에서 「회사」로만 쓴다: 회사 · 사내 시스템 · 사람 이름, 사내 IP · 호스트 · 망 구성, 처리 파이프라인 내부, 고객 · 데이터 내용은 지운다(2026-12-14 본인 결정).
//
// 기록 하나 = 일지 틀 5칸(무슨 일 · 영향 · 원인 · 조치 · 재발 방지) + 선택: 풀어보기 · 터미널 · 사진
// level: 다루는 문제의 성격(단계) — 1 한 대를 살리기 · 2 조용히 실패하지 않게 · 3 처음부터 되살리기 · 4 여럿이 쓰는 서비스 · 5 설계하고 남기기
// 화면에는 글이 있는 단계 + 그다음 단계만 보인다(app.js shownLevels). 헤더 메뉴에는 short(짧은 영어 이름 · 세 언어 공통)가 나오고, 누르면 bar · desc 설명과 그 분류의 글이 보인다.
// status: solved(해결) · watching(관찰 중) · open(원인 미확정)
// kind: incident(장애) · build(구축) · migration(이전)

window.LEVELS = [
  { lv: 1, name: '한 대를 살리기', short: 'Fix', en: 'One machine', bar: '기계 한 대 · 서비스 하나 안에서 끝나는 문제', desc: '설치 · BIOS · 부팅 · 로그 읽기 · 토큰 · 한도.' },
  { lv: 2, name: '조용히 실패하지 않게', short: 'Guard', en: 'No silent failures', bar: '자동으로 도는 것들이 말없이 틀리지 않게', desc: '백업 · 감시 · 이전 · 권한 최소화. 「성공」으로 보이는 실패를 잡는다.' },
  { lv: 3, name: '처음부터 되살리기', short: 'Rebuild', en: 'Rebuild from scratch', bar: '지워져도 다시 세울 수 있게', desc: '코드로 된 인프라 · 복구 시간 측정 · 여러 대.' },
  { lv: 4, name: '여럿이 쓰는 서비스', short: 'Scale', en: 'Shared services', bar: '많은 사람이 쓰는 서비스를 지키는 일', desc: '서비스 규모 장애 · 용량과 비용 · 당직(온콜).' },
  { lv: 5, name: '설계하고 남기기', short: 'Design', en: 'Design and hand over', bar: '나중에 봐도 판단을 되짚을 수 있게', desc: '설계 트레이드오프 · 문서.' },
];
window.RANK = { lv: 1, note: '' };

window.PROFILE = {
  name: '우창욱',
  handle: 'wukdddang',
  role: '소프트웨어 엔지니어 · 서버 운영은 직접 굴리며 배우는 중',
  lines: [
    '회사에서 연구용 서버 · 스토리지 · 감시를 맡아 운영했고, 개인 서비스 6개(Vercel · Neon Postgres)도 직접 운영합니다. 집 미니PC는 서버로 되살리는 중입니다.',
    '여기는 그 과정에서 만난 문제를 어떻게 판단했고, 무엇을 해 봤고, 어디서 틀렸고, 어떻게 풀었는지 순서대로 남기는 곳입니다.',
    '글 목록의 「회사」 표시는 회사에서 한 일입니다. 회사와 시스템 이름, 내부 주소는 지웠습니다.',
  ],
  // 이력 — 2026-12-11 본인 이전 사이트 내용에서 간추림
  history: [
    { when: '2023.11 ~', title: '루미르 — 소프트웨어 엔지니어', items: [
      '위성영상 검색 Web-GIS 프론트엔드 (2023.12 ~ 2024.10)',
      '사내 채용 · 일정 관리 시스템 프론트엔드 (2024.12 ~ 2025.10)',
      '사내 평가 관리 시스템 백엔드 — NestJS · PostgreSQL (2025.10 ~ 2025.12)',
      'SAR 데이터 플랫폼 · 처리 파이프라인 · 사내 백오피스 풀스택, InSAR 처리 서버 운영 — Ansible · Prometheus · NFS (2026 ~)',
    ] },
    { when: '2023', title: '프로그래머스 데브코스 프론트엔드 과정' },
    { when: '2021.03 ~ 2023.02', title: '성균관대 대학원 — 지형공간정보공학 석사', items: ['학위논문 「한반도 동남권 지각변동 모델 개발」 (GNSS · 시계열 딥러닝)'] },
    { when: '2020 ~ 2022', title: '국가 연구과제 참여', items: ['국토지리정보원 — 측량기준점 재정비 · 통합기준점 · 독도 측량', '행정안전부 — 재해영향 평가 · 급경사지 재해평가'] },
    { when: '2016.03 ~ 2021.02', title: '성균관대 건설환경공학과 학사 (토목)' },
  ],
  stack: ['Rocky Linux 10', 'Ubuntu', 'GitHub Actions', 'AWS S3 · IAM(OIDC)', 'PostgreSQL · pg_dump', 'Vercel', 'Neon', 'Tailscale', 'Hyper-V', 'Docker', 'Ansible', 'Prometheus · Grafana', 'NestJS · Next.js'],
  next: ['Zabbix', 'Terraform', 'restic', 'k3s', 'Argo CD'],
  links: [
    { label: 'GitHub', url: 'https://github.com/wukdddang' },
  ],
  certs: ['토목기사', 'SQLD', '정보처리기사 (준비 중)', 'RHCSA (예정)'],
};

// 지금 하고 있는 것 — 사이트 맨 위 「지금」 칸
window.NOW = {
  updated: '2026-12-19',
  title: '미니PC 2차 관찰 중',
  text: '1차 판정은 통과했다(8일 12시간 동안 재부팅 0회). 12월 19일에 그래픽 펌웨어를 깔고 한 번 재부팅한 뒤, 아무것도 바꾸지 않고 12월 28일까지 다시 본다. 통과하면 항상 켜 둬야 하는 것들(실습 터미널 · 감시)을 이 미니PC로 옮긴다.',
  record: 'minipc-revival-2026-12',
};

window.RECORDS = [
  {
    "id": "test-evicted-real-2026-12",
    "date": "2026-12-21",
    "title": "성능 시험이 실제 데이터를 지운 이유: 장수 대신 시간으로 바꾼 보관 규칙",
    "level": 2,
    "kind": "incident",
    "status": "solved",
    "where": "home",
    "tags": [
      "보관 규칙",
      "시험 격리",
      "백업",
      "git tag",
      "ComfyUI"
    ],
    "summary": "집 PC 그림 서버는 「조금만 고쳐줘」 요청에 쓰려고 중간 그림(밑그림)을 최근 40장만 남겼다. 성능 시험 두 번이 32장씩 그리면서 그날 밤 실제로 쓴 채팅 4개의 밑그림 24장이 전부 밀려 지워졌다. 시험과 실제를 한 폴더 · 한 한도로 묶은 게 원인이었다. 시험 것은 따로 두고, 남기는 기준을 장수에서 「그 채팅을 안 쓴 지 7일」로 바꿨다. 같은 날 예전 백업 파일을 지우면서 「저장소가 백업」이라는 말이 틀렸던 것도 바로잡았다.",
    "lessons": [
      "남기는 기준은 장수보다 시간으로 — 장수는 남이 대신 채울 수 있다",
      "시험이 쓰는 파일은 실제 것과 폴더 · 한도를 나눈다",
      "「백업이 있다」는 말은 그 사본이 언제부터 있는지 확인한 뒤에 한다"
    ]
  },
  {
    "id": "gpu-buy-or-not-2026-12",
    "date": "2026-12-21",
    "title": "그래픽카드를 살까 말까: 속도 대신 데스크탑 부하로 다시 잰 기록",
    "level": 4,
    "kind": "build",
    "status": "solved",
    "where": "home",
    "tags": [
      "용량 산정",
      "커밋 메모리",
      "keep_alive",
      "양자화",
      "구매 판단"
    ],
    "summary": "로컬 LLM 을 램에 올린 뒤 16GB 그래픽카드(약 130만 원)를 더 살지 계산하고 있었다. 계산은 전부 「요청 한 건이 몇 초」였는데, 내가 원한 건 그림을 그리는 동안 PC 가 버벅이지 않는 것이었다. 기준을 바꿔 재 보니 LLM 이 마지막 요청 뒤 1시간 동안 램 35GB 를 잡고 있었다. 남는 시간을 5분으로 줄이고 더 작게 줄인 모델 파일로 바꾸자 안 그릴 때 쓸 수 있는 램이 17.5GB 에서 37GB 로 늘었다. 일주일 뒤에 판단하기로 했지만 이틀 뒤(12월 21일)에 다시 보니 요청 중에 버벅임이 없어, 카드는 사지 않기로 했다.",
    "lessons": [
      "장비를 사기 전에 「무엇이 불편한가」를 한 문장으로 적고, 그 기준으로 잰다",
      "램은 「쓰는 양」보다 「약속된 양(커밋)」과 「얼마 동안 잡나」를 본다",
      "돈 안 드는 설정부터 바꿔 보고, 바뀐 상태로 며칠 쓴 뒤에 정한다"
    ]
  },
  {
    "id": "gpu-vram-share-2026-12",
    "date": "2026-12-17",
    "title": "GPU 한 장에 LLM 과 그림 모델 올리기: 기계를 사기 전에 해 본 세 가지",
    "level": 1,
    "kind": "build",
    "status": "solved",
    "where": "home",
    "log": [
      {
        "date": "2026-12-19",
        "title": "부하가 VRAM 에서 램으로 옮겨 감",
        "text": "LLM 을 램으로 옮긴 뒤로 그래픽카드는 그림만 쓴다. 대신 램 쪽에서 LLM 이 마지막 요청 뒤 1시간 동안 35GB 를 잡고 있었다. 남는 시간을 5분으로 줄였다. → [그래픽카드를 살까 말까: 속도 대신 데스크탑 부하로 다시 잰 기록](#/r/gpu-buy-or-not-2026-12)",
        "changes": [
          {
            "k": "LLM 남는 시간",
            "from": "1시간",
            "to": "5분"
          }
        ]
      }
    ],
    "tags": [
      "RTX 3060",
      "VRAM",
      "Ollama",
      "keep_alive",
      "ComfyUI",
      "Open WebUI"
    ],
    "summary": "집 PC 에 RTX 3060 12GB 를 달고 로컬 LLM 과 그림 모델(SDXL)을 같이 켰더니 VRAM 이 모자라 채팅이 멈췄다. 처음엔 LLM 전용 기계를 사려 했다. 사기 전에 LLM 이 하는 일을 줄이고, 답하자마자 VRAM 에서 내려가게 했다. 끝에는 LLM 을 램으로 옮겨 그래픽카드는 그림만 쓰게 했다. 산 장비는 없다.",
    "photos": [
      {
        "at": "state",
        "src": "photos/gpu-vram-share-1.jpg",
        "pending": true,
        "caption": "그림을 그리는 동안의 nvidia-smi — VRAM 을 ComfyUI 만 쓰는 모습"
      },
      {
        "at": "state",
        "src": "photos/gpu-vram-share-2.jpg",
        "pending": true,
        "caption": "같은 때의 ollama ps — 변환 모델이 CPU 에 올라가 있는 모습"
      }
    ],
    "lessons": [
      "장비를 사기 전에 누가 메모리를 얼마나, 얼마 동안 잡는지부터 본다",
      "한 장을 나눠 쓸 땐 동시에 · 번갈아 · 다른 메모리로 중 하나를 먼저 고른다"
    ]
  },
  {
    "id": "llm-30b-on-ram-2026-12",
    "date": "2026-12-17",
    "title": "그래픽카드 없이 30B 모델 돌리기: 램 64GB 에서 잰 용량과 속도",
    "level": 5,
    "kind": "build",
    "status": "solved",
    "log": [
      {
        "date": "2026-12-18",
        "title": "더 정확한 27B 로 바꿈",
        "text": "처음 보는 문제 108개에서 30B MoE 는 88~90개, 27B 모델은 97개를 맞혔다. 대신 CPU 로 돌리니 요청 한 건이 96초에서 154초로 늘었다.",
        "changes": [
          {
            "k": "LLM",
            "from": "30B MoE",
            "to": "27B"
          },
          {
            "k": "요청 한 건",
            "from": "96초",
            "to": "154초"
          }
        ]
      },
      {
        "date": "2026-12-19",
        "title": "35B MoE 로 다시 바꿈",
        "text": "글자마다 일부만 꺼내 쓰는 35B MoE 로 바꾸자 채팅 요청이 154초에서 121초가 됐다. 같은 시험 점수는 우연 범위 안이었다.",
        "changes": [
          {
            "k": "LLM",
            "from": "27B",
            "to": "35B MoE"
          },
          {
            "k": "요청 한 건",
            "from": "154초",
            "to": "121초"
          }
        ]
      },
      {
        "date": "2026-12-19",
        "title": "더 작게 줄인 파일로",
        "text": "2비트대로 줄인 파일(24.6GB)도 같은 시험에서 점수 차이가 보이지 않아 실제 설정에 넣었다. 마지막 요청 뒤 메모리에 남는 시간도 1시간에서 5분으로 줄였다.",
        "changes": [
          {
            "k": "파일",
            "from": "34.6GB",
            "to": "24.6GB"
          },
          {
            "k": "갓 올린 프로세스",
            "from": "27.3GB",
            "to": "18.9GB"
          },
          {
            "k": "남는 시간",
            "from": "1시간",
            "to": "5분"
          }
        ]
      },
      {
        "date": "2026-12-21",
        "title": "장비는 사지 않기로",
        "text": "사려던 이유를 속도에서 「PC 버벅임」으로 다시 잡았다. 이틀 뒤 다시 보니 버벅임이 없어 사지 않기로 했다. → [그래픽카드를 살까 말까: 속도 대신 데스크탑 부하로 다시 잰 기록](#/r/gpu-buy-or-not-2026-12)",
        "changes": [
          {
            "k": "장비 구매",
            "from": "미룸",
            "to": "안 삼(필요가 생기면 다시 봄)"
          }
        ]
      }
    ],
    "where": "home",
    "tags": [
      "MoE",
      "Ollama",
      "용량 산정",
      "tok/s",
      "DDR5",
      "RTX 3060"
    ],
    "summary": "작은 모델(9B)이 요청을 자주 놓쳐서 더 큰 모델이 필요해 보였다. 클라우드 모델은 비용 · 외부 전송 · 통제(버전 · 거절 기준)가 걸렸고, 큰 그래픽카드나 LLM 전용 기기는 비쌌다. 30B MoE 는 글자마다 약 3B 만 꺼내 쓰니 램에 올려도 쓸 만하다고 계산했다. 집 PC 램 64GB 에 올려 재 보니 램 약 20.5GB · VRAM 0 · 초당 17~18 토큰이었다. 평범한 요청에서 9B 보다 확실히 낫지는 않았고, 장비 구매는 미뤘다.",
    "photos": [
      {
        "at": "state",
        "src": "photos/llm-30b-on-ram-1.jpg",
        "pending": true,
        "caption": "30B 가 답하는 동안의 작업 관리자 — 램 사용량과 GPU 메모리"
      },
      {
        "at": "state",
        "src": "photos/llm-30b-on-ram-price-gpu.jpg",
        "caption": "다나와 가격비교 · RTX 5060 Ti 16GB · 낮은가격순 (2026년 12월 17일 화면). 맨 위 두 줄은 판매처가 1~2곳뿐이라 빼고, 판매처가 많은 121만 원대를 기준으로 잡았다"
      },
      {
        "at": "state",
        "src": "photos/llm-30b-on-ram-price-mac.jpg",
        "caption": "애플 공식 온라인 스토어 · 맥미니 M6 · 메모리 32GB · 저장 장치 256GB 구성 2,179,000원 (2026년 12월 17일 화면)"
      }
    ],
    "lessons": [
      "큰 모델이 필요해 보이면, 실패가 「몰라서」인지 「형식을 못 지켜서」인지부터 가른다",
      "메모리 크기만 보지 말고 글자마다 실제로 읽는 양으로 속도를 계산한다",
      "로컬과 클라우드는 품질 · 비용 · 외부 전송 · 통제로 나란히 놓고 고른다"
    ]
  },
    {
    id: 'minipc-hang-2026-04',
    date: '2026-04-08',
    title: '미니PC가 말없이 멈출 때: 절대영도 아래 온도 경고와 watchdog 재부팅',
    level: 1, kind: 'incident', status: 'open',
    tags: ['NUC14', 'Ubuntu 24.04', 'BIOS', 'watchdog', 'dmesg'],
    summary: '집에서 서비스를 돌리던 미니PC가 SSH도 ping도 안 되는 상태로 멈춰 있었다. dmesg 의 펌웨어 버그 경고를 찾아 BIOS 를 올리고, 하드웨어 watchdog 으로 「멈추면 스스로 재부팅」하는 길을 만들었다.',
    what: [
      '4월 8일 21:29, 미니PC(Intel NUC14MNK-B2 · Ubuntu 24.04)의 로그가 갑자기 끊겼다.',
      '다음 날 아침에야 알았다. SSH 도 ping 도 응답이 없어서 전원을 눌러 강제로 껐다 켰다.',
      '당시 이 기계는 개인 앱 데모 · GitHub Actions self-hosted runner 3개를 돌리고 있었다.',
    ],
    impact: [
      '로그가 끊긴 21:29 부터 다음 날 오전 발견까지(약 12시간 · 어림) 기계 위의 서비스가 전부 멈춤. 알림이 없어서 사람이 볼 때까지 몰랐다.',
      '매주 월요일 04:30 cron 재부팅이 있었지만, 이건 OS 가 살아 있을 때만 동작한다 — 커널이 멈추면 아무 소용이 없었다.',
    ],
    cause: [
      { guess: true, t: '처음 의심: 메모리 부족(OOM) → 1.3 / 15 GB. 아님.' },
      { guess: true, t: '디스크 부족 → 41 / 1800 GB(3%). 아님.' },
      { guess: true, t: '과열 → CPU 49~51°C, NVMe 39.9°C. 정상 범위.' },
      { t: 'dmesg 에서 `Invalid critical threshold (-274000)` 를 발견. -274.000°C 는 절대 영도(-273.15°C)보다 낮다 → BIOS 가 열 임계값을 잘못 넘기고 있었고, 열 관리 드라이버가 실패했다.' },
      { t: '결론(당시): BIOS 펌웨어 버그로 인한 커널 행(무응답 멈춤)으로 추정. ⚠️ 5월에 재발해서, 「확정」은 아니게 됐다 → 다음 기록.' },
      { t: '12월 확인: BIOS 0032 에서도 같은 경고가 그대로 나왔다. 그 상태로 26시간+ 방치 · 30분 최대 부하에도 멈추지 않았다 → 「이 버그가 멈춤의 원인」이라는 4월 판단은 약해졌다(다른 조건과 겹칠 때만일 가능성은 남음).' },
    ],
    fix: [
      'BIOS 0020 → 0028 업데이트 (FAT32 USB + F7). 58GB USB 는 Windows 기본 포맷 화면에 FAT32 가 없어서 diskpart 로 1GB 파티션을 만들었다.',
      '하드웨어 watchdog(wdat_wdt) 켜기 — systemd 가 30초 동안 신호를 못 보내면 하드웨어가 강제로 재부팅한다.',
      'Ubuntu HWE 커널은 wdat_wdt 를 기본 블랙리스트에 넣는다. /etc/modules 로는 못 이기고 /lib/modprobe.d 의 줄을 주석 처리해야 했다.',
    ],
    prevent: [
      '커널 업데이트 때 블랙리스트가 되살아나지 않게 /etc/kernel/postinst.d 훅을 추가.',
      'cron 재부팅은 「예방」, watchdog 은 「복구」 — 둘 다 둔다.',
      '배운 것: 하드웨어를 의심하기 전에 BIOS 릴리스 노트부터 읽는다.',
    ],
    play: {
      intro: '아침에 보니 집 서버가 SSH 도 ping 도 안 된다. 강제로 재부팅하고 나서 무엇부터 보겠습니까? 단서를 하나씩 열어 보세요.',
      clues: [
        { label: '메모리 · 디스크', code: 'Mem: 1.3G / 15G used\n/dev/nvme0n1p2  1.8T   41G  3%' },
        { label: '온도', code: 'CPU   49~51°C  (high 105°C)\nNVMe  39.9°C   (crit 94.8°C)' },
        { label: '직전 부팅 마지막 로그', code: '04/08 21:29  ... (평범한 로그)\n— 여기서 끊김. panic · oops 없음 —' },
        { label: 'dmesg 경고', code: 'ACPI: thermal: [Firmware Bug]: Invalid critical threshold (-274000)\nproc_thermal_pci 0000:00:04.0: error: proc_thermal_add, will continue' },
      ],
      question: '가장 먼저 손댈 곳은?',
      options: [
        { t: '메모리를 늘린다', ok: false, why: '1.3/15GB 사용. 메모리는 원인이 아니다.' },
        { t: '쿨러를 교체한다', ok: false, why: '온도는 정상 범위였다. 다만 「-274°C」 는 실제 온도가 아니라 BIOS 가 넘긴 잘못된 설정값이다.' },
        { t: 'BIOS 를 업데이트하고, 멈추면 스스로 재부팅하는 장치를 단다', ok: true, why: '펌웨어 버그(절대 영도보다 낮은 임계값)가 보이고, 커널이 아무 말 없이 멈췄다. 원인 제거(BIOS)와 복구 경로(watchdog)를 함께 둔다.' },
        { t: 'OS 를 다시 설치한다', ok: false, why: '설정·데이터를 잃는 비싼 선택이다. 증거가 BIOS 를 가리킬 때는 펌웨어부터.' },
      ],
    },
    terminal: [
      { cmd: 'sudo dmesg | grep -i -E "iTCO|wdat|wdog"', out: 'ACPI: WDAT 0x000000006ECA5000 ...' },
      { cmd: 'grep -r "wdat_wdt" /etc/modprobe.d/ /lib/modprobe.d/', out: '/lib/modprobe.d/blacklist_linux-hwe-6.17_6.17.0-20-generic.conf:blacklist wdat_wdt' },
      { cmd: "sudo sed -i 's/^blacklist wdat_wdt/# blacklist wdat_wdt/' /lib/modprobe.d/blacklist_linux-hwe-6.17_*.conf", out: '' },
      { cmd: 'sudo dmesg | grep -i watchdog', out: "systemd[1]: Using hardware watchdog 'wdat_wdt', version 0, device /dev/watchdog0\nsystemd[1]: Watchdog running with a timeout of 30s." },
    ],
    photos: [{ at: "state", src: "photos/minipc-hang-1.jpg", caption: "멈췄던 그 미니PC — NUC14MNK-B2 (12월에 다시 켰을 때 찍음)" }, { at: "fix", src: "photos/minipc-hang-2.jpg", caption: "4월에 올린 BIOS 0028 — 12월에 다시 켰을 때 화면" }],
    lessons: ['조용한 멈춤에는 cron 이 아니라 하드웨어 watchdog', '블랙리스트는 /etc 보다 /lib 이 이길 때가 있다 — 경로 전부 grep'],
  },
  {
  "id": "lab-vm-web-terminal-2026-10",
  "date": "2026-10-31",
  "title": "실습 VM을 내 기기에서만 열리게 하기: Tailscale 정책 밖에 남아 있던 Hyper-V 경로",
  "level": 2,
  "kind": "build",
  "status": "watching",
  "where": "home",
  "tags": [
    "Tailscale",
    "Hyper-V",
    "ttyd",
    "ufw",
    "Windows 방화벽",
    "DNS"
  ],
  "summary": "리눅스 공부 앱의 실습 탭에서 집 VM 터미널을 열려고 Tailscale 사설망을 만들었다. 집 PC 를 같은 망에 붙이자 실습 VM 에서 집 PC 의 원격 데스크톱 · 파일 공유 포트가 보였다. Tailscale 정책으로 막았지만 Hyper-V 가상 스위치를 거치는 길이 하나 더 열려 있었다. 둘 다 막았다. 이름 풀이(DNS)가 가끔 멈추는 문제는 아직 계기를 모른다.",
  "terminal": [
  {
    "note": "기록된 규칙 내용을 명령으로 다시 적은 것",
    "cmd": "New-NetFirewallRule -DisplayName \"lab-vm block RDP/SMB/WinRM (Default Switch)\" `\n  -Direction Inbound -InterfaceAlias \"vEthernet (Default Switch)\" `\n  -Protocol TCP -LocalPort 3389,445,139,5985,5986 -Action Block",
    "out": ""
  },
  {
    "note": "출력은 설정을 바탕으로 다시 적은 것",
    "cmd": "sudo ufw status",
    "out": "Status: active\nTo                         Action      From\n--                         ------      ----\nAnywhere on tailscale0     ALLOW       Anywhere"
  }
],
  "photos": [{"at":"state","src":"photos/lab-vm-web-terminal-1.jpg","caption":"실제 Tailscale 정책 파일 — 태그 기기(VM)에서 출발하는 허용 규칙은 없고, tests 로 VM → 집 PC 445 · 3389, 맥북 22 가 막히는지 저장할 때마다 검사한다"}]
},
  {
    id: 'vercel-token-403-2026-11',
    date: '2026-11-03',
    title: "토큰 교체 다음 날의 403: 비밀값을 새 토큰보다 7분 먼저 고친 순서 실수",
    level: 1, kind: 'incident', status: 'solved',
    tags: ["GitHub Actions","Secrets","토큰 교체","Vercel API"],
    summary: "배포 한도를 감시하는 GitHub Actions 워크플로가 새벽 예약 실행에서 403 으로 실패했다. 손으로 돌린 실행은 성공했으니 권한 범위 문제는 아니었다. 시각을 나란히 놓자, 비밀값을 새 토큰 생성보다 7분 먼저 고친 것이 드러났다. 비밀값에 들어 있던 건 이미 지운 옛 토큰이었다.",
    what: ['배포 한도 감시(GitHub Actions)의 예약 실행 #4 가 `HTTP 403 Forbidden` 으로 실패했다. 수동 실행 #1~3 은 성공했었다.'],
    impact: ['감시가 멈춤 — 한도를 넘어도 알림이 오지 않는 상태.'],
    cause: [
      { guess: true, t: '처음 의심: 토큰 권한(범위)이 부족하다 → 수동 실행은 성공했으니 범위 문제는 아니다.' },
      { t: '시각 비교: GitHub 비밀값 마지막 수정 16:54, 무기한 토큰 생성 17:01. 비밀값을 바꾼 게 토큰을 만들기 7분 전이었다.' },
      { t: '즉 비밀값에는 1년짜리 옛 토큰이 들어 있었고, 그 토큰은 무기한 토큰으로 바꾸면서 지웠다. 새 토큰은 한 번도 쓰이지 않았다(Vercel 의 마지막 사용 시각 = 생성 시각).' },
    ],
    fix: ['비밀값을 새 토큰으로 다시 저장(재인증 필요) → 비밀값 수정 시각이 토큰 생성 시각보다 늦은 것을 확인 → Vercel API 200 확인(값은 출력하지 않음).'],
    prevent: ['토큰을 바꿀 때 순서: ① 새 토큰 만들기 ② 비밀값 저장 ③ 「비밀값 수정 시각 > 토큰 생성 시각」 확인 ④ 옛 토큰 삭제.', '스크립트는 API 실패를 따로 종료 코드로 구분 → 워크플로 실패 메일로 바로 안다.'],
    play: {
      intro: '어제 토큰을 무기한짜리로 바꿨다. 오늘 새벽 감시가 403 으로 실패했다. 수동 실행 3번은 다 성공했었다.',
      clues: [
        { label: '워크플로 로그', code: 'HTTP 403 Forbidden\n::error::Vercel API 실패 (토큰 만료·폐기?)' },
        { label: 'GitHub 비밀값', code: 'VERCEL_TOKEN   Last updated  11-02 16:54' },
        { label: 'Vercel 토큰 목록', code: '무기한 토큰     created 11-02 17:01   last used: 17:01\n(1년 토큰)      — 삭제됨 —' },
      ],
      question: '무엇이 문제일까요?',
      options: [
        { t: '새 토큰의 권한 범위가 좁다', ok: false, why: '새 토큰은 한 번도 쓰이지 않았다(마지막 사용 = 생성 시각). 범위를 따질 단계가 아니다.' },
        { t: '비밀값이 새 토큰보다 먼저 저장됐다 — 안에는 지운 옛 토큰이 있다', ok: true, why: '16:54 < 17:01. 비밀값 수정 시각이 토큰 생성보다 앞서면, 그 비밀값은 새 토큰일 수 없다.' },
        { t: 'Vercel 장애', ok: false, why: '403 은 「누구인지는 알지만 허락 안 함」 또는 무효 토큰. 서버 장애면 5xx 가 먼저다.' },
      ],
    },
    terminal: [],
    photos: [{ at: 'state', src: 'photos/vercel-token-403-1.jpg', caption: '403 으로 실패한 감시 워크플로 — 「배포 수 세기」 단계 (11월 3일 새벽 예약 실행)' }],
    lessons: ['시각 두 개를 나란히 놓으면 풀리는 문제가 많다'],
  },

    {
    id: 'minipc-reboot-loop-2026-05',
    date: '2026-05-12',
    title: '고친 줄 알았던 미니PC의 하루 1~5번 재부팅: watchdog이 가린 멈춤',
    level: 1, kind: 'incident', status: 'open',
    tags: ['NUC14', 'watchdog', 'C-state', 'pstore', 'Grafana'],
    summary: '4월 조치 뒤에도 멈춤은 사라지지 않았고, watchdog 이 그것을 「재부팅」으로 바꿔 보여 주고 있었다. 쉬는 중에만 일어난다는 점에서 CPU 깊은 절전 복귀 실패를 1순위로 잡았다. 효과는 기록하지 못한 채 중단됐다.',
    what: [
      '5월 9~12일, 하루 1~5회 비정상 재부팅. 재부팅 간격은 약 2분.',
      '5월 이후로는 쓰지 않았다. 9월에 기록을 정리하면서 「재부팅이 반복돼 쓸 수 없다」고 적었다.',
    ],
    impact: ['집 서버(데모 · runner) 운용 중단 → 「항상 켜져 있는 노드」 자리가 비었다.'],
    cause: [
      { t: '2분 간격 = watchdog 120초 + 부팅 시간. 즉 「재부팅」이 원인이 아니라 「멈춤 → watchdog 강제 리셋」의 결과다.' },
      { t: '마지막 로그는 panic · oops · hung_task 없이 평범한 줄에서 끊김. /sys/fs/pstore 도 비어 있음 → 커널이 아무것도 남기지 못한 깊은 멈춤.' },
      { t: '발생 시각 Grafana: 거의 쉬는 중. MCE/EDAC 0건, CPU 52°C → 부하 · 과열 원인 아님.' },
      { t: '가설 순위: ① CPU 깊은 절전(C6~C10)에서 복귀 실패 ② 랜카드 PCIe 클럭 절전 ③ 랜카드 ASPM.' },
      { guess: true, t: '9월에 세운 다른 가설: 「전력을 줄이자」 → 5월 증거는 쉬는 중에 멈춤. 의심 원인이 「절전이 너무 깊다」라면 방향이 반대였다. (5월 기록이 다른 저장소에만 있어서 9월에 못 봤다.)' },
    ],
    fix: [
      'watchdog 30초 → 120초 (원인 로그 확보 시도 — pstore 가 비어서 실패).',
      'GRUB 에 `intel_idle.max_cstate=2` 적용 후 재부팅 대기 → 여기서 기록이 끝났다. 효과는 모른다.',
    ],
    prevent: [
      '배운 것 1: watchdog 은 증상을 바꾼다 — 「재부팅 반복」을 보면 먼저 「멈춘 뒤 리셋인가」를 묻는다.',
      '배운 것 2: 진단 기록이 저장소 하나에만 있으면, 그 저장소를 닫을 때 잃는다. 기록은 한 곳(위키)으로.',
      '→ 12월에 새 OS 로 다시 판별 (다음 기록).',
    ],
    play: {
      intro: 'BIOS 도 올렸고 watchdog 도 달았다. 그런데 하루에 몇 번씩 재부팅된다. 부하 때문일까요?',
      clues: [
        { label: '재부팅 간격', code: '직전 부팅 끝 → 다음 부팅 시작: 약 2분\n하루 1~5회 (5/9~5/12)' },
        { label: '발생 시각의 부하', code: 'Grafana: 발생 시각 전후 거의 idle\nMCE/EDAC 0건 · CPU 52°C · NVMe 41°C' },
        { label: '마지막 로그 · pstore', code: '... UFW BLOCK IN=enp1s0 ...\n— 끊김 —\n$ ls /sys/fs/pstore/\n(비어 있음)' },
        { label: 'watchdog 설정', code: 'RuntimeWatchdogSec=120' },
      ],
      question: '가장 유력한 원인은? (미확정 — 당시 판단 기준)',
      options: [
        { t: '부하가 몰려서 과열', ok: false, why: '발생 시각은 거의 쉬는 중이었고 온도도 정상이었다.' },
        { t: '쉬는 중 깊은 절전에서 못 깨어나 멈춤 → watchdog 이 2분 뒤 리셋', ok: true, why: '2분 = 120초 watchdog + 부팅. 쉬는 중에만, 아무 로그 없이. 그래서 절전 깊이를 얕게 막는 처방(max_cstate)을 골랐다. 단 효과는 확인하지 못했다.' },
        { t: '전력이 부족하니 전력 제한을 건다', ok: false, why: '실제로 9월에 이 방향을 생각했지만, 쉬는 중 멈춤이라면 정반대 처방이다.' },
      ],
    },
    terminal: [
      { cmd: 'journalctl --list-boots | tail -5', out: '(5월 당시 출력은 회수하지 못함 — 12월에 디스크를 포맷하며 사라졌다)' },
      { cmd: 'cat /proc/cmdline', out: '(이 옵션으로 부팅됐는지 확인한 기록은 없다)' },
    ],
    photos: [],
    lessons: ['증상(재부팅)과 원인(멈춤)을 구분', '기록은 한 곳에'],
  },
  {
    id: 'vercel-deploy-quota-2026-11',
    date: '2026-11-02',
    title: "Vercel 배포 한도 초과: 하루 116건 배포와 팀 단위 24시간 한도",
    level: 1, kind: 'incident', status: 'solved',
    tags: ["Vercel","배포 한도","GitHub Actions","감시","규칙"],
    summary: "작은 수정마다 커밋하고 푸시한 결과, 팀 전체의 「최근 24시간 100회」 배포 한도를 넘어 한 앱의 새 문제 세트가 하루 가까이 반영되지 않았다. 한도는 앱마다가 아니라 팀 전체로 셌고, 자정이 아니라 최근 24시간으로 굴러갔다. 묶어서 한 번만 푸시하는 규칙과, 2시간마다 배포 수를 세 80건 이상이면 알리는 감시를 같이 뒀다.",
    what: ['최근 24시간 배포 116건: linux-daily 97 · jp-vocab-app 14 · cert-daily 3 · 기타 2.'],
    impact: ['cert-daily 의 새 문제 20개가 GitHub 에는 올라갔지만 라이브에 반영되지 않음.', '한도는 자정 초기화가 아니라 「굴러가는 24시간」이라, 언제 풀리는지 계산해야 했다.'],
    cause: [
      { guess: true, t: '처음 생각: 한도는 앱(프로젝트)마다 따로다 → 아니다. 공식 Limits 표의 범위가 owner(팀 전체).' },
      { t: '실제 원인: 파일 하나 · 폴더 하나 고칠 때마다 커밋 → 커밋마다 프로덕션 배포. 웹 업로드는 폴더마다 커밋이 하나씩 생겼다.' },
    ],
    fix: [
      '규칙: 「푸시하라고 할 때만 · 커밋 하나 · push 한 번」. 로컬에서 확인하고 묶어서 올린다.',
      '감시: GitHub Actions 가 2시간마다 최근 24시간 배포 수를 세서, 80건 이상이면 봇 이슈 + @멘션 → 메일.',
    ],
    prevent: [
      '알려진 차이: 목록 수와 Vercel 실제 집계가 다를 수 있다(121건인데 배포된 적 있음) → 감시는 「일찍 울리는 경고」로만 쓴다.',
    ],
    play: {
      intro: '방금 올린 커밋이 라이브에 안 뜬다. 빌드 에러는 없다. Vercel 대시보드엔 배포가 쌓여 있다.',
      clues: [
        { label: '최근 24시간 배포', code: 'linux-daily      97\njp-vocab-app     14\ncert-daily        3\njp-vocab-assets   2\n합계            116' },
        { label: '공식 한도 표', code: 'api-deployments-free-per-day   100 / 86400s   scope: owner' },
      ],
      question: '어떻게 해야 다시 같은 일이 안 생길까요?',
      options: [
        { t: '앱마다 별도 프로젝트로 나누면 한도도 나뉜다', ok: false, why: '범위가 owner(팀)라서 프로젝트를 나눠도 같은 통에서 센다.' },
        { t: '자정에 초기화되니 내일 몰아서 올린다', ok: false, why: '굴러가는 24시간이다. 첫 칸이 비는 시각을 계산해야 한다.' },
        { t: '배포를 묶는 규칙 + 한도에 다가가면 알려 주는 감시', ok: true, why: '원인은 사람의 커밋 습관이다. 규칙으로 줄이고, 감시로 일찍 안다.' },
      ],
    },
    terminal: [],
    photos: [{ at: 'state', src: 'photos/vercel-deploy-quota-1.jpg', caption: '11월 2일 linux-daily 커밋 목록 — ✕ 0/1 은 Vercel 의 「Deployment rate limited — retry in 24 hours」' }, { at: 'state', src: 'photos/vercel-deploy-limit.jpg', caption: "Vercel 공식 한도 문서 · 하루 배포 수(Deployments Created per Day) — 무료(Hobby) 100 · Pro 6000 (2026년 12월 17일 화면. 11월 2일 당시 화면은 아니다)" }],
    lessons: ['한도의 「범위」와 「창」을 먼저 확인', '사람 습관이 원인이면 규칙 + 감시'],
  },
  {
    id: 'minipc-revival-2026-12',
    date: '2026-12-10',
    title: '포기했던 미니PC 다시 살리기: USB KVM으로 BIOS 올리고 Rocky Linux 새로 깔기',
    level: 1, kind: 'build', status: 'watching',
    log: [
      { date: '2026-12-10', title: '시작', text: 'BIOS 를 0032 로 올리고 Rocky Linux 10.3 을 새로 깔았다. 그날 밤부터 아무것도 하지 않고 켜 두는 24시간 시험을 시작했다.', changes: [{ k: '통과 조건', to: '1개월 동안 watchdog 재부팅이 없을 것' }] },
      { date: '2026-12-11', title: '시험 통과, 조건을 고침', text: '24시간 동안 재부팅은 한 번도 없었다. 30분 동안 부하를 걸었을 때도 꺼지지 않았고, 가장 높은 온도는 72~74°C 였다. 그런데 새로 깐 OS 에는 watchdog 을 넣지 않았기 때문에, 처음 정한 조건을 그대로 쓸 수 없었다.', changes: [{ k: '통과 조건', from: '1개월 동안 watchdog 재부팅 없음', to: '2주 동안 재부팅 0회(12월 24일 판정) + 그래픽 펌웨어를 깐 뒤 3~4일' }] },
      { date: '2026-12-13', title: '관찰 기간을 나눠 다시 잡음', text: '1차 판정을 닷새 앞당기고, 그만큼 펌웨어를 깐 뒤 지켜보는 기간을 늘렸다. 관찰이 끝나는 날은 12월 28일 무렵으로 전과 같다.', changes: [{ k: '1차 판정', from: '12월 24일', to: '12월 19일(토)' }, { k: '펌웨어 뒤 관찰', from: '3~4일', to: '약 1주(12월 28일까지)' }] },
      { date: '2026-12-19', title: '1차 판정 통과 · 그래픽 펌웨어 설치', text: '12월 10일 부팅 그대로 8일 12시간 동안 재부팅이 없었다. 그래픽 펌웨어를 깔고 계획된 재부팅을 한 번 했다. 깔기 전에는 그래픽 쪽이 절전 상태에 한 번도 들어가지 않았는데(GFX rc6 0%), 깐 뒤에는 99.9% 였다. 패키지 소비 전력도 3.13W → 1.84W 로 내려갔다.', changes: [{ k: '1차 판정', from: '12월 19일 예정', to: '통과(재부팅 0회)' }, { k: 'GFX rc6', from: '0%', to: '99.9%' }, { k: '패키지 전력', from: '3.13W', to: '1.84W' }] },
    ],
    tags: ['NanoKVM-USB', 'BIOS', 'Rocky Linux 10.3', 'LVM', '구조 모드'],
    summary: '5월 이후 꺼 둔 미니PC를 USB KVM 으로 맥북에 연결해 BIOS 를 올리고 Rocky Linux 를 새로 깔았다. 예전 로그를 먼저 건지려던 계획은 실패했다. 24시간 방치와 30분 부하 시험은 통과했고, 12월 19일 1차 판정도 통과했다. 그래픽 펌웨어를 깐 뒤 12월 28일까지 다시 지켜보는 중이다.',
    what: [
      'USB KVM(NanoKVM-USB)으로 미니PC 화면 · 키보드를 맥북 Chrome 에 연결.',
      '기존 Ubuntu 는 재부팅 반복 없이 로그인 화면까지 올라왔다.',
      'BIOS 0028 → 0032 업데이트(업데이트 중 꺼짐 0회) → Rocky Linux 10.3 Minimal 새로 설치 → 20:45 첫 로그인.',
      '새 OS 에는 watchdog 설정을 일부러 넣지 않았다(판별을 흐리지 않게).',
    ],
    impact: ['약 1시간 반 작업(펌웨어 · 구조 모드 · 설치) 동안 예상 밖 꺼짐 · 재부팅 0회. 단 관찰 1회일 뿐 증명은 아니다.'],
    cause: [
      { t: '목표: 「새 OS 로 쉬게 두면 멈추는가」로 하드웨어 · 펌웨어 vs 예전 OS 설정을 가른다.' },
      { guess: true, t: '0단계 실패: 포맷 전에 예전 재부팅 기록과 메모를 건지려 했다. 예전 Ubuntu 비밀번호가 비밀번호 관리자에 없었다.' },
      { guess: true, t: '설치 USB 의 구조 모드로 디스크를 읽기 전용으로 열었지만(LVM 이 아니라 ext4 파티션이었다), 찾던 메모 폴더가 디스크 어디에도 없었다 → 회수 없이 포맷. 5월 이후 재부팅 이력은 영영 확인 불가.' },
    ],
    fix: [
      '맥북에서 F 키는 fn + F2 / F7 / F10 으로 눌러야 KVM 으로 넘어간다(그냥 F2 = 맥 밝기).',
      'KVM 웹 화면에 붙여넣으면 글자가 전부 대문자로 들어갔다 → 짧은 명령은 직접 입력.',
      'USB 하나에 FAT32 파티션(Rocky 설치 파일 + BIOS .CAP) + exFAT 데이터 파티션.',
      'Minimal 설치에는 dmidecode 가 없어서 BIOS 버전은 /sys/class/dmi/id/bios_version 으로 확인.',
    ],
    prevent: [
      '판정표: 설치 · 업데이트 중 꺼짐 → 전원 · 하드웨어 쪽 / 쉬는 중 화면이 얼어 멈춤 → 절전 쪽 / 24시간 멀쩡 → 예전 OS 설정 가능성(미확정).',
      '다음 단계 조건: 12월 19일까지 재부팅 0회 → 그래픽 펌웨어를 깐 뒤 12월 28일까지 재부팅 0회. 재발하면 x86 미니PC 교체. (처음 조건 「1개월 동안 watchdog 재부팅 없음」은 12월 11일 · 13일에 바뀜 → 바뀐 과정)',
      '배운 것: 비밀번호를 비밀번호 관리자에 넣지 않은 서버는, 고장 난 날 열 수 없다. 새 OS 계정은 설치 당일 저장.',
    ],
    play: {
      intro: '일곱 달 꺼 둔 서버를 켠다. 포맷하기 전에 할 일이 있다. 무엇을 먼저 할까요?',
      clues: [
        { label: '켜 본 결과', code: 'Ubuntu 24.04 LTS nuc tty1\n\nnuc login: _' },
        { label: '비밀번호 관리자 검색', code: '"nuc" · "ubuntu" · "ssh" · "미니"  → 0건' },
        { label: '구조 모드', code: '# mount -o ro /dev/nvme0n1p2 /mnt/old\n# find /mnt/old -maxdepth 4 -name .claude\n(결과 없음)' },
      ],
      question: '여기서 어떻게 하시겠습니까?',
      options: [
        { t: '찾을 때까지 디스크를 더 뒤진다', ok: false, why: '끝이 열린 작업이다. 판별의 핵심은 「새 OS 로 쉬게 두면 멈추는가」 쪽에 있다.' },
        { t: '기록을 포기한 사실을 적고, 포맷 → 새 OS 로 방치 시험', ok: true, why: '실제 선택. 잃은 것(5월 이후 이력)을 기록에 남기고 다음 판별로 간다.' },
        { t: '읽기 전용이 아니라 읽기·쓰기로 마운트해서 비밀번호를 바꾼다', ok: false, why: '가능한 방법이지만, 찾던 메모가 디스크에 없다는 게 이미 확인됐다. 바꿔서 얻을 게 journal 정도였다 — 이것까지 했으면 더 건졌을 수도 있다(남은 아쉬움).' },
      ],
    },
    terminal: [
      { cmd: 'cat /sys/class/dmi/id/bios_version', out: 'MNTWLCPX.0032.2026.1013.2056' },
      { cmd: 'uname -r', out: '6.12.0-264.16.1.el10_3.x86_64' },
      { note: '크기는 기록 그대로 · 모양은 다시 적음', cmd: 'lsblk', out: 'nvme0n1         1.8T\n├─nvme0n1p1      ...  /boot/efi\n├─nvme0n1p2      ...  /boot\n└─nvme0n1p3\n  ├─rlm-root     70G  /\n  ├─rlm-swap    7.7G  [SWAP]\n  └─rlm-home    1.7T  /home' },
      { note: '12월 11일 22:25 · 기록 그대로 · 모양은 다시 적음', cmd: 'uptime', out: 'up 1 day, 1:41,  load average: 0.00' },
    ],
    photos: [{ at: "state", src: "photos/minipc-revival-1.jpg", caption: "NanoKVM-USB 연결 — 미니PC HDMI → KVM → 맥북 USB-C, 맥북 창에 미니PC BIOS 가 떴다" }, { at: "fix", src: "photos/minipc-revival-2.jpg", caption: "BIOS 0032 업데이트 — F7 Flash Update 화면 (0028 에서 올리기 직전)" }, { at: "end", src: "photos/minipc-revival-3.jpg", caption: "Rocky Linux 10.3 — KVM 창에 뜬 로그인 화면" }],
    lessons: ['포맷 전 회수는 「비밀번호가 있을 때」만 계획이다', '판별용 OS 에는 판별을 흐리는 설정을 넣지 않는다'],
  },

  {
    id: 'neon-region-migration-2026-11',
    date: '2026-11-09',
    title: "DB를 싱가포르로 옮겨도 느렸던 이유: 리전 이전 검증과 첫 화면 뒤의 재다운로드",
    level: 2, kind: 'migration', status: 'solved',
    tags: ["PostgreSQL 18","pg_dump · pg_restore","리전 이전","데이터 검증","Vercel regions"],
    summary: "한국에서 쓰는 앱인데 DB 가 미국에 있어 첫 화면이 2~3초씩 걸렸다. 앱 3개의 DB 를 싱가포르로 옮기면서 행 수 · 시퀀스 · 테이블별 해시를 옛 DB 와 비교했고, 그 DB 를 바라보던 백업 주소도 같이 옮겼다. 한 앱은 옮긴 뒤에도 느렸다. 코드를 읽고 짐작한 원인은 틀렸고, 브라우저에서 재 보니 첫 화면 뒤에 도는 재다운로드가 섞여 있었다.",
    what: ['cert-daily · linux-daily · jp-vocab-app 의 Neon DB(미국) → 싱가포르 새 DB, 앱 서버 함수도 싱가포르(sin1)로.'],
    impact: ['cert-daily 첫 화면: 따뜻할 때 약 450~480ms, 식었을 때 2.4~2.9초 → 약 290ms.', 'linux-daily 는 여전히 4.5~6.6초. 처음엔 「API 17번 차례 호출」 탓으로 봤지만 틀렸다 — 실측하니 4단계 호출 + 첫 화면 뒤 3초 늦게 도는 백그라운드 재다운로드가 섞인 숫자였다(별도 수정).'],
    cause: [
      { t: '복사: WSL Ubuntu 에서 PostgreSQL 18 클라이언트(pgdg 저장소)로 pg_dump → pg_restore. 예전 DB 하나가 PG 17 이라 클라이언트 버전을 맞춰야 했다.' },
      { t: '검증: 테이블별 행 수 + 시퀀스 값 + 테이블별 「행 해시의 md5」. 3개 앱 모든 테이블 일치.' },
      { t: '전환: Vercel Storage 에서 옛 연결 해제 → 새 DB 연결. 환경변수 이름이 같아서 앱 코드 변경 0.' },
      { t: '같이 바꾼 것: 사흘 전에 만든 S3 백업이 옛 DB 주소를 보고 있었다 → 옛 DB 를 지우기 전에 백업 주소 비밀값도 새 DB 로 바꿨다.' },
    ],
    fix: ['한 번 복사(동기화 아님)라 전환 뒤 옛 DB 에 쓰기가 없는지 해시로 확인.', '옛 DB 는 연결만 끊고 백업으로 남겼다가 나중에 삭제.'],
    prevent: ['교훈: DB 를 옮기면 「그 DB 를 바라보는 모든 것」(백업 · 감시 · 수집기)을 같은 단계에서 바꾼다.', '⚠️ 이 교훈은 머릿속에만 있었다. 2주 뒤 다른 이전에서 빠진다 → 다음 기록.'],
    terminal: [
      { cmd: "# 옛 DB 와 새 DB 에서 테이블마다 같은 쿼리 → 결과 비교", out: '(값은 생략 — 3개 앱 모든 테이블의 행 수 · 시퀀스 · 해시 일치)', note: '쿼리 모양은 설명용' },
      { note: '헤더 값은 기록 그대로 · 명령 모양은 다시 적음', cmd: 'curl -sI https://<app>/ | grep -i x-vercel-id', out: 'x-vercel-id: icn1::sin1::…' },
    ],
    photos: [],
    lessons: ['옮긴 뒤 「같은가」를 숫자로 증명', '바라보는 쪽(백업 · 감시)도 같이 옮긴다'],
  },
  {
  "id": "backup-old-db-2026-12",
  "date": "2026-12-10",
  "title": "2주 동안 「성공」한 백업: 옛 DB를 복사하던 백업과 대상 DB 대조 검사",
  "level": 2,
  "kind": "incident",
  "status": "solved",
  "tags": [
    "AWS S3",
    "IAM OIDC",
    "GitHub Actions",
    "pg_dump",
    "복구 리허설",
    "조용한 실패"
  ],
  "summary": "공부 앱 DB 5개는 플랫폼 밖 사본이 없어서, 매일 밤 S3 로 덤프를 올리고 매월 복원해 행 수를 맞춰 보는 체계를 만들었다. 한 달 뒤 예약 백업에서 한 앱만 실패했다. 따라가 보니 그 앱은 2주 전에 새 DB로 옮겼고, 백업은 그동안 옛 DB를 「성공」으로 복사하고 있었다. 복원 리허설은 덤프가 살아나는지만 봤지, 맞는 DB의 덤프인지는 보지 않았다. 백업 직전에 앱이 붙어 있는 DB와 백업 대상을 맞춰 보는 검사를 넣었다.",
  "what": [
    "12/10 예약 백업(03:40 예정 · 실제 실행 16:53)에서 linux-daily 만 실패, 나머지 4개 앱은 성공.",
    "`password authentication failed for user 'neondb_owner'`"
  ],
  "impact": [
    "11/24 ~ 12/9 사이 이 앱의 S3 백업은 실제로 쓰는 DB 가 아니라 옛 DB 의 사본이었을 것(추정 · 열어 보지 않음).",
    "그 기간에 사고가 났다면 2주치 학습 기록을 되살릴 수 없었다."
  ],
  "cause": [
    {
      "guess": true,
      "t": "처음 생각: 비밀번호가 바뀌었나? → 어제(12/9)까지 성공했다. 무엇이 어제와 오늘 사이에 바뀌었나."
    },
    {
      "t": "백업 주소 목록(비밀값)의 마지막 수정: 11/9. 앱의 DB 이전: 11/24. 옛 DB 삭제: 12/9 14시."
    },
    {
      "t": "즉 백업은 11/24 부터 옛 DB 를 보고 있었고, 옛 DB 가 살아 있는 동안은 접속이 되니 「성공」이었다. 지우는 순간 실패로 바뀌었다."
    },
    {
      "t": "11/9 리전 이전 때는 백업 주소도 같은 날 바꿨다. 11/24 이 앱 하나를 다시 옮길 때 그 단계가 빠졌다 — 교훈이 장치가 아니라 기억에만 있었다."
    }
  ],
  "fix": [
    "DB 서비스 API 에서 현재 직접 연결 주소를 받아 비밀값을 다시 채움(값은 출력하지 않음) → 수동 백업 5개 모두 성공, 실패 이슈 자동으로 닫힘."
  ],
  "prevent": [
    "「연결 대조」 추가: 백업 직전에 배포 플랫폼(Vercel) API 로 「각 앱이 지금 연결된 DB 의 ID」를 읽고, 백업 주소 줄에 붙인 ID 와 맞춘다.",
    "다르면 실패 · 배포 플랫폼에 DB 가 붙은 앱이 백업 목록에 없어도 실패 · API 를 못 읽어도 실패.",
    "일부러 틀린 값을 넣어 시험: 옛 ID 를 넣은 앱 → ❌ 「DB 가 바뀌었다」, 뺀 앱 → ❌ 「줄이 없다」. 둘 다 잡음.",
    "그 시험에서 진짜 빈틈을 하나 더 찾았다: 열흘 전에 만든 현황판 앱의 DB 가 백업 목록에 한 번도 없었다 → 6번째로 추가.",
    "한계(적어 둠): 줄의 ID 만 고치고 주소를 안 고치면 못 잡는다 → ID 와 주소는 같은 API 응답에서 함께 받는다."
  ],
  "play": {
    "intro": "예약 백업 실패 메일이 왔다. 앱 5개 중 하나만 실패. 어제까지는 다 성공했다.",
    "clues": [
      {
        "label": "실패 메시지",
        "code": "pg_dump: error: connection to server at \"<옛 DB 호스트>\" failed:\nERROR: password authentication failed for user 'neondb_owner'"
      },
      {
        "label": "그 앱의 지금 DB 주소",
        "code": "앱이 연결된 DB:   <새 DB 호스트> (11/24 이전한 새 DB)\n백업이 부른 DB:   <옛 DB 호스트>"
      },
      {
        "label": "바뀐 것 연대표",
        "code": "11/09  백업 주소 비밀값 마지막 수정\n11/24  앱 DB 를 새 DB 로 이전\n12/09  옛 DB 삭제 (14시)\n12/10  백업 실패 (16:53 실행)"
      }
    ],
    "question": "진짜 문제는 무엇이고, 어떻게 막을까요?",
    "options": [
      {
        "t": "비밀번호가 만료됐다 → 비밀번호를 다시 넣는다",
        "ok": false,
        "why": "오늘 실패는 고쳐지지만, 2주 동안 옛 DB 를 백업한 문제는 그대로 남는다."
      },
      {
        "t": "DB 서비스 장애다 → 내일 다시 본다",
        "ok": false,
        "why": "다른 4개 앱은 같은 서비스에서 성공했다."
      },
      {
        "t": "백업이 옛 DB 를 보고 있었다 → 주소를 고치고, 「앱이 실제로 쓰는 DB」와 매일 대조한다",
        "ok": true,
        "why": "덤프는 「접속되면 성공」이다. 옛 DB 여도 ✅ 가 뜬다. 성공의 의미를 「올바른 대상」까지 넓혀야 조용한 실패가 드러난다."
      }
    ]
  },
  "terminal": [
    {
      "cmd": "# 백업 결과 (연결 대조 시험 — 일부러 틀린 값)",
      "out": "| linux-daily | ❌ | DB 가 바뀌었다 — 앱은 `<새 DB ID>`, 백업 주소는 `<옛 DB ID>` → 비밀값 갱신 필요 |\n| hub         | ❌ | Vercel 에 Neon DB 가 연결돼 있는데 목록에 줄이 없다 — 백업 안 됨 |\n연결 대조: Vercel Storage 기준 앱 6개 확인"
    },
    {
      "cmd": "# 고친 뒤",
      "out": "| cert-daily   | ✅ | 1.5M · 테이블 9 · 행 6685 |\n| linux-daily  | ✅ | 2.9M · 테이블 19 · 행 4941 |\n| jp-vocab-app | ✅ | 1.5M · 테이블 26 · 행 15741 |\n| iching-app   | ✅ | 8.0K · 테이블 2 · 행 7 |\n| elec-prep    | ✅ | 32K · 테이블 15 · 행 53 |\n| hub          | ✅ | 296K · 테이블 2 · 행 11 |"
    }
  ],
  "photos": [
    {
      "at": "end",
      "src": "photos/app-db-s3-backup-1.jpg",
      "caption": "첫 복구 리허설 결과 — 5개 앱 행 수 일치"
    },
    {
      "at": "state",
      "src": "photos/backup-old-db-1.jpg",
      "caption": "백업 실패 알림 — 봇이 연 이슈"
    },
    {
      "at": "end",
      "src": "photos/backup-old-db-2.jpg",
      "caption": "고친 뒤 6개 앱 백업 결과 표"
    }
  ],
  "lessons": [
    "백업은 복원해 봐야 백업",
    "「성공」이 무엇을 보고 성공인지 확인",
    "교훈을 기억이 아니라 장치로",
    "시험은 일부러 틀려서"
  ]
},
  {
    id: "disk-full-auto-archive-2026-06",
    date: "2026-06-01",
    title: "디스크가 차서 죽은 처리 작업: 오래된 중간 결과물만 NAS로 옮기는 정리 스크립트",
    level: 2,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["ENOSPC","rsync","systemd timer","NAS","dry-run"],
    summary: "회사 처리 서버에서 오래 돌던 작업이 중간 단계에서 갑자기 죽었다. 원인은 알고리즘이 아니라 디스크였다. 오래 손대지 않은 중간 결과물만 NAS 로 옮기는 정리 스크립트를 만들고, 처음에는 「보고만 하는」 모드로 켰다.",
    photos: [],
  },
  {
    id: "shared-disk-db-crash-2026-06",
    date: "2026-06-15",
    title: "공용 디스크가 찬 날: 멈춘 PostgreSQL과 빈 파일만 남긴 자동 백업",
    level: 4,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["PostgreSQL","WAL","pg_dump","CIFS","rsync"],
    summary: "여러 사람이 같이 쓰는 서버의 /home 이 가득 차자, 그 위에 있던 PostgreSQL 이 WAL 을 못 써서 멈췄고 대시보드가 통째로 먹통이 됐다. 다시 만들 수 있는 중간 결과물을 지워 살렸는데, 매일 돌던 자동 백업이 디스크가 찬 동안 빈 파일만 남기고 있었다는 게 드러났다.",
    photos: [],
  },
  {
    id: "nas-slow-source-2026-06",
    date: "2026-06-23",
    title: "느린 NAS 진단기: 의심한 디스크와 랜카드 대신 측정 쪽에 있던 원인",
    level: 1,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["NAS","Uptime Kuma","robocopy","dd","RTL8125"],
    summary: "회사에서 「가끔 불안정하다」는 말을 듣던 NAS를 진단했다. 디스크 고장과 랜카드 고장을 의심했지만 둘 다 측정으로 기각됐다. 느림의 원인은 측정에 쓴 쪽(무선 노트북, 느린 망에 있던 서버)이었다. 다만 이 NAS는 여러 작업을 한꺼번에 처리하면 갑자기 꺼지는 기기였다. 내 시험은 파일 하나를 계속 보내는 방식이라 그 증상은 시험하지 못했다. NAS는 그 뒤 없어져 원인은 확인하지 못한 채 끝났다.",
    photos: [],
  },
  {
    id: "raid5-storage-build-2026-06",
    date: "2026-06-23",
    title: "놀던 10TB 디스크 4장으로 RAID5 만들기: 망 분리 뒤 초당 9MB가 된 저장소 옮기기",
    level: 4,
    kind: "build",
    status: "solved",
    where: "work",
    tags: ["mdadm","RAID5","NFS","ext4","rsync"],
    summary: "위성 데이터를 두던 NAS 가 전산팀의 망 분리 작업 뒤로 우리 망과 나뉘어, 속도가 초당 약 9MB 로 떨어졌다. 저장하고 가져오는 것 자체는 됐지만 분석에 쓰기엔 너무 느렸다. 분석 서버와 같은 망에 있는 워크스테이션의 놀던 10TB 디스크 4장을 RAID5 로 묶어 저장소를 만들고, 데이터를 그리로 옮기기 시작했다. 다 옮겼는지는 기록에 정확히 남아 있지 않다. 백업은 두지 않았다.",
    photos: [],
  },
  {
    id: "monitoring-stack-2026-06",
    date: "2026-06-24",
    title: "하루 만에 모니터링 깔기: 서버마다 다른 사정에 맞춘 Prometheus · Grafana · Alertmanager",
    level: 2,
    kind: "build",
    status: "solved",
    where: "work",
    tags: ["Prometheus","Grafana","Alertmanager","node_exporter","windows_exporter","SNMP"],
    summary: "회사 처리 서버들은 디스크가 가득 차서 멈추고 나서야 알았다. 리눅스 서버 3대, 윈도우 스토리지, NAS에 Prometheus · Grafana · Alertmanager를 하루에 깔아, 디스크가 차기 전에 메일이 오게 했다. 서버마다 사정이 달라 한 가지 방식으로는 깔 수 없었다.",
    photos: [],
  },
  {
    id: "nas-mount-standardize-2026-06",
    date: "2026-06-24",
    title: "서버마다 다른 NAS 경로 통일하기: 코드 검색부터, Ansible로 한 대씩",
    level: 3,
    kind: "build",
    status: "solved",
    where: "work",
    tags: ["Ansible","NFS","fstab","showmount","git archive"],
    summary: "회사 처리 서버 3대에서 같은 NAS가 서로 다른 세 경로에 마운트돼 있었다. 경로를 바꾸기 전에 그 경로를 쓰는 코드를 전부 찾아 영향이 한 곳뿐임을 확인했다. 그다음 Ansible로 한 대씩, 옛 마운트를 살려 둔 채 새 경로를 더하는 방식으로 통일했다.",
    photos: [],
  },
  {
    id: "job-hang-thread-dump-2026-06",
    date: "2026-06-28",
    title: "데드락처럼 보인 멈춤: 스레드 덤프가 가리킨 진짜 원인",
    level: 1,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["Java","thread dump","k3s","egress","ss"],
    summary: "회사 서버로 옮긴 처리 작업이 첫 단계에서 CPU 0% 로 멈췄다. 「코어가 많아서 생긴 데드락」이라고 짐작했지만 틀렸다. kill -3 으로 뜬 스레드 덤프가 진짜 원인(인터넷이 막힌 서버에서 데이터 타일을 받다 멈춤)을 가리켰다.",
    terminal: [
      {cmd: "kill -3 <pid>", note: "기록 그대로 · 일부 줄과 클래스 이름은 줄임", out: "\"...TileScheduler...\" BLOCKED, waiting to lock <DEM 타일 파일>\n\"...downloadTiles...\"  ← 이 락을 쥔 채 다운로드에서 멈춤\n\"main\" WAITING (parking) on Semaphore"},
    ],
    photos: [],
  },
  {
    id: "queue-backlog-10m-2026-07",
    date: "2026-07-15",
    title: "이벤트 큐에 쌓인 1,073만 건: 모든 감시가 초록일 때 돌던 재발행 고리",
    level: 2,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["PostgreSQL","pgmq","Prometheus","postgres_exporter","상태 기계"],
    summary: "회사 처리 파이프라인을 끝에서 끝까지 확인하다가, 이벤트 큐에 1,073만 건이 쌓여 있는 걸 발견했다. 서버 감시는 모두 초록이었다. 닫히지 않은 작업 단계를 폴러가 30초마다 다시 발행하는 고리였고, 내가 전날 돌린 SQL 이 그 고리에 연료를 보탰다.",
    terminal: [
      {cmd: "SELECT pgmq.purge_queue('<queue>');", note: "기록 그대로 · 모양은 다시 적음", out: "10764867"},
    ],
    photos: [],
  },
  {
    id: "alert-mail-storm-2026-07",
    date: "2026-07-27",
    title: "하루 72통의 알림 메일 줄이기: 반송 · 중복 감시 · 재발송이 곱해진 구조",
    level: 2,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["Prometheus","Alertmanager","amtool","node_exporter","NFS"],
    summary: "회사 서버 알림 메일이 하루 약 72통 왔고, 그 절반은 반송 메일이었다. 실제로 울린 알림은 6건이었다. 반송 · 같은 디스크를 여러 대가 각자 보고 · 4시간마다 재발송이 곱해진 것이었고, 경로를 하나씩 끊어 하루 8통, 이후 0통이 됐다.",
    terminal: [
      {cmd: "amtool check-config alertmanager.yml", out: ""},
      {cmd: "amtool config routes test --config.file=alertmanager.yml node=<원격으로 보는 노드> mountpoint=/srv/raid alertname=FilesystemFillingUp", note: "기록 그대로 · 모양은 다시 적음", out: "null"},
      {cmd: "amtool config routes test --config.file=alertmanager.yml node=<디스크 주인 노드> mountpoint=/srv/raid alertname=FilesystemFillingUp", note: "기록 그대로 · 모양은 다시 적음", out: "email"},
      {cmd: "kill -HUP $(pidof alertmanager)", out: ""},
    ],
    photos: [],
  },
  {
    id: "nfs-hard-to-soft-2026-08",
    date: "2026-08-24",
    title: "스토리지 서버 하나에 API 전체가 멈추던 문제: NFS hard 마운트를 soft로 바꾼 근거",
    level: 4,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["NFS","mount","Docker volume","D state","Linux"],
    summary: "회사에서 NFS 서버 한 대가 재부팅을 반복하자, 그 NFS를 쓰던 API 서버의 프로세스까지 같이 묶여 멈췄다. 호스트 마운트는 바로 soft로 고쳤지만, 같은 NFS를 붙인 도커 볼륨은 한 달 가까이 hard로 남아 있었다. 그것까지 soft로 바꾸고, soft의 대가를 받아들인 근거를 정리했다.",
    terminal: [
      {note: "기록 그대로 · 모양은 다시 적음", cmd: "ps -eo stat,pid,cmd | awk '$1 ~ /^D/'", out: "(D 상태 프로세스를 찾는 명령 · 그날 출력은 남기지 않았다)"},
      {note: "기록 그대로 · 모양은 다시 적음", cmd: "docker compose stop <service> && docker compose rm -f <service>\ndocker volume rm <project>_nfs-staging\ndocker compose up -d <service>", out: ""},
      {cmd: "mount | grep nfs", out: "(커널 마운트 옵션에 soft 가 보이는지 확인)"},
    ],
    photos: [],
  },
  {
    id: "registry-gc-multiarch-2026-11",
    date: "2026-11-02",
    title: "「복구 완료」 뒤에 숨은 레지스트리 손상: 멀티아치 이미지와 얕은 검사",
    level: 2,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["Docker Registry","distribution","garbage-collect","OCI index","multi-arch"],
    summary: "회사 Docker 레지스트리의 정리 작업(GC)이 멀티아치 이미지를 부쉈다. 9월에 복구를 끝냈다고 봤지만, 검사가 얕아서 손상의 절반을 놓쳤고 한 달 넘게 pull 이 안 되는 태그가 숨어 있었다. 11월에 깊은 검사로 다시 찾아 고치고, 버그가 고쳐진 3.1.2로 올렸다.",
    photos: [],
  },
  {
    id: "raid-disk-alert-cooling-2026-11",
    date: "2026-11-09",
    title: "인터넷 없는 서버의 RAID 고장 알림: 켜자마자 먼저 온 과열 경보",
    level: 2,
    kind: "build",
    status: "watching",
    where: "work",
    tags: ["mdadm","smartmontools","ntfy","Prometheus · Grafana","node_exporter textfile"],
    summary: "회사 스토리지 서버의 RAID5는 디스크가 고장 나도 알림이 어디에도 가지 않는 상태였다. 인터넷이 없는 서버라서 다른 서버가 로그를 읽어 가 핸드폰으로 보내게 했다. 감시를 켜자마자 디스크 두 개가 과열 경보를 냈고, 원인 판정을 한 번 틀렸다.",
    terminal: [
      {cmd: "mdadm --monitor --scan --oneshot --test", out: "", note: "명령만 기록 그대로 · 출력은 남기지 않았다"},
      {cmd: "curl -s localhost:9100/metrics | grep -E \"node_nvme_temp|textfile_scrape_error\"", out: "", note: "확인용 명령 · 온도 줄이 있고 에러 값이 0 이어야 한다"},
    ],
    photos: [{"at":"state","src":"photos/raid-disk-alert-1.jpg","caption":"11월 9일 시험 알림 — 핸드폰까지 끝까지 도착했다"}, {"at":"state","src":"photos/raid-disk-alert-2.jpg","caption":"11월 10일 14:12, 읽기 부하 시험 중 핸드폰에 온 과열 알림 — 경보선 55℃에 닿았다"}, { at: "end", src: "photos/raid-disk-alert-3.jpg", caption: "11월 10일 오후 2시쯤의 디스크 온도 대시보드 — 왼쪽 두 개는 55℃ · 53℃, 오른쪽 두 개는 37℃ · 39℃" }, { at: "state", src: "photos/raid-disk-alert-4.jpg", caption: "11월 10일, 케이스를 연 모습 — 디스크가 왼쪽과 오른쪽 케이지에 두 개씩 있다" }, { at: "fix", src: "photos/raid-disk-alert-5.jpg", caption: "BIOS 저장 확인 화면 — 케이스 팬 5개가 모두 Standard Mode → Full Speed" }, { at: "end", src: "photos/raid-disk-alert-6.jpg", caption: "앞쪽 팬 세 개 — 날개 가장자리에 먼지가 쌓여 있다 (11월 10일)" }],
  },
  {
    id: "researcher-vms-hyperv-2026-11",
    date: "2026-11-16",
    title: "연구원용 Hyper-V VM 넘기기: 하루에 세 번 걸린 cifs · 0바이트 파일 · DNS",
    level: 2,
    kind: "build",
    status: "solved",
    where: "work",
    tags: ["Hyper-V","Ubuntu 24.04","cloud-init","SMB · cifs","fstab","dpkg --verify"],
    summary: "회사 서버 2대에 Hyper-V 를 켜고 연구원용 Ubuntu VM 3대를 만들어 NAS 를 붙여 넘겼다. 하루 동안 세 번 걸렸다. 커널에 cifs 모듈이 없었고, 강제 재시작 뒤 한 대의 파일 96개가 0바이트가 됐고, 가상 스위치를 만들자 DNS 설정이 비워졌다.",
    terminal: [
      {cmd: "sudo apt install linux-modules-extra-$(uname -r) linux-generic", out: "", note: "설치한 패키지는 기록 그대로 · 명령 모양은 다시 적음"},
      {cmd: "sudo dpkg --verify", out: "(세 대 모두 실패 0)", note: "결과만 기록 그대로"},
    ],
    photos: [],
  },
  {
    id: "silent-bitflip-hash-verify-2026-11",
    date: "2026-11-17",
    title: "읽을 때마다 달라지는 해시: 오류 기록 0건의 파일 손상과 규격보다 빠른 메모리",
    level: 2,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["sha256sum","rsync -c","DDR5 · ECC 없음","BIOS","Hyper-V","CIFS 마운트 옵션"],
    summary: "복사본을 내용으로 대조하다가 파일 하나가 원본과 다른 것을 찾았다. 원본을 두 번 해시하자 두 값이 서로 달랐다. 오류 기록은 0건이었다. 규격보다 빠르게 돌던 메모리를 규격으로 되돌리자 같은 시험 208회가 모두 같은 값을 냈다(정황상 원인).",
    terminal: [
      {cmd: "f=/var/tmp/_memtest.bin\nsudo dd if=/dev/urandom of=$f bs=1M count=20480 status=none; sync\nfor i in 1 2 3 4 5 6 7 8; do sudo sha256sum $f | cut -c1-12; done | sort | uniq -c", out: "(11-17 문제 서버 위 VM, 4GB × 8: 값이 2~3종류로 갈림 · 규격으로 낮춘 뒤 20GB: 208회 모두 같은 값)", note: "명령은 기록 그대로 · 결과는 말로 다시 적음"},
      {cmd: "cmp -l <같은 파일 1회째> <같은 파일 2회째>", out: "(18바이트 다름 — 전부 같은 비트 하나: 0xDF ↔ 0xFF, 0x20 ↔ 0x00)", note: "결과는 기록 그대로 · 모양은 다시 적음"},
    ],
    photos: [{ at: "state", src: "photos/bitflip-hash-1.jpg", caption: "11월 17일 전산실 — 두 서버가 랙에 바짝 붙어 있어 모니터를 연결하지 못했다" }, { at: "fix", src: "photos/bitflip-hash-2.jpg", caption: "11월 20일 BIOS 저장 화면 — DRAM 6000 → 5600, 전압 1.250V → Auto" }],
  },
  {
    id: "server-room-move-static-ip-2026-11",
    date: "2026-11-18",
    title: "전산실 이전 뒤 인터넷이 안 되는 서버 3대: 링크 · 주소 · 경로 순서로 좁히기",
    level: 1,
    kind: "incident",
    status: "solved",
    where: "work",
    tags: ["NetworkManager","nmcli","DHCP","고정 IP","journalctl"],
    summary: "회사 전산실을 옮긴 뒤 새 전산실에서 장비를 다시 붙이던 날, 랜선을 꽂은 서버 3대가 모두 인터넷이 안 됐다(두 대는 「Network is unreachable」). 한 대는 고정 IP 설정이 묶인 포트가 아닌 다른 포트에 꽂혀 있었고, 두 대는 주소를 자동(DHCP)으로 받는데 새 망에 DHCP 가 없었다. 링크 → 주소 → 길 순서로 아래 층부터 지워 나갔다.",
    terminal: [
      {cmd: "ping 8.8.8.8", out: "connect: Network is unreachable"},
      {note: "기록 그대로 · 모양은 다시 적음", cmd: "sudo nmcli con mod <프로파일> ipv4.method manual ipv4.addresses <주소>/24 ipv4.gateway <게이트웨이> ipv4.dns 8.8.8.8\nsudo nmcli con up <프로파일>", out: ""},
      {note: "기록 그대로 · 모양은 다시 적음 · 주소 가림", cmd: "sudo journalctl -u NetworkManager --since \"2026-11-01\" --until \"2026-11-15\" | grep -i dhcp4 | tail", out: "dhcp4 (<포트>): activation: beginning transaction (timeout in 45 seconds)\ndhcp4 (<포트>): state changed new lease, address=<주소>\n...\ndhcp4 (<포트>): canceled DHCP transaction\ndhcp4 (<포트>): state changed no lease"},
    ],
    photos: [{ at: "state", src: "photos/server-room-move-1.jpg", caption: "새 전산실 랙 앞 — 모니터를 바닥에 두고 서버마다 옮겨 꽂으며 봤다" }, { at: "state", src: "photos/server-room-move-2.jpg", caption: "첫 확인 — 1.1.1.1 도 8.8.8.8 도 「Network is unreachable」" }, { at: "fix", src: "photos/server-room-move-3.jpg", caption: "첫 번째 서버의 nmcli device status — 랜 포트 셋 중 하나만 disconnected, 둘은 unavailable" }, { at: "end", src: "photos/server-room-move-4.jpg", caption: "포트가 하나뿐인 서버에 고정 IP 를 넣은 뒤 — 게이트웨이 ping, 주소, google.com ping 순서로 통과" }, {"at":"state","src":"photos/server-room-move-5.jpg","caption":"같은 날 RAID 감시 알림 — 스토리지 서버에 SSH 가 291번 실패한 끝에 다시 닿았다"}, { at: "fix", src: "photos/server-room-move-6.jpg", caption: "본체 뒷면 — 확장 슬롯에 따로 꽂힌 랜 카드. 랜선을 여기로 옮기자 바로 붙었다" }, { at: "state", src: "photos/server-room-move-7.jpg", caption: "같은 날 새 전산실 랙 — 스위치 두 대와 그 아래 서버" }],
  },
  {
    id: "readdress-vlan-survey-2026-11",
    date: "2026-11-19",
    title: "서버 IP 이전 사전 조사: 서버 설정만으로는 안 되던 스위치 포트 VLAN",
    level: 4,
    kind: "migration",
    status: "solved",
    where: "work",
    tags: ["VLAN","PVID","LLDP","ARP","ip addr","SSH"],
    summary: "회사 서버 3대를 옛 서버망에서 새 망으로 옮기라는 일을 받았다. 새 주소를 잠깐 붙였다 떼는 시험을 해 보니 세 대 모두 새 게이트웨이에 닿지 않았다. 꽂힌 스위치 포트가 옛 망 VLAN 이라, 서버 쪽 설정만으로는 옮길 수 없었다. 옮길 서버에는 영구 변경 없이 원인과 요청할 것만 정리했다.",
    terminal: [
      {note: "기록된 동작을 명령 형태로 옮김 · 출력은 기록된 결과만", cmd: "sudo ip addr add <새 주소>/24 dev <포트>\nping -c 3 <새 망 게이트웨이>", out: "3 packets transmitted, 0 received, 100% packet loss"},
      {note: "기록된 동작을 명령 형태로 옮김 · 출력은 기록된 결과만", cmd: "ip neigh show <새 망 게이트웨이>\nsudo ip addr del <새 주소>/24 dev <포트>", out: "<새 망 게이트웨이> dev <포트> FAILED"},
      {note: "기록된 동작을 명령 형태로 옮김", cmd: "sed -i 's/^\\xEF\\xBB\\xBF//; s/\\r$//' ~/.ssh/authorized_keys\nchmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys", out: ""},
    ],
    photos: [],
  },
  {
    id: "neon-egress-loop-2026-11",
    date: "2026-11-23",
    title: "무료 DB 전송량 88% 경보: 0.75초마다 돌던 쿼리 고리와 푸시 전 요청량 점검",
    level: 1,
    kind: "incident",
    status: "solved",
    where: "home",
    tags: ["Neon","PostgreSQL","pg_stat_statements","사용량 한도","배포 전 검사"],
    summary: "공부 앱의 무료 DB(Neon) 월 전송량이 5GB 중 4.4GB(88%)까지 찼다는 경보가 왔다. 100%가 되면 다음 달까지 DB가 멈춘다. 날짜별 그래프는 무료 플랜에서 막혀 있어서, pg_stat_statements 의 쿼리별 호출 수로 어림했다. 앱 코드의 조회가 캐시를 비우고 자기를 다시 부르는 고리가 0.75초마다 돌고 있었다. 고치고 배포한 뒤에도 열려 있던 탭이 옛 코드로 계속 불렀다. 고리를 끊고, 푸시 전에 요청 양을 재는 관문을 배포 절차에 넣었다.",
    photos: [{"at":"state","src":"photos/neon-egress-loop-1.jpg","caption":"11월 23일 Neon 경보 메일 — 월 전송량 5GB 중 88%(4.4GB)"},{"at":"state","src":"photos/neon-egress-pricing.jpg","caption":"Neon 요금 페이지 · 무료(FREE) 플랜은 프로젝트당 월 전송량(egress) 5GB, 유료 플랜은 500GB (2026년 12월 17일 화면. 경보가 온 11월 23일 당시 화면은 아니다)"}],
  },
  {
    id: "readdress-cutover-2026-12",
    date: "2026-12-03",
    title: "서버 4대 새 망으로 옮기기: 10분 자동 되돌리기와 거짓 「정상」 판정",
    level: 2,
    kind: "migration",
    status: "open",
    where: "work",
    tags: ["VLAN","NFS","Docker volume","자동 되돌리기","ARP"],
    summary: "담당자가 새 망 포트를 가진 스위치를 준비했고, 서버 4대를 옮겼다. 랜선만 먼저 옮긴 1차는 양쪽 망에서 다 사라져 되돌렸다. 서로 주소로 묶인 세 대는 「IP 예약 변경 + 10분 자동 되돌리기」로 한 번에 옮겼고 끊김은 약 1분이었다. 다만 되돌리기 판정이 거짓 「정상」을 낼 수 있었고, 같은 날 스위치 쪽 작업과 겹쳐 약 80분 끊겼다(원인 확인 대기).",
    terminal: [
      {note: "기록 그대로 · 모양은 다시 적음 · 주소 가림", cmd: "# 자동 되돌리기 로그 — IP 를 바꾼 직후, 랜선을 옮기기 전", out: "OK gateway <새 게이트웨이> reachable"},
      {note: "기록된 동작을 명령 형태로 옮김", cmd: "docker compose down\ndocker volume rm <NFS 볼륨>\ndocker compose up -d", out: ""},
      {note: "기록된 동작을 명령 형태로 옮김", cmd: "sudo exportfs -ra", out: ""},
    ],
    photos: [{ at: "state", src: "photos/readdress-cutover-1.jpg", caption: "12월 3일, 서버 랜선을 꽂은 스위치 포트" }, { at: "fix", src: "photos/readdress-cutover-2.jpg", caption: "12월 3일, 옮기기 전 서버 뒤 랜 포트" }, {"at":"state","src":"photos/readdress-cutover-3.jpg","caption":"12월 3일 RAID 감시 알림 — 스토리지 서버에 SSH 가 3번 연속 실패(No route to host)"}],
  },
];

// 아직 만나지 못한 퀘스트 — 계획 단계
window.QUESTS = [
  { lv: 1, title: '미니PC 관찰 판정', note: '12월 19일 1차 통과 · 펌웨어 뒤 12월 28일까지 · 재부팅 0회 · 다시 생기면 교체' },
  { lv: 2, title: '실습 터미널 · Zabbix 를 미니PC 로', note: '항상 켜져 있어야 하는 것부터 · 공개 방식 결정(Tailscale / Tunnel)' },
  { lv: 2, title: '앱 하나 자가 호스팅 이전', note: '기존 배포는 되돌릴 곳으로 남기고 2~4주 병행' },
  { lv: 2, title: '미니PC 백업을 S3 로 · 「조용한 백업 실패」 감시', note: 'restic · Zabbix' },
  { lv: 3, title: '콘솔로 만든 AWS 백업을 Terraform 으로', note: 'terraform import — 버킷 · 수명 주기 · OIDC 역할 · 예산' },
  { lv: 3, title: '처음부터 되살리기 리허설', note: '지웠다고 치고 복구 · 걸린 시간(RTO) 실측' },
  { lv: 3, title: 'k3s + Argo CD (GitOps)', note: '선언한 상태로 돌아오는 배포' },
  { lv: 3, title: '작은 VPC + EC2 로 장애 때 임시 대체', note: '필요할 때만 켜기 · 비용표' },
  { lv: 4, title: '많은 사람이 쓰는 서비스의 장애', note: '아직 모름 — 만나면 여기에' },
  { lv: 5, title: '설계를 남기고 가르치기', note: '언젠가' },
];
