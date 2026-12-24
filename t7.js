window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t7"] = {
  culpritAlias: "장보디",
  trueWeapon: "황금 트로피",
  causeDesc: "측두부 사각 모서리 함몰 골절 및 추락에 의한 다발성 손상 (21:45경 추정)",
  culpritMotive: "불법 경호·해외 도피 알선 장부가 서회장 금고에 들어갔고, 내일 오전 보도·검찰 제출을 막기 위해 범행.",
  safeCode: "7707",
  safeHint: "펜트하우스 층수·호실 조합.",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "스카이 테라스 보안 로그", photoUrl: "./clues/펼쳐진노트.png",
        text: "[펜트하우스 보안·출입 로그 - 12월 7일]\n21:07 구매니·안모델 테라스 입실 후 언쟁.\n21:21 민디자 의상 점검차 복도 이동.\n21:34 장보디 테라스 진입 (서회장 단독 대면).\n21:41 장보디 퇴실.\n21:44 테라스 유리문 재개방 (마스터키).\n21:52 신지배 호출 응답 없음.\n22:00 하감독 현장 확인." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "테라스 의자 밑 커프스 링크",
        text: "화분 뒤에서 발견된 금속 장식 조각. '7707' 각인." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "라운지 바 결제 전표",
        text: "21:26 구매니 음료 결제 확인 (알리바이 보조)." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "황금 트로피 (화분 뒤 은닉)", photoUrl: "./weapons/트로피.png",
        text: "스카이 테라스 대형 화분 뒤에서 회수된 파티 시상용 황금 트로피. 모서리에 혈흔 반응 양성." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "마스터키 태깅 기록",
        text: "21:44 테라스 유리문 재개방 기록. 백업본 일부 누락 흔적." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "테라스 시계 멈춤",
        text: "바닥에 떨어져 멈춘 시계. 멈춘 시각 21:45." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "난간 외측 섬유 마찰 흔적",
        text: "검은색 전술 장갑 섬유가 난간 금속 모서리에 걸려 있음." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "현장 정밀 감식", actionDesc: "확인할 항목을 선택하십시오.",
      choices: [
        { label: "측두부 타격흔 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "검시 소견서",
          text: "• 추락 전 두부 타격 흔적 선행 확인.\n• 측두부 사각 모서리 함몰 골절.\n• 난간 외측 섬유 마찰 흔적 동반." } },
        { label: "손톱 및 소매 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "손톱 밑 미세 잔여물",
          text: "금도금 합금 입자 검출." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "찢어진 메모지: '12/08 09:00 검찰 제출 — 7707 금고 비자금·도피 장부'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "7707", lockHint: "펜트하우스 코드 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 서류 - 비자금·도피 장부",
        text: "[내일 09:00 제출 예정 문건]\n• 장보디 명의 해외 송금 내역\n• 신지배 호텔 출입 기록 조작본" }
    }
  },

  roles: {
    "구매니": {
      age: 34, isCulprit: false, phonePin: "2019", phoneHint: "에이전시 설립 연도.",
      past: "안모델의 전담 매니저. 파티 섭외와 협찬을 맡았다.",
      motive: "계약 해지 통보로 위약금 분쟁에 휘말렸다.",
      alibi: "• 21:07 ~ 21:25 : 테라스 입구\n• 21:26 ~ 21:55 : 라운지 바",
      weakness: "서회장과의 녹취 파일을 숨겼다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "구매니", tier: 1, iconKey: "item", title: "에이전시 설립패", text: "2019 각인." } },
        "rm_pillow": { clue: { ownerGroup: "구매니", tier: 1, iconKey: "item", title: "라운지 패스", text: "VIP 초청장." } },
        "rm_underbed": { clue: { ownerGroup: "구매니", tier: 2, iconKey: "item", title: "위약금 계약서 사본", text: "계약 해지 분쟁 조항 밑줄." } },
        "rm_d1": { clue: { ownerGroup: "구매니", tier: 1, iconKey: "item", title: "안모델 통화 메모", text: "21:12 통화 — 계약 파기 통보 확인." } },
        "rm_d2": { clue: { ownerGroup: "구매니", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "7707." } },
        "rm_trash": { clue: { ownerGroup: "구매니", tier: 1, iconKey: "item", title: "구겨진 보도자료", text: "행사 취소 검토 메모." } },
        "rm_coat": { clue: { ownerGroup: "구매니", tier: 1, iconKey: "item", title: "명함 지갑", text: "협찬사 담당자 명함." } },
        "rm_c_btm": { clue: { ownerGroup: "구매니", tier: 1, iconKey: "item", title: "커미션 입금표", text: "12/01 520만 원." } },
        "rm_c_top": { clue: { ownerGroup: "구매니", tier: 1, iconKey: "item", title: "법률 자문 안내", text: "12/09 미팅 예정." } }
      },
      phoneData: {
        calls: [{ name: "안모델", type: "수신", duration: "01:40", time: "21:12" }],
        kakao: [
          { room: "안모델", roomType: "dm", msgs: [{ sender: "안모델", time: "21:09", text: "서회장이 계약 파기한다고 난리야." }, { sender: "구매니", time: "21:10", text: "일단 라운지로 내려와." }] },
          { room: "펜트하우스 스태프 단톡", roomType: "group", msgs: [{ sender: "신지배", time: "20:00", text: "22시 이후 테라스 출입은 통제합니다." }, { sender: "장보디", time: "20:05", text: "확인." }] },
          { room: "엔터 홍보 알림", roomType: "ad", msgs: [{ sender: "프레스넷", time: "13:00", text: "[광고] VIP 파티 보도자료 배포 (2019)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:30", linkTitle: "전속계약 해지 위약금 판례", linkUrl: "https://archive.local/ent/penalty-2019" }] }
        ],
        sms: [{ from: "협찬사", time: "19:40", text: "행사 취소 검토 중." }],
        notes: [{ title: "계약 메모", body: "• 2019\n• 금고: 7707" }],
        searches: [{ query: "명예훼손 합의금 기준", time: "20:20" }],
        gallery: [{ title: "초대장", desc: "VIP 라운지 패스." }],
        bank: [{ label: "커미션", date: "12/01", amt: "+5,200,000", type: "in" }],
        calendar: [{ date: "12/09", title: "법률 자문" }]
      }
    },

    "민디자": {
      age: 31, isCulprit: false, phonePin: "4408", phoneHint: "쇼룸 코드.",
      past: "파티 드레스 및 무대 연출 디자이너.",
      motive: "대금 미지급으로 외주 업체 독촉을 받았다.",
      alibi: "• 21:00 ~ 21:21 : 피팅룸\n• 21:22 ~ 21:55 : 대기실",
      weakness: "테라스 화분 주변 동선을 축소 진술했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "민디자", tier: 1, iconKey: "item", title: "쇼룸 코드표", text: "4408." } },
        "rm_pillow": { clue: { ownerGroup: "민디자", tier: 1, iconKey: "item", title: "피팅 체크표", text: "21:21 이동 기록." } },
        "rm_underbed": { clue: { ownerGroup: "민디자", tier: 2, iconKey: "item", title: "외주 대금 독촉장", text: "잔금 미지급 내역." } },
        "rm_d1": { clue: { ownerGroup: "민디자", tier: 1, iconKey: "item", title: "하감독 통화 메모", text: "21:30 조명 점검 통화." } },
        "rm_d2": { clue: { ownerGroup: "민디자", tier: 1, iconKey: "item", title: "원단 결제 영수증", text: "12/03 210만 원." } },
        "rm_trash": { clue: { ownerGroup: "민디자", tier: 1, iconKey: "item", title: "찢어진 시안", text: "테라스 조명 배치도." } },
        "rm_coat": { clue: { ownerGroup: "민디자", tier: 1, iconKey: "item", title: "줄자 및 핀", text: "의상 점검용." } },
        "rm_c_btm": { clue: { ownerGroup: "민디자", tier: 1, iconKey: "item", title: "드레스 클리닝표", text: "특이사항 없음." } },
        "rm_c_top": { clue: { ownerGroup: "민디자", tier: 1, iconKey: "item", title: "쇼룸 반납 일정", text: "12/11 예정." } }
      },
      phoneData: {
        calls: [{ name: "하감독", type: "발신", duration: "00:52", time: "21:30" }],
        kakao: [
          { room: "펜트하우스 스태프 단톡", roomType: "group", msgs: [{ sender: "신지배", time: "20:00", text: "22시 이후 테라스 출입은 통제합니다." }] },
          { room: "패션자재 알림", roomType: "ad", msgs: [{ sender: "아틀리에", time: "11:20", text: "[광고] 실크 드레스 클리닝 (4408)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "15:10", linkTitle: "외주 용역대금 지급명령 신청", linkUrl: "https://archive.local/biz/order-4408" }] }
        ],
        sms: [{ from: "공방", time: "18:50", text: "잔금 입금 확인 바람." }],
        notes: [{ title: "피팅 체크", body: "• 4408\n• 21:21 이동" }],
        searches: [{ query: "행사 대금 미지급 내용증명", time: "20:00" }],
        gallery: [{ title: "시안 사진", desc: "테라스 조명 배치." }],
        bank: [{ label: "원단 결제", date: "12/03", amt: "-2,100,000", type: "out" }],
        calendar: [{ date: "12/11", title: "쇼룸 반납" }]
      }
    },

    "신지배": {
      age: 46, isCulprit: false, phonePin: "0505", phoneHint: "호텔 개관일.",
      past: "5성급 호텔 총지배인.",
      motive: "VIP 출입 기록 조작 의혹이 불거질 위기였다.",
      alibi: "• 21:00 ~ 21:58 : 컨시어지 데스크",
      weakness: "21:44 마스터키 태깅 로그를 백업에서 누락시켰다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "신지배", tier: 1, iconKey: "item", title: "호텔 개관 기념패", text: "0505 각인." } },
        "rm_pillow": { clue: { ownerGroup: "신지배", tier: 1, iconKey: "item", title: "키카드 보안 규정", text: "CCTV 보존 기간 안내." } },
        "rm_underbed": { clue: { ownerGroup: "신지배", tier: 2, iconKey: "item", title: "누락된 키 로그 사본", text: "21:44 7707 마스터키 태깅 기록." } },
        "rm_d1": { clue: { ownerGroup: "신지배", tier: 1, iconKey: "item", title: "장보디 통화 메모", text: "21:42 테라스 로그 보류 요청." } },
        "rm_d2": { clue: { ownerGroup: "신지배", tier: 1, iconKey: "item", title: "본사 감사 일정표", text: "12/08 예정." } },
        "rm_trash": { clue: { ownerGroup: "신지배", tier: 1, iconKey: "item", title: "구겨진 보고서", text: "출입 기록 수정 초안." } },
        "rm_coat": { clue: { ownerGroup: "신지배", tier: 1, iconKey: "item", title: "총지배인 명찰", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "신지배", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 900만 원." } },
        "rm_c_top": { clue: { ownerGroup: "신지배", tier: 1, iconKey: "item", title: "보안실 공지", text: "22:01 테라스 봉쇄." } }
      },
      phoneData: {
        calls: [{ name: "장보디", type: "수신", duration: "00:35", time: "21:42" }],
        kakao: [
          { room: "장보디", roomType: "dm", msgs: [{ sender: "장보디", time: "21:41", text: "테라스 로그 잠깐 보류해." }, { sender: "신지배", time: "21:42", text: "내부 감사는 막기 어렵습니다." }] },
          { room: "호텔운영 단톡", roomType: "group", msgs: [{ sender: "신지배", time: "20:00", text: "22시 이후 테라스 출입은 통제합니다." }] },
          { room: "호스피탈리티 알림", roomType: "ad", msgs: [{ sender: "호텔넷", time: "14:00", text: "[광고] VIP 키카드 업그레이드 (0505)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:45", linkTitle: "CCTV 보존 기간 규정", linkUrl: "https://archive.local/hotel/cctv-0505" }] }
        ],
        sms: [{ from: "보안실", time: "22:01", text: "테라스 구역 봉쇄 완료." }],
        notes: [{ title: "보안 메모", body: "• 0505\n• 금고: 7707" }],
        searches: [{ query: "호텔 투숙객 사망 책임", time: "21:55" }],
        gallery: [{ title: "키 로그", desc: "7707 마스터키." }],
        bank: [{ label: "급여", date: "12/01", amt: "+9,000,000", type: "in" }],
        calendar: [{ date: "12/08", title: "본사 감사" }]
      }
    },

    "안모델": {
      age: 26, isCulprit: false, phonePin: "9912", phoneHint: "화보 촬영일.",
      past: "광고 모델. 서회장의 후원을 받아 왔다.",
      motive: "스폰서 계약 종료 통보로 감정이 격해졌다.",
      alibi: "• 21:07 ~ 21:25 : 테라스\n• 21:26 ~ 21:55 : 게스트룸",
      weakness: "테라스 난간 근처에서 다툰 흔적이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "안모델", tier: 1, iconKey: "item", title: "화보 시안", text: "12월호 9912." } },
        "rm_pillow": { clue: { ownerGroup: "안모델", tier: 1, iconKey: "item", title: "드레스 컷 사진", text: "파티 입장 전 촬영." } },
        "rm_underbed": { clue: { ownerGroup: "안모델", tier: 2, iconKey: "item", title: "계약 종료 통보 문자", text: "20:55 서회장 발송." } },
        "rm_d1": { clue: { ownerGroup: "안모델", tier: 1, iconKey: "item", title: "구매니 통화 메모", text: "21:12 통화 기록." } },
        "rm_d2": { clue: { ownerGroup: "안모델", tier: 1, iconKey: "item", title: "광고료 입금표", text: "11/28 1,200만 원." } },
        "rm_trash": { clue: { ownerGroup: "안모델", tier: 1, iconKey: "item", title: "구겨진 편지", text: "재계약 요청 메모." } },
        "rm_coat": { clue: { ownerGroup: "안모델", tier: 1, iconKey: "item", title: "숄", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "안모델", tier: 1, iconKey: "item", title: "초상권 안내문", text: "분쟁 대응 자료." } },
        "rm_c_top": { clue: { ownerGroup: "안모델", tier: 1, iconKey: "item", title: "행사 일정표", text: "12/14 브랜드 행사." } }
      },
      phoneData: {
        calls: [{ name: "구매니", type: "발신", duration: "01:40", time: "21:12" }],
        kakao: [
          { room: "구매니", roomType: "dm", msgs: [{ sender: "안모델", time: "21:09", text: "서회장이 계약 파기한다고 난리야." }, { sender: "구매니", time: "21:10", text: "일단 라운지로 내려와." }] },
          { room: "뷰티/화보 알림", roomType: "ad", msgs: [{ sender: "매거진", time: "12:10", text: "[광고] 12월호 화보 시안 (9912)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:00", linkTitle: "초상권·협찬 분쟁 대응", linkUrl: "https://archive.local/ad/model-9912" }] }
        ],
        sms: [{ from: "서회장", time: "20:55", text: "내일 계약 종료." }],
        notes: [{ title: "스케줄", body: "• 9912\n• 게스트룸 대기" }],
        searches: [{ query: "스폰서 계약 해지 통보", time: "21:30" }],
        gallery: [{ title: "드레스 컷", desc: "파티 입장 전 촬영." }],
        bank: [{ label: "광고료", date: "11/28", amt: "+12,000,000", type: "in" }],
        calendar: [{ date: "12/14", title: "브랜드 행사" }]
      }
    },

    "장보디": {
      age: 38, isCulprit: true, phonePin: "7707", phoneHint: "펜트하우스 코드 4자리.",
      past: "전담 경호팀장. 서회장의 비밀 이동을 수행해 왔다.",
      motive: "불법 외환·도피 알선 장부가 내일 오전 제출되면 본인이 주범으로 지목된다.",
      alibi: "• 21:34 ~ 21:41 : 스카이 테라스\n• 21:42 ~ 21:55 : (주장) 로비 대기",
      weakness: "마스터키로 21:44 테라스에 재진입해 황금 트로피로 가격한 뒤 추락시켰다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "장보디", tier: 2, iconKey: "item", title: "송금 캡처 사본", text: "7707 연계 계좌 해외 송금 기록." } },
        "rm_pillow": { clue: { ownerGroup: "장보디", tier: 1, iconKey: "item", title: "항공편 대기 메모", text: "해외브로커 발송 21:50." } },
        "rm_underbed": { clue: { ownerGroup: "장보디", tier: 3, iconKey: "item", title: "전술 장갑 한 짝", text: "난간 외측 섬유와 동일한 검은색 장갑, 미세 혈흔 흔적." } },
        "rm_d1": { clue: { ownerGroup: "장보디", tier: 3, iconKey: "item", title: "7707 마스터키", text: "21:44 테라스 유리문 재개방에 사용." } },
        "rm_d2": { clue: { ownerGroup: "장보디", tier: 2, iconKey: "receipt", type: "receipt", title: "경호 수당 입금표", text: "11/30 2,600만 원 입금." } },
        "rm_trash": { clue: { ownerGroup: "장보디", tier: 2, iconKey: "item", title: "찢어진 도피 경로표", text: "공항 이동 시간 메모." } },
        "rm_coat": { clue: { ownerGroup: "장보디", tier: 2, iconKey: "item", title: "커프스 단추 빈자리", text: "테라스 화분 뒤 조각과 동일." } },
        "rm_c_btm": { clue: { ownerGroup: "장보디", tier: 1, iconKey: "item", title: "무전기 충전기", text: "특이사항 없음." } },
        "rm_c_top": { clue: { ownerGroup: "장보디", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "7707." } }
      },
      phoneData: {
        calls: [{ name: "신지배", type: "발신", duration: "00:35", time: "21:42" }, { name: "서회장", type: "수신", duration: "00:41", time: "21:29" }],
        kakao: [
          { room: "신지배", roomType: "dm", msgs: [{ sender: "장보디", time: "21:41", text: "테라스 로그 잠깐 보류해." }, { sender: "신지배", time: "21:42", text: "내부 감사는 막기 어렵습니다." }] },
          { room: "서회장", roomType: "dm", msgs: [{ sender: "서회장", time: "21:28", text: "7707 금고 서류 내일 9시에 넘긴다." }] },
          { room: "보안장비 몰", roomType: "ad", msgs: [{ sender: "택티컬", time: "13:50", text: "[광고] 장갑·무전기 액세서리 (7707)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "20:05", linkTitle: "금속 트로피 지문 제거 메모", linkUrl: "https://archive.local/note/trophy-7707" }] }
        ],
        sms: [{ from: "해외브로커", time: "21:50", text: "항공편 대기 중." }],
        notes: [{ title: "경호 메모", body: "• 금고: 7707\n• 마스터키 회수 완료" }],
        searches: [{ query: "추락사 타살 감별 기준", time: "21:16" }],
        gallery: [{ title: "송금 캡처", desc: "7707 연계 계좌." }],
        bank: [{ label: "경호 수당", date: "11/30", amt: "+26,000,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "자료 제출 예정" }]
      }
    },

    "하감독": {
      age: 44, isCulprit: false, phonePin: "6110", phoneHint: "촬영 장비 코드.",
      past: "행사 영상 및 다큐멘터리 감독.",
      motive: "편집본 검열과 계약 해지로 갈등을 겪었다.",
      alibi: "• 21:00 ~ 21:58 : 컨트롤 부스\n• 21:59 ~ 22:00 : 테라스 확인",
      weakness: "21:44 테라스 유리문 개방 장면을 촬영하고도 원본 일부를 숨겼다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "하감독", tier: 1, iconKey: "item", title: "장비 대여 코드표", text: "6110." } },
        "rm_pillow": { clue: { ownerGroup: "하감독", tier: 1, iconKey: "item", title: "타임코드 메모", text: "21:44 유리문 열림 프레임." } },
        "rm_underbed": { clue: { ownerGroup: "하감독", tier: 2, iconKey: "item", title: "숨겨둔 백업 SD카드", text: "21:44 테라스 개방 원본 영상." } },
        "rm_d1": { clue: { ownerGroup: "하감독", tier: 1, iconKey: "item", title: "민디자 통화 메모", text: "21:30 조명 점검." } },
        "rm_d2": { clue: { ownerGroup: "하감독", tier: 1, iconKey: "item", title: "제작비 입금표", text: "12/02 600만 원." } },
        "rm_trash": { clue: { ownerGroup: "하감독", tier: 1, iconKey: "item", title: "찢어진 편집 노트", text: "검열 삭제 구간 메모." } },
        "rm_coat": { clue: { ownerGroup: "하감독", tier: 1, iconKey: "item", title: "렌즈 캡", text: "저조도 렌즈용." } },
        "rm_c_btm": { clue: { ownerGroup: "하감독", tier: 1, iconKey: "item", title: "백업 완료 문자", text: "22:02 편집실 발송." } },
        "rm_c_top": { clue: { ownerGroup: "하감독", tier: 1, iconKey: "item", title: "납품 일정표", text: "12/10 납품일." } }
      },
      phoneData: {
        calls: [{ name: "민디자", type: "수신", duration: "00:52", time: "21:30" }],
        kakao: [
          { room: "펜트하우스 스태프 단톡", roomType: "group", msgs: [{ sender: "신지배", time: "20:00", text: "22시 이후 테라스 출입은 통제합니다." }] },
          { room: "영상장비 알림", roomType: "ad", msgs: [{ sender: "캠프로", time: "10:45", text: "[광고] 야간 저조도 렌즈 대여 (6110)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:20", linkTitle: "원본 영상 백업 위치", linkUrl: "https://archive.local/cam/raw-6110" }] }
        ],
        sms: [{ from: "편집실", time: "22:02", text: "백업 완료." }],
        notes: [{ title: "컷 메모", body: "• 6110\n• 21:44 테라스 문 열림" }],
        searches: [{ query: "야간 영상 노이즈 보정", time: "21:51" }],
        gallery: [{ title: "타임코드", desc: "21:44 프레임." }],
        bank: [{ label: "제작비", date: "12/02", amt: "+6,000,000", type: "in" }],
        calendar: [{ date: "12/10", title: "납품일" }]
      }
    }
  }
};