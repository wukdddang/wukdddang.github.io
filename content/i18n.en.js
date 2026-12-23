// English — translated by AI from the Korean original (content/records.js · content/stories.js).
window.I18N = window.I18N || {};
window.I18N.en = {
  label: 'EN',
  htmlLang: 'en',
  meta: {
    title: 'Server Notes — Changuk Woo',
    description: 'Things that happened while running a home server and personal services: what happened, what I tried, where I was wrong, and how it got fixed.',
  },
  ui: {
    brand: 'Server Notes',
navAll: 'All', stageEmpty: 'No posts in this section yet.',     navPosts: 'Posts', navLevels: 'Stages', navAbout: 'About',
    kind: { incident: 'Incident', build: 'Build', migration: 'Migration' }, catAll: 'All', catAria: 'Categories', catIntro: '{n} posts in {name}', todoH: 'Not written yet',
    where: { work: 'Work', home: 'Personal' }, flag: { watching: 'Watching', open: 'Cause unconfirmed' },
    heroH1: 'Notes on what happened',
    heroRole: 'Notes from a software engineer who started running his own servers.',
    heroLine: 'Things that happened while running servers at work, a home server and personal services. What happened, what I tried, where I was wrong, and how it got fixed.',
    heroMeta: '{n} posts · since {since}',
    down: '↓ Read posts',
    nowLabel: 'Working on now (as of {date})', nowLog: 'How it changed', nowMore: 'Details in the post', related: 'Related post',
    todo: 'Not written yet — ',
    tocLevels: 'Stages', tocPost: 'In this post', tocAbout: 'About', top: '↑ Back to top', tocAria: 'Contents',
    notFound: 'Post not found', backToList: 'Back to list',
    minRead: '{n} min',
    next: 'Next time',
    photoPending: 'Photo coming — ',
    termTitle: 'The terminal at the time', replay: 'Replay',
    levelsH1: 'Stages', levelsIntro: 'Grouped by the kind of problem. Only stages with posts, plus the next one, are shown.',
    here: 'You are here', nextCond: 'To reach the next level: ', postsN: '{n} posts',
    aboutBlog: 'This site', history: 'Career', aboutHow: 'How it is written',
    howP1: 'What I thought, what I tried, what failed, what I looked at again, and what worked — in the order it happened. Wrong calls stay in.',
    howP2: 'Terminal output is copied from real records; output that was only reformatted is marked. My day job is not written up as posts here.',
    aboutStack: 'Used · Learning next', used: 'Used', learn: 'Learning next', certs: 'Certificates', links: 'Links',
    footer: 'The original records live in a private wiki; this is the public copy. Public IPs, account IDs, addresses and the like have been removed. Output marked "reformatted" was rewritten from real records, changing only its layout.',
    bgCredit: "Today's background: {by} · Unsplash (the background changes once a day)",
    translated: 'This page was translated by AI from the Korean original. The Korean version is the original.',
  },
  levels: {
    1: { name: 'Keeping one machine alive', short: 'Fix', bar: 'Problems that stay inside one machine or one service', desc: 'Installing, BIOS, booting, reading logs, tokens, limits.' },
    2: { name: 'No silent failures', short: 'Guard', bar: 'Making sure things that run on their own do not go wrong quietly', desc: 'Backups, monitoring, migrations, least privilege. Catch failures that look like "success".' },
    3: { name: 'Rebuilding from scratch', short: 'Rebuild', bar: 'Being able to stand it back up after it is wiped', desc: 'Infrastructure as code, measured recovery time, multiple machines.' },
    4: { name: 'Services many people use', short: 'Scale', bar: 'Protecting a service many people rely on', desc: 'Service-scale incidents, capacity and cost, on-call.' },
    5: { name: 'Designing and handing over', short: 'Design', bar: 'So a decision can be retraced later', desc: 'Design trade-offs, documentation.' },
  },
  rankNote: '',
  profile: {
    name: 'Changuk Woo',
    role: 'Software engineer · learning to run servers by doing it',
    lines: [
      'At work I ran research servers, storage and monitoring, and I run 6 personal services (Vercel · Neon Postgres) myself. I am bringing a mini PC at home back to life as a server.',
      'This is where I keep the problems I ran into along the way: what I thought, what I tried, where I was wrong, and how it got fixed, in that order.',
      'Posts marked "Work" are things I did at work. Company and system names and internal addresses are removed.',
    ],
    history: [
      { when: '2023.11 –', title: 'Lumir — Software engineer', items: [
        'Satellite imagery search Web-GIS front end (2023.12 – 2024.10)',
        'Internal recruiting and scheduling systems, front end (2024.12 – 2025.10)',
        'Internal performance review system back end — NestJS · PostgreSQL (2025.10 – 2025.12)',
        'Full stack on a SAR data platform, a processing pipeline and internal back-office tools; running InSAR processing servers — Ansible · Prometheus · NFS (2026 –)',
      ] },
      { when: '2023', title: 'Programmers Dev-Course, front-end track' },
      { when: '2021.03 – 2023.02', title: 'Sungkyunkwan University — M.S. in Geospatial Information Engineering', items: ['Thesis: a crustal deformation model for southeastern Korea (GNSS · time-series deep learning)'] },
      { when: '2020 – 2022', title: 'Government research projects', items: ['National Geographic Information Institute — survey control points, unified control points, Dokdo survey', 'Ministry of the Interior and Safety — disaster impact assessment, steep-slope hazard assessment'] },
      { when: '2016.03 – 2021.02', title: 'Sungkyunkwan University — B.S. in Civil and Environmental Engineering' },
    ],
    certs: ['Civil Engineer (Korean national license)', 'SQLD (SQL Developer, Korea)', 'Engineer Information Processing (Korean national license, preparing)', 'RHCSA (planned)'],
  },
  now: {
    title: "Mini PC, second watch",
    text: "The first verdict passed (0 reboots in 8 days 12 hours). On December 19 I installed the graphics firmware and rebooted once, and I am watching it again without changing anything until December 28. If it passes, the things that must always be on (the practice terminal, monitoring) move to this mini PC.",
  },
  records: {
    'test-evicted-real-2026-12': {"title":"Why a performance test deleted real data: a retention rule based on time instead of count","summary":"The image server on my home PC kept only the latest 40 in-between pictures (first drafts) to use for \"just change it a little\" requests. Two performance tests drew 32 pictures each, and all 24 drafts from the 4 chats I had actually used that night were pushed out and deleted. The cause was that tests and real use shared one folder and one limit. I moved test files elsewhere and changed the rule from a count to \"7 days since that chat was last used\". The same day, while deleting old backup files, I also corrected my own claim that \"the repository is the backup\".","tags":["retention rule","test isolation","backup","git tag","ComfyUI"]},
    'gpu-buy-or-not-2026-12': {"title":"To buy a graphics card or not: re-measuring by desktop load instead of speed","summary":"After moving the local LLM to RAM, I kept calculating whether to add a 16GB graphics card (about ₩1.3M). Every calculation was \"how many seconds per request\", but what I wanted was a PC that does not lag while drawing. Measuring by that standard, the LLM held 35GB of RAM for an hour after the last request. After cutting that to 5 minutes and switching to a smaller model file, free RAM while not drawing went from 17.5GB to 37GB. I had planned to judge a week later, but when I looked again two days later (December 21) the PC did not lag during requests, so I decided not to buy the card.","tags":["capacity planning","committed memory","keep_alive","quantization","purchase decision"]},
    'gpu-vram-share-2026-12': {"log":[{"date":"2026-12-19","title":"The load moved from VRAM to RAM","text":"Since the LLM moved to RAM, the graphics card only draws. Instead, on the RAM side the LLM held 35GB for an hour after the last request. I cut that time to 5 minutes. → [To buy a graphics card or not: re-measuring by desktop load instead of speed](#/r/gpu-buy-or-not-2026-12)","changes":[{"k":"LLM stay time","from":"1 hour","to":"5 minutes"}]}],"title":"An LLM and an image model on one GPU: three things I tried before buying another machine","summary":"I put an RTX 3060 12GB in my home PC and ran a local LLM and an image model (SDXL) together. VRAM ran out and the chat stalled. My first idea was to buy a machine just for the LLM. Before buying, I cut down what the LLM does and made it leave VRAM as soon as it answers. In the end I moved the LLM to system RAM, so the graphics card only draws. I bought nothing.","tags":["RTX 3060","VRAM","Ollama","keep_alive","ComfyUI","Open WebUI"],"photos":["nvidia-smi while drawing — only ComfyUI is using VRAM","ollama ps at the same time — the conversion model is on the CPU"]},
    'llm-30b-on-ram-2026-12': {"log":[{"date":"2026-12-18","title":"Switched to a more accurate 27B","text":"On 108 unseen questions the 30B MoE got 88–90 right and the 27B model 97. But run on the CPU, a request went from 96 s to 154 s.","changes":[{"k":"LLM","from":"30B MoE","to":"27B"},{"k":"One request","from":"96 s","to":"154 s"}]},{"date":"2026-12-19","title":"Switched again to a 35B MoE","text":"With a 35B MoE that uses only part of itself per token, a chat request went from 154 s to 121 s. Scores on the same tests were within the range of chance.","changes":[{"k":"LLM","from":"27B","to":"35B MoE"},{"k":"One request","from":"154 s","to":"121 s"}]},{"date":"2026-12-19","title":"To a smaller file","text":"A file cut down to the 2-bit class (24.6GB) showed no score difference on the same tests, so it went into the live setup. I also cut the time it stays in memory after the last request from 1 hour to 5 minutes.","changes":[{"k":"File","from":"34.6GB","to":"24.6GB"},{"k":"Freshly loaded process","from":"27.3GB","to":"18.9GB"},{"k":"Stay time","from":"1 hour","to":"5 minutes"}]},{"date":"2026-12-21","title":"No hardware after all","text":"I reframed the reason to buy from speed to \"PC lag\". When I looked again two days later there was no lag, so I decided not to buy. → [To buy a graphics card or not: re-measuring by desktop load instead of speed](#/r/gpu-buy-or-not-2026-12)","changes":[{"k":"Hardware purchase","from":"Put off","to":"Not buying (revisit if a need appears)"}]}],"title":"Running a 30B model without a graphics card: capacity and speed measured on 64GB of RAM","summary":"The small model (9B) often missed parts of requests, so a bigger model seemed necessary. Cloud models raised cost, external transfer and control (versions, refusal rules), and a bigger graphics card or a dedicated LLM machine was expensive. A 30B MoE uses only about 3B per token, so I calculated it would be usable from RAM. On my home PC's 64GB of RAM it measured about 20.5GB of RAM, 0 VRAM and 17–18 tokens per second. On ordinary requests it was not clearly better than 9B, and I put off buying hardware.","tags":["MoE","Ollama","capacity planning","tok/s","DDR5","RTX 3060"],"photos":["Task Manager while the 30B answers — RAM use and GPU memory","Danawa price comparison · RTX 5060 Ti 16GB · lowest price first (screen on December 17, 2026). The top two rows have only 1–2 sellers, so I left them out and took the ₩1.21M range with many sellers as the reference","Apple online store · Mac mini M6 · 32GB memory · 256GB storage, ₩2,179,000 (screen on December 17, 2026)"]},
    'minipc-hang-2026-04': {
      title: 'When a mini PC freezes without a word: a below-absolute-zero temperature warning and watchdog reboots',
      summary: 'The mini PC running my services at home was frozen, answering neither SSH nor ping. I found a firmware-bug warning in dmesg, updated the BIOS, and set up a hardware watchdog so it reboots itself when it hangs.',
      tags: ['NUC14', 'Ubuntu 24.04', 'BIOS', 'watchdog', 'dmesg'],
      photos: ["The mini PC that froze — NUC14MNK-B2 (taken in December when I turned it back on)", "BIOS 0028 from the April update — the screen when I turned it back on in December"],
    },
    'lab-vm-web-terminal-2026-10': {
  "title": "Opening a practice VM only from my own devices: the Hyper-V path left outside the Tailscale policy",
  "summary": "To open a home VM terminal from the practice tab of my Linux study app, I built a Tailscale private network. When I added my home PC to it, the practice VM could see the PC's remote desktop and file sharing ports. I blocked that with Tailscale policy, but one more path through the Hyper-V virtual switch was still open. Both are closed now. What sometimes stops name resolution (DNS) is still unknown.",
  "tags": [
    "Tailscale",
    "Hyper-V",
    "ttyd",
    "ufw",
    "Windows Firewall",
    "DNS"
  ],
  "terminal": {
  "0": {
    "note": "the recorded rule rewritten as a command"
  },
  "1": {
    "note": "output rewritten from the configuration"
  }
}, photos: ["The actual Tailscale policy file — no allow rule starts from the tagged VM, and tests check on every save that VM → home PC 445 · 3389 and MacBook 22 are blocked"]},
    'vercel-token-403-2026-11': {
      title: "A 403 the day after a token swap: updating the secret 7 minutes before the new token existed",
      summary: "A GitHub Actions workflow that watches the deploy limit failed with 403 on a scheduled early-morning run. Manual runs had succeeded, so it was not a permission-scope problem. Lining up the timestamps showed I had edited the secret 7 minutes before creating the new token. The secret held the old token, which I had already deleted.",
      tags: ["GitHub Actions","Secrets","token rotation","Vercel API"],
      photos: ['The monitoring workflow that failed with 403 — the "count deploys" step (scheduled run before dawn, November 3)'],
    },
    'minipc-reboot-loop-2026-05': {
      title: '1–5 reboots a day on a mini PC I thought was fixed: freezes hidden by the watchdog',
      summary: 'The freezes did not go away after the April fix; the watchdog was turning them into "reboots". Because it only happened while idle, I put failing to wake from deep CPU sleep at the top of the list. The work stopped before I recorded whether the fix worked.',
      tags: ['NUC14', 'watchdog', 'C-state', 'pstore', 'Grafana'],
      photos: [],
      terminal: {
        0: { out: '(the May output could not be recovered — it was lost when the disk was formatted in December)' },
        1: { out: '(no record of checking that it booted with this option)' },
      },
    },
    'vercel-deploy-quota-2026-11': {
      title: "Hitting Vercel's deploy limit: 116 deploys in a day and a team-wide rolling 24-hour cap",
      summary: "Committing and pushing every small change pushed me past the team-wide limit of 100 deploys in the last 24 hours, and one app's new problem set went unpublished for almost a day. The limit counted the whole team, not each app, and it rolled over the last 24 hours, not at midnight. I set a rule to batch changes into one push, plus a monitor that counts deploys every 2 hours and alerts at 80 or more.",
      tags: ["Vercel","deploy limits","GitHub Actions","monitoring","rules"],
      photos: ['linux-daily commits on November 2 — ✕ 0/1 is Vercel\'s "Deployment rate limited — retry in 24 hours"', "Vercel's official Limits page · Deployments Created per Day — Hobby (free) 100 · Pro 6000 (screen on December 17, 2026, not from November 2)"],
    },
    'minipc-revival-2026-12': {
      title: 'Bringing back a mini PC I\'d given up on: a BIOS update and a fresh Rocky Linux over USB KVM',
      log: [
        { date: '2026-12-10', title: 'Start', text: 'I updated the BIOS to 0032 and installed Rocky Linux 10.3 fresh. That night I started a 24-hour test of leaving it on without doing anything.', changes: [{ k: 'Pass condition', to: 'No watchdog reboot for one month' }] },
        { date: '2026-12-11', title: 'Tests passed, condition changed', text: 'There was not a single reboot in 24 hours. It did not shut off under 30 minutes of load either, and the highest temperature was 72–74°C. But the new OS has no watchdog installed, so the original condition no longer made sense.', changes: [{ k: 'Pass condition', from: 'No watchdog reboot for one month', to: '0 reboots for two weeks (verdict on December 24) + 3–4 days after installing the graphics firmware' }] },
        { date: '2026-12-13', title: 'Watch period split differently', text: 'I moved the first verdict five days earlier and lengthened the watch after the firmware install by about the same amount. The watch still ends around December 28.', changes: [{ k: 'First verdict', from: 'December 24', to: 'December 19 (Sat)' }, { k: 'Watch after firmware', from: '3–4 days', to: 'About a week (until December 28)' }] },
        { date: '2026-12-19', title: 'First verdict passed · graphics firmware installed', text: 'Still on the December 10 boot, there was no reboot for 8 days and 12 hours. I installed the graphics firmware and did one planned reboot. Before, the graphics side never entered its power-saving state (GFX rc6 0%); after, it was 99.9%. Package power also dropped from 3.13W to 1.84W.', changes: [{ k: 'First verdict', from: 'Due December 19', to: 'Passed (0 reboots)' }, { k: 'GFX rc6', from: '0%', to: '99.9%' }, { k: 'Package power', from: '3.13W', to: '1.84W' }] },
      ],
      summary: "I connected the mini PC, unused since May, to my MacBook through a USB KVM, updated the BIOS and installed Rocky Linux fresh. The plan to rescue the old logs first failed. It passed the 24-hour idle test and a 30-minute load test, passed the first check on December 19, and after installing the graphics firmware I am watching it again until December 28.",
      tags: ['NanoKVM-USB', 'BIOS', 'Rocky Linux 10.3', 'LVM', 'Rescue mode'],
      photos: ["NanoKVM-USB setup — mini PC HDMI → KVM → MacBook USB-C, with the mini PC BIOS in a MacBook window", "BIOS 0032 update — the F7 Flash Update screen (just before updating from 0028)", "Rocky Linux 10.3 — the login screen in the KVM window"],
      terminal: {
        2: { note: 'sizes as recorded · layout rewritten' },
        3: { note: 'December 11, 22:25 · as recorded · layout rewritten' },
      },
    },
    'neon-region-migration-2026-11': {
      title: "Why it stayed slow after moving the DB to Singapore: verifying a region move and the re-download behind the first screen",
      summary: "The apps are used in Korea but the DBs were in the US, so first screens took 2–3 seconds. I moved three apps' DBs to Singapore, compared row counts, sequences and per-table hashes against the old DBs, and moved the backup address that pointed at them too. One app was still slow afterwards. The cause I guessed from reading the code was wrong; measuring in the browser showed a background re-download mixed into the first load.",
      tags: ["PostgreSQL 18","pg_dump · pg_restore","region move","data verification","Vercel regions"],
      photos: [],
      terminal: {
        0: { cmd: '# same query per table on the old DB and the new DB → compare results', out: '(values omitted — row counts, sequences and hashes match for every table of all 3 apps)', note: 'query shape is illustrative' },
        1: { note: 'header value as recorded · command rewritten' },
      },
    },
    'backup-old-db-2026-12': {
  "title": "Two weeks of \"successful\" backups: copying the old DB, and a check that matches the target DB",
  "summary": "The DBs of my five study apps had no copy outside the platform, so I set up nightly dumps to S3 and a monthly restore that checks row counts. A month later, one app failed in a scheduled backup. That app had moved to a new DB two weeks earlier, and the backup had been \"successfully\" copying the old DB the whole time. The restore drill only checked that a dump comes back, not that it was a dump of the right DB. I added a check right before the backup that matches each app's current DB against the backup target.",
  "tags": [
    "AWS S3",
    "IAM OIDC",
    "GitHub Actions",
    "pg_dump",
    "restore drill",
    "silent failure"
  ],
  "photos": [
    "First restore rehearsal — row counts match for all 5 apps",
    "The backup-failure alert — an issue opened by the bot",
    "Backup results for 6 apps after the fix"
  ],
  "terminal": {
    "0": {
      "cmd": "# backup result (connection check test — deliberately wrong values)",
      "out": "| linux-daily | ❌ | DB changed — app uses `<new DB ID>`, backup URL has `<old DB ID>` → update the secret |\n| hub         | ❌ | A Neon DB is attached in Vercel but there is no line in the list — not backed up |\nConnection check: 6 apps checked against Vercel Storage"
    },
    "1": {
      "cmd": "# after the fix",
      "out": "| cert-daily   | ✅ | 1.5M · 9 tables · 6685 rows |\n| linux-daily  | ✅ | 2.9M · 19 tables · 4941 rows |\n| jp-vocab-app | ✅ | 1.5M · 26 tables · 15741 rows |\n| iching-app   | ✅ | 8.0K · 2 tables · 7 rows |\n| elec-prep    | ✅ | 32K · 15 tables · 53 rows |\n| hub          | ✅ | 296K · 2 tables · 11 rows |"
    }
  }
},
    'disk-full-auto-archive-2026-06': {
      title: "A processing job killed by a full disk: a cleanup script that moves only old intermediate results to the NAS",
      summary: "A long-running job on a processing server at work suddenly died partway through. The cause was not the algorithm but the disk. I wrote a cleanup script that moves only long-untouched intermediate output to the NAS, and switched it on in a \"report only\" mode first.",
      tags: ["ENOSPC","rsync","systemd timer","NAS","dry-run"],
    },
    'shared-disk-db-crash-2026-06': {
      title: "The day a shared disk filled up: a stopped PostgreSQL and an automatic backup that left empty files",
      summary: "When /home on a server shared by several people filled up, the PostgreSQL living on it could not write its WAL and stopped, and the whole dashboard went dark. Deleting re-creatable intermediate output brought it back, but it turned out the daily automatic backup had been leaving only an empty file while the disk was full.",
      tags: ["PostgreSQL","WAL","pg_dump","CIFS","rsync"],
    },
    'nas-slow-source-2026-06': {
      title: "Diagnosing a slow NAS: the cause was on the measuring side, not the disks or the NIC",
      summary: "At work I diagnosed a NAS that people said was \"unstable now and then\". I suspected a failed disk and a failed network card, but measurements ruled out both. The slowness came from the side I measured from (a Wi-Fi laptop and a server on a slow network). But this NAS was a device that suddenly shut down when it handled several jobs at once. My test kept sending one file at a time, so it never tested that symptom. The NAS was later removed, and the cause was never found.",
      tags: ["NAS","Uptime Kuma","robocopy","dd","RTL8125"],
    },
    'raid5-storage-build-2026-06': {
      title: "Building RAID5 from four idle 10TB disks: moving storage that dropped to 9MB/s after a network split",
      summary: "The NAS that held satellite data was split from our network by the IT team's network separation work, and speed fell to about 9MB/s. Saving and fetching still worked, but it was far too slow for analysis. I combined four idle 10TB disks in a workstation on the same network as the analysis servers into RAID5, made it a store, and started moving the data there. Whether the move finished is not clearly recorded. I kept no backup.",
      tags: ["mdadm","RAID5","NFS","ext4","rsync"],
    },
    'monitoring-stack-2026-06': {
      title: "Setting up monitoring in a day: Prometheus, Grafana and Alertmanager fitted to each server's quirks",
      summary: "At work we only learned that the processing servers' disks were full after they stopped. In one day I set up Prometheus, Grafana and Alertmanager across 3 Linux servers, a Windows storage server and a NAS, so an email arrives before a disk fills up. Every server was different, so one install method did not work.",
      tags: ["Prometheus","Grafana","Alertmanager","node_exporter","windows_exporter","SNMP"],
    },
    'nas-mount-standardize-2026-06': {
      title: "Unifying NAS paths that differed per server: a code search first, then Ansible one server at a time",
      summary: "On 3 processing servers at work, the same NAS was mounted at three different paths. Before changing the path, I found every piece of code that used it and confirmed only one place was affected. Then I unified it with Ansible, one server at a time, adding the new path while keeping the old mount alive.",
      tags: ["Ansible","NFS","fstab","showmount","git archive"],
    },
    'job-hang-thread-dump-2026-06': {
      title: "A freeze that looked like a deadlock: what the thread dump pointed to instead",
      summary: "A processing job moved to a new work server stopped at its first step with CPU at 0%. I guessed it was \"a deadlock caused by too many cores\", and I was wrong. A thread dump taken with kill -3 pointed to the real cause: the server had no internet access, and the job hung while downloading a data tile.",
      tags: ["Java","thread dump","k3s","egress","ss"],
      terminal: {
        0: {note: "as recorded · some lines and class names shortened", out: "\"...TileScheduler...\" BLOCKED, waiting to lock <DEM tile file>\n\"...downloadTiles...\"  ← stuck in the download while holding this lock\n\"main\" WAITING (parking) on Semaphore"},
      },
    },
    'queue-backlog-10m-2026-07': {
      title: "10.73 million events in a queue: a republish loop running while every monitor was green",
      summary: "While checking a work processing pipeline end to end, I found 10.73 million events piled up in its event queue. Server monitoring was all green. A poller was re-publishing events for unfinished job steps every 30 seconds, and part of the fuel was SQL I had run the day before.",
      tags: ["PostgreSQL","pgmq","Prometheus","postgres_exporter","State machine"],
      terminal: {
        0: {note: "as recorded · layout rewritten"},
      },
    },
    'alert-mail-storm-2026-07': {
      title: "Cutting 72 alert emails a day: bounces, duplicate monitors and resends multiplying each other",
      summary: "Work server alerts arrived as about 72 emails a day, half of them bounces. Only 6 alerts had actually fired. Bounces, one disk reported by several servers, and re-sending every 4 hours were multiplying each other. Cutting each path brought it to 8 a day, and later 0.",
      tags: ["Prometheus","Alertmanager","amtool","node_exporter","NFS"],
      terminal: {
        1: {note: "as recorded · layout rewritten"},
        2: {note: "as recorded · layout rewritten"},
      },
    },
    'nfs-hard-to-soft-2026-08': {
      title: "One storage server stalling the whole API: why I moved NFS mounts from hard to soft",
      summary: "At work, an NFS server kept rebooting, and the processes on the API server that used that NFS froze with it. I fixed the host mount to soft right away, but the Docker volume attached to the same NFS stayed hard for almost a month. I switched that to soft too and wrote down why the cost of soft was acceptable.",
      tags: ["NFS","mount","Docker volume","D state","Linux"],
      terminal: {
        0: {note: "as recorded · layout rewritten", out: "(a command to find D-state processes · the output that day was not kept)"},
        1: {note: "as recorded · layout rewritten"},
        2: {out: "(check that soft shows up in the kernel mount options)"},
      },
    },
    'registry-gc-multiarch-2026-11': {
      title: "Registry damage hiding behind \"restored\": multi-arch images and a shallow check",
      summary: "The cleanup job (GC) on the Docker registry at work destroyed multi-arch images. I thought I had finished the restore in September, but my checks were shallow, so I missed half the damage, and tags that could not be pulled stayed hidden for over a month. In November a deeper check found them; I fixed them and upgraded to 3.1.2, where the bug is fixed.",
      tags: ["Docker Registry","distribution","garbage-collect","OCI index","multi-arch"],
    },
    'raid-disk-alert-cooling-2026-11': {
      title: "RAID failure alerts for a server without internet: the overheating alarm that came first",
      summary: "A RAID5 on a storage server at work sent its failure alerts nowhere. The server has no internet, so another server reads its log and forwards alerts to my phone. As soon as monitoring was on, two disks raised overheating alarms, and I got the cause wrong once.",
      tags: ["mdadm","smartmontools","ntfy","Prometheus · Grafana","node_exporter textfile"],
      terminal: {
        0: {note: "command as recorded · output was not kept"},
        1: {note: "check command · a temperature line should be there and the error value should be 0"},
      }, photos: ["Test alert on November 9 — it made it all the way to my phone","14:12 on November 10, during the read load test — the overheat alert on my phone at the 55°C line", "Disk temperature dashboard around 2 p.m. on November 10 — the left two at 55°C and 53°C, the right two at 37°C and 39°C", "The case opened on November 10 — two disks each in the left and right cages", "BIOS save screen — all five case fans go from Standard Mode to Full Speed", "The three front fans — dust along the edges of the blades (November 10)"]
    },
    'researcher-vms-hyperv-2026-11': {
      title: "Handing over researchers' Hyper-V VMs: three snags in one day with cifs, 0-byte files and DNS",
      summary: "I turned on Hyper-V on two servers at work, built three Ubuntu VMs for researchers, attached the NAS and handed them over. Three things bit me that day: the kernel had no cifs module, 96 files on one VM became 0 bytes after a forced restart, and creating a virtual switch emptied the DNS settings.",
      tags: ["Hyper-V","Ubuntu 24.04","cloud-init","SMB · cifs","fstab","dpkg --verify"],
      terminal: {
        0: {note: "packages as recorded · command shape rewritten"},
        1: {out: "(0 failures on all three)", note: "result as recorded"},
      },
    },
    'silent-bitflip-hash-verify-2026-11': {
      title: "A hash that changed on every read: file corruption with zero error logs, and memory running above spec",
      summary: "While comparing copies by content, I found one file that differed from the original. Hashing the original twice gave two different values. There were zero error records. When I set the memory, which had been running faster than its rating, back to spec, the same test gave identical values 208 times (the likely cause).",
      tags: ["sha256sum","rsync -c","DDR5 · no ECC","BIOS","Hyper-V","CIFS mount options"],
      photos: ["The server room on November 17 — the two servers sat tight in the rack, so I could not connect a monitor", "The BIOS save screen on November 20 — DRAM 6000 → 5600, voltage 1.250V → Auto"],
      terminal: {
        0: {out: "(Nov 17, VMs on the bad server, 4GB × 8: 2–3 different values · after lowering memory to spec, 20GB: the same value all 208 times)", note: "command as recorded · result rewritten in words"},
        1: {out: "(18 bytes differ — all the same single bit: 0xDF ↔ 0xFF, 0x20 ↔ 0x00)", note: "result as recorded · layout rewritten"},
      },
    },
    'server-room-move-static-ip-2026-11': {
      title: "Three servers without internet after a server-room move: narrowing it down by link, address and route",
      summary: "On the day I was reconnecting equipment in the new server room after the company server room had moved, none of the three servers I plugged in could reach the internet (two said \"Network is unreachable\"). One was plugged into a port other than the one its static IP profile was tied to; two expected an address from DHCP, and the new network had no DHCP. I ruled things out from the bottom layer up: link → address → route.",
      tags: ["NetworkManager","nmcli","DHCP","Static IP","journalctl"],
      photos: ["In front of the rack in the new server room — I put the monitor on the floor and moved it from server to server", "First check — both 1.1.1.1 and 8.8.8.8 gave \"Network is unreachable\"", "nmcli device status on the first server — of its three LAN ports, only one is disconnected and two are unavailable", "After setting a static IP on the server with a single port — gateway ping, address, then google.com ping all passed in order", "A RAID monitor alert the same day — SSH reached the storage server again after 291 failed checks", "Back of the server — a separate LAN card in an expansion slot. It connected as soon as I moved the cable here", "A rack in the new server room the same day — two switches with a server below them"],
      terminal: {
        1: {note: "as recorded · layout rewritten"},
        2: {note: "as recorded · layout rewritten · address hidden"},
      },
    },
    'readdress-vlan-survey-2026-11': {
      title: "Surveying a server IP move: a switch port VLAN that server settings could not change",
      summary: "I was asked to move three company servers from the old server network to a new one. When I briefly added a new address and removed it again, none of the three could reach the new gateway. The switch ports they were plugged into were on the old VLAN, so the servers' own settings could not move them. With no permanent change to the servers being moved, I worked out the cause and what to ask for.",
      tags: ["VLAN","PVID","LLDP","ARP","ip addr","SSH"],
      terminal: {
        0: {note: "recorded actions written as commands · output is only the recorded result"},
        1: {note: "recorded actions written as commands · output is only the recorded result"},
        2: {note: "recorded actions written as commands"},
      },
    },
    'neon-egress-loop-2026-11': {
      title: "A free DB at 88% of its transfer quota: a query loop every 0.75 seconds and a request check before each push",
      summary: "An alert said my study app's free DB (Neon) had used 4.4GB (88%) of its 5GB monthly transfer. At 100% the DB stops until next month. The free plan blocks the per-day graph, so I estimated from per-query call counts in pg_stat_statements. A read in the app code was emptying the cache and calling itself again every 0.75 seconds. Even after the fix was deployed, an open tab kept calling with the old code. I broke the loop and put a request-volume check in front of every push.",
      tags: ["Neon","PostgreSQL","pg_stat_statements","usage limits","pre-push check"],
    photos: ["The Neon alert on November 23 — 88% (4.4GB) of the 5GB monthly transfer", "Neon pricing page · the FREE plan has 5GB of monthly egress (data sent out) per project, paid plans 500GB (screen on December 17, 2026, not from the November 23 alert)"]},
    'readdress-cutover-2026-12': {
      title: "Moving four servers to a new network: a 10-minute auto-rollback and a false \"OK\"",
      summary: "The administrator prepared a switch with ports on the new network, and I moved four servers. The first attempt, moving only the cables, made them vanish from both networks, so I rolled back. Three servers tied together by addresses were moved at once with \"scheduled IP change + automatic rollback after 10 minutes\", with about a minute of downtime. But the rollback check could report a false \"OK\", and the same day an overlapping switch-side job cut them off for about 80 minutes (cause awaiting confirmation).",
      tags: ["VLAN","NFS","Docker volume","Auto rollback","ARP"],
      photos: ["December 3 — switch ports with the server cables plugged in", "December 3 — the LAN port on the back of a server before the move", "RAID monitor alert on December 3 — SSH to the storage server failed 3 times in a row (No route to host)"],
      terminal: {
        0: {note: "as recorded · layout rewritten · address hidden", cmd: "# auto-rollback log — right after the IP change, before moving the cable"},
        1: {note: "recorded actions written as commands"},
        2: {note: "recorded actions written as commands"},
      },
    },
  },
  quests: [
    { title: 'Mini PC watch verdict', note: "First passed on December 19 · after the firmware, until December 28 · 0 reboots · replace it if it recurs" },
    { title: 'Move the practice terminal and Zabbix to the mini PC', note: 'Things that must always be on come first · decide how to expose them (Tailscale / Tunnel)' },
    { title: 'Move one app to self-hosting', note: 'Keep the current deployment as a fallback and run both for 2–4 weeks' },
    { title: 'Mini PC backups to S3 · monitor for "silent backup failures"', note: 'restic · Zabbix' },
    { title: 'Bring the console-built AWS backup into Terraform', note: 'terraform import — bucket · lifecycle · OIDC role · budget' },
    { title: 'Rebuild-from-scratch rehearsal', note: 'Pretend it is all gone and restore · measure the time it takes (RTO)' },
    { title: 'k3s + Argo CD (GitOps)', note: 'Deployments that return to the declared state' },
    { title: 'A small VPC + EC2 as a temporary stand-in during outages', note: 'Only switched on when needed · cost table' },
    { title: 'An outage in a service many people use', note: 'Unknown yet — it goes here when it happens' },
    { title: 'Leave designs behind and teach', note: 'Someday' },
  ],
  stories: {
    'test-evicted-real-2026-12': [{"h":"A folder that keeps the base of pictures to be edited"},{"p":"The image server on my home PC draws in two steps. First it draws an in-between picture that sets the composition (a draft), then it paints the finished picture over it. When I say \"just change it a little\" in the chat, it has to continue from the earlier draft so the picture does not change much. So drafts are kept in a folder, and to keep the folder small, only the latest 40 were kept."},{"h":"I ran a performance test twice"},{"p":"On the night of December 20, I drew the same set of requests once before and once after a change, to measure time and score. 32 pictures each time, 64 in total. The results were good: a one-picture request went from 45.6 s to 41.6 s, and six-picture requests from 262 s · 269 s to 213 s · 211 s."},{"h":"The drafts of real chats were gone"},{"p":"But the test pictures used the same folder and the same 40-picture limit. All 24 drafts from the 4 chats I had actually drawn in that night between 9:53 and 10:16 PM were pushed out by the test pictures and deleted. There was no way to bring them back."},{"ul":["Impact: in those 4 chats, \"just change it a little\" now draws from scratch (the picture changes).","The 30 finished pictures shown in the chats were still there.","Cause: tests and real use shared one folder and one limit. The more the test draws, the sooner the real ones get pushed out."]},{"h":"First, I separated the tests"},{"p":"Test requests use chat names that start with a fixed prefix. Their drafts now go to a separate test folder and are counted separately. I drew one and confirmed 0 in the real folder and 1 in the test folder."},{"p":"Even so, 40 pictures fill up after seven six-picture requests. Using other chats a lot would cause the same thing."},{"h":"Time instead of count"},{"p":"I changed the rule to \"7 days since that chat was last used\". A count can be filled up by tests or other chats; time is changed only by the person using that chat."},{"ol":["When a request comes in a chat, the time stamp of that chat's drafts is set to now, then anything older than 7 days is deleted.","Two other limits, 16 pictures per chat and 200 chats, were switched to the same 7-day rule.","Test drafts are kept separately and deleted after 1 day."]},{"p":"I ran the rule on its own to check it. Something 8 days old was deleted; something 6.9 days old, something 9 days old but in a chat in use now, and 300 pictures a day old were kept. Drawing two real requests gave the same result, and an edit request continued from the earlier draft."},{"p":"I also added a safety check to the test tool. Before and after a run it counts the drafts, finished pictures and usage records of real chats, and warns loudly if anything changed."},{"h":"Deleting backups, I got it wrong once more"},{"p":"While cleaning up, I set out to delete 158 old backup files (.bak) piled up in the live folder. At first I decided \"the repository history is the backup, so they can go\". But the repository (a version-control store that keeps the history of file changes) had been created only the evening before, so earlier copies were not in it."},{"ol":["Before deleting, I put 147 of them into one repository tag (a name label pinned to the files as they were at one moment).","I took one back out, checked it matched the original, and then deleted them.","The other 11 were copies of state files that contain request text, a kind I had decided not to put in the repository. They were deleted without a copy and cannot be recovered. They were caches (temporary copies kept to speed things up) from an old setup no longer in use."]},{"next":"Three things come first now.","nextUl":["When writing an automatic deletion rule, first ask who else can fill up that limit.","Run tests only after separating their folder and limit from real data.","Before saying \"there is a backup\", check since when that backup exists."]}],
    'gpu-buy-or-not-2026-12': [{"h":"I was calculating the price of a card"},{"p":"After the [post about putting a 30B model in RAM](#/r/llm-30b-on-ram-2026-12), the LLM changed a few more times. Each time, I calculated \"how many seconds would a request take with an extra 16GB graphics card\". For example, I estimated that with an RTX 5060 Ti 16GB a request taking 154 s would take about 80 s (an estimate). The price was about ₩1.21M in mid-December and about ₩1.30–1.35M on December 19 (different sellers, so I do not read it as a trend)."},{"h":"Speed was not what I wanted"},{"p":"On the evening of December 19 I asked myself again. I did not want the card to save time. I disliked the desktop slowing down for other work when lots of memory was in use. All my calculations had answered a different question."},{"h":"I measured again with a new standard"},{"p":"I measured memory while not drawing."},{"table":{"head":["Item","Value"],"rows":[["Physical RAM","63.7GB"],["Committed memory total","89.8GB — 26GB more than physical RAM"],["Available RAM","17.5GB"],["LLM process","35.2GB"],["How long the LLM stays in memory","1 hour after the last request"]],"num":[]}},{"p":"The LLM process alone held 35.2GB, more than half of the 63.7GB of physical RAM. Draw one picture, and 35GB stayed held for the next hour. When committed memory exceeds physical RAM, other programs get pushed to disk (the page file)."},{"h":"Free fixes first"},{"ol":["Stay time 1 hour → 5 minutes: while not drawing, committed memory went 89.8GB → 55.9GB and available RAM 17.5GB → 37.0GB. In exchange, the first request after unloading takes 18.4 s more to reload, and about 37 s more as a chat request.","Shrinking the context limit: measured, the whole limit took only about 240MiB. Of 52,676 calls so far the longest was 8,132 tokens (the units a model cuts text into), so shrinking it carried more risk than gain, and I left it.","A smaller model file (4-bit class 34.6GB → 2-bit class 24.6GB): no visible score difference on the same tests (211 vs 215 of 229 short items · 186 vs 185 of 194 long-request phrases; re-running the same setup swings between 209 and 215). The freshly loaded process went 27.3GB → 18.9GB."]},{"p":"While changing things I found one more. The stay time in the Windows user environment variable (a setting value a program reads when it starts) had been changed to 24 hours. The server running then had started with the old value, so there was no effect yet, but after a reboot a model called once would have stayed all day."},{"h":"Instead of buying right away, I set a date"},{"p":"I had not used the new settings for even a day. Whether it lags is something only I can find out by using it. So I decided to judge a week later and wrote down the buy and don't-buy conditions in advance."},{"table":{"head":["","Buy","Don't buy"],"rows":[["Graphics card","Several days when other work lagged while drawing","No lag felt · only the waiting bothers me"],["Dedicated LLM machine","RAM still short even with the card","Everything else"]],"num":[]}},{"h":"I decided not to buy"},{"p":"I looked again on December 21. Six-picture requests took about 4 minutes on average, but the computer did not slow down during them (how it felt in actual use). The \"check the picture again\" feature, which I thought needed a card to be fast, took about 9 s per check on the CPU after switching to the smaller model, and runs only when asked. Not a single buy condition was left."},{"next":"Two things come first now.","nextUl":["Before buying hardware, write down in one sentence what is actually bothering me, and measure by that.","After changing settings, use them for a few days and set a date to decide."]}],

    'gpu-vram-share-2026-12': [{"h":"I ran them together and it stalled"},{"p":"On December 14 I put an RTX 3060 12GB in my home PC (Ryzen 9 7900 · 64GB RAM). When I ran a local LLM and image generation (ComfyUI · SDXL) together, VRAM (graphics card memory) ran out. The LLM chat would not move, and it was late at night, so I stopped there."},{"h":"I almost bought another machine"},{"p":"The next day my first thought was to buy a machine just for the LLM (a Mac mini). I judged that an image model (SDXL family, about 7–10GB) plus an 8B 4-bit LLM (about 5–6GB) plus chat memory would not fit in 12GB together. These are commonly cited rough figures; I did not measure them."},{"p":"Before buying anything, I decided to try the free options first."},{"ol":["Take turns — unload the LLM from VRAM as soon as it answers.","Use other memory — run the LLM on the CPU and system RAM instead of the graphics card."]},{"h":"I cut down what the LLM does"},{"p":"My first design had the LLM act as an agent's brain (an agent is a program that picks and calls tools on its own) and call the drawing tool. That means feeding it a long instruction every time, so it holds more VRAM for longer. So I cut the LLM's job down to one thing: turning a short request into image tags."},{"ol":["I type a request in the chat (Open WebUI).","The LLM (Ollama) turns it into image tags.","ComfyUI draws."]},{"p":"I set `OLLAMA_KEEP_ALIVE=0` in Ollama. The LLM leaves VRAM as soon as it finishes answering, and then ComfyUI uses VRAM. The two are never loaded at the same time."},{"h":"I measured it"},{"table":{"head":["4 images (with upscale)","Time"],"rows":[["LLM (9B) sharing VRAM","262 s"],["VRAM cleared","241 s"],["Without upscale","91 s"]],"num":[]}},{"p":"Even with the LLM loaded, the difference was 8%. What ate the drawing time was not the VRAM fight but the upscale (redraw at a larger size) step."},{"h":"I moved the LLM to RAM"},{"p":"When I switched the conversion model to a 30B MoE (a design with several experts, only some called each time), I loaded it only on the CPU and RAM. It uses about 20.5GB of RAM and 0 VRAM. Now the graphics card only draws. I wrote up that decision in [Running a 30B model without a graphics card: capacity and speed measured on 64GB of RAM](#/r/llm-30b-on-ram-2026-12)."},{"photo":0},{"photo":1},{"next":"Two things come first.","nextUl":["Before buying hardware, check who holds how much memory and for how long.","When sharing one card, first decide whether to load together, take turns, or send one to other memory."]}],

    'llm-30b-on-ram-2026-12': [{"h":"The small model missed requests"},{"p":"The LLM that turns drawing requests into tags was a 9B on the graphics card. It sometimes copied the examples in its rules word for word, or dropped part of the request. A bigger model seemed necessary. How I shared one graphics card with the image model is in [the previous post](#/r/gpu-vram-share-2026-12)."},{"h":"I lined up the options"},{"table":{"head":["Option","Good","Catch"],"rows":[["Cloud model","Smarter · 0 VRAM","Requests leave the house · fees and limits"],["Add a 16GB graphics card","Fast","From about ₩1.21M (December prices)"],["Dedicated LLM machine (Mac mini)","Large unified memory","From about ₩2.18M (December prices)"],["30B MoE on this PC's 64GB RAM","Free","Speed unknown"]],"num":[]}},{"photo":1},{"photo":2},{"h":"Why local, not cloud"},{"p":"Cloud models are smarter, no question. Still, for this job I chose local."},{"ol":["Cost — comparing models meant running the same requests many times. When every call costs money, you end up testing less. Locally, dozens of runs cost nothing.","External transfer — requests never leave my home PC.","Control — I pin the model file and settings myself. With a cloud model, if the provider changes the version or its refusal rules, today's answer can differ from yesterday's. On the image side, I confirmed that redrawing with the same seed (the starting value for the randomness in a drawing) and tags gives a pixel-identical image."]},{"p":"Looking back, it was also practice for running an LLM on one GPU in places where outside services are hard to use, such as a research lab."},{"p":"The other way round, when quality comes first and there are no data constraints, the cloud is better. So I did not drop the cloud; I kept it as the next option when local is not enough."},{"p":"Of the remaining three, I started measuring with the last row, the free one."},{"h":"Why I thought RAM would do"},{"p":"A regular 30B model (one with 30 billion parameters, the numbers inside a model) computes all 30B for every token. A MoE (several experts, only some called each time) 30B-A3B uses only about 3B per token. RAM is slower than graphics memory, but with about a tenth as much to read, I expected it to be usable. My estimate was 15–25 tokens (the units a model cuts text into) per second."},{"p":"A 30B quantized to 4 bits (each number in the model stored in 4 bits, at lower precision) is about 19GB. With 64GB of RAM, there is room left for other work."},{"h":"I measured it"},{"table":{"head":["Item","30B MoE (CPU · RAM)","9B (graphics card)"],"rows":[["Memory","About 20.5GB RAM · 0 VRAM","About 6.1GB VRAM"],["Generation speed","17–18 tokens/s","About 50 tokens/s"],["Response","About 34 s on first load · then 1–5 s","1–6 s"]],"num":[]}},{"p":"Generation speed was about a third of the 9B, but it uses no VRAM. RAM was running at DDR5 5200MT/s. The result was within my estimate."},{"photo":0},{"h":"The result was less than I hoped"},{"p":"I compared it with the 9B on six ordinary examples. The 30B did better on some, but it also missed things it was told to remove. Most failures were not about the model lacking knowledge but about not keeping the answer format, and code can guard against that."},{"p":"So nothing justified buying a graphics card sooner. The 30B was better at organizing requests, so I kept it as the default conversion model on the CPU. Most of the time per drawing was not the LLM but the upscale step on the image side."},{"next":"Three things come first.","nextUl":["When a bigger model seems necessary, first tell whether failures come from not knowing or from not keeping the format.","Do not look only at memory size; estimate speed from how much is actually read per token (active parameters).","Line up local and cloud on four points: quality, cost, external transfer and control."]}],

    'minipc-hang-2026-04': [
      { h: 'It had frozen' },
      { p: 'On the morning of April 9, the mini PC at home (NUC14, Ubuntu 24.04) answered neither SSH nor ping (a signal that asks whether a machine is alive). The log stopped at 21:29 the night before. I had no alerts set up, so I did not know until the next morning.' },
      { p: 'I did have a cron (a scheduler that runs commands at set times) reboot every Monday before dawn. But when the OS freezes, cron freezes with it. I held the power button to force it off and on.' },
      { photo: 0 },
      { h: 'I thought it was out of resources' },
      { p: 'I decided it had frozen from running out of memory. When I checked, that was not it.' },
      {"table":{"head":["Item","Value at the time"],"rows":[["Memory","1.3GB of 15GB used"],["Disk","41GB of 1.8TB (3%) used"],["Temperature","CPU 49–51°C, NVMe 39.9°C"]],"num":[]}},
      { p: 'All three were normal.' },
      { h: 'I looked at the kernel log' },
      { p: 'dmesg (the command that shows the kernel\'s messages) had this line:' },
      { quote: '`Invalid critical threshold (-274000)`' },
      { p: 'The thermal threshold was coming in as -274°C, a value below absolute zero. The BIOS was passing a wrong value, and because of that the thermal management driver failed to start.' },
      { p: 'I concluded that a BIOS firmware bug had hung the kernel.' },
      { h: 'What I did' },
      { p: 'I updated the BIOS from 0020 to 0028. The 58GB USB stick had no FAT32 option in the default Windows format screen, so I made a separate 1GB partition with diskpart.' },
      { photo: 1 },
      { p: 'I turned on the hardware watchdog (wdat_wdt) so the machine reboots itself when it hangs. If systemd fails to send a signal for 30 seconds, the hardware resets it.' },
      { p: 'The Ubuntu HWE kernel (a newer kernel Ubuntu offers for newer hardware) blocks wdat_wdt by default. This is what it took to unblock it:' },
      { ul: ['Adding it to /etc/modules did not undo the block.', 'I commented out the blocking line in /lib/modprobe.d.', 'I added a postinst hook (a script that runs right after a package is installed) so a kernel update would not block it again.'] },
      { term: true },
      { h: 'I thought it was solved' },
      { p: 'A month later it started rebooting several times a day. That continues in the next post. So the cause in this post also remains unconfirmed.' },
      { h: 'The warning again in December' },
      { p: 'After I updated the BIOS to 0032 in December, the same warning still showed up.' },
      { ul: ['I left it on in that state for over 26 hours. It did not freeze.', 'I put full load on the CPU and memory for 30 minutes. It still did not freeze.'] },
      { p: 'So the April judgment, "it froze because of this bug", got weaker. This warning alone does not make it freeze. It may still matter only when combined with other conditions. Whether the warning went away after the April update to 0028 is not in the records.' },
      { next: 'Two things come first now:', nextUl: ['Read the kernel log before looking at resource numbers.', 'Read the BIOS release notes before suspecting the hardware.'] },
    ],

    'minipc-reboot-loop-2026-05': [
      { h: 'It kept rebooting after the fix' },
      { p: 'After updating the BIOS and adding the watchdog (a device that force-reboots the machine when it gets no signal for a set time) in April, reboots happened 1–5 times a day on May 9–12. The gap between reboots was about 2 minutes.' },
      { h: 'I tried to keep the logs' },
      { p: 'I decided the watchdog was resetting too fast for logs to be written. I raised 30 seconds to 120 seconds.' },
      { p: 'It did not work. Even at 120 seconds, no log was left. No clues were left:' },
      { ul: ['The last log line was an ordinary one, with no panic or oops (both are records the kernel leaves when it hits a serious error).', 'The kernel\'s own record (/sys/fs/pstore) was empty too.'] },
      { h: 'I looked at when it froze' },
      { p: 'The 2-minute gap was the 120-second watchdog plus boot time. The reboot was not the cause; it was the watchdog resetting the machine after it froze.' },
      { p: 'I checked the freeze times in Grafana:' },
      { ul: ['State at the time: almost idle', 'Hardware errors (MCE/EDAC): 0', 'CPU temperature: 52°C'] },
      { p: 'It was not load.' },
      { p: 'If it only froze while idle, I thought the CPU might be going into deep sleep (C6–C10) and failing to wake up.' },
      { h: 'I kept sleep shallow' },
      { p: 'I added `intel_idle.max_cstate=2` (an option that lets the CPU use only sleep levels up to 2) to GRUB and was waiting for a reboot. The record ends there. I did not write down whether it worked.' },
      { term: true },
      { h: 'In September I looked the other way' },
      { p: 'I had not used the mini PC since May. When I went over the problem again in September, I thought it was a power problem. I thought of lowering power use, but the BIOS did not have that option.' },
      { p: 'The May diagnosis lived only in another repository, and in September I did not see it. If it froze while idle, lowering power was the opposite direction. I was looking for a different answer without having understood the problem.' },
      { h: 'What I remembered in December' },
      { p: 'Going over it again in December, I remembered one more thing. Separately from May, the mini PC once shut off suddenly while running E2E tests (browser + Docker). I did not write down the date.' },
      { p: 'Each time it shut off, it came back on by itself. When power or heat cuts a machine off, it usually stays off. So this too looks more like the OS freezing and the watchdog resetting it. Two candidates remain for freezing under load:' },
      { ul: ['Memory ran short, swap (using disk in place of RAM when RAM runs short) went wild, and the watchdog signal was not sent in time.', 'The graphics driver (i915) hung.'] },
      { p: 'I checked the power adapter too:' },
      { ul: ['Adapter: 19.0V 3.42A 65W', 'Label on the bottom of the mini PC: 19V 3.42A 65W'] },
      { p: 'The specs match. Whether it has worn out or the jack makes poor contact is still unknown.' },
      { next: 'Two rules:', nextUl: ['When reboots repeat, first check whether it is "a reset after a freeze".', 'Keep diagnostic records in one place.'] },
    ],

    'lab-vm-web-terminal-2026-10': [
  {
    "h": "I wanted to open a practice shell in the browser"
  },
  {
    "p": "My Linux study app (linux-daily) is for memorizing commands with cards. I needed somewhere to actually type them, so I made an Ubuntu VM (lab-vm) on Hyper-V (the virtual machine feature built into Windows) on my Windows PC at home. I wanted to open its terminal straight from the app's practice tab."
  },
  {
    "p": "A browser cannot open SSH directly, so I needed a web terminal (ttyd). Cloudflare Tunnel, which gives a public address, would have meant moving my domain's DNS, so I dropped it. Above all, there was no reason to put a shell on the internet."
  },
  {
    "ol": [
      "I made a private network for my own devices only with Tailscale (a tailnet).",
      "ttyd listens only on 127.0.0.1 (an address only the machine itself can reach) inside the VM.",
      "`tailscale serve` exposes it over HTTPS only inside the tailnet. The Tailscale identity stands in for a login.",
      "The VM firewall (ufw) allows only `tailscale0`."
    ]
  },
  {
    "p": "The app server (Vercel) never reaches the home VM. The browser on my device opens the VM directly. At this point the tailnet had just two devices: the MacBook and the VM."
  },
  {
    "h": "When I added the home PC, the VM could see it"
  },
  {
    "p": "The next day I added my home Windows PC to the tailnet so I could use the practice tab there too. Right after, I probed the PC's ports from the VM terminal. 445 (file sharing) and 3389 (remote desktop) were open."
  },
  {
    "p": "The initial policy let every device in the tailnet reach every other. A VM where I install and break things for practice could open connections to my own PC."
  },
  {
    "h": "I fenced the VM in with Tailscale policy"
  },
  {
    "ul": [
      "I gave the VM the tag `tag:lab`. A tagged device is owned by the tag instead of my account.",
      "I left one access rule (grant): \"my account's devices → anywhere\". Connections starting from a tagged device have no rule allowing them, so they are blocked.",
      "In the policy file's tests I wrote \"VM → home PC 445 and 3389 must be denied\". If a later policy edit breaks this, it will not save."
    ]
  },
      {photo: 0},
  {
    "p": "Probing again, the VM could no longer reach the home PC on 445 or 3389, could not ping it, and could not reach SSH (22) on the MacBook. The VM web terminal still opened from both the MacBook and the home PC."
  },
  {
    "h": "But there was one more path"
  },
  {
    "p": "The VM is also attached to Hyper-V's Default Switch, the virtual switch through which the home PC shares its internet over NAT (a way for several devices to share the internet through one address). Probing the home PC's gateway address on that path, 3389 was still open. Tailscale policy only covers connections inside the Tailscale network. The virtual switch was a separate path."
  },
  {
    "p": "I added a rule to the home PC firewall blocking 3389, 445, 139, 5985 and 5986 (WinRM) coming in from that virtual switch. Probing again, all four ports (3389, 445, 139, 5985) timed out. The VM's internet (HTTPS and DNS) still worked."
  },
  {
    "term": true
  },
  {
    "h": "Traffic between practice VMs got its own network"
  },
  {
    "p": "Later I made two more Rocky VMs for RHCSA (the Red Hat Linux administrator certification exam) practice. Practice that passes between VMs (remote logging, NFS shares) runs on an internal-only switch (lab-net, 10.10.0.0/24) with no link to the outside. Only work that needs the internet goes out through the Default Switch."
  },
  {
    "p": "I made one mistake here. I ran the address command meant for one VM on another VM as well, which created two connections with the same name and clashing addresses on that VM. I deleted every connection with that name and made it again."
  },
  {
    "h": "Still open — name resolution sometimes stops"
  },
  {
    "p": "In November all three VMs hit `Could not resolve host` at once. Ping by IP still worked. The Default Switch's DNS proxy is handled by the home PC's Internet Connection Sharing service (SharedAccess), and it had stopped. Starting the service again fixes it."
  },
  {
    "p": "It came back a few times after that. I still do not know what makes it stop. I wrote the way to tell it apart (ping by IP works, only names fail) and the check order into the app's practice tab, and fix it that way each time."
  },
  {
    "next": "When I add a device to a private network, I first probe what the new side can reach on the existing devices.",
    "nextUl": [
      "Private-network policy and a virtual switch are different paths. Check both.",
      "Still to do: find what makes DNS stop. The practice shell also goes down whenever the home PC is off, so move it to a machine that stays on."
    ]
  }
],

    'vercel-deploy-quota-2026-11': [
      { h: 'I pushed, and nothing changed' },
      { p: 'On November 2, I pushed 20 new questions to a study app. They were in GitHub but did not show up on the site. There was no build error (an error in the step that turns the code into the site).' },
      { photo: 0 },
      { h: 'I thought each app had its own limit' },
      { p: 'It had hit the free plan\'s deploy limit. I had two things wrong about that limit:' },
      { ul: ['Scope: I thought it was per app. The official table said the whole team. Splitting apps still counts from the same bucket.', 'Reset: I thought it reset at midnight. In reality it is a rolling "last 24 hours".'] },
      { photo: 1 },
      { h: 'I counted' },
      { p: 'There were 116 deploys in the last 24 hours.' },
      {"table":{"head":["App","Deploys in the last 24 hours"],"rows":[["linux-daily","97"],["jp-vocab-app","14"],["cert-daily","3"],["others","2"]],"num":[1]}},
      { p: 'linux-daily alone made 97 of the 116, about five sixths. I was committing every time I edited a file, and every commit (one recorded bundle of changes) was a deploy. Uploading through the web made one commit per folder.' },
      { h: 'What I did' },
      { p: 'I settled on two things:' },
      { ul: ['Rule: check locally, bundle the changes into one commit, and push once.', 'Monitor: a GitHub Actions (a GitHub feature that runs scripts for you on a schedule) job counts the deploys in the last 24 hours every 2 hours, and opens an issue that emails me if there are 80 or more.'] },
      { h: 'A rule and a monitor together' },
      { p: 'One catch: the number counted from the list and the number Vercel actually counts sometimes differ (a deploy once went through at 121). The monitor is only an early warning.' },
      { next: 'When I see a limit, first check two things:', nextUl: ['Counted for whom?', 'When does it reset?'] },
    ],

    'vercel-token-403-2026-11': [
      { h: 'A 403 before dawn' },
      { p: 'The deploy-limit monitoring workflow failed on its scheduled run before dawn on November 3 with `HTTP 403 Forbidden` (the server got the request but refused to allow it). Manual runs 1–3 earlier had succeeded. The day before, I had swapped the token from a one-year one to one that never expires.' },
      { photo: 0 },
      { h: 'I thought it lacked permissions' },
      { p: 'I decided the new token\'s scope was too narrow. But the manual runs had succeeded. Scope was not the problem.' },
      { h: 'I lined up the times' },
      { p: 'I put the two times side by side:' },
      { ul: ['16:54: the GitHub secret (an encrypted setting the workflow reads when it runs) was last edited.', '17:01: the new token was created.'] },
      { p: 'I had changed the secret 7 minutes before the token existed.' },
      { p: 'The secret held the old one-year token. I had deleted that token when replacing it with the new one. The new token had never been used: its last-used time in Vercel was the same as its creation time.' },
      { h: 'It worked' },
      { p: 'This is how I checked it:' },
      { ol: ['I saved the new token into the secret again.', 'I confirmed the secret\'s edit time was after the token\'s creation time.', 'I saw the API return 200 (a normal response).'] },
      { p: 'I did not print the token value.' },
      { next: 'When swapping tokens, do it in this order:', nextOl: ['Create the new token', 'Save the secret', 'Check the edit time', 'Delete the old token'] },
    ],

    'minipc-revival-2026-12': [
      { h: 'Switched on after seven months' },
      { p: 'I decided to turn the mini PC back on. I had not used it since May. With a USB KVM (NanoKVM-USB), I connected its screen and keyboard to Chrome on my MacBook.' },
      { photo: 0 },
      { p: 'The existing Ubuntu came up to the login screen without rebooting.' },
      { h: 'I tried to rescue the old records first' },
      { p: 'Before formatting, I tried to get the old reboot records and notes out.' },
      { ol: ['I looked for the account password in my password manager. It was not there.', 'I opened the disk read-only with the install USB\'s rescue mode (it boots from the USB instead of the installed system, to look at the disk). The notes folder I was looking for was nowhere on the disk.', 'I gave up there and formatted.'] },
      { p: 'The reboot history after May can no longer be checked.' },
      { h: 'Updated the BIOS and installed fresh' },
      { p: 'I updated the BIOS from 0028 to 0032. It did not shut off during the update.' },
      { p: 'The next day\'s boot log showed that the "-274°C" firmware warning from April still appeared on 0032. Updating the BIOS did not remove it.' },
      { photo: 1 },
      { p: 'Two things got in the way when using the KVM from the MacBook.' },
      { ul: ['F keys only reached the KVM with fn + F2 / F7 / F10.', 'Pasting into the KVM web screen turned everything into capital letters, so I typed short commands by hand.'] },
      { p: 'I installed Rocky Linux 10.3 Minimal.' },
      { ul: ['I deliberately left out the watchdog (a feature that reboots the system automatically when it hangs) settings so they would not blur the cause.', 'First login was at 20:45.', 'Minimal has no dmidecode (a tool that reads BIOS and hardware info), so I read the BIOS version from /sys.'] },
      { term: true },
      { photo: 2 },
      { h: 'Still watching' },
      { p: 'Over about an hour and a half of firmware, rescue mode and install, it never shut off or rebooted. That is one observation. After that I started a test where it is left on for 24 hours doing nothing. The pass condition changed twice after that; it is written down below under "How it changed". If it happens again, I replace the machine.' },
      { p: 'The results:' },
      { ul: ['24 hours idle: on for over 26 hours, 0 reboots.', '30 minutes of full load: 0 shutdowns. The highest temperature was 72–74°C.'] },
      { p: 'There was a catch, though. Installed as Minimal, it had no graphics firmware, so the GPU was off. The deep power saving on the display side did not turn on either. It may have been stable then only because its sleep was shallow (a guess). When I installed the firmware on December 19, the share of time the graphics side spent in power saving went from 0% to 99.9%.' },
      { p: 'When it shut off during E2E (tests that run things start to finish, like real use) before, the GPU was on. So I set an order for checking, and the first two steps are done:' },
      { ol: ['I changed nothing until December 19. There were 0 reboots in 8 days and 12 hours.', 'On December 19 I installed the graphics firmware (intel-gpu-firmware) and rebooted once.', 'Keep watching until December 28.', 'I decided not to recreate the E2E situation. Instead, if it passes, I will move the practice terminal and monitoring to this mini PC and watch for a week to see that it does not reboot.'] },
      { next: 'Put the account password in the password manager on the day the server is installed. That way it can be opened on the day it breaks.' },
    ],


    'neon-region-migration-2026-11': [
      { h: 'The first screen was slow' },
      { p: 'The apps are used in Korea, but the DB was in the US. When cert-daily had been idle for a while, its first screen took 2.4–2.9 seconds.' },
      { h: 'Moved the DB to Singapore' },
      { p: 'Neon has no Korea region, so I picked nearby Singapore. I moved the app server functions to Singapore (sin1) too. I moved 3 apps (cert-daily, linux-daily, jp-vocab-app) like this:' },
      { ul: ['Copy: pg_dump → pg_restore (a tool that dumps a DB to a file, and one that restores from that file) from WSL (Linux running inside Windows) Ubuntu. One old DB was PostgreSQL 17, so I had to bring the client up to 18.', 'Compare: per-table row counts, sequence values (the counters that number new rows) and row hashes (fingerprint-like values computed from each row\'s contents) between the old and new DB. Every table of all 3 apps matched.', 'Connect: in Vercel I disconnected the old DB and attached the new one. The environment variable names were the same, so I did not change any code.', 'Backup: the S3 backup I had built three days earlier was pointing at the old DB URL. Before deleting the old DB, I switched the backup URL to the new DB too.'] },
      { term: true },
      { h: 'One stayed slow' },
      { p: 'First-screen times after the move:' },
      { ul: ['cert-daily: down to about 290ms.', 'linux-daily: still 4.5–6.6 seconds.'] },
      { p: 'At first I decided its first screen was slow because it called the API 17 times in sequence. That came from reading the code. It was wrong. Measuring in a real browser showed this:' },
      { ul: ['There were 4 rounds of calls, not 17.', 'The 4.5 seconds included a background re-download that ran 3 seconds after the first screen had finished drawing. I fixed that separately.'] },
      { next: 'Two rules:', nextUl: ['Measure first, before guessing the slow part from the code.', 'When moving a DB, move everything that points at it (backups, monitoring) too.'] },
    ],

    'backup-old-db-2026-12': [
  {
    "h": "There was no copy"
  },
  {
    "p": "My 5 study apps collect records like card progress, wrong answers and questions. That data cannot be recreated. The DB (Neon Free) could only roll itself back 6 hours. If I noticed a mistake a day later, there was nowhere to go back to. Copies outside the platform: 0."
  },
  {
    "h": "To S3 every night"
  },
  {
    "p": "Every night at 03:40, GitHub Actions takes a pg_dump (a tool that dumps a DB into one file) of each app and uploads it to S3 together with per-table row counts."
  },
  {
    "p": "To keep AWS keys out of the repository, I used a GitHub OIDC role (a way to get short-lived permissions on each run instead of storing a key), with narrow permissions:"
  },
  {
    "ul": [
      "It can only be used from this repository's main branch.",
      "It only allows list, read and write on a single bucket. No delete permission.",
      "Only S3 lifecycle rules delete anything (daily copies 35 days, monthly copies 400 days)."
    ]
  },
  {
    "p": "I set up alerts too:"
  },
  {
    "ul": [
      "A failure opens an issue and sends an email.",
      "The next success closes the issue by itself.",
      "A billing alert is set at $1 a month."
    ]
  },
  {
    "h": "A backup is only a backup once it is restored"
  },
  {
    "p": "Dumps piling up and being able to restore from them are different things. On the 3rd of every month, the latest dump is restored into a temporary Postgres and the row counts are compared with those at dump time."
  },
  {
    "p": "The first backup succeeded for all 5 apps. The first restore test matched row counts for all 5."
  },
  {
    "photo": 0
  },
  {
    "h": "A month later, only one failed"
  },
  {
    "p": "In the scheduled backup on December 10, only linux-daily failed. The other 4 succeeded."
  },
  {
    "p": "The backup was set to run at 03:40, but that day it actually ran at 16:53. GitHub scheduled runs sometimes start late."
  },
  {
    "quote": "`password authentication failed for user 'neondb_owner'`"
  },
  {
    "photo": 1
  },
  {
    "h": "I thought the password had changed"
  },
  {
    "p": "I assumed the password had changed. But it had succeeded up to the day before. I had to look at what changed between yesterday and today."
  },
  {
    "h": "I lined up the dates"
  },
  {"table":{"head":["Date","What happened"],"rows":[["November 9","The backup URL (secret) was last edited"],["November 24","This app's DB moved to a new DB"],["December 9, 14:00","The old DB was deleted"]],"num":[]}},
  {
    "p": "From November 24, the backup was looking at the old DB. While the old DB was alive it could connect, so it \"succeeded\". Deleting it was what finally made it fail. The two weeks of backups in between were probably copies of the old DB, not the one actually in use (I did not open them)."
  },
  {
    "p": "When I moved the DBs on November 9, I changed the backup URL the same day. When I moved this one app again on November 24, I missed that step. It lived only in my memory."
  },
  {
    "h": "Why the drill did not catch it"
  },
  {
    "p": "The monthly restore drill checks that the restored row counts match the counts written at dump time. It does not check which DB the dump came from. A dump of the old DB restores just as well and its row counts match too, so the drill could pass with the wrong target. \"Can it be restored?\" and \"Did it capture the right thing?\" were different questions."
  },
  {
    "h": "Fixed the URL"
  },
  {
    "p": "I got the current URL from the DB service API and refilled the secret. A manual backup of all 5 succeeded, and the failure issue closed by itself."
  },
  {
    "h": "So it is not missed again"
  },
  {
    "p": "Right before the backup, it now reads \"the ID of the DB each app is currently attached to\" from the Vercel API and matches it against the ID written on the backup URL line. If any of these is true, it fails:"
  },
  {
    "ul": [
      "The IDs differ.",
      "An app is missing from the list.",
      "The API cannot be read."
    ]
  },
  {
    "p": "I tested it with deliberately wrong values:"
  },
  {
    "ul": [
      "The app with the old ID: caught.",
      "The app with its line removed: caught."
    ]
  },
  {
    "p": "That test also showed that the DB of a dashboard app (hub) I had built ten days earlier had never been on the backup list at all. I added it as the 6th."
  },
  {
    "term": true
  },
  {
    "photo": 2
  },
  {
    "p": "There is a limit. If only the ID on a line is fixed and not the URL, it will not catch it. So the ID and the URL are taken together from the same API response."
  },
  {
    "h": "Still left"
  },
  {
    "p": "Two things remain."
  },
  {
    "ol": [
      "I made everything by hand in the AWS console. Rebuilding it depends on memory.",
      "I set it up with the root account. The root account is the top-level account with every permission."
    ]
  },
  {
    "next": "When a backup says \"success\", first check that it succeeded against the right target.",
    "nextUl": [
      "Build it as code (Terraform, a tool that builds infrastructure from settings written in code files).",
      "Do not work as the root account."
    ]
  }
],
    'disk-full-auto-archive-2026-06': [
      {h: "The job died halfway"},
      {p: "On June 1, a satellite data processing job on a processing server at work stopped at step 14 of many. The error said there was no space left to write."},
      {quote: "`ENOSPC: No space left on device`"},
      {p: "At first glance it looks like a processing problem. But df (a command that shows disk usage) showed that /home, where the work area lives, was 100% full."},
      {h: "Intermediate output had piled up"},
      {p: "Each run of a processing job leaves tens to hundreds of GB of intermediate output. There was no rule for cleaning up after finished jobs, so the local NVMe kept filling up."},
      {p: "Deleting by hand with rm did not look like the answer. It is hard to tell which folders are still in use."},
      {h: "I decided to move, not delete"},
      {p: "I wrote a script that moves only folders nobody has touched for a while to the NAS, in this order:"},
      {ol: ["Copy to the NAS with rsync (a file-copy tool that compares against the original).","Check that the copy is the same size as the original.","Delete the local original only if it is.","Leave a symbolic link (a shortcut pointing to another location) at the old path pointing to the NAS."]},
      {p: "If any step fails, the local original stays and the folder is skipped."},
      {p: "I also set what it never touches:"},
      {ul: ["Folders modified within a set period (7 days by default)","Folders that look like they are in use right now","Folders on an exclude list, such as job lists and logs"]},
      {p: "If free space is still below a threshold (300 GB by default) after moving, a \"pressure mode\" moves more, oldest first, regardless of age. Copies to the NAS run at low priority with nice, ionice (commands that push CPU and disk use to the back of the line) and a bandwidth limit."},
      {h: "Pressure mode was the most dangerous part"},
      {p: "After building it, I found that pressure mode skipped the age check. That means a folder being written right now could be moved. A full disk is the busiest moment, so this was a bug that would fire at the worst possible time."},
      {p: "I changed it so folders modified in the last 60 minutes are always protected, even in pressure mode. lsof +D, which I used to detect folders in use, was far too slow on large folders, so I replaced it."},
      {h: "Switched on in \"report only\" mode"},
      {p: "A systemd timer (Linux's built-in scheduler that runs a job at a set time) runs it every day at 04:00. The default is DRY_RUN=1: it only logs what it would move and moves nothing. I noted that it was safer to read the logs for a few days before switching to real moves."},
      {p: "The limits that remain:"},
      {ul: ["Matching size does not guarantee matching content. It is not a checksum comparison.","Between deleting the original and creating the link, the old path is briefly empty. A process reading that path at that moment can fail.","There is no record of when it was switched to real moves. Two weeks later the same kind of disk problem happened on another server, and what state the timer was in then was not recorded either."]},
      {next: "Next time:", nextUl: ["When processing suddenly dies halfway, look at df -h first.","Start automatic cleanup in \"report only\" mode, but always write down the date it is switched to real mode.","Get an alert before the disk fills up."]},
    ],

    'shared-disk-db-crash-2026-06': [
      {h: "The dashboard went blank"},
      {p: "On June 15, the processing results dashboard we used at work went completely dark. The health check API said the DB was down, and the DB container kept starting and dying."},
      {quote: "`/health → db: false`"},
      {p: "It was not CPU or memory. /home (1.7 TB) on a server shared by more than five people was 100% full. The PostgreSQL data sat on that same /home, so it could not write its WAL (the change log a DB writes before it changes data) and stopped."},
      {p: "Two weeks earlier, a processing job had died because the disk filled up. This time the DB died with it."},
      {h: "I deleted only what could be recreated"},
      {p: "In a hurry, I picked what was safe to delete. The test was \"can it be made again?\""},
      {ul: ["283 GB of processing intermediate output — the final results were stored separately.","20 GB of validation experiments we had decided to discard","13 GB of intermediate output from a cancelled job — rerunning it makes exactly the same thing."]},
      {p: "/home came down to 49% (805 GB free). When I restarted the DB container, it recovered on its own."},
      {p: "But the amount deleted (316 GB) does not explain dropping to 49%. It may include old, large data moved to the NAS and deleted locally that same day (a guess). The records do not confirm it."},
      {h: "The backup had been failing quietly"},
      {p: "The scarier part came next. A timer took a pg_dump (a tool that dumps a DB to a file) to the NAS every day at 03:30. But the backup that morning, while the disk was full, failed and left only an empty file. There was no alert that it had failed."},
      {p: "In the end I took a pg_dump -Fc by hand (181 MB) and just barely got a copy. Some results existed only in the DB and nowhere as files, so the backup was the last line protecting that data."},
      {p: "\"The timer is enabled\" and \"the backup happened\" turned out to be different things."},
      {h: "Two more things from the same day"},
      {p: "Moving old, large data (468 GB) to a remote NAS got stuck. Sending it as one big tar (many files bundled into one) dropped the CIFS (Windows-style network file sharing) session at 101 GB. On a link with about 100 ms of latency, one huge write could not hold up. I split it into two rsync stages, file by file and resumable."},
      {p: "I lowered the job concurrency limit from 2 to 1, but two jobs kept running together. The setting I changed in the code was not actually used anywhere. The real limit was a number hard-coded inside the SQL that picks up jobs. When the same setting lives in two places, you end up changing the one nobody uses."},
      {h: "I never got to isolate the DB"},
      {p: "The DB needs to be separated from the shared partition, because when someone fills the disk, the DB dies with it. I compared the options:"},
      {ul: ["Move it to root (/) — isolated, but only 74 GB free.","Add a dedicated disk — the best option.","Put quotas (per-user disk limits) on other users — isolation and capacity together."]},
      {p: "The decision was to keep things as they were. Processing was later moved to another server, which removed the main thing filling the disk. Splitting the processing server from the DB server was, in effect, the first layer of isolation. The disk itself is still shared, though."},
      {p: "On November 12, all the IT equipment moved to the server room in the new office building, and since the server IPs moved to the new network on December 3, only designated people can enter that room. Adding a dedicated disk, the option I thought was best, is no longer something I can do myself, even if I want to."},
      {next: "Next time:", nextUl: ["Put the DB on a dedicated area from the start.","Get an alert before the disk fills up.","Check backups by file size and by restoring, not by \"did it run\".","Keep settings like limits in exactly one place."]},
    ],

    'nas-slow-source-2026-06': [
      {h: "A NAS that was unstable now and then"},
      {p: "At work there was a NAS (QNAP) that had long been thought of as \"unstable now and then\". A deployment document even said it had been left out for that reason. When I started cleaning up the infrastructure, I chose to tackle this first."},
      {p: "First I put ping and port monitoring (Uptime Kuma) on 8 servers. Then I ran a load test that kept writing large files to the NAS, one stream at a time."},
      {h: "I thought the disks or the network card had failed"},
      {p: "Under load the NAS looked very slow. I suspected two things:"},
      {ol: ["A failed disk or a failed RAID (several disks combined to act as one)","A failed network card (Realtek RTL8125 2.5G). Many people say this chip gets unstable under load."]},
      {h: "Measurements ruled out both"},
      {p: "The NAS resource monitor showed disk IOPS (reads and writes per second) near 0 even under load, with normal latency of 2–11 ms. The storage pool was healthy too. The data was not even reaching the disks."},
      {p: "It was not the network card either. At idle, ping was the same as another healthy server (about 12 ms on average, 0% loss), and a fast wired server could send tens of MB per second. I had mistaken a \"ping 94 ms\" taken under load for the normal value."},
      {h: "The slow side was the sender"},
      {p: "Changing the sender changed the numbers completely:"},
      {"table":{"head":["Measured from","Speed"],"rows":[["From a Wi-Fi laptop","about 0.1 MB/s"],["From a server on a slow network","about 0.185 MB/s"],["From a wired server with NVMe","8.9–47 MB/s"]],"num":[1]}},
      {p: "Switching the source from the server on the slow network to the wired NVMe server made it about 50–250x faster (0.185MB/s → 8.9–47MB/s). The bottleneck was the measuring side, not the NAS. It later turned out that the slow server had been moved to another network during network separation work. Moving it back made it about 50x faster. The modest write speed looks like the cost of RAID5 parity (check data that lets it rebuild if one disk fails) and a low-power CPU (a guess)."},
      {p: "Still, inside one switch, ping is usually under 1 ms. 12 ms suggests there may be routing or a VPN hop in between. So \"the fast wired server\" should only be read as \"much better than the slow server\". I did not check the path at the time, and with the NAS gone it can no longer be checked."},
      {h: "Three measurement traps"},
      {ol: ["dd across the network reports cache speed. (dd is a command that copies raw data as-is.) Without oflag=direct (an option that writes straight to disk, skipping the cache) it showed \"9.0 GB/s\". The real speed came from the receiver's resource monitor (about 10 MB/s received).","Measure from a slow place and a healthy target looks guilty. Cross-check once more from a fast place.","It is easy to mistake a number taken under load for the normal one. Measure again at idle."]},
      {h: "I never tested the shutdowns"},
      {p: "The slowness was explained, but the original \"unstable now and then\" was something else. Sending a single file to this NAS was fine. But once it started handling several jobs at once, it suddenly shut down."},
      {p: "My load test kept writing one large file. So it never created that condition. \"The NAS is fine\" is only true as far as \"single-stream speed is fine\"."},
      {p: "At the time I left monitoring running to catch the next occurrence. Nothing was caught. The NAS has since been removed, so it cannot be tested again. I never found out why it shut down."},
      {next: "Next time:", nextUl: ["Check the measuring side before the suspect.","Rule out hypotheses one at a time, each with a measurement. Strong circumstances are not proof.","For \"unstable now and then\", first ask when it happens. Test by recreating the condition that triggers it (several jobs at once)."]},
    ],

    'raid5-storage-build-2026-06': [
      {h: "The data sat behind a slow network"},
      {p: "Satellite data was kept on a workstation another team used and on the NAS (a file storage device reached over the network) attached to it. Speed used to be fine."},
      {p: "Then the IT team carried out network separation work. I do not know exactly how they did it. Afterwards the network our computers were on and that workstation's network were split, and speed dropped to about 9MB/s."},
      {p: "Saving and fetching data still worked. The problem was speed. It was far too slow to pull stored data and run analysis. I asked the IT team to improve it for quite a long time, but nothing moved because they were busy with other work. I could not wait any longer, so we decided to look for another way."},
      {h: "I built storage on a workstation on the same network"},
      {p: "A workstation on the same network as the analysis servers had four unused 10TB disks in it. Being on the same network, data moved quickly. I combined the four disks into an mdadm (the Linux tool that combines several disks into a RAID) RAID5."},
      {ul: ["Usable capacity: about 27 TiB (one disk's worth goes to parity for recovery)","It survives one disk failure.","Formatted as ext4 (a common Linux file system) and tuned to the RAID layout.","/etc/fstab (UUID · nofail) and mdadm.conf make it come back automatically after a reboot.","Shared over NFS (a way to use another server's disk over the network as if it were local) to two processing servers."]},
      {p: "Writes reached 465 MB per second. The initial sync took about 10 hours, but the array was usable during it."},
      {h: "I started moving data off the slow places"},
      {p: "The order was changed so new downloads go to this RAID first. To avoid downloading existing data again, the \"does it already exist\" check looks at all four stores."},
      {p: "I started moving the 2018-and-later data (about 19–24TB) from that slow NAS to the RAID. It had to cross the slow network, so at about 7.5MB/s it was a 30–40 day job. Whether it finished is not clearly recorded."},
      {p: "The paths of moved data were switched by a script. It only switches entries that really exist on the RAID, so running it repeatedly during the move was safe."},
      {h: "What I did not know then"},
      {p: "I picked RAID5 because it is reasonably safe and loses little capacity. It uses 75% of the raw space. RAID6 and RAID10 use 50%."},
      {p: "What I did not know then was the risk of a rebuild:"},
      {ul: ["When one disk dies, you put in a new one and the array reads the other three from start to finish to rebuild it.","With 10 TB disks, that takes at least half a day, and more than a day while serving.","During that time there is no protection. One more dead disk or an unreadable area can lose the whole array.","Disks bought together age together. When one goes, the others are weak too."]},
      {p: "I did not keep a backup either. There was no space for one. RAID only protects against disk failure. It does not protect against accidental deletion, overwrites, ransomware or damage to the array itself. The original data stored here can be downloaded again from where it came from (a guess), so it was on the side that could survive without a backup."},
      {p: "I did not set up disk failure monitoring at the time either. I only added it months later."},
      {next: "If I did it again:", nextOl: ["Separate originals that can be downloaded again from results that cannot be recreated, and keep a copy of at least the results on another device.","Set up disk failure alerts first (mdadm monitor mail or a monitoring alert).","With 10 TB-class disks, consider RAID6 even if it costs some capacity."]},
    ],

    'monitoring-stack-2026-06': [
      {h: "We only knew once it was full"},
      {p: "The data processing servers at work had stopped before because their disks filled up. I had built an automatic cleanup that moves old files to the NAS (whether it was in the mode that really moves them is not recorded), but nothing warned us in advance."},
      {p: "Instead of a new study project, I decided to instrument the servers that were already running."},
      {h: "I tried to install it one way"},
      {p: "The targets were mixed:"},
      {ul: ["3 Linux servers (2 of them could run docker)","1 Windows storage server","1 NAS"]},
      {p: "Each server was different, so one method (docker compose) could not install it everywhere. One server was not in the docker group and had no sudo. The NAS and Windows could not run node_exporter (a program that collects and exposes a server's CPU, memory and disk stats) at all."},
      {h: "I installed it differently on each server"},
      {"table":{"head":["Server","How it was installed"],"rows":[["Servers with docker","node_exporter as a container"],["The server with neither docker nor sudo","A binary + crontab @reboot (runs automatically at every reboot)"],["Windows","windows_exporter"],["NAS","snmp_exporter, reading over SNMP"]],"num":[]}},
      {p: "I put the monitoring core on a GPU server. The processing jobs use the GPU and leave memory and cores free, so I judged it would not affect them. I gave it its own compose and network so it would not mix with the existing app containers. The mail password went into a separate file, out of the config and out of git."},
      {h: "Five traps"},
      {ol: ["Grafana's default port 3000 was already taken (Grafana is the dashboard that draws metrics as graphs). I checked with ss -tlnp before starting and moved it to 4000.","windows_exporter was not being scraped. Its default port is 9182, not 9100. The firewall had 9100 open.","Alertmanager (the program that groups alerts and sends them out, for example by mail) could not read the password file (permission denied). The container runs as nobody, so 600 did not work; it needed 644.","Warnings for the same disk did not go away when a critical fired. An inhibit rule mutes the smaller alert for the same target while a bigger one is firing. Putting alertname in the inhibit rule's equal fails because the two names differ. I named them in source and target and left only server and location in equal.","The path to the company mail server could not be reached from the monitoring server. After checking MX and ports by hand, I sent through Gmail SMTP (587)."]},
      {h: "The mail arrived"},
      {p: "Every target was UP. A disk alert actually fired: one drive on the Windows storage server was at 98.9% and one shared storage at 99%. I confirmed delivery in two mailboxes."},
      {p: "After fixing the inhibit rule, disk alert mails for the same situation went from 8 to 4."},
      {p: "There was a side finding too: the same NAS was mounted at a different path on each server. I passed that on to the next job (unifying mounts)."},
      {next: "Next time:", nextUl: ["In a mixed environment, do not insist on one install method. First check what works on each server.","Check ports and file permissions before starting.","Do not stop at \"alerts arrive\"; check how many arrive."]},
    ],

    'nas-mount-standardize-2026-06': [
      {h: "There were three paths"},
      {p: "While organizing the server list (inventory) in Ansible (an automation tool that applies the same setup to many servers at once), I noticed something odd. One NAS was attached at a different path on each of the 3 processing servers."},
      {p: "Real data processing jobs ran on these servers. So I could not just say \"rename the path and done\"."},
      {h: "I decided whether to change all of it or just one"},
      {p: "Two other storages had the same path on all three servers and were used 138 times in the code. Changing those too would cost more risk than it was worth. So I unified only the one mismatched NAS to a single new path, and left a full rename for later."},
      {h: "I searched all the code before changing anything"},
      {p: "The same processing code was deployed with git on all three servers. I found every place that used the path that would change:"},
      {ul: ["Actually used at run time: one default path setting","Everything else: examples in documentation","The processing jobs themselves: only use other storage paths that were not changing"]},
      {p: "Only after confirming that a single place was affected did I go ahead."},
      {h: "I settled on NFS"},
      {p: "showmount -e showed what the NAS exported. Two servers could already attach over NFS (a way to use another server's disk over the network as if it were local) without changing the NAS settings. Only the third had to be added to the NAS's NFS allow list. So I unified all three on NFS, which saved me from digging up old CIFS (the Windows-style file sharing protocol) credentials."},
      {h: "One at a time, keeping the old one"},
      {ol: ["Trial on the first server: keep the old mount and only add the new path.","Apply the same steps to the second and third servers (fstab (the file listing disks to mount at boot) + mount with ansible.posix.mount, back up fstab, check data access).","After all three servers had the mount, change the path in the code once.","Finally, remove the old mounts."]},
      {p: "One server had neither internet nor git. I wondered whether that server would always need hand work, but I made a playbook (a file listing the steps Ansible should run) that packs the code with git archive on the control server and pushes it over the LAN, so it stays in sync automatically."},
      {h: "Things I ran into"},
      {ul: ["One server's fstab line was cut off in the middle and broken. And its actual mount was not from fstab but a read-only mount done by hand. I had to read the original line as it was before removing anything.","ansible.posix.mount with state=absent could not remove the hand-made mount or the broken line. I removed them directly with umount and lineinfile.","A space in the share name broke the arguments of an ad-hoc command. I quoted it in the playbook YAML."]},
      {p: "Later, in another lab, I learned one more thing: without the NFS client package, the mount does not work at all."},
      {quote: "`mount: bad option ... need /sbin/mount.<type> helper`"},
      {p: "It means the user-space helper (mount.nfs) is missing, not the kernel. Every server that mounts needs nfs-common on Debian/Ubuntu or nfs-utils on the RHEL family."},
      {next: "Next time:", nextUl: ["Before changing a path, find every piece of code that uses it.","Add the new one and verify before removing the old one.","Before removing something (an fstab line, a mount), read it as it is."]},
    ],

    'job-hang-thread-dump-2026-06': [
      {h: "It froze right away"},
      {p: "At work I was moving a satellite data processing job to a new server (32 cores, k3s). The job froze as soon as it started its first step. It neither finished nor died. I did this diagnosis together with an AI (Claude Code)."},
      {p: "Many Java threads were parked on futex (the Linux kernel feature threads use to wait on a lock), and the CPU was close to 0%."},
      {h: "I thought it was a deadlock from too many cores"},
      {p: "The same job ran fine on a test VM (12 vCPUs). Only the new server had 32 cores. So I guessed the parallel processing library got tangled because of the core count."},
      {p: "But it froze the same way with parallelism set to 1, and with the JVM limited to 12 cores. It was not a concurrency problem."},
      {h: "I ruled things out from the bottom up"},
      {p: "I stopped guessing and checked the possibilities one layer at a time:"},
      {ol: ["Disk: iowait (the share of time the CPU spent waiting on disk) 0.5%, 0 processes in D state (stuck waiting on disk or other I/O). Not the disk.","Network: 0 outbound connections in ESTABLISHED. So I ruled out the network. That call was wrong (more below).","Concurrency: it froze with parallelism 1. Not that.","Open file limit (nofile): running the container directly without k8s gave EMFILE (\"too many open files\") errors. But that came from the default of 1024 when started directly. Inside a k8s pod it measured 1,048,576. Not that."]},
      {p: "The test without k8s did not change just one variable. The file limit slipped in as a new variable and caused a different failure."},
      {h: "A thread dump gave the answer"},
      {p: "The JRE inside the container had no jstack. Instead I sent kill -3 (SIGQUIT) so the JVM would print a thread dump (a snapshot of what every thread is doing at that moment)."},
      {term: true},
      {p: "One thread was stuck while downloading a terrain data (DEM) tile. It was holding the tile lock, so all the other worker threads waited for that lock, and main waited for them."},
      {p: "Strictly speaking it was not a deadlock. There was no cycle of threads waiting on each other; a thread hung on I/O while holding a lock. The JVM's deadlock detection only catches cycles, so it said nothing. I had to follow the owner of the awaited lock myself."},
      {h: "The server had no way out to the internet"},
      {p: "The processing tool downloads the terrain tiles it needs from AWS while it runs. Tiles over the sea do not exist, so they return 404."},
      {ul: ["Test VM: internet works → the 404 comes back at once → treated as no data, and it moves on.","New server: outbound traffic (egress) was blocked → no response ever comes → it waits forever while holding the lock."]},
      {p: "Testing from the new server, AWS was unreachable. From another server it was reachable. Routing the traffic through a proxy fixed it."},
      {p: "Ruling out the network because of \"0 connections\" was the mistake. When outbound traffic is blocked, connections never get established in the first place. Zero connections was actually a sign of a network problem. Reading that signal backwards cost me days."},
      {next: "Next time I will do this:", nextUl: ["Take decisive evidence (a thread dump) before naming the symptom (\"deadlock\").","When checking the network, look not only at established connections but also at ones stuck trying to connect (ss -tanp state syn-sent) and at timeouts.","Change only one variable in an isolation test.","When moving to a new server, first check that it can reach the outside."]},
    ],

    'queue-backlog-10m-2026-07': [
      {h: "The last step never arrived"},
      {p: "The processing pipeline at work passes through three APIs. I was checking that it ran end to end, and the last step (the completion notice) never arrived."},
      {p: "Following it, I found 10,731,202 events piled up in the event queue (pgmq, on PostgreSQL, an extension that keeps a message queue inside the database). Real events were waiting behind ten million others."},
      {p: "Nobody noticed for two days. Node, disk and container monitoring were all green. There was no alert watching the queue inside the app."},
      {h: "Three things formed a loop"},
      {p: "The cause was three things locking together:"},
      {ol: ["Two days earlier, thousands of jobs had crashed at once. The jobs were closed as \"failed\", but their steps were left \"in progress\".","The poller checked \"in progress\" steps every 30 seconds and re-published a failure event. A poller is a program that checks state at fixed intervals.","The receiver saw the job was already finished and only skipped it. It did not close the step."]},
      {p: "So the same events came out again and again, about 470,000 an hour. As a side effect, the next API got about 130 requests per second."},
      {h: "I added part of the fuel"},
      {p: "This is the painful part. The day before, to tidy up dashboard numbers, I had run SQL that changed only the state of stuck jobs to \"failed\". It did not touch their steps. That SQL added 3,931 more steps to the loop."},
      {p: "A state machine (the rules that keep a job and its steps moving together) must not be changed halfway. Closing a job meant closing its steps too."},
      {h: "I fixed it in order"},
      {p: "I fixed it the same day, in this order:"},
      {ol: ["Cut the fuel: I closed 3,937 unfinished steps at once and recorded the reason. Run normally, the poller overwrote it within 30 seconds, so I ran it right after restarting the container, in the 30 seconds before the poller's first check.","Empty the queue: I purged it (10,764,867 at that point; it seems to have grown because re-publishing kept going in the meantime). Before that, I confirmed in the code that the poller re-publishes events for live jobs, so they would come back. Purging without that check could have lost real events.","Fix the code: the poller now leaves out finished jobs, and skipping now closes the step. I deployed after 1,589 tests passed, and re-published events after the deploy were 0."]},
      {term: true},
      {h: "I added an alert on the queue"},
      {p: "With a custom query in postgres_exporter (a program that exposes PostgreSQL's state as monitoring metrics), I turned the queue length into a Prometheus (the monitoring tool that collects metrics and fires alerts) metric and set alerts at 10,000 and 100,000."},
      {p: "\"Skip\" was not absorbing the problem. If you only drop the event and do not clean up its cause (the unfinished step), the sender keeps sending it forever."},
      {next: "Next time, from the start:", nextUl: ["When using a queue, measure its length and the age of the oldest message from day one.","Operational SQL follows the state rules too. Close the parent, close the children.","Before deleting in bulk, confirm in the code whether what you delete comes back."]},
    ],

    'alert-mail-storm-2026-07': [
      {h: "Alerts nobody read"},
      {p: "In June I set up early disk alerts for the servers at work. We no longer found out only after a disk was full. But a month later the opposite problem appeared. About 72 alert emails came a day, and nobody read them. Half the inbox was bounce messages."},
      {h: "I counted before raising thresholds"},
      {p: "With too many alerts, the urge is to raise thresholds (the levels at which an alert fires). Before that, I counted how many alerts had actually fired. It was 6. There were not too many alerts; one fact was being copied many times."},
      {h: "It was multiplying three ways"},
      {ol: ["Bounces: the company mail server had put the alert sender address on a block list and rejected it with 554 (the reply code a mail server uses to refuse delivery). Every alert brought one more bounce email.","Duplicates: two other servers mounted one disk of the storage server over NFS. The node_exporter (a program that collects and exposes a server's CPU, memory and disk stats) on all three servers reported \"the disk is filling up\" separately.","Re-sending: unresolved alerts were sent again every 4 hours."]},
      {p: "The record says it went from about 72 a day to 8. But multiplying the three factors as they are does not give those numbers. The record does not say whether several alerts were grouped into one email, so I could not confirm the exact arithmetic."},
      {h: "I cut one path at a time"},
      {ul: ["Bounces: I cut the recipients down to one personal address. The company address goes back in after it is on the allow list.","Duplicates: only mounts that view another server's disk over NFS go to a silent route (null receiver). Alerts from the server that actually owns the disk are still sent.","Re-sending: 4 hours became 12. Unresolved alerts come twice a day."]},
      {h: "So silencing would not mean switching monitoring off"},
      {p: "\"Silenced\" must not turn into \"monitoring off\". So before changing anything, I used amtool (a command-line tool for testing Alertmanager settings) to test where each label combination goes. I checked both the side that should be silent and the side that should get email."},
      {term: true},
      {p: "Alertmanager had its web reload feature turned off, so I made it reread the config with SIGHUP (a signal that tells a program to reload its config)."},
      {h: "Always-firing alerts: I removed the target itself"},
      {p: "In early August, one storage server gave up its compute role and became NFS-only. The cluster targets that had run on it disappeared, and a \"target down\" alert kept firing, emailing every 12 hours."},
      {p: "I did not cover this alert with a silence. I removed the monitoring targets themselves and kept what the server needs as an NFS server:"},
      {ul: ["Kept: node_exporter up (= the NFS server is alive), shared RAID usage alert","Removed: scraping of the cluster components that were gone, alert rules whose metrics no longer existed and would never fire, GPU metric targets"]},
      {next: "Next time I will look at it this way:", nextUl: ["With too many alerts, first count how many times one fact is copied.","A disk mounted over NFS shows up on every server that mounts it. Send disk alerts only from the owning server.","Bounces are part of the alert path too. Confirm that alerts are actually received.","Do not cover an always-firing alert with a silence; if the target is gone, remove the target."]},
    ],

    'nfs-hard-to-soft-2026-08': [
      {h: "The API server froze too"},
      {p: "On July 29, a storage server at work that served data over NFS rebooted every 1 to 6 minutes. That server was not the only problem. Processes on the API server that used the NFS got stuck in D state and stalled along with it."},
      {p: "The NFS mount was hard. A hard mount retries forever until the server comes back. Any process reading or writing that file gets stuck in D state (waiting on disk), and ordinary signals cannot free it."},
      {ul: ["Load shoots up while the CPU sits idle (load is the average number of processes running or waiting, and D-state ones count too).","API workers get stuck one by one until all of them stop."]},
      {p: "So when load is high and the CPU is idle, look at disks and network storage before the CPU."},
      {term: true},
      {h: "I fixed the host and thought it was done"},
      {p: "Right after the incident I changed the host fstab (the file listing disks to mount at boot) mount to soft (which gives up with an error after a set time if the server does not answer). I thought that was the end of it."},
      {p: "On August 24, while handling a storage-space alert, I opened the deployment settings (the compose file). The same NFS was also attached as a Docker volume, and that one was still hard. I had missed that attaching one NFS through two paths means managing the options in two places."},
      {h: "I switched the Docker volume to soft"},
      {p: "I set the options to soft,timeo=100,retrans=3. timeo is in tenths of a second, so that is 10 seconds. retrans is the number of retries before giving up. Over TCP, each retry waits 10 seconds longer than the last, so it gives up with an I/O error after about 100 seconds."},
      {p: "At first I calculated about 70 seconds, wrongly assuming the wait doubled each time. Later I reread the manual (nfs(5)) and corrected it to 100 seconds. I have not measured it."},
      {p: "Docker volumes had a trap. Volume options are fixed when the volume is first created. If you only edit the compose file and restart, the old options stay. So I did it in this order:"},
      {ol: ["Stop the service and remove the container.","Remove the volume made with the old options.","Start the service again so the volume is created with the new options.","Check that soft shows up in the kernel mount."]},
      {p: "After applying it, I checked reads, writes and a 200 response from the API."},
      {h: "Why I accepted the cost of soft"},
      {p: "Soft is not free. If the server drops for a moment, a file being written can break. The danger is a half-written file left looking like a normal one. This workflow already guarded against that in three layers:"},
      {ol: ["Write under a temporary name (.part) and rename when done. If it breaks midway, only the .part file is left.","Check the received data once more, separately.","The app's queue picks up failed jobs again."]},
      {p: "So I judged that \"one request sometimes fails and the queue retries it\" beats \"the whole API stops\"."},
      {h: "Another problem I saw that day"},
      {p: "The same day I also stopped a job that backfilled preview images. The code assumed an average of 2.7MB per image, but the real average was 4.6MB. Fetching them all would have gone past the remaining storage."},
      {next: "Next time, three things:", nextUl: ["If one NFS is attached through several paths, find every path when changing options.","Choose hard or soft by how the app handles failure. For an app without temporary-name writes or retries, hard may be right.","Check averages assumed in code against real measurements."]},
    ],

    'registry-gc-multiarch-2026-11': [
      {h: "It started with a disk warning"},
      {p: "The disk on the Windows server running the image registry at work crossed its 150GB warning. I had deliberately turned off the cleanup job (GC) for old images after an incident in late September. It was growing by about 2.8GB a day."},
      {p: "To turn cleanup back on, the registry had to be upgraded to 3.x. Before upgrading, I wrote a new check to confirm the images were really intact. That check showed the incident I had closed as \"restored\" in September was only half fixed."},
      {h: "What happened in September"},
      {p: "On September 28, I deleted 3,034 tags older than 30 days and ran the first GC. Space went from 166GB to 56GB. The next morning, looking at the results, I noticed something odd. For the Node base image, only 18 pieces of data were marked \"keep\", and all of them were nearly empty config files."},
      {p: "Following it up, most multi-arch images (one tag bundling separate images for each CPU type, such as amd64 and arm64) turned out to be broken. The GC job was turned off at once (the AI disabled it). Then I restored 1,872 missing pieces of data (23.5GB) from Windows shadow copies (VSS). A recheck said \"0 lost\". So I thought it was over."},
      {h: "What was broken"},
      {p: "A multi-arch image has three layers:"},
      {ol: ["A tag points to an index.","The index points to a child manifest (a list file saying which layers make up the image) for each platform (amd64, arm64 …).","The child manifest points to the actual layers."]},
      {p: "The GC in that version (2.8.3) got two things wrong:"},
      {ul: ["It marked only the index's children, not the layers the children point to. So the layers were deleted as \"unused\".","The option that deletes untagged items treated child manifests as untagged and deleted their link files. Even if the files remain, a request returns 404 (the \"not found\" response) without the link."]},
      {p: "The September restore only undid the first. I found the second on November 2."},
      {h: "Shallow checks missed it twice"},
      {p: "Both times, the check looked at shallower layers than a real pull does:"},
      {"table":{"head":["Check","What it looked at, and the result"],"rows":[["First check","Tag → top-level manifest → its layers only. The index has no layers, so it came out \"OK\""],["Check after the September restore","Also whether the child manifests and layer files existed. The files were there, so it came out \"OK\""],["November deep check","Down to the child manifests' link files. Here 417 missing links showed up"]],"num":[]}},
      {p: "Requesting the amd64 child of a damaged tag returned 404. A healthy tag returned 200 (the OK response). It had been impossible to pull since late September, for over a month."},
      {p: "No one noticed because CI runners (machines that automatically build and test code on every push) and servers held the damaged images in their local caches. The damaged ones included base images that CI uses. It would have blown up the moment a cache emptied or a new runner joined."},
      {p: "There was a confusing moment too. The \"healthy tag\" I picked for comparison was actually a single-architecture image, so every result looked like 404. Only after picking a healthy multi-arch tag under the same conditions did 200 and 404 separate."},
      {h: "I tried it on a copy first"},
      {p: "Instead of touching the production data (150GB) directly, I made a copy and tested in order. An AI (Claude Code) led the damage tracing, the check design and the copy-first verification flow, and I approved each step that touched production."},
      {ol: ["Copied the production data (about 40 minutes).","Restored the 417 missing links on the copy and reran the deep check. Damage went to 0.","Served the copy with the old version and ran real docker pulls. All 4 succeeded.","Served the copy with 3.1.2 and ran cleanup. It went from 150.7GB to 107.7GB, with 0 damage on the deep check and all 11 pulls succeeding.","In production, in the same order: restore links → switch to 3.1.2 → first GC."]},
      {p: "Restoring links only added files. I kept the list of added files as a CSV, so undoing it means deleting just those files. That meant the registry did not have to stop."},
      {p: "For the real pull test, I ran a temporary registry locally with the production data mounted read-only. It let me use the real client path without the production password."},
      {p: "The production switch took about 10 seconds of downtime, and the first GC 23 minutes. The 3.1.2 GC marked 81 pieces of data to keep for the same Node image. It now follows the children's layers."},
      {h: "What changed in 3.x"},
      {ul: ["The config file path changed, so I fixed the GC script arguments.","The 3.x image defaults were delete on, debug logs and an open debug port. I mounted a config with the same content as 2.x.","The password file (bcrypt) worked as is."]},
      {p: "A report that GC in 3.1.1 deletes data still in use is still open. It seems related to the Redis cache; this registry uses an in-memory cache, so I judged it does not apply (a guess). Instead, a deep check runs after every GC."},
      {next: "Next time, three things:", nextUl: ["exit 0 means \"the process ended\", not \"the data is safe\". Attach a deep check to the end of cleanup and report damage as a failure.","Check as deep as the service actually reads, and finish with a real docker pull.","When writing \"restored\", also write how deep the check went."]},
    ],

    'raid-disk-alert-cooling-2026-11': [
      {h: "Monitoring was running, but alerts had nowhere to go"},
      {p: "In June I built a RAID5 (several disks tied together so that one disk failing loses no data) from four 10TB disks on a storage server at work. I did not set up disk failure monitoring then. When I checked on November 9, this is what I found:"},
      {ul: ["The RAID monitor (mdadm) was running. But it was set to email root on failure, and the server had no program to send mail.","The disk health tool (smartmontools) was not installed at all.","A leftover line from the initial build (spares=1, meaning the array should have one spare disk) would have caused a false alarm every day.","The server had no internet and no internal mail relay."]},
      {p: "A monitor that \"is running\" and an alert that \"arrives\" turned out to be different things."},
      {h: "It only writes, and another server reads"},
      {p: "Since the server could not send alerts itself, I had them pulled from outside:"},
      {ol: ["The storage server only writes a line to a log file when something fails.","Another server with internet logs in over SSH every 5 minutes and reads new log lines and /proc/mdstat (a file where the kernel shows RAID status).","If there is a new line, it sends it to my phone through ntfy (a service that sends push notifications to a phone)."]},
      {p: "Two things came with it:"},
      {ul: ["If SSH fails 3 times in a row, a \"cannot connect\" alert arrives. Even if the whole server dies, I find out.","So alerts do not hang on a single config line, a missing disk is also checked separately through /proc/mdstat."]},
      {p: "I sent a test alert and confirmed it went all the way: RAID monitor → log → relay server → phone."},
      {photo: 0},
      {h: "Overheating went off right away, and I got the cause wrong once"},
      {p: "As soon as monitoring was on, two disks alarmed at 63°C and 66–67°C (the records differ). The other two were at 42–44°C."},
      {p: "The device names ran sda, sdb, sdc, sdd, and the middle two (sdb, sdc) were hot. So I concluded that \"the middle two are squeezed and cannot shed heat\". That was wrong."},
      {p: "The next day I opened the case. The disks sat two each in a left and a right cage. The hot two were in the left cage, far from the front intake fans and right in front of the power supply. sdX is just a name Linux gives in the order it finds disks at boot; it has nothing to do with the slot."},
      {photo: 3},
      {p: "The defect counters (reallocated, pending, uncorrectable sectors) were 0 on all four disks. It was not the disks; it was airflow."},
      {h: "I raised the fans and measured idle and load separately"},
      {"p":"I set the case fans (CHA_FAN) to Full Speed in the BIOS. At idle, the two hot disks dropped from 66°C to 52°C and from 63°C to 50°C, and the other two from 42–44°C to 36–38°C, then settled."},
      {photo: 4},
      {p: "Idle numbers alone could not say it was fine, so I ran a deliberate 60-minute read load:"},
      {ul: ["All 4 disks were read sequentially at the same time. Read only; no data was touched.","It would stop itself if any disk reached 56°C.","From minute 35 they settled at 55°C and 53°C. That touched the alarm line (55°C), and a real alert reached my phone."]},
      {"table":{"head":["Disk position","Before · idle","Full Speed · idle","60-min read load"],"rows":[["Left top","66°C","52°C","55°C"],["Left bottom","63°C","50°C","53°C"],["Right bottom","44°C","37–38°C","39°C"],["Right top","42°C","36°C","38°C"]],"num":[1,2,3]}},
      {photo: 1},
      {p: "Under load, the left two (55°C, 53°C) ran 14–17°C hotter than the right two (39°C, 38°C). The fan setting alone was not enough. I did not test write load because the RAID holds real data."},
      {h: "I made temperatures always visible"},
      {p: "Disk temperatures were only visible through smartctl with root. Loading the drivetemp module at every boot exposed them through hwmon (the kernel's standard interface for hardware sensor readings), and the node_exporter and Prometheus already running collected them as they were. I made a Grafana dashboard for disk temperatures and added the NVMe SSD temperatures of the same servers."},
      { photo: 2 },
      {p: "One server with an old kernel (5.4) did not expose NVMe temperature through hwmon. Every minute it now reads it with smartctl and writes a text file, which node_exporter reads. There were two small traps:"},
      {ul: ["If the metric name matched the existing hwmon temperature, the differing description (HELP) would break collection entirely. So I used a new name.","With only one backslash in a PromQL regex, the whole query failed and the panel showed No data."]},
      {p: "Other things came up along the way:"},
      {ul: ["Every boot sent one false \"disk disappeared\" alarm for a device name that does not exist. I filtered only that exact string and left real failures to the separate /proc/mdstat check.","When the relay server got a new SSH key, the relay stopped with Permission denied. If the key of the side that reads changes, monitoring stops too."]},
      {quote: "`Permission denied (publickey)`"},
      {h: "I never fully fixed the heat on the left disks"},
      {p: "I did not solve the disks hitting 55°C under load. There is no fan slot in front of the left cage, so I could not move a fan there. Cleaning the dust off the front fans and mounting the top fan lying flat were still options, but I never got to try them."},
      {p: "Two days later, on November 12, all the IT equipment moved to the server room in the new office building. Until then our team looked after the servers directly, and I could open a case when I needed to. After the move I still went in and out of the server room until things were back to normal, but once the server IPs moved to the new network on December 3, only designated people could enter. I can no longer work on the hardware myself, even if I want to."},
      {photo: 5},
      {term: true},
      {next: "Next time, on the day a disk goes in, I do three things together:", nextOl: ["Actually receive a test failure alert","A disk serial ↔ slot table","Put disk temperatures on a dashboard"]},
    ],

    'researcher-vms-hyperv-2026-11': [
      {h: "One VM each for three researchers"},
      {p: "On two Windows servers on a new network at work, I turned on Hyper-V and built three Ubuntu 24.04 VMs for three researchers. Each VM has 12 vCPUs, 48GB of memory and a 500GB disk. All three got the NAS share attached at /mnt/nas before handover."},
      {p: "Turning on Hyper-V needed a server reboot. So I would not get locked out remotely, I checked before rebooting:"},
      {ul: ["Whether disk encryption (BitLocker) was off. If on, it may ask for a recovery key after reboot.","Whether the SSH server starts automatically","Whether there were pending reboots or running jobs"]},
      {p: "Creating an external virtual switch (a virtual device that lets VMs share the server's real network card) moves the server's network settings to a new virtual adapter. If the connection drops then, it cannot be fixed remotely. So I ran it as a scheduled task with a fallback: \"if the gateway does not answer ping, reapply the static IP; if that still fails, delete the switch\". Both servers passed without needing the fallback."},
      {h: "Built without an installer"},
      {ol: ["I took Ubuntu's official cloud image (a disk file with the install already done), converted it to Hyper-V format and grew it to 500GB.","I wrote the first-boot settings (hostname, static IP, accounts, packages) for cloud-init into a small ISO and attached it.","Once set up, I detached and deleted the ISO, because it held temporary passwords.","I turned cloud-init off so it would not overwrite network settings on a later boot."]},
      {p: "Before choosing addresses, I pinged the whole subnet and read the ARP table to confirm which were free. Midway, an instruction came to move other machines, so I changed the VM addresses once. I also recorded that actual use now differed from the address plan."},
      {h: "First: the tool was there, the kernel did not know"},
      {p: "Attaching the NAS share failed right away."},
      {quote: "`No such device`"},
      {p: "The mount tool (cifs-utils) was installed. The cause was that the cloud image uses a slim kernel without the cifs module (the kernel feature for mounting Windows-style shared folders) at all. Mounting a filesystem is the kernel's job; the tool only asks."},
      {p: "linux-modules-extra added the module for the current kernel. But that only covers the current kernel and breaks again after a kernel update. So I installed linux-generic to follow new kernels too, and actually rebooted into a new kernel to confirm the mount."},
      {p: "The fstab (the file listing what to mount where at boot) options follow \"the VM must live even if the NAS dies\":"},
      {"table":{"head":["Option","Meaning"],"rows":[["`_netdev`","Mount after the network is up"],["`nofail`","Keep booting even if the NAS is down"],["`x-systemd.automount`","Mount when the folder is first accessed"]],"num":[]}},
      {h: "Second: files went empty after a forced restart"},
      {p: "Right after changing the addresses of the three VMs, I restarted them from the host with Restart-VM -Force. I typed the suggested command as it was, without knowing the risk. It is not a reboot; it is like holding down the power button."},
      {"table":{"head":["VM","After the forced restart"],"rows":[["VM 1","The network settings I had just changed were gone, and it came back on the old address"],["VM 2","96 files from packages installed just before became 0 bytes (48 executables, 8 libraries, 40 package lists)"],["VM 3","Fine"]],"num":[]}},
      {quote: "`libtalloc.so.2: file too short`"},
      {p: "Even after Linux says something is \"saved\", it holds it in memory for a moment before writing to disk. If power is cut in between, you get files with a name but no content."},
      {p: "For VM 1, I reapplied the settings, ran sync (a command that writes what is held in memory to disk right away) and rebooted from inside the VM. For VM 2, I could not trust that nothing beyond the 96 files was broken, so I deleted it and rebuilt it on the same address. Before handover, I checked every package file on all three with dpkg --verify (a command that checks installed package files against their original contents): 0 failures."},
      {p: "Two things were corrected later:"},
      {ul: ["Even without -Force, Restart-VM's default is a reset; -Force only skips the confirmation. A clean reboot is from inside the VM, or Stop-VM then Start-VM on the host.","The next day it turned out the server hosting VM 2 was silently corrupting data because of a memory problem (next post). So I could not settle whether the 0-byte files came from the forced restart or from that server."]},
      {h: "Third: DNS was quietly emptied"},
      {p: "When the virtual switch was created, the static IP and gateway moved to the new adapter, but the DNS server list was emptied (I saw this on one server). I had written down the values before the work, so I restored them right away."},
      {h: "What remained after handover"},
      {p: "I moved two researchers' work files (about 176GB and about 18GB) to the VMs and kept a copy on the NAS. At that time I only confirmed that file counts and total bytes matched. So I wrote \"same count and size\", not \"same\". I did not delete the originals."},
      {p: "Some problems were still open at handover:"},
      {ul: ["The three VMs could write to the whole shared NAS share with one NAS account. The next day I switched them to a dedicated share and account. All three people sharing one account remains.","The VM disks have no backup and sit on the same physical disk as the originals. A copy on the same disk is not a copy.","Three temporary passwords went out in one email. Changing them at first login was enforced."]},
      {term: true},
      {next: "Next time:", nextUl: ["For commands that change state, like restarts or network changes, write one line on what will happen and how to undo it before running them.","Check downloaded images against the official checksums.","Compare moved data down to hashes, and write down how far it was checked.","Block access with settings, not with notices."]},
    ],

    'silent-bitflip-hash-verify-2026-11': [
      {h: "While tightening permissions, one file differed"},
      {p: "The day before, I had handed over three VMs to researchers (previous post). The next day, to tighten NAS permissions, I copied a folder and this time compared by content instead of count and size (rsync -c, which compares checksums computed from file contents). One file differed from the original."},
      {p: "Same size, same modified time, only 8 bytes different. The count-and-size check I had done the day before could never have seen it."},
      {h: "Reading the original twice gave two values"},
      {p: "Hashing the original twice gave two different values. A hash (a fingerprint-like value computed from file contents) should always be the same for the same file. What is written on disk is one thing. If it changes every time it is read, the problem is on the reading side, not the NAS."},
      {p: "Comparing two reads of the same file, 18 bytes differed, and every one was the same single bit flipped."},
      {quote: "`0xDF ↔ 0xFF, 0x20 ↔ 0x00`"},
      {p: "Yet there was not a single hardware error record. Zero Windows hardware error events, zero memory errors in the VMs. Memory without ECC (a feature that detects and corrects memory errors on its own) leaves no record when it is wrong."},
      {h: "I split it layer by layer"},
      {p: "I made a random file on a VM disk and hashed it many times to find where the values split."},
      {ol: ["Two VMs on the suspect server: at $4GB × 8$, the values split into 2–3 kinds.","A VM on the other server: 4GB, 20GB and 24GB all passed with one value.","On the suspect server's host (Windows), hashing each of 216 original files twice left one 15.7GB file mismatched. It was the host itself, not the VM."]},
      {p: "On the host, $2GB × 6$ had passed. Rare faults do not show up in small tests. So I set the check at $20GB or more × 8 runs$."},
      {term: true},
      {p: "In the memory settings, 5600-rated memory (no ECC) was running at 6000 MT/s (transfers per second, a memory speed unit). Running faster than rated is common on gaming PCs. A game crashes now and then and that is it; on a data processing server, results go quietly wrong."},
      {h: "I evacuated, and re-moved only what I could trust"},
      {p: "I moved all three VMs to the other server. Three on one host ran short of memory, so each VM went from 48GB to 30GB. I only shut down the old VMs on the suspect server; I did not delete them."},
      {p: "The researcher data moved the day before was redone by content:"},
      {ul: ["For 215 files that gave the same value on two reads, I checked the new copies against that value.","The one 15.7GB file had no reference hash. I downloaded it three times and assembled it by taking, for each 1MB block, the version at least two agreed on (majority vote). The same spot breaking the same way twice is unlikely, but not impossible."]},
      {p: "This recovery was possible only because I had not deleted the originals the day before. With the originals there, I could read them again and again."},
      {p: "The VM whose 96 files went to 0 bytes after the forced restart the day before was also on this server. That may have been this problem rather than the forced restart (not confirmed)."},
      {h: "I opened the BIOS and checked again with the same test"},
      {p: "On the first day I went to the server room, but the two servers sat tight in the rack and I could not connect a monitor. They use desktop boards with no remote console, so the BIOS could not be touched without a screen. Three days later I went back with the monitor placed behind the rack."},
      {photo: 0},
      {ul: ["The BIOS had 6000 MT/s and 1.25V set manually. Windows had shown 1.1V, but the value set in the BIOS was different.","I set it back to spec (5600, voltage Auto) and ran the repeated hash test that first caught the fault (20GB, the check standard) 208 times. All 208 gave the same value, with 0 hardware error events.","I moved two VMs back to that server and restored their memory to 48GB."]},
      {photo: 1},
      {p: "Strictly speaking, all I can say is \"it went away after reverting\". Who set it and when is unknown. The circumstances point to the memory overclock."},
      {h: "Two mistakes along the way"},
      {ul: ["I cancelled a VM move command, saying \"let's notify them first\". The screen showed it as cancelled, but the command had already run and a researcher's VM shut down without warning. No files were lost, and I told them what happened. A cancel label is not a state. I should have looked at the actual target before saying \"nothing was done\".","In a piped tar, the target folder option did not take effect, and 12,012 unrelated files were unpacked into a researcher's folder. I deleted them within a minute. I should have tested the target path with one small item first."]},
      {h: "Bonus: what \"the NAS is slow\" really was"},
      {p: "Big files were fast: 608MB/s write, 746MB/s read. The slow part was folders with many small files. The mount remembered file info for only 1 second and asked the NAS about extended attributes for every file. Adding the CIFS options actimeo=30 and nouser_xattr took ls -l on a folder of 2,000 4KB files from 13.43 seconds to 0.13 seconds. The trade-off: file info changed from another VM can show up to 30 seconds late."},
      {next: "Next time:", nextUl: ["Verify copies with hashes, and when saying \"same\", write down what level was compared.","On a PC used as a server, turn off memory overclock profiles first.","Find rare faults by reading more data.","After a fix, check again with the same test that found the fault."]},
    ],

    'server-room-move-static-ip-2026-11': [
      {h: "All three failed the same way"},
      {p: "The company had moved, and it was the day to reconnect equipment in the new server room. I plugged network cables into three servers and none of them could reach the internet. I went through them one by one, sending photos of the monitor from the floor."},
      {photo: 0},
      {quote: "`connect: Network is unreachable`"},
      {photo: 1},
      {p: "This message does not mean \"the other side is not answering\". It means \"there is no route (default route) to send this on\". Without an address there is no route either. So I decided to look at the address before the cable."},
      {h: "I ruled things out from the bottom"},
      {p: "I broke \"I plugged it in and it does not work\" into layers. I did not suspect a layer until the one below it was confirmed."},
      {"table":{"head":["Layer","What to check"],"rows":[["Link","Is the cable alive?"],["Address","Did it get an IPv4 address?"],["Same network","Can it reach the gateway (the exit device out of the local network)?"],["Outside","Can it reach the internet?"],["Names","Does DNS (the service that turns names into addresses) resolve?"]],"num":[]}},
      {p: "A single `nmcli device status` (a command showing the connection state of each network port) separated the first two layers."},
      {"table":{"head":["State","Meaning","Where to look"],"rows":[["`unavailable`","No cable, or the link is not up","Check the cable, port and switch"],["`disconnected`","The link is alive but the address settings did not come up","Check the settings and DHCP"],["`connected`","It has an address","Check the gateway, DNS and firewall"]],"num":[]}},
      {photo: 6},
      {h: "First server: plugged into a different hole"},
      {p: "This server had three network ports. One was disconnected and two were unavailable. That one screen told me both which port the cable was in and that the cable was fine."},
      {photo: 2},
      {p: "NetworkManager (the program that manages network connections on Linux) keeps settings as profiles, and each profile names the port it applies to. The static IP profile was tied to a separate add-in network card, but the cable was in a different port. That port's profile was automatic (DHCP), so it waited for a server to hand out an address and failed."},
      {p: "Nothing in the settings had changed; the port had. Once I moved the cable to that card, it connected without touching any settings."},
      { photo: 5 },
      {h: "The other two: just waiting for an address"},
      {p: "These two had no IPv4 address at all. One of them had only a single port, so the cable could not be in the wrong place. Their profiles were automatic (DHCP), and the new server room network had no DHCP server. I set a static IP and checked in three steps."},
      {term: true},
      {ol: ["The address is really there (ip -br addr)","It can talk inside the same network (ping the gateway)","It can get outside and resolve names (ping google.com)"]},
      {photo: 3},
      {p: "I did not know how they got their addresses before the move, so I went back through the old logs of one server. Before the move it had been getting the same address from DHCP every time, renewing the lease (borrowing an address from the DHCP server for a set period) every 12 hours, and on the afternoon of November 12 it ended with \"no lease\" (the same day the equipment was moved to the new server room). It was most likely a DHCP reservation tied to the machine (a guess · I did not look at the DHCP server's settings)."},
      {photo: 4},
      {h: "Most of what confused me was normal"},
      {ul: ["Nothing shows on screen while typing the sudo password. It never does.","The nmcli connect command hung for a while. It was waiting up to the default 45 seconds for a DHCP reply.","The log said \"No entries\". The log was not empty; I lacked permission.","A terminal someone else had left open showed old output. Diagnose only from commands you just ran yourself.","Network port LED colors mean different things on different boards, so they are no basis for a verdict. Judge from the OS."]},
      {p: "I also should have checked the profile name instead of guessing. The name in the command I copied did not match the real one, and it failed once."},
      {p: "At this point things were not yet back to normal after the move, so I could go in and out of the server room and fix things myself. Since the server IPs moved to the new network on December 3, only designated people can enter, and I no longer do server room work."},
      {next: "Next time I move equipment, I will do these first:", nextOl: ["Photograph the back of each machine: which hole the cable is in, and whether there is a separate network card.","Photograph the ip -br addr and ip route output.","Check whether any server gets its address automatically (DHCP).","Ask first whether the new location's network has DHCP."]},
    ],

    'readdress-vlan-survey-2026-11': [
      {h: "The instruction to move them"},
      {p: "I was asked to move three servers in the new server room (two of them were servers whose network I had brought back the day before), this time from the old server network to a new one. If I changed an address remotely and it failed, I would lose access on the spot. So I did not change it right away."},
      {h: "I started with an add-and-remove test"},
      {p: "I kept the old address and added a new one alongside it. I checked whether it reached the new gateway, then removed it."},
      {ul: ["ip addr add adds, so the SSH session on the old address does not drop.","It is not written to a config file, so a reboot clears it.","That makes it a test of \"add it and remove it\", not \"change it and hope\"."]},
      {term: true},
      {p: "All three lost 100% of pings to the new gateway, and ip neigh (a command showing whether neighboring devices' addresses were found) showed FAILED. After the test I confirmed the old address, the old default route and reachability to other servers were all back."},
      {h: "FAILED pointed to a lower layer"},
      {p: "FAILED in ip neigh means it asked \"who has this address?\" (ARP) on the local segment (L2) and nobody answered. ARP only spreads within one VLAN (a way to split one switch into several separate networks). So it was not time to look at routing or firewalls. The question was which segment it was plugged into."},
      {p: "The day before, \"Network is unreachable\" meant there was no route at all, so the kernel refused before sending. This time there was a route, but nobody was home next door."},
      {p: "I read LLDP on the servers, which the switch broadcasts to say \"you are plugged into my port N\". It told me the switch and port without following cables behind the machines. All three ports were still on the factory default VLAN (PVID 1)."},
      {p: "PVID decides which VLAN an untagged frame arriving on that port belongs to. Servers usually send untagged. So whatever address I set inside the server, the switch puts it on the old network. Moving to another hole on the same switch does not help either."},
      {h: "I listed what to ask for and what to prepare"},
      {p: "The switch belongs to the network administrator. I sent both options together."},
      {ul: ["Trunk: keep the old network on the port and carry the new one as well, tagged. The server can hold both old and new addresses at once, so nothing drops. In return, I have to set up the VLAN on the server side.","Change the port VLAN: simple. But remote access drops the moment it changes, so the IP has to be changed on site at the same time."]},
      {p: "The address did not belong to the server alone. I first listed the places where other services had the old address written down (a back-end address, other servers' addresses, a cluster network policy). I also checked with ping and the ARP table that the target addresses were free."},
      {h: "The address someone asked me to take down"},
      {p: "The same day I was asked to find a server used by another team, and the administrator pointed at two addresses as that server. When I looked, they were not servers but virtual addresses of our own services. One was the entrance for the internal web pages, and the other was the production DB's address. Reclaiming them would have cut off every internal service."},
      {ul: ["A virtual address is a name tag several machines take turns holding, not one machine.","The DB address had only the DB port open and SSH closed. A server has its admin port (SSH) open; a service address has only that service's port open.","A ping was answered by another node on its behalf. That is what a healthy virtual address looks like."]},
      {p: "So I replied with a correction and asked for the device names of the servers to take down."},
      {p: "I narrowed down the server I had been asked to find from the outside. Matching open ports, login banners, TLS certificates and NIC MAC addresses (the unique number of each network card), I guessed it was \"that team's cluster server\". Without an account, I did not try guessing passwords. Later I got an account and looked inside, and the guess was only half right: it was that team's server, but a VM server, not a cluster. Having written it down as a guess made it easy to correct."},
      {h: "I added the key and still could not log in"},
      {p: "Adding my public key to that server tripped me once. Sent through a Windows PowerShell 5.1 pipe, every line got an invisible BOM (3 bytes) and a Windows line ending (CR). A file that should have been 97 bytes became 2 lines and 202 bytes, and sshd could not read the line as a key. Once I removed the BOM and CR on the server and fixed the permissions, it worked."},
      {p: "I made no permanent change to the three servers being moved. The actual move waited for the administrator's switch work."},
      {next: "Next time I will keep this order:", nextUl: ["Before changing an address, ask first \"which VLAN is this port on?\"","Start remote changes with an add-and-remove test.","Before moving an address, list the places where it is written down.","When someone asks to take down \"that address\", first check whether it is a server or a virtual address.","After sending a file, look at the bytes that arrived (cat -A · wc -c). cat -A shows invisible characters too, and wc -c counts bytes."]},
    ],

    'neon-egress-loop-2026-11': [
      {h: "An alert email arrived"},
      {p: "On November 23, an email came from the DB service (Neon). The free DB for linux-daily had used 4.4GB (88%) of its 5GB monthly transfer. The console showed the exact figure: 4.37GB (87.4%). On the free plan, hitting 100% stops the DB until the next billing cycle (December 1)."},
      {photo: 0},
      {photo: 1},
      {p: "I had created this DB fresh on November 9 when moving it to Singapore, so the usage covered about 14.5 days."},
      {h: "There was no daily graph"},
      {p: "The free-plan console only showed monthly cumulative transfer. The API for daily figures only opened on pricier plans (403)."},
      {p: "Instead, the Query performance screen had call counts per query. Underneath, that screen is Postgres pg_stat_statements (a Postgres extension that collects call counts and time per query). I estimated by multiplying call counts by response size (my own calculation):"},
      {"table":{"head":["Query","Calls × size per call","Rough total"],"rows":[["Grading queue (progress bundle)","$33,184 calls × about 38KB$","≈ 1.2GB"],["All cards","$205 calls × about 470KB$","≈ 96MB"],["All questions","$285 calls × about 250KB$","≈ 70MB"],["All progress","$328 calls × about 80KB$","≈ 26MB"]],"num":[2]}},
      {h: "A read called itself again"},
      {p: "In the table, the grading queue alone is about 1.2GB, more than 6 times the other three combined (about 192MB). The culprit was the app code. The night before, I had pushed a commit that recounts the \"grading queue\" right after saving. After that, a loop formed:"},
      {ol: ["A fresh fetch (fresh GET) goes through the save path.","The save path empties the whole cache.","It calls the grading queue again. Each call reads a progress bundle of about 38KB from the DB.","Back to step 1, about every 0.75 seconds."]},
      {p: "At first I thought \"this is probably not a sudden jump today\". I was wrong. Even before the loop (November 9 to 22), about 230MB a day was going out. Every poll (asking the server at fixed intervals whether anything is new) emptied the cache, so each screen downloaded all cards and questions again. The loop was a spike on top of that."},
      {h: "I broke the loop"},
      {ul: ["Reads no longer go through the save path.","Polling only fetches a fingerprint (md5) and the values it needs.","Card text (about 450KB) and questions (about 250KB) stay on the device (localStorage) and are not fetched again if the fingerprint matches.","The grading queue is trimmed inside the DB before it is sent."]},
      {p: "The first screen went from 2.5MB to 1.2MB. Reopening is 27KB on the card side, and leaving it idle makes 0 requests."},
      {h: "I deployed, and the loop kept running"},
      {p: "Even after pushing the fix, grading-queue calls kept rising about once a second. A browser tab that was still open was running the old code. Refreshing the tab stopped it."},
      {p: "The app is a PWA (a web app used like an installed app), so it shows its shell from cache first. Even after reopening, the first few seconds run old code, and it only switches when you press the \"new version\" button. Because I had already made the server responses lighter, the old screen did little damage, a few hundred bytes at a time."},
      {h: "Measure request volume before pushing"},
      {p: "I made the local dev server log the number of DB queries and the amount received per request. Rules then judge it:"},
      {ul: ["More than 20 identical requests within 60 seconds is a loop.","A GET outside the allow list over 60KB fails.","Not using the device cache when reopening fails.","More than 4 requests or 20KB of DB reads in one idle minute fails.","Any 5xx fails."]},
      {p: "An E2E (end-to-end: a test that drives the real screens in the order a user would) run goes: first open → reopen → one round of tabs → idle → every GET once. The current code passed everything. I also confirmed that the old version with the loop fails, making about 100 requests in one idle minute."},
      {p: "I decided that commits changing screens or APIs are pushed only after passing this check."},
      {next: "Next time, three things:", nextUl: ["A finished deploy does not mean everyone is on the new version. For apps whose clients live long, cut expensive responses on the server side first.","Any judgment made before looking at per-query call counts is a guess.","Check that code called after a save does not go down the save path again."]},
    ],

    'readdress-cutover-2026-12': [
      {h: "The switch was ready"},
      {p: "I picked up the work that had stopped two weeks earlier at \"changing the server IP is not enough\". Instead of a trunk (one port carrying several networks, kept apart by tags), the administrator prepared a new switch with ports on the new network's VLAN (a separate network carved out inside a switch). Four servers were to move."},
      {photo: 0},
      {h: "I moved only the cables, and they vanished from both sides"},
      {p: "When I heard \"ready\", I moved the four cables to the new switch first. The machines' IPs were still the old addresses."},
      {ul: ["SSH to the old addresses stopped working.","That server's service stopped too.","An ARP sweep (asking every address on the network \"who is there?\") of the new network found 0 new machines."]},
      {p: "The new switch ports put untagged frames on the new network's VLAN. The machines shout for the old gateway inside the new network, but the old gateway is not there. Machines on the new network ignore them because they are on a different address range. I moved the cables back to the old switch and recovered in 3 minutes."},
      {p: "A port's network (VLAN) and a machine's address have to move together. Change only one and it vanishes from both."},
      {h: "The addresses were tied to each other"},
      {p: "The three servers could not be moved one at a time. Each other's addresses were written in many places."},
      {ul: ["The other two servers' addresses in the storage server's NFS (a way to mount another server's folders over the network) allow list (exports)","The storage server's address in the other two's fstab","The storage server's address in container settings and NFS volumes","Server addresses in other services' settings and a cluster network policy"]},
      {p: "Move only the storage server and the other two lose NFS. Move only the others and the storage server refuses addresses it does not know. So I moved the three at the same moment, and kept both old and new addresses in the allow list for a while."},
      {p: "A Docker NFS volume fixes its address when it is created. Edit only the address in the compose file and bring it up again, and it keeps using the existing volume (old address). So I removed the containers and the volume and recreated them."},
      {p: "Some values looked like addresses but stayed as they were. A domain value registered with an external map API key is an agreement with another system, so I left it alone."},
      {h: "I moved them with a 10-minute automatic rollback"},
      {p: "Change an IP remotely and, if it goes wrong, there is no way back in. So I applied the new IP with a scheduled job and set it to roll back to the old IP if a check did not pass within 10 minutes."},
      {ol: ["A scheduled job applies the new IP and gateway.","Move the cable to the new switch.","If the check passes within 10 minutes keep the new address; otherwise roll back to the old IP."]},
      {photo: 1},
      {p: "The three changed IP at 13:51, and the new addresses answered at 13:52. Downtime was about a minute. I checked in turn: 0 reboots, gateway, NFS, containers and service responses."},
      {h: "The \"OK\" check lied"},
      {p: "Looking at the logs again, \"gateway reachable\" was logged right after the IP change, before the cable had even moved."},
      {term: true},
      {p: "That means the new gateway answered pings even from the old port. The gateway device seems to answer on both networks (a guess). So this check cannot catch \"it did not join the new network\". It only did not matter this time because the cables were moved correctly."},
      {p: "From the fourth server on, I changed the check."},
      {ul: ["When pings to the old gateway fail 8 times in a row, treat the cable as unplugged and change the IP then.","Success means reaching a machine that exists only on the new network."]},
      {p: "On that server, the one port it was plugged into was not on the new VLAN. The link LED was on but the new address did not answer, while the neighboring ports were fine. So I narrowed it to that one port. The check failed, and it rolled back by itself after 10 minutes. This time the rollback saved the machine. After the administrator opened that port to the new network, I moved it again and it passed in 7 seconds."},
      {h: "The same day, 80 minutes went down"},
      {p: "A few minutes later, all four machines on the new switch dropped at once. Machines on other switches and on the old network were fine. So I treated it as the new switch or its uplink and handed it to the administrator. The administrator worked on it on site, and at the 15:40 check all four were fine (0 reboots). At the longest, the outage was about 80 minutes."},
      {photo: 2},
      {p: "Their IPs were already the new addresses, so moving back to the old switch could not save them. The automatic rollback was no longer armed because its 10-minute check had finished. The cause is still waiting on the administrator's confirmation."},
      {p: "Some work remains. The cluster network policy was only fixed in the repository and has not been applied yet (as of the December 3 record). The old addresses in the storage server's allow list will be removed once things are stable."},
      {p: "This was the last job I did inside the server room. I went in and out until things were back to normal after the move, but from this point only designated people could enter."},
      {next: "Next time:", nextUl: ["Move the port's VLAN and the machine's address together.","Before moving addresses, map where they are written down, and move tied machines together.","Define rollback success as reaching something that exists only on the new side. A test that passes on both sides proves nothing.","Do not overlap switch work on a migration day. If it must overlap, tell users first."]},
    ],

  },
};
