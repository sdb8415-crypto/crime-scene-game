window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t8"] = {
  culpritAlias: "박작곡",
  trueWeapon: "고급 과도",
  causeDesc: "좌측 흉부 자창(깊이 9cm) 및 실혈사 (21:45경 사망 추정)",
  culpritMotive: "데뷔조 트랙 표절·정산 누락 장부가 손프로 금고에 들어갔고, 내일 오전 공정위·언론 제보를 막기 위해 범행.",
  safeCode: "0808",
  safeHint: "데뷔조 쇼케이스 날짜 (MMDD).",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "B1 녹음실 출입·보안 로그", photoUrl: "./clues/펼쳐진노트.png",
        text: "[사옥 B1 메인 녹음실 로그 - 12월 7일]\n21:06 강보컬·김센터 보컬 가이드 녹음 종료.\n21:20 서안무 안무실 이동.\n21:33 박작곡 B1 녹음실 입실 (손프로와 언쟁).\n21:40 박작곡 퇴실.\n21:44 녹음실 카드키 재접촉 (제작팀 공용키).\n21:51 부스 조명 소등 및 잠금.\n22:00 한매니 확인 중 시신 발견." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "엔지니어 의자 밑 악보 조각",
        text: "믹싱 콘솔 옆에서 회수된 찢어진 악보 시트 조각. '0808-MASTER-SPLIT' 표기." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "스튜디오 소독 스프레이 영수증",
        text: "당일 14:25 오디오몰 배송 완료 전표. 주문자: 박작곡." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "고급 과도 (랙 뒤 은닉)", photoUrl: "./weapons/고급 과도.png",
        text: "녹음실 아웃보드 랙 뒤에서 발견된 고급 과도. 알코올 닦음 흔적이 있으나 핸들 틈새에 혈흔 반응 양성." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "제작팀 공용키 관리대장",
        text: "21:44 B1 녹음실 공용 카드키 재태깅 기록. 반납 서명 공란." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "부스 타임코드 정지",
        text: "녹음실 메인 DAW 세션이 강제 종료된 시각 21:46." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "바닥 알코올 얼룩 흔적",
        text: "아웃보드 랙 앞에서 출입문까지 이어진 알코올 클리너 방울과 극세사 보풀." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 항목을 선택하십시오.",
      choices: [
        { label: "좌측 흉부 자창 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "검시 소견서",
          text: "• 사망 추정 시각: 21:44 ~ 21:50\n• 직접 사인: 좌측 흉부 자창(깊이 9cm) 실혈사\n• 특이사항: 단면이 매끄러운 단일 칼날 궤적." } },
        { label: "손목 및 옷소매 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "소매 끝 섬유 흔적",
          text: "검은색 후드집업 보풀과 알코올 스왑 냄새 잔존." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "찢어진 메모지: '12/08 09:00 정산서 제출 — 0808 금고 트랙 지분 원본'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "0808", lockHint: "쇼케이스 날짜 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 서류 - 저작권·정산 원장",
        text: "[내일 09:00 제출 예정 문건]\n• 박작곡 명의 트랙 지분 조작 내역\n• 윤대표 외부 투자금 이체 기록" }
    }
  },

  roles: {
    "강보컬": {
      age: 21, isCulprit: false, phonePin: "1122", phoneHint: "보컬 파트 배정 코드.",
      past: "데뷔조 메인 보컬 연습생.",
      motive: "파트 축소와 데모 교체 통보로 불만이 컸다.",
      alibi: "• 21:06 ~ 21:30 : 2층 보컬 연습실\n• 21:31 ~ 21:55 : 휴게실",
      weakness: "녹음실 데모 파일을 외부 클라우드에 백업했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "강보컬", tier: 1, iconKey: "item", title: "보컬 파트 배정표", text: "파트 코드 1122." } },
        "rm_pillow": { clue: { ownerGroup: "강보컬", tier: 1, iconKey: "item", title: "인이어 케이스", text: "커스텀 몰드 제작 완료." } },
        "rm_underbed": { clue: { ownerGroup: "강보컬", tier: 2, iconKey: "item", title: "백업 가이드 USB", text: "원본 WAV 파일 보관." } },
        "rm_d1": { clue: { ownerGroup: "강보컬", tier: 1, iconKey: "item", title: "김센터 통화 메모", text: "21:14 데모 교체 불만 통화." } },
        "rm_d2": { clue: { ownerGroup: "강보컬", tier: 1, iconKey: "item", title: "레슨비 정산서", text: "12/01 45만 원 출금." } },
        "rm_trash": { clue: { ownerGroup: "강보컬", tier: 1, iconKey: "item", title: "찢어진 가사지", text: "파트 축소 수정 흔적." } },
        "rm_coat": { clue: { ownerGroup: "강보컬", tier: 1, iconKey: "item", title: "연습실 출입증", text: "2층 보컬실 전담." } },
        "rm_c_btm": { clue: { ownerGroup: "강보컬", tier: 1, iconKey: "item", title: "쇼케이스 일정표", text: "0808 데뷔 예정." } },
        "rm_c_top": { clue: { ownerGroup: "강보컬", tier: 1, iconKey: "item", title: "계약 분쟁 상담 메모", text: "법률구조공단 번호." } }
      },
      phoneData: {
        calls: [{ name: "김센터", type: "수신", duration: "01:28", time: "21:14" }],
        kakao: [
          { room: "김센터", roomType: "dm", msgs: [{ sender: "김센터", time: "21:10", text: "0808 타이틀 데모 또 바뀐대." }, { sender: "강보컬", time: "21:12", text: "손프로님 금고에 원본 있다던데." }] },
          { room: "데뷔조 단톡", roomType: "group", msgs: [{ sender: "한매니", time: "19:30", text: "22시 이후 B1 출입 금지입니다." }, { sender: "서안무", time: "19:35", text: "안무 영상 업로드 완료." }] },
          { room: "보컬레슨 알림", roomType: "ad", msgs: [{ sender: "사운드랩", time: "13:15", text: "[광고] 인이어 커스텀 몰드 할인 (1122)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:05", linkTitle: "가이드 보컬 WAV 백업 링크", linkUrl: "https://archive.local/kpop/vocal-1122" }] }
        ],
        sms: [{ from: "매니저", time: "21:58", text: "숙소 대기." }],
        notes: [{ title: "연습 메모", body: "• 1122\n• 0808 쇼케이스" }],
        searches: [{ query: "연습생 계약 분쟁 상담", time: "20:20" }],
        gallery: [{ title: "가사지", desc: "수정 표시된 파트." }],
        bank: [{ label: "레슨비 정산", date: "12/01", amt: "-450,000", type: "out" }],
        calendar: [{ date: "12/08", title: "데뷔조 평가" }]
      }
    },

    "김센터": {
      age: 20, isCulprit: false, phonePin: "0717", phoneHint: "팬카페 창단일.",
      past: "데뷔조 센터 연습생.",
      motive: "센터 교체설로 극심한 압박을 받았다.",
      alibi: "• 21:06 ~ 21:55 : 3층 댄스홀",
      weakness: "손프로에게 항의 문자를 보낸 사실이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "김센터", tier: 1, iconKey: "item", title: "팬카페 창단 기념액자", text: "0717." } },
        "rm_pillow": { clue: { ownerGroup: "김센터", tier: 1, iconKey: "item", title: "헤어 피스 예약표", text: "쇼케이스 스타일링." } },
        "rm_underbed": { clue: { ownerGroup: "김센터", tier: 2, iconKey: "item", title: "정산 내역 열람 요청서", text: "트레이니 수익 분배 문의." } },
        "rm_d1": { clue: { ownerGroup: "김센터", tier: 1, iconKey: "item", title: "한매니 통화 메모", text: "21:45 댄스홀 대기 확인." } },
        "rm_d2": { clue: { ownerGroup: "김센터", tier: 1, iconKey: "item", title: "손프로 문자 기록", text: "20:50 내일 다시 부르자." } },
        "rm_trash": { clue: { ownerGroup: "김센터", tier: 1, iconKey: "item", title: "식대 영수증", text: "12/06 32,000원." } },
        "rm_coat": { clue: { ownerGroup: "김센터", tier: 1, iconKey: "item", title: "무대 의상 피팅표", text: "0808 컨셉." } },
        "rm_c_btm": { clue: { ownerGroup: "김센터", tier: 1, iconKey: "item", title: "댄스홀 스케줄", text: "12/08 안무 리허설." } },
        "rm_c_top": { clue: { ownerGroup: "김센터", tier: 1, iconKey: "item", title: "교체설 메모", text: "불공정 정산 신고 절차." } }
      },
      phoneData: {
        calls: [{ name: "한매니", type: "발신", duration: "00:54", time: "21:45" }],
        kakao: [
          { room: "김센터", roomType: "dm", msgs: [{ sender: "김센터", time: "21:10", text: "0808 타이틀 데모 또 바뀐대." }, { sender: "강보컬", time: "21:12", text: "손프로님 금고에 원본 있다던데." }] },
          { room: "스타일링 알림", roomType: "ad", msgs: [{ sender: "뷰티샵", time: "12:10", text: "[광고] 쇼케이스 헤어 피스 예약 (0717)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "15:40", linkTitle: "트레이니 정산 내역 열람 요청", linkUrl: "https://archive.local/kpop/split-0717" }] }
        ],
        sms: [{ from: "손프로", time: "20:50", text: "내일 다시 부르자." }],
        notes: [{ title: "스케줄", body: "• 0717\n• 댄스홀 연습" }],
        searches: [{ query: "기획사 불공정 정산 신고", time: "19:50" }],
        gallery: [{ title: "의상 피팅", desc: "0808 컨셉." }],
        bank: [{ label: "식대", date: "12/06", amt: "-32,000", type: "out" }],
        calendar: [{ date: "12/08", title: "안무 리허설" }]
      }
    },

    "박작곡": {
      age: 35, isCulprit: true, phonePin: "0808", phoneHint: "쇼케이스 날짜 (MMDD).",
      past: "기획사 수석 프로듀서 겸 작곡가.",
      motive: "해외 트랙 표절 및 저작권료 편취 장부가 내일 오전 공개될 위기에 처하자 범행했다.",
      alibi: "• 21:33 ~ 21:40 : B1 녹음실\n• 21:41 ~ 21:55 : (주장) 4층 작업실",
      weakness: "제작팀 공용키로 21:44 녹음실에 재진입해 고급 과도로 손프로를 찔렀다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "박작곡", tier: 2, iconKey: "item", title: "0808 큐시트 사본", text: "트랙 지분 수정 흔적." } },
        "rm_pillow": { clue: { ownerGroup: "박작곡", tier: 1, iconKey: "item", title: "표절 이의제기 문자", text: "20:30 퍼블리싱 발송." } },
        "rm_underbed": { clue: { ownerGroup: "박작곡", tier: 3, iconKey: "item", title: "알코올 묻은 극세사 천", text: "고급 과도 칼날을 닦아낸 흔적과 미세 혈흔." } },
        "rm_d1": { clue: { ownerGroup: "박작곡", tier: 3, iconKey: "item", title: "제작팀 공용 카드키", text: "21:44 B1 녹음실 재태깅 기록이 남은 공용키." } },
        "rm_d2": { clue: { ownerGroup: "박작곡", tier: 2, iconKey: "receipt", type: "receipt", title: "트랙 선급금 입금표", text: "11/28 3,800만 원 개인 계좌 입금." } },
        "rm_trash": { clue: { ownerGroup: "박작곡", tier: 2, iconKey: "item", title: "찢어진 정정 계약서", text: "저작권 지분 조작 내역." } },
        "rm_coat": { clue: { ownerGroup: "박작곡", tier: 2, iconKey: "item", title: "검은색 후드집업 소매", text: "알코올 클리너 냄새와 녹음실 보풀." } },
        "rm_c_btm": { clue: { ownerGroup: "박작곡", tier: 1, iconKey: "item", title: "정산서 제출 통지", text: "12/08 09:00 예정." } },
        "rm_c_top": { clue: { ownerGroup: "박작곡", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "0808." } }
      },
      phoneData: {
        calls: [{ name: "윤대표", type: "수신", duration: "02:05", time: "21:18" }, { name: "손프로", type: "발신", duration: "00:31", time: "21:29" }],
        kakao: [
          { room: "윤대표", roomType: "dm", msgs: [{ sender: "윤대표", time: "21:15", text: "0808 금고 정산서 내일 9시에 넘긴다며. 너 지분 문제야." }, { sender: "박작곡", time: "21:17", text: "지금 B1 내려가서 얘기해 보겠습니다." }] },
          { room: "데뷔조 단톡", roomType: "group", msgs: [{ sender: "한매니", time: "19:30", text: "22시 이후 B1 출입 금지입니다." }] },
          { room: "음향기기 알림", roomType: "ad", msgs: [{ sender: "오디오몰", time: "14:25", text: "[광고] 스튜디오 소독 스프레이·클리너 (0808)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "20:05", linkTitle: "저작권 지분 정정 계약서 링크", linkUrl: "https://archive.local/kpop/royalty-0808" }] }
        ],
        sms: [{ from: "퍼블리싱", time: "20:30", text: "표절 이의제기 접수됨." }],
        notes: [{ title: "마스터 메모", body: "• 금고: 0808\n• 공용키 회수 확인" }],
        searches: [{ query: "저작권법 위반 친고죄 여부", time: "21:16" }],
        gallery: [{ title: "큐시트", desc: "0808 트랙리스트." }],
        bank: [{ label: "트랙 선급금", date: "11/28", amt: "+38,000,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "정산서 제출 예정" }]
      }
    },

    "서안무": {
      age: 32, isCulprit: false, phonePin: "6401", phoneHint: "안무팀 코드.",
      past: "데뷔조 전담 안무가.",
      motive: "안무 크레딧 누락으로 갈등을 겪었다.",
      alibi: "• 21:00 ~ 21:55 : 3층 댄스홀",
      weakness: "B1 복도에서 박작곡의 발소리를 들었다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "서안무", tier: 1, iconKey: "item", title: "안무팀 코드표", text: "6401." } },
        "rm_pillow": { clue: { ownerGroup: "서안무", tier: 1, iconKey: "item", title: "포메이션 콘티", text: "0808 타이틀 안무." } },
        "rm_underbed": { clue: { ownerGroup: "서안무", tier: 2, iconKey: "item", title: "크레딧 누락 항의서", text: "손해배상 검토 메모." } },
        "rm_d1": { clue: { ownerGroup: "서안무", tier: 1, iconKey: "item", title: "한매니 통화 메모", text: "21:50 통화 기록." } },
        "rm_d2": { clue: { ownerGroup: "서안무", tier: 1, iconKey: "item", title: "안무비 입금표", text: "12/03 540만 원." } },
        "rm_trash": { clue: { ownerGroup: "서안무", tier: 1, iconKey: "item", title: "찢어진 동선 메모", text: "20:10 조수 수정본." } },
        "rm_coat": { clue: { ownerGroup: "서안무", tier: 1, iconKey: "item", title: "연습용 운동화", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "서안무", tier: 1, iconKey: "item", title: "촬영 테스트 일정", text: "12/09 예정." } },
        "rm_c_top": { clue: { ownerGroup: "서안무", tier: 1, iconKey: "item", title: "저작권 등록 안내", text: "안무 등록 절차." } }
      },
      phoneData: {
        calls: [{ name: "한매니", type: "수신", duration: "01:02", time: "21:50" }],
        kakao: [
          { room: "데뷔조 단톡", roomType: "group", msgs: [{ sender: "한매니", time: "19:30", text: "22시 이후 B1 출입 금지입니다." }, { sender: "서안무", time: "19:35", text: "안무 영상 업로드 완료." }] },
          { room: "댄스웨어 알림", roomType: "ad", msgs: [{ sender: "무브샵", time: "11:40", text: "[광고] 연습실 바닥 보호 매트 (6401)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:20", linkTitle: "안무 저작권 등록 절차", linkUrl: "https://archive.local/kpop/choreo-6401" }] }
        ],
        sms: [{ from: "조수", time: "20:10", text: "동선 수정본 완료." }],
        notes: [{ title: "동선 메모", body: "• 6401\n• 21:20 이동" }],
        searches: [{ query: "크레딧 누락 손해배상", time: "20:40" }],
        gallery: [{ title: "콘티", desc: "0808 포메이션." }],
        bank: [{ label: "안무비", date: "12/03", amt: "+5,400,000", type: "in" }],
        calendar: [{ date: "12/09", title: "촬영 테스트" }]
      }
    },

    "윤대표": {
      age: 47, isCulprit: false, phonePin: "9100", phoneHint: "법인 설립 코드.",
      past: "대형 기획사 대표.",
      motive: "투자자 감사 직전 정산 누락이 드러나면 상장 심사가 흔들린다.",
      alibi: "• 21:00 ~ 21:55 : 5층 대표실",
      weakness: "박작곡에게 금고 사정을 미리 알렸다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "윤대표", tier: 1, iconKey: "item", title: "법인 설립 코드패", text: "9100." } },
        "rm_pillow": { clue: { ownerGroup: "윤대표", tier: 1, iconKey: "item", title: "IR 감사 체크리스트", text: "12/08 09:00 원장 열람." } },
        "rm_underbed": { clue: { ownerGroup: "윤대표", tier: 2, iconKey: "item", title: "투자 계약서 사본", text: "시리즈B 조건 명시." } },
        "rm_d1": { clue: { ownerGroup: "윤대표", tier: 1, iconKey: "item", title: "박작곡 통화 메모", text: "21:18 통화 — 0808 금고 정산서 언급." } },
        "rm_d2": { clue: { ownerGroup: "윤대표", tier: 1, iconKey: "item", title: "법인 이체 내역", text: "12/01 2,500만 원 출금." } },
        "rm_trash": { clue: { ownerGroup: "윤대표", tier: 1, iconKey: "item", title: "구겨진 보고서", text: "상장 심사 대응 초안." } },
        "rm_coat": { clue: { ownerGroup: "윤대표", tier: 1, iconKey: "item", title: "대표실 명함철", text: "투자자 연락처." } },
        "rm_c_btm": { clue: { ownerGroup: "윤대표", tier: 1, iconKey: "item", title: "금고 코드 메모", text: "0808." } },
        "rm_c_top": { clue: "엔터 분식회계 처벌 요약", ownerGroup: "윤대표", tier: 1, iconKey: "item", title: "법률 자문 메모", text: "상장 심사 리스크." }
      },
      phoneData: {
        calls: [{ name: "박작곡", type: "발신", duration: "02:05", time: "21:18" }],
        kakao: [
          { room: "윤대표", roomType: "dm", msgs: [{ sender: "윤대표", time: "21:15", text: "0808 금고 정산서 내일 9시에 넘긴다며. 너 지분 문제야." }, { sender: "박작곡", time: "21:17", text: "지금 B1 내려가서 얘기해 보겠습니다." }] },
          { room: "투자자 IR 알림", roomType: "ad", msgs: [{ sender: "캐피탈넷", time: "14:00", text: "[광고] 엔터 기업가치 평가 리포트 (9100)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:00", linkTitle: "IR 감사 대응 체크리스트", linkUrl: "https://archive.local/kpop/ir-9100" }] }
        ],
        sms: [{ from: "감사팀", time: "19:20", text: "내일 09:00 원장 열람." }],
        notes: [{ title: "IR 메모", body: "• 9100\n• 금고: 0808" }],
        searches: [{ query: "분식회계 엔터 처벌", time: "20:55" }],
        gallery: [{ title: "투자 계약서", desc: "시리즈B 조건." }],
        bank: [{ label: "법인 이체", date: "12/01", amt: "-25,000,000", type: "out" }],
        calendar: [{ date: "12/08 09:00", title: "투자자 미팅" }]
      }
    },

    "한매니": {
      age: 31, isCulprit: false, phonePin: "2504", phoneHint: "차량 번호 끝 4자리.",
      past: "데뷔조 총괄 매니저. 22:00 시신을 발견했다.",
      motive: "과로와 스케줄 충돌 책임으로 질책을 받았다.",
      alibi: "• 21:00 ~ 21:58 : 1층 로비\n• 21:59 ~ 22:00 : B1 확인",
      weakness: "21:44 공용키 태깅 기록을 보고하지 않았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "한매니", tier: 1, iconKey: "item", title: "차량 등록 메모", text: "2504." } },
        "rm_pillow": { clue: { ownerGroup: "한매니", tier: 1, iconKey: "item", title: "0808 타임테이블", text: "쇼케이스 준비표." } },
        "rm_underbed": { clue: { ownerGroup: "한매니", tier: 2, iconKey: "item", title: "마스터키 분실 대장", text: "21:44 공용키 미반납 기록." } },
        "rm_d1": { clue: { ownerGroup: "한매니", tier: 1, iconKey: "item", title: "윤대표 통화 메모", text: "22:01 즉시 보고." } },
        "rm_d2": { clue: { ownerGroup: "한매니", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 360만 원." } },
        "rm_trash": { clue: { ownerGroup: "한매니", tier: 1, iconKey: "item", title: "구겨진 질책 메모", text: "스케줄 충돌 경고." } },
        "rm_coat": { clue: { ownerGroup: "한매니", tier: 1, iconKey: "item", title: "밴 차량 키", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "한매니", tier: 1, iconKey: "item", title: "경비실 공지", text: "22:02 사옥 통제." } },
        "rm_c_top": { clue: { ownerGroup: "한매니", tier: 1, iconKey: "item", title: "사고 보고 기한표", text: "사내 절차 안내." } }
      },
      phoneData: {
        calls: [{ name: "윤대표", type: "발신", duration: "00:49", time: "22:01" }],
        kakao: [
          { room: "데뷔조 단톡", roomType: "group", msgs: [{ sender: "한매니", time: "19:30", text: "22시 이후 B1 출입 금지입니다." }] },
          { room: "차량관리 알림", roomType: "ad", msgs: [{ sender: "오토케어", time: "10:30", text: "[광고] 밴 정기점검 안내 (2504)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:15", linkTitle: "B1 마스터키 분실 대장", linkUrl: "https://archive.local/kpop/key-2504" }] }
        ],
        sms: [{ from: "경비", time: "22:02", text: "사옥 출입 통제." }],
        notes: [{ title: "이동 메모", body: "• 2504\n• 22:00 발견" }],
        searches: [{ query: "사내 사고 보고 기한", time: "22:03" }],
        gallery: [{ title: "스케줄표", desc: "0808 타임테이블." }],
        bank: [{ label: "급여", date: "12/01", amt: "+3,600,000", type: "in" }],
        calendar: [{ date: "12/08", title: "쇼케이스 준비" }]
      }
    }
  }
};