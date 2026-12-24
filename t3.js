window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t3"] = {
  culpritAlias: "오엔지",
  trueWeapon: "삼베 밧줄",
  causeDesc: "경부 압박에 의한 기계적 질식사 및 산소 공급 차단에 따른 저산소증 (21:45경 추정)",
  culpritMotive: "해저 채굴 데이터 조작 및 밸브 개조 은폐를 위해 범행.",
  safeCode: "3000",
  safeHint: "기지 수심.",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "중앙 통제실 교대 로그", photoUrl: "./clues/펼쳐진노트.png",
        text: "[심해 3,000m 기지 통제 로그 - 12월 7일]\n21:08 도소장·배통신 통신 점검 완료.\n21:20 고잠수 잠수정 도크 점검 종료.\n21:34 오엔지 2번 산소 라인 수동 밸브 접근 기록.\n21:41 통제실 내부 조명 일시 차단.\n21:46 도소장 호출 응답 없음.\n21:57 안의무 진입 후 사망 확인." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "의자 밑 절단된 케이블 타이",
        text: "통제실 콘솔 의자 밑에서 회수된 공업용 케이블 타이 절단 조각. 금속성 윤활유 묻음." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "밸브 점검 전표",
        text: "2번 산소 라인 수동 바이패스 점검표. 21:34 승인 서명란 공란." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "삼베 밧줄 (장비함 내면)", photoUrl: "./weapons/밧줄.png",
        text: "통제실 비상 장비함 하단에서 발견된 삼베 밧줄. 끝단에 미세 섬유와 마찰 자국이 남아 있음." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "해저 채굴 수익 보고서",
        text: "도소장이 수정 중이던 감사 초안. '2번 라인 출력 수치 불일치' 적색 표기." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "압력계 로그 멈춤",
        text: "산소 농도 급감 경보가 시작된 시각 21:44." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "바닥 구리 분진 흔적",
        text: "2번 산소 라인 잠금 너트와 동일한 구리 렌치 스크래치 가루." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 항목을 선택하십시오.",
      choices: [
        { label: "경부 압박흔 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "기지 의무실 검시 소견",
          text: "• 추정 시각: 21:42 ~ 21:48\n• 경부 둘레에 꼬인 섬유 압흔 확인.\n• 혈중 산소포화도 급감 흔적 동반." } },
        { label: "밸브 패널 주변 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "구리 렌치 스크래치",
          text: "2번 산소 라인 잠금 너트에 최근 공구 사용 흔적." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 수첩 메모",
        text: "찢어진 메모: '3000 금고 열쇠 회수 — 내일 08:00 감사 직행'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "3000", lockHint: "기지 수심 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 파일 - 센서 보정 원본",
        text: "[내부 감사 보고서]\n• 21:34 수동 바이패스 승인 코드 누락\n• 오엔지 명의 외주 입금 내역 및 압력 센서 오차 보고서 제출 대기" }
    }
  },

  roles: {
    "고잠수": {
      age: 36, isCulprit: false, phonePin: "1208", phoneHint: "잠수 자격 갱신일.",
      past: "심해 ROV 및 외벽 점검 담당 잠수사.",
      motive: "승선 수당 미지급과 무리한 야간 작업 지시에 반발했다.",
      alibi: "• 21:00 ~ 21:20 : 도크 점검\n• 21:21 ~ 21:55 : 장비실 정비",
      weakness: "허가 없이 외부 카메라 렌즈를 닦았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "고잠수", tier: 1, iconKey: "item", title: "잠수 자격증 사본", text: "갱신일 1208 표기." } },
        "rm_pillow": { clue: { ownerGroup: "고잠수", tier: 1, iconKey: "item", title: "방수 라이트 배터리", text: "장비실 정비 중 교체한 예비 배터리." } },
        "rm_underbed": { clue: { ownerGroup: "고잠수", tier: 2, iconKey: "item", title: "도크 해치 매뉴얼", text: "수동 개방 절차 페이지 접힘." } },
        "rm_d1": { clue: { ownerGroup: "고잠수", tier: 1, iconKey: "item", title: "조대장 통화 메모", text: "21:15 통화 — 2번 라인 금속 소리 언급." } },
        "rm_d2": { clue: { ownerGroup: "고잠수", tier: 1, iconKey: "item", title: "위험수당 명세서", text: "12/01 720만 원 입금." } },
        "rm_trash": { clue: { ownerGroup: "고잠수", tier: 1, iconKey: "item", title: "찢어진 작업 지시서", text: "야간 작업 반대 메모." } },
        "rm_coat": { clue: { ownerGroup: "고잠수", tier: 1, iconKey: "item", title: "잠수복 장갑", text: "윤활유나 혈흔 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "고잠수", tier: 1, iconKey: "item", title: "감압 테이블 표", text: "수심 3000m 기준." } },
        "rm_c_top": { clue: { ownerGroup: "고잠수", tier: 1, iconKey: "item", title: "부상 일정표", text: "12/09 상승 예정." } }
      },
      phoneData: {
        calls: [{ name: "조대장", type: "수신", duration: "01:18", time: "21:15" }],
        kakao: [
          { room: "조대장", roomType: "dm", msgs: [{ sender: "조대장", time: "21:12", text: "도크 쪽 이상 없어?" }, { sender: "고잠수", time: "21:14", text: "없습니다. 2번 라인 쪽에서 금속 소리만 잠깐 났어요." }] },
          { room: "해양탐사 크루 단톡", roomType: "group", msgs: [{ sender: "배통신", time: "20:00", text: "수면 링크 지연 4초 발생 중." }, { sender: "오엔지", time: "20:04", text: "압력 밸브는 정상입니다." }] },
          { room: "잠수장비 스토어", roomType: "ad", msgs: [{ sender: "딥기어", time: "13:10", text: "[광고] 3000m 방수 라이트 교체 안내 (1208)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:05", linkTitle: "심해 도크 해치 수동 개방 매뉴얼", linkUrl: "https://archive.local/sub/hatch-manual" }] }
        ],
        sms: [{ from: "관제", time: "21:58", text: "전 대원 통제실 집결." }],
        notes: [{ title: "장비 체크", body: "• 1208\n• 수심 3000 기준" }],
        searches: [{ query: "심해 감압 테이블", time: "19:40" }],
        gallery: [{ title: "도크 압력계", desc: "정상 범위 표기." }],
        bank: [{ label: "위험수당", date: "12/01", amt: "+7,200,000", type: "in" }],
        calendar: [{ date: "12/09", title: "부상 상승 예정" }]
      }
    },

    "문생물": {
      age: 33, isCulprit: false, phonePin: "4412", phoneHint: "샘플 보관함 코드.",
      past: "열수구 미생물 연구원.",
      motive: "연구 샘플 우선권이 도소장 명의로 등록되었다.",
      alibi: "• 21:05 ~ 21:55 : 실험실 배양 관찰",
      weakness: "통제실 시약 일부를 반출하려 했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "문생물", tier: 1, iconKey: "item", title: "샘플 보관함 라벨", text: "보관 코드 4412." } },
        "rm_pillow": { clue: { ownerGroup: "문생물", tier: 1, iconKey: "item", title: "연구 노트", text: "열수구 군집 기록." } },
        "rm_underbed": { clue: { ownerGroup: "문생물", tier: 2, iconKey: "item", title: "저온 보존 튜브", text: "미보고 시약 2병 보관." } },
        "rm_d1": { clue: { ownerGroup: "문생물", tier: 1, iconKey: "item", title: "특허 출원 사본", text: "도소장 단독 명의 등록." } },
        "rm_d2": { clue: { ownerGroup: "문생물", tier: 1, iconKey: "item", title: "안의무 통화 메모", text: "20:50 통화 기록." } },
        "rm_trash": { clue: { ownerGroup: "문생물", tier: 1, iconKey: "item", title: "찢어진 이의제기서", text: "연구권 반환 요구 초안." } },
        "rm_coat": { clue: { ownerGroup: "문생물", tier: 1, iconKey: "item", title: "실험실 가운", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "문생물", tier: 1, iconKey: "item", title: "냉동고 온도 로그", text: "20:10 기록 완료." } },
        "rm_c_top": { clue: { ownerGroup: "문생물", tier: 1, iconKey: "item", title: "논문 초안", text: "12/11 제출 예정." } }
      },
      phoneData: {
        calls: [{ name: "안의무", type: "발신", duration: "02:04", time: "20:50" }],
        kakao: [
          { room: "해양탐사 크루 단톡", roomType: "group", msgs: [{ sender: "문생물", time: "20:10", text: "샘플 7번 냉동고 온도 기록 남겨뒀어요." }, { sender: "안의무", time: "20:15", text: "알겠습니다." }] },
          { room: "랩서플라이 알림", roomType: "ad", msgs: [{ sender: "바이오몰", time: "11:20", text: "[광고] 저온 보존 튜브 재주문 (코드 4412)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "14:50", linkTitle: "특허 출원 우선권 분쟁 사례", linkUrl: "https://archive.local/bio/patent-ref" }] }
        ],
        sms: [{ from: "연구소", time: "18:00", text: "원본 데이터 업로드 완료." }],
        notes: [{ title: "샘플 메모", body: "• 4412\n• 21시 이후 실험실 유지" }],
        searches: [{ query: "저산소 뇌손상 시간", time: "21:50" }],
        gallery: [{ title: "배양 접시", desc: "열수구 군집 사진." }],
        bank: [{ label: "연구비", date: "12/02", amt: "+4,100,000", type: "in" }],
        calendar: [{ date: "12/11", title: "논문 제출" }]
      }
    },

    "배통신": {
      age: 28, isCulprit: false, phonePin: "7701", phoneHint: "주파수 채널 끝 4자리.",
      past: "음파·위성 중계 담당 통신관.",
      motive: "로그 삭제 요청을 거부하다 징계 경고를 받았다.",
      alibi: "• 21:00 ~ 21:38 : 통신실\n• 21:39 ~ 21:55 : 중계 랙 점검",
      weakness: "21:41 조명 차단 직전 3초간 로그를 백업해 두었다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "배통신", tier: 1, iconKey: "item", title: "주파수 배정표", text: "채널 코드 7701." } },
        "rm_pillow": { clue: { ownerGroup: "배통신", tier: 1, iconKey: "item", title: "무선 헤드셋", text: "통제실 비상 채널 설정." } },
        "rm_underbed": { clue: { ownerGroup: "배통신", tier: 2, iconKey: "letter", type: "a4", title: "백업 스냅샷 USB", text: "21:34 오엔지 2번 밸브 접근 및 21:41 신호 차단 로그." } },
        "rm_d1": { clue: { ownerGroup: "배통신", tier: 2, iconKey: "item", title: "오엔지 메시지 메모", text: "21:30 밸브 로그 덮어쓰기 요청 거절." } },
        "rm_d2": { clue: { ownerGroup: "배통신", tier: 1, iconKey: "item", title: "광케이블 점검 키트", text: "정상 작동." } },
        "rm_trash": { clue: { ownerGroup: "배통신", tier: 1, iconKey: "item", title: "징계 경고장 사본", text: "도소장 결재 경고." } },
        "rm_coat": { clue: { ownerGroup: "배통신", tier: 1, iconKey: "item", title: "위성 교대 표", text: "12/08 교대 예정." } },
        "rm_c_btm": { clue: { ownerGroup: "배통신", tier: 1, iconKey: "item", title: "파형 출력물", text: "21:41 급격한 신호 끊김." } },
        "rm_c_top": { clue: { ownerGroup: "배통신", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 390만 원." } }
      },
      phoneData: {
        calls: [{ name: "도소장", type: "수신", duration: "00:55", time: "21:09" }],
        kakao: [
          { room: "오엔지", roomType: "dm", msgs: [{ sender: "오엔지", time: "21:30", text: "2번 밸브 로그 잠깐 덮어쓸 수 있어?" }, { sender: "배통신", time: "21:31", text: "안 됩니다. 하드웨어 기록은 남아요." }] },
          { room: "해양탐사 크루 단톡", roomType: "group", msgs: [{ sender: "배통신", time: "20:00", text: "수면 링크 지연 4초 발생 중." }] },
          { room: "전파관리 알림", roomType: "ad", msgs: [{ sender: "RF마켓", time: "15:00", text: "[광고] 광케이블 점검 키트 (7701)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "21:36", linkTitle: "스냅샷 백업 위치 링크", linkUrl: "https://archive.local/net/snap-7701" }] }
        ],
        sms: [{ from: "해경", time: "22:01", text: "응답 확인 중." }],
        notes: [{ title: "회선 메모", body: "• 7701\n• 21:34 밸브 접근 기록" }],
        searches: [{ query: "해저 케이블 노이즈 원인", time: "20:22" }],
        gallery: [{ title: "파형 캡처", desc: "21:41 신호 끊김 구간." }],
        bank: [{ label: "급여", date: "12/01", amt: "+3,900,000", type: "in" }],
        calendar: [{ date: "12/08", title: "위성 창구 교대" }]
      }
    },

    "안의무": {
      age: 42, isCulprit: false, phonePin: "9021", phoneHint: "응급키트 번호.",
      past: "기지 상주 의무관.",
      motive: "건강검진 판정 조작 압박을 받아 왔다.",
      alibi: "• 21:00 ~ 21:56 : 의무실\n• 21:57 ~ 22:00 : 통제실 이동",
      weakness: "사망 추정 시각을 늦춰 말하려 했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "안의무", tier: 1, iconKey: "item", title: "응급키트 등록표", text: "키트 번호 9021." } },
        "rm_pillow": { clue: { ownerGroup: "안의무", tier: 1, iconKey: "item", title: "산소포화도 측정기", text: "21:57 출동 당시 지참." } },
        "rm_underbed": { clue: { ownerGroup: "안의무", tier: 2, iconKey: "letter", type: "a4", title: "검시 초안 수정본", text: "초기 추정 시각을 21:50 이후로 수정한 흔적." } },
        "rm_d1": { clue: { ownerGroup: "안의무", tier: 1, iconKey: "item", title: "조대장 보고 메모", text: "21:59 경부 압박흔 보고." } },
        "rm_d2": { clue: { ownerGroup: "안의무", tier: 1, iconKey: "item", title: "정기 검진표", text: "12/10 예정." } },
        "rm_trash": { clue: { ownerGroup: "안의무", tier: 1, iconKey: "item", title: "빈 소독 거즈", text: "의무실 일반 소모품." } },
        "rm_coat": { clue: { ownerGroup: "안의무", tier: 1, iconKey: "item", title: "진료 기록부", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "안의무", tier: 1, iconKey: "item", title: "의학 서적", text: "질식사 감별 기준 책갈피." } },
        "rm_c_top": { clue: { ownerGroup: "안의무", tier: 1, iconKey: "item", title: "진료수당 내역", text: "12/01 650만 원." } }
      },
      phoneData: {
        calls: [{ name: "문생물", type: "수신", duration: "02:04", time: "20:50" }],
        kakao: [
          { room: "조대장", roomType: "dm", msgs: [{ sender: "조대장", time: "21:58", text: "소장 상태 어때?" }, { sender: "안의무", time: "21:59", text: "목에 압박흔이 있습니다. 단순 사고가 아니에요." }] },
          { room: "의료기기 안내", roomType: "ad", msgs: [{ sender: "메디팜", time: "12:40", text: "[광고] 휴대용 산소포화도 측정기 (9021)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:15", linkTitle: "질식사 경부 압흔 감별 기준", linkUrl: "https://archive.local/med/asphyxia" }] }
        ],
        sms: [{ from: "본부", time: "22:05", text: "검시 소견서 송부 요망." }],
        notes: [{ title: "의무 기록", body: "• 9021\n• 21:57 출동" }],
        searches: [{ query: "저산소증 사후 경직", time: "22:00" }],
        gallery: [{ title: "모니터 사진", desc: "산소 농도 하락 그래프." }],
        bank: [{ label: "진료수당", date: "12/01", amt: "+6,500,000", type: "in" }],
        calendar: [{ date: "12/10", title: "정기 검진" }]
      }
    },

    "오엔지": {
      age: 45, isCulprit: true, phonePin: "3000", phoneHint: "기지 수심 4자리.",
      past: "생명유지장치 및 채굴 플랜트 수석 엔지니어.",
      motive: "해저 채굴 수익 보고서 조작과 밸브 개조 사실이 금고 감사로 드러나기 직전이었다.",
      alibi: "• 21:34 ~ 21:45 : (주장) 2번 라인 점검\n• 21:46 ~ 21:55 : 거주 구역",
      weakness: "21:34 수동 밸브에 접근한 뒤 통제실에서 밧줄로 제압하고 산소 라인을 차단했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "오엔지", tier: 2, iconKey: "item", title: "2번 라인 바이패스 도면", text: "수동 차단 위치 적색 표시." } },
        "rm_pillow": { clue: { ownerGroup: "오엔지", tier: 1, iconKey: "item", title: "감사 대응 메모", text: "내일 08:00 금고 열람 예정." } },
        "rm_underbed": { clue: { ownerGroup: "오엔지", tier: 3, iconKey: "item", title: "구리 렌치 및 마찰 장갑", text: "2번 산소 라인 스크래치와 동일한 구리 분진 묻음." } },
        "rm_d1": { clue: { ownerGroup: "오엔지", tier: 2, iconKey: "receipt", type: "receipt", title: "프로툴 주문 영수증", text: "구리 밸브 렌치 및 삼베 로프 구매 내역." } },
        "rm_d2": { clue: { ownerGroup: "오엔지", tier: 3, iconKey: "item", title: "외주 입금 확인증", text: "11/29 3,400만 원 차명 입금." } },
        "rm_trash": { clue: { ownerGroup: "오엔지", tier: 2, iconKey: "item", title: "삼베 로프 보풀 조각", text: "통제실 장비함 로프와 동일 재질." } },
        "rm_coat": { clue: { ownerGroup: "오엔지", tier: 2, iconKey: "item", title: "윤활유 얼룩 작업복", text: "소매 끝에 케이블 타이 절단 흔적." } },
        "rm_c_btm": { clue: { ownerGroup: "오엔지", tier: 1, iconKey: "item", title: "금고 코드 메모", text: "3000." } },
        "rm_c_top": { clue: { ownerGroup: "오엔지", tier: 1, iconKey: "item", title: "센서 오차 보고서 사본", text: "수정 전 원본." } }
      },
      phoneData: {
        calls: [{ name: "배통신", type: "발신", duration: "01:10", time: "21:30" }, { name: "도소장", type: "수신", duration: "00:44", time: "21:25" }],
        kakao: [
          { room: "배통신", roomType: "dm", msgs: [{ sender: "오엔지", time: "21:30", text: "2번 밸브 로그 잠깐 덮어쓸 수 있어?" }, { sender: "배통신", time: "21:31", text: "안 됩니다. 하드웨어 기록은 남아요." }] },
          { room: "도소장", roomType: "dm", msgs: [{ sender: "도소장", time: "21:24", text: "내일 감사용 3000 금고 열쇠 내가 챙긴다." }] },
          { room: "산업공구 알림", roomType: "ad", msgs: [{ sender: "프로툴", time: "14:00", text: "[광고] 구리 밸브 렌치 및 삼베 로프 (3000)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "20:05", linkTitle: "2번 라인 바이패스 회로도", linkUrl: "https://archive.local/eng/valve-2" }] }
        ],
        sms: [{ from: "감사팀", time: "20:40", text: "내일 08:00 금고 열람 예정." }],
        notes: [{ title: "점검 코드", body: "• 금고: 3000\n• 장비함 로프 위치 확인" }],
        searches: [{ query: "수동 밸브 차단 경보 지연", time: "21:02" }],
        gallery: [{ title: "밸브 도면", desc: "2번 라인 표시." }],
        bank: [{ label: "외주 입금", date: "11/29", amt: "+34,000,000", type: "in" }],
        calendar: [{ date: "12/08 08:00", title: "감사 대응" }]
      }
    },

    "조대장": {
      age: 50, isCulprit: false, phonePin: "0601", phoneHint: "기지 창설 월일.",
      past: "현장 안전 및 지휘 책임자.",
      motive: "도소장의 독단적 일정 변경으로 사고 위험이 커졌다.",
      alibi: "• 21:00 ~ 21:57 : 지휘 데스크",
      weakness: "감사 직전 금고 열쇠를 회수하려던 사실이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "조대장", tier: 1, iconKey: "item", title: "기지 창설 기념패", text: "창설 월일 0601." } },
        "rm_pillow": { clue: { ownerGroup: "조대장", tier: 1, iconKey: "item", title: "비상 호흡기 점검표", text: "정상." } },
        "rm_underbed": { clue: { ownerGroup: "조대장", tier: 2, iconKey: "item", title: "출입 명부 원본", text: "전원 승선 확인." } },
        "rm_d1": { clue: { ownerGroup: "조대장", tier: 1, iconKey: "item", title: "고잠수 보고 메모", text: "21:15 2번 라인 금속음 보고." } },
        "rm_d2": { clue: { ownerGroup: "조대장", tier: 1, iconKey: "item", title: "비상 부상 프로토콜", text: "SOP 문서." } },
        "rm_trash": { clue: { ownerGroup: "조대장", tier: 1, iconKey: "item", title: "구겨진 호출 기록", text: "21:46 도소장 무응답." } },
        "rm_coat": { clue: { ownerGroup: "조대장", tier: 1, iconKey: "item", title: "지휘관 배지", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "조대장", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 810만 원." } },
        "rm_c_top": { clue: { ownerGroup: "조대장", tier: 1, iconKey: "item", title: "형사 관할 요약", text: "해저기지 사고 절차." } }
      },
      phoneData: {
        calls: [{ name: "고잠수", type: "발신", duration: "01:18", time: "21:15" }],
        kakao: [
          { room: "안의무", roomType: "dm", msgs: [{ sender: "조대장", time: "21:58", text: "소장 상태 어때?" }, { sender: "안의무", time: "21:59", text: "목에 압박흔이 있습니다." }] },
          { room: "안전장비 공지", roomType: "ad", msgs: [{ sender: "세이프마린", time: "10:15", text: "[광고] 비상 호흡기 교체 주기 (0601)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:40", linkTitle: "기지 비상 부상 프로토콜", linkUrl: "https://archive.local/cmd/ascend-sop" }] }
        ],
        sms: [{ from: "본부", time: "22:06", text: "상황 보고서 접수." }],
        notes: [{ title: "지휘 메모", body: "• 0601\n• 21:46 호출 무응답" }],
        searches: [{ query: "해저기지 형사 관할", time: "22:04" }],
        gallery: [{ title: "출입 명부", desc: "전원 승선 확인." }],
        bank: [{ label: "급여", date: "12/01", amt: "+8,100,000", type: "in" }],
        calendar: [{ date: "12/08", title: "비상 감사" }]
      }
    }
  }
};