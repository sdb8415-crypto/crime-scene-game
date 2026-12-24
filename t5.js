window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t5"] = {
  culpritAlias: "서행정",
  trueWeapon: "황금 트로피",
  causeDesc: "측두부 사각 모서리 함몰 골절 및 급성 뇌출혈 (21:45경 사망 추정)",
  culpritMotive: "기숙사 시설비 횡령 및 시험지 유출 장부가 문부장 금고에 들어갔고, 내일 오전 교육청 감사 제출을 막기 위해 범행.",
  safeCode: "0302",
  safeHint: "개교 기념일 (MMDD).",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "3층 교무실 야간 당직 일지", photoUrl: "./clues/펼쳐진노트.png",
        text: "[명문 사립고 당직 일지 - 12월 7일]\n21:08 강교감·문부장 성적 이의신청 검토.\n21:21 박학부 교무실 복도 대기 후 귀가 확인 요청.\n21:34 서행정 3층 교무실 입실 (문부장과 언쟁).\n21:40 서행정 퇴실.\n21:44 교무실 출입문 마스터키 재태깅.\n21:51 복도 소등 및 잠금 확인.\n22:00 최체육 순찰 중 시신 발견." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "교무실 의자 밑 봉투 조각",
        text: "시험지 보관 봉투의 일부. '행정실 결재-0302' 스탬프 흔적." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "기숙사 보수 예산 정산표",
        text: "시설비 1,850만 원 차액이 발생한 용역 정산서 사본. 서행정 결재 도장 확인." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "황금 트로피 (닦인 받침대)", photoUrl: "./weapons/트로피.png",
        text: "교무실 캐비닛 뒤편에서 발견된 개교 기념 황금 트로피. 받침대 모서리에 혈흔과 마른 천 섬유가 남아 있음." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "마스터키 사용 대장",
        text: "21:44 3층 교무실 마스터키 재태깅 기록. 대출자란 공란." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "벽시계 멈춤 기록",
        text: "교무실 벽면에서 떨어진 시계. 멈춘 시각 21:46." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "바닥 극세사 보풀 흔적",
        text: "캐비닛 앞에서 발견된 황동 광택제 냄새가 배어 있는 극세사 섬유." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 부위를 선택하십시오.",
      choices: [
        { label: "측두부 손상 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "검시 소견서",
          text: "• 사망 추정 시각: 21:44 ~ 21:50\n• 직접 사인: 측두부 사각 모서리 함몰 골절\n• 특이사항: 금도금 합금 잔여물과 모서리 각도 일치." } },
        { label: "양복 소매 끝 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "손톱 밑 미세 잔여물",
          text: "미량의 황동 광택제 성분과 붉은 잉크 흔적 검출." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "찢어진 메모지: '12/08 09:00 교육청 감사 제출 — 0302 금고 원본'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "0302", lockHint: "개교 기념일 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 서류 - 회계·유출 장부",
        text: "[교육청 제출 예정 자료]\n• 서행정 명의 시설비 이체 내역\n• 모의고사 문제지 외부 반출 로그\n• 제출 기한: 12월 8일 09:00" }
    }
  },

  roles: {
    "강교감": {
      age: 54, isCulprit: false, phonePin: "1972", phoneHint: "임용 연도 4자리.",
      past: "명문 사립고 교감. 진학 실적과 대외 평가를 중시한다.",
      motive: "시험지 유출 파문이 터지면 교장 승진이 무산된다.",
      alibi: "• 21:08 ~ 21:28 : 3층 교무실\n• 21:29 ~ 21:55 : 2층 교감실",
      weakness: "유출 사실을 덮으려 당직 보고를 지연시켰다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "강교감", tier: 1, iconKey: "item", title: "임용 기념패", text: "임용 연도 1972 각인." } },
        "rm_pillow": { clue: { ownerGroup: "강교감", tier: 1, iconKey: "item", title: "성적 이의신청철", text: "21:08 문부장과 검토 완료." } },
        "rm_underbed": { clue: { ownerGroup: "강교감", tier: 2, iconKey: "letter", type: "a4", title: "긴급 이사회 소집문", text: "12/08 08:30 재단 소집." } },
        "rm_d1": { clue: { ownerGroup: "강교감", tier: 1, iconKey: "item", title: "문부장 통화 메모", text: "21:01 0302 금고 유출 로그 제출 예고." } },
        "rm_d2": { clue: { ownerGroup: "강교감", tier: 1, iconKey: "item", title: "교장 승진 추천서", text: "올해 인사 평가 자료." } },
        "rm_trash": { clue: { ownerGroup: "강교감", tier: 1, iconKey: "item", title: "구겨진 대책 메모", text: "감사 연기 요청 초안." } },
        "rm_coat": { clue: { ownerGroup: "강교감", tier: 1, iconKey: "item", title: "명함 지갑", text: "교육청 감사관 명함 포함." } },
        "rm_c_btm": { clue: { ownerGroup: "강교감", tier: 1, iconKey: "item", title: "징계 규정집", text: "사립학교 비위 기준 페이지." } },
        "rm_c_top": { clue: { ownerGroup: "강교감", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 750만 원." } }
      },
      phoneData: {
        calls: [{ name: "문부장", type: "수신", duration: "01:50", time: "21:01" }],
        kakao: [
          { room: "문부장", roomType: "dm", msgs: [{ sender: "문부장", time: "20:55", text: "0302 금고에 있는 유출 로그, 교육청에 넘길 수밖에 없습니다." }, { sender: "강교감", time: "20:57", text: "지금 교무실로 가겠네." }] },
          { room: "교직원 단톡", roomType: "group", msgs: [{ sender: "서행정", time: "18:30", text: "기숙사 보수 예산 정산표 공유합니다." }, { sender: "김전교", time: "18:35", text: "확인했습니다." }] },
          { room: "교육행정 알림", roomType: "ad", msgs: [{ sender: "에듀넷", time: "14:10", text: "[광고] 학교 회계 감사 체크리스트 (1972)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:40", linkTitle: "사립학교 비위 징계 기준", linkUrl: "https://archive.local/edu/rule-1972" }] }
        ],
        sms: [{ from: "재단", time: "21:30", text: "내일 아침 긴급 이사회 소집." }],
        notes: [{ title: "인사 메모", body: "• 1972\n• 0302 금고 열람 필요" }],
        searches: [{ query: "시험지 유출 학교장 책임", time: "20:20" }],
        gallery: [{ title: "성적표 사본", desc: "정정 요청 목록." }],
        bank: [{ label: "급여", date: "12/01", amt: "+7,500,000", type: "in" }],
        calendar: [{ date: "12/08 08:30", title: "긴급 이사회" }]
      }
    },

    "김전교": {
      age: 41, isCulprit: false, phonePin: "5104", phoneHint: "담임 반 번호 조합.",
      past: "고3 전임 교사. 출제 위원 명단에 포함돼 있었다.",
      motive: "유출 의혹의 책임을 뒤집어쓸 위기였다.",
      alibi: "• 21:00 ~ 21:55 : 4층 연구실",
      weakness: "출제 파일 암호를 공유한 기록이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "김전교", tier: 1, iconKey: "item", title: "담임 반 배치표", text: "3학년 4반(5104)." } },
        "rm_pillow": { clue: { ownerGroup: "김전교", tier: 1, iconKey: "item", title: "보안 서약서", text: "출제 위원 서명본." } },
        "rm_underbed": { clue: { ownerGroup: "김전교", tier: 2, iconKey: "item", title: "암호 메모지", text: "출제 파일 임시 비밀번호 기록." } },
        "rm_d1": { clue: { ownerGroup: "김전교", tier: 1, iconKey: "item", title: "서행정 통화 메모", text: "20:18 통화 기록." } },
        "rm_d2": { clue: { ownerGroup: "김전교", tier: 1, iconKey: "item", title: "봉인 확인 사진", text: "3층 캐비닛 보관 상태." } },
        "rm_trash": { clue: { ownerGroup: "김전교", tier: 1, iconKey: "item", title: "파기된 문제지 초안", text: "오탈자 수정본." } },
        "rm_coat": { clue: { ownerGroup: "김전교", tier: 1, iconKey: "item", title: "감독관 명찰", text: "12/10 기말고사 감독." } },
        "rm_c_btm": { clue: { ownerGroup: "김전교", tier: 1, iconKey: "item", title: "인쇄소 확인증", text: "19:10 봉인 완료." } },
        "rm_c_top": { clue: { ownerGroup: "김전교", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 480만 원." } }
      },
      phoneData: {
        calls: [{ name: "서행정", type: "수신", duration: "00:42", time: "20:18" }],
        kakao: [
          { room: "교직원 단톡", roomType: "group", msgs: [{ sender: "서행정", time: "18:30", text: "기숙사 보수 예산 정산표 공유합니다." }, { sender: "김전교", time: "18:35", text: "확인했습니다." }] },
          { room: "참고서 출판 알림", roomType: "ad", msgs: [{ sender: "메가북", time: "12:00", text: "[광고] 수능 대비 모의고사 세트 (5104)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:15", linkTitle: "출제 보안 서약서 양식", linkUrl: "https://archive.local/edu/exam-pledge" }] }
        ],
        sms: [{ from: "인쇄소", time: "19:10", text: "봉인 확인 완료." }],
        notes: [{ title: "출제 체크", body: "• 5104\n• 21시 이후 연구실" }],
        searches: [{ query: "공문서 유출 방조 처벌", time: "21:12" }],
        gallery: [{ title: "봉인 사진", desc: "3층 캐비닛 보관." }],
        bank: [{ label: "급여", date: "12/01", amt: "+4,800,000", type: "in" }],
        calendar: [{ date: "12/10", title: "기말고사 감독" }]
      }
    },

    "박학부": {
      age: 46, isCulprit: false, phonePin: "8801", phoneHint: "후원회 계좌 끝 4자리.",
      past: "학부모회 운영위원장.",
      motive: "자녀의 내신 정정 청탁이 거절당해 마찰을 빚었다.",
      alibi: "• 21:05 ~ 21:35 : 1층 로비 대기\n• 21:36 ~ 21:55 : 귀가 이동",
      weakness: "행정실 측에 금품을 건넨 정황이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "박학부", tier: 1, iconKey: "item", title: "후원회 계좌 카드", text: "끝자리 8801." } },
        "rm_pillow": { clue: { ownerGroup: "박학부", tier: 1, iconKey: "item", title: "상담 예약 메모", text: "21:21 교무실 복도 대기." } },
        "rm_underbed": { clue: { ownerGroup: "박학부", tier: 2, iconKey: "receipt", type: "receipt", title: "기부금 이체 영수증", text: "12/03 1,000만 원 이체 내역." } },
        "rm_d1": { clue: { ownerGroup: "박학부", tier: 1, iconKey: "item", title: "서행정 통화 메모", text: "20:05 통화 — 오늘 밤 정리되면 연락." } },
        "rm_d2": { clue: { ownerGroup: "박학부", tier: 1, iconKey: "item", title: "내신 정정 요청서", text: "문부장 도장 반려 흔적." } },
        "rm_trash": { clue: { ownerGroup: "박학부", tier: 1, iconKey: "item", title: "찢어진 봉투", text: "감사 인사 카드 조각." } },
        "rm_coat": { clue: { ownerGroup: "박학부", tier: 1, iconKey: "item", title: "차량 키", text: "21:36 주차장 출차." } },
        "rm_c_btm": { clue: { ownerGroup: "박학부", tier: 1, iconKey: "item", title: "운영위 회의록", text: "12/12 회의 예정." } },
        "rm_c_top": { clue: { ownerGroup: "박학부", tier: 1, iconKey: "item", title: "입시 컨설팅 안내", text: "학생부 종합." } }
      },
      phoneData: {
        calls: [{ name: "서행정", type: "발신", duration: "01:33", time: "20:05" }],
        kakao: [
          { room: "서행정", roomType: "dm", msgs: [{ sender: "박학부", time: "20:02", text: "문부장이 끝내 도장을 안 찍어줬어요." }, { sender: "서행정", time: "20:04", text: "오늘 밤 정리되면 다시 연락드리죠." }] },
          { room: "입시컨설팅 알림", roomType: "ad", msgs: [{ sender: "에듀팁", time: "13:30", text: "[광고] 학생부 종합 컨설팅 예약 (8801)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "15:00", linkTitle: "학교발전기금 기부 규정", linkUrl: "https://archive.local/edu/fund-8801" }] }
        ],
        sms: [{ from: "송금", time: "19:50", text: "이체 완료." }],
        notes: [{ title: "상담 메모", body: "• 8801\n• 21:21 교무실 앞 대기" }],
        searches: [{ query: "업무방해 성립 요건", time: "20:40" }],
        gallery: [{ title: "이체 내역", desc: "8801 계좌 기록." }],
        bank: [{ label: "기부금", date: "12/03", amt: "-10,000,000", type: "out" }],
        calendar: [{ date: "12/12", title: "운영위 회의" }]
      }
    },

    "서행정": {
      age: 39, isCulprit: true, phonePin: "0302", phoneHint: "개교 기념일 (MMDD).",
      past: "학교 행정실장. 예산과 시설 계약을 총괄했다.",
      motive: "횡령한 기숙사 보수 예산과 시험지 유출 내역이 감사로 드러나기 직전이었다.",
      alibi: "• 21:34 ~ 21:40 : 3층 교무실\n• 21:41 ~ 21:55 : (주장) 행정실 정리",
      weakness: "마스터키를 사용해 21:44 교무실에 재진입한 뒤 황금 트로피로 문부장을 가격했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "서행정", tier: 2, iconKey: "item", title: "보수비 차액 견적서", text: "기숙사 시설비 1,850만 원 과다 청구." } },
        "rm_pillow": { clue: { ownerGroup: "서행정", tier: 1, iconKey: "item", title: "개교 기념일 메모", text: "0302." } },
        "rm_underbed": { clue: { ownerGroup: "서행정", tier: 3, iconKey: "item", title: "극세사 타월 및 광택제", text: "트로피 받침대 혈흔을 닦아낸 흔적과 황동 광택제 냄새." } },
        "rm_d1": { clue: { ownerGroup: "서행정", tier: 3, iconKey: "item", title: "교무실 마스터키", text: "21:44 재태깅 기록이 남은 공용 열쇠." } },
        "rm_d2": { clue: { ownerGroup: "서행정", tier: 2, iconKey: "receipt", type: "receipt", title: "용역 환급 입금표", text: "11/27 1,850만 원 개인 계좌 입금." } },
        "rm_trash": { clue: { ownerGroup: "서행정", tier: 2, iconKey: "item", title: "찢어진 결재 메모", text: "'09:00 감사 전 회수 완료'." } },
        "rm_coat": { clue: { ownerGroup: "서행정", tier: 2, iconKey: "item", title: "소매 끝 광택제 얼룩", text: "교무실 캐비닛 앞 보풀과 동일 섬유." } },
        "rm_c_btm": { clue: { ownerGroup: "서행정", tier: 1, iconKey: "item", title: "교육청 감사 통보서", text: "12/08 09:00 원장 자료 제출." } },
        "rm_c_top": { clue: { ownerGroup: "서행정", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "0302." } }
      },
      phoneData: {
        calls: [{ name: "박학부", type: "수신", duration: "01:33", time: "20:05" }, { name: "문부장", type: "발신", duration: "00:36", time: "21:31" }],
        kakao: [
          { room: "박학부", roomType: "dm", msgs: [{ sender: "박학부", time: "20:02", text: "문부장이 끝내 도장을 안 찍어줬어요." }, { sender: "서행정", time: "20:04", text: "오늘 밤 정리되면 다시 연락드리죠." }] },
          { room: "교직원 단톡", roomType: "group", msgs: [{ sender: "서행정", time: "18:30", text: "기숙사 보수 예산 정산표 공유합니다." }] },
          { room: "시설자재 알림", roomType: "ad", msgs: [{ sender: "비즈몰", time: "11:45", text: "[광고] 트로피 광택제 및 극세사 타월 (0302)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "19:20", linkTitle: "금속 트로피 세척 흔적 메모", linkUrl: "https://archive.local/note/trophy-wipe" }] }
        ],
        sms: [{ from: "감사관", time: "20:15", text: "내일 09:00 원장 자료 제출." }],
        notes: [{ title: "마감 코드", body: "• 금고: 0302\n• 마스터키 반납 확인" }],
        searches: [{ query: "황동 도금 혈흔 제거", time: "21:18" }],
        gallery: [{ title: "견적서 사진", desc: "보수비 차액 기재." }],
        bank: [{ label: "용역 환급", date: "11/27", amt: "+18,500,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "교육청 감사" }]
      }
    },

    "이학생": {
      age: 18, isCulprit: false, phonePin: "0909", phoneHint: "기숙사 호실 번호 조합.",
      past: "기숙사 자치회 소속 고3 학생.",
      motive: "시험지 유출 루머에 연루돼 징계 위기에 놓였다.",
      alibi: "• 21:00 ~ 21:55 : 2층 자습실",
      weakness: "교무실 앞을 지나며 서행정의 발소리를 들었다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "이학생", tier: 1, iconKey: "item", title: "기숙사 호실 표", text: "0909호." } },
        "rm_pillow": { clue: { ownerGroup: "이학생", tier: 1, iconKey: "item", title: "스터디 플래너", text: "21:00~21:55 자습 기록." } },
        "rm_underbed": { clue: { ownerGroup: "이학생", tier: 2, iconKey: "item", title: "소명서 초안", text: "시험지 유출 루머 반박문." } },
        "rm_d1": { clue: { ownerGroup: "이학생", tier: 1, iconKey: "item", title: "인기척 메모", text: "21:44 3층 계단 발소리 기록." } },
        "rm_d2": { clue: { ownerGroup: "이학생", tier: 1, iconKey: "item", title: "보호자 통화 메모", text: "21:48 4분 통화." } },
        "rm_trash": { clue: { ownerGroup: "이학생", tier: 1, iconKey: "item", title: "빈 음료 캔", text: "자습실 간식." } },
        "rm_coat": { clue: { ownerGroup: "이학생", tier: 1, iconKey: "item", title: "교복 명찰", text: "자치회 소속." } },
        "rm_c_btm": { clue: { ownerGroup: "이학생", tier: 1, iconKey: "item", title: "모의고사 문제집", text: "특이사항 없음." } },
        "rm_c_top": { clue: { ownerGroup: "이학생", tier: 1, iconKey: "item", title: "기말고사 시간표", text: "12/10 시작." } }
      },
      phoneData: {
        calls: [{ name: "보호자", type: "수신", duration: "04:10", time: "21:48" }],
        kakao: [
          { room: "기숙사 동기 단톡", roomType: "group", msgs: [{ sender: "이학생", time: "21:38", text: "3층에서 문 소리 크게 났어." }, { sender: "친구", time: "21:39", text: "자습실에 그냥 있어." }] },
          { room: "문구/스터디 알림", roomType: "ad", msgs: [{ sender: "스터디몰", time: "15:20", text: "[광고] 플래너 할인 (0909)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:00", linkTitle: "학교 비위 소명서 작성 팁", linkUrl: "https://archive.local/stu/appeal-0909" }] }
        ],
        sms: [{ from: "사감", time: "22:02", text: "기숙사 외출 금지." }],
        notes: [{ title: "자습 메모", body: "• 0909\n• 21:44 계단 쪽 인기척" }],
        searches: [{ query: "고교 내신 정정 절차", time: "20:05" }],
        gallery: [{ title: "자습실 시계", desc: "21:45 촬영." }],
        bank: [{ label: "용돈", date: "12/01", amt: "+300,000", type: "in" }],
        calendar: [{ date: "12/10", title: "기말고사" }]
      }
    },

    "최체육": {
      age: 34, isCulprit: false, phonePin: "7744", phoneHint: "창고 자물쇠 끝 4자리.",
      past: "체육 교사 겸 야간 기숙사 순찰 담당. 22:00 시신을 발견했다.",
      motive: "운동부 예산 삭감으로 문부장과 언쟁을 벌였다.",
      alibi: "• 21:00 ~ 21:54 : 체육관·복도 순찰\n• 21:55 ~ 22:00 : 3층 교무실 확인",
      weakness: "순찰 중 21:44 키 태깅 알림을 보고도 즉시 올라가지 않았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "최체육", tier: 1, iconKey: "item", title: "창고 자물쇠 메모", text: "7744." } },
        "rm_pillow": { clue: { ownerGroup: "최체육", tier: 1, iconKey: "item", title: "호루라기", text: "순찰용." } },
        "rm_underbed": { clue: { ownerGroup: "최체육", tier: 2, iconKey: "item", title: "순찰 체크표", text: "21:55 서명, 22:00 발견." } },
        "rm_d1": { clue: { ownerGroup: "최체육", tier: 1, iconKey: "item", title: "예산 삭감 통지서", text: "운동부 지원금 축소." } },
        "rm_d2": { clue: { ownerGroup: "최체육", tier: 1, iconKey: "item", title: "강교감 보고 메모", text: "22:01 즉시 보고." } },
        "rm_trash": { clue: { ownerGroup: "최체육", tier: 1, iconKey: "item", title: "파스 봉지", text: "야간 순찰용." } },
        "rm_coat": { clue: { ownerGroup: "최체육", tier: 1, iconKey: "item", title: "실내화", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "최체육", tier: 1, iconKey: "item", title: "당직 교대표", text: "12/08 교대." } },
        "rm_c_top": { clue: { ownerGroup: "최체육", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 420만 원." } }
      },
      phoneData: {
        calls: [{ name: "강교감", type: "발신", duration: "00:58", time: "22:01" }],
        kakao: [
          { room: "강교감", roomType: "dm", msgs: [{ sender: "최체육", time: "22:00", text: "교감님, 3층 교무실에 문부장님이 쓰러져 계십니다." }, { sender: "강교감", time: "22:01", text: "지금 올라간다. 문 잠가." }] },
          { room: "스포츠용품 알림", roomType: "ad", msgs: [{ sender: "코트샵", time: "10:40", text: "[광고] 실내화·호루라기 세트 (7744)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:10", linkTitle: "야간 순찰 체크리스트", linkUrl: "https://archive.local/pe/patrol-7744" }] }
        ],
        sms: [{ from: "당직실", time: "21:59", text: "3층 점검 요망." }],
        notes: [{ title: "순찰 메모", body: "• 7744\n• 22:00 발견" }],
        searches: [{ query: "외상성 뇌출혈 응급처치", time: "22:02" }],
        gallery: [{ title: "순찰표", desc: "21:55 서명." }],
        bank: [{ label: "급여", date: "12/01", amt: "+4,200,000", type: "in" }],
        calendar: [{ date: "12/08", title: "당직 교대" }]
      }
    }
  }
};