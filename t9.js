window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t9"] = {
  culpritAlias: "배복원",
  trueWeapon: "황동 조각칼",
  causeDesc: "경동맥 및 좌측 흉부 자창(깊이 8.5cm)에 의한 급성 출혈사 (21:45경 사망 추정)",
  culpritMotive: "해외 경매 출품작 위작 감정 조작 및 수장고 반출 장부가 수석 감정사 금고에 들어갔고, 내일 오전 이사회·검찰 제출을 막기 위해 범행.",
  safeCode: "0919",
  safeHint: "경매장 개관일 (MMDD).",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "제1 수장고 야간 출입 일지", photoUrl: "./clues/펼쳐진노트.png",
        text: "[경매장 본관·수장고 보안 로그 - 12월 7일]\n21:06 남경매·진큐레 VIP 라운지 출품작 대조.\n21:20 고화가 전시홀 도록 수정 후 퇴실.\n21:33 배복원 제1 수장고 입실 (수석 감정사와 언쟁).\n21:40 배복원 퇴실.\n21:44 제1 수장고 도어 마스터키 재접촉.\n21:51 수장고 내부 조명 소등 및 잠금.\n22:00 문관장 순찰 중 시신 발견." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "슬라이딩 랙 밑 봉인 라벨 조각",
        text: "제1 수장고 랙 아래에서 회수된 찢어진 라벨 조각. 'VAULT-0919-FAKE' 표기." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "안료·용제 반입 전표",
        text: "당일 14:15 아트서플라이 구매 내역. 톨루엔 세척제 및 황동 공구 포함 (수령인: 배복원)." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "황동 조각칼 (세척 흔적)", photoUrl: "./weapons/조각칼.png",
        text: "복원실 분석대 서랍 뒤편에서 발견된 중량형 황동 조각칼. 칼날은 닦여 있으나 손잡이 이음새에 혈흔 반응 양성." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "마스터키 사용 대장",
        text: "21:44 제1 수장고 도어 마스터키 재접촉 기록. 반납자란 공란." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "수장고 온습도 로거 정지",
        text: "전원 일시 차단으로 기록이 끊긴 시각 21:46." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "바닥 안료·용제 얼룩",
        text: "복원실 작업대에서 수장고 문틀까지 이어진 미세한 톨루엔 자국과 짙은 청색 작업복 보풀." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 항목을 선택하십시오.",
      choices: [
        { label: "경부 및 흉부 자창 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "검시 소견서",
          text: "• 사망 추정 시각: 21:44 ~ 21:50\n• 직접 사인: 경동맥·흉부 자창에 의한 급성 출혈\n• 특이사항: 협폭 황동 조각칼과 일치하는 절개 각도." } },
        { label: "왼손 소매 및 손톱 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "미세 잔여물 채취",
          text: "안료 입자 및 황동 산화물 미량 검출." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "찢어진 메모지: '12/08 09:00 이사회 제출 — 0919 금고 위작 감정 원본'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "0919", lockHint: "경매장 개관일 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 서류 - 위작·반출 원장",
        text: "[내일 09:00 제출 예정 문건]\n• 배복원 명의 위작 감정서 조작 내역\n• 해외 경매사 차명 정산 영수증" }
    }
  },

  roles: {
    "고화가": {
      age: 48, isCulprit: false, phonePin: "1994", phoneHint: "첫 개인전 연도.",
      past: "원로 서양화가. 자신의 대표작이 위작 논란에 휘말렸다.",
      motive: "위작 판정이 나면 화가로서의 명예와 시장 가치가 무너진다.",
      alibi: "• 21:00 ~ 21:20 : 메인 전시홀\n• 21:21 ~ 21:55 : 레지던스 화실",
      weakness: "수석 감정사에게 보낸 항의 서한을 숨겼다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "고화가", tier: 1, iconKey: "item", title: "첫 개인전 포스터", text: "1994년 개인전 기념." } },
        "rm_pillow": { clue: { ownerGroup: "고화가", tier: 1, iconKey: "item", title: "도록 수정본", text: "21:20 전시홀에서 가져온 사본." } },
        "rm_underbed": { clue: { ownerGroup: "고화가", tier: 2, iconKey: "item", title: "감정 철회 요구서", text: "위작 판정 보류 요청 초안." } },
        "rm_d1": { clue: { ownerGroup: "고화가", tier: 1, iconKey: "item", title: "남경매 통화 메모", text: "21:12 경매 취소 여부 확인." } },
        "rm_d2": { clue: { ownerGroup: "고화가", tier: 1, iconKey: "item", title: "작품 대여 확인증", text: "12/03 반입 완료." } },
        "rm_trash": { clue: { ownerGroup: "고화가", tier: 1, iconKey: "item", title: "찢어진 항의 편지", text: "수석 감정사 수신." } },
        "rm_coat": { clue: { ownerGroup: "고화가", tier: 1, iconKey: "item", title: "유화 물감 튜브", text: "수장고 바닥 용제와 성분 상이." } },
        "rm_c_btm": { clue: { ownerGroup: "고화가", tier: 1, iconKey: "item", title: "저작권 자문 안내", text: "위작 유포 대응." } },
        "rm_c_top": { clue: { ownerGroup: "고화가", tier: 1, iconKey: "item", title: "전시 철수 일정표", text: "12/10 예정." } }
      },
      phoneData: {
        calls: [{ name: "남경매", type: "발신", duration: "01:32", time: "21:12" }],
        kakao: [
          { room: "남경매", roomType: "dm", msgs: [{ sender: "고화가", time: "21:10", text: "내 그림이 위작이라니 말도 안 돼." }, { sender: "남경매", time: "21:11", text: "내일 감정서 원본 보고 결정하겠습니다." }] },
          { room: "경매장 운영 단톡", roomType: "group", msgs: [{ sender: "문관장", time: "20:00", text: "22시 제1 수장고 순찰 시작합니다." }, { sender: "배복원", time: "20:04", text: "복원실 소등 완료." }] },
          { room: "화방/재료 알림", roomType: "ad", msgs: [{ sender: "아트몰", time: "13:10", text: "[광고] 유화 물감 세트 (1994)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:20", linkTitle: "작가 명예훼손 대응 사례", linkUrl: "https://archive.local/art/defame-1994" }] }
        ],
        sms: [{ from: "갤러리", time: "19:40", text: "내일 기자회견 보류." }],
        notes: [{ title: "개인 메모", body: "• 1994\n• 21:20 화실 복귀" }],
        searches: [{ query: "미술품 위작 판정 이의신청", time: "20:15" }],
        gallery: [{ title: "도록 사진", desc: "출품작 표지." }],
        bank: [{ label: "작품 대여료", date: "12/01", amt: "+8,500,000", type: "in" }],
        calendar: [{ date: "12/10", title: "전시 철수" }]
      }
    },

    "남경매": {
      age: 43, isCulprit: false, phonePin: "3308", phoneHint: "경매사 등록번호 끝 4자리.",
      past: "수석 경매사. 이번 VIP 경매 총괄을 맡았다.",
      motive: "출품작이 위작으로 판명되면 수억 원대 수수료와 신뢰가 날아간다.",
      alibi: "• 21:06 ~ 21:30 : VIP 라운지\n• 21:31 ~ 21:55 : 경매 진행실",
      weakness: "출품작 보류 통보를 이사회에 늦게 보고했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "남경매", tier: 1, iconKey: "item", title: "경매사 자격증", text: "등록번호 끝 4자리 3308." } },
        "rm_pillow": { clue: { ownerGroup: "남경매", tier: 1, iconKey: "item", title: "VIP 출품 목록", text: "21:06 라운지 대조 메모." } },
        "rm_underbed": { clue: { ownerGroup: "남경매", tier: 2, iconKey: "item", title: "수수료 정산표", text: "예상 수수료 1.4억 원." } },
        "rm_d1": { clue: { ownerGroup: "남경매", tier: 1, iconKey: "item", title: "진큐레 통화 메모", text: "21:18 0919 금고 원본 확인." } },
        "rm_d2": { clue: { ownerGroup: "남경매", tier: 1, iconKey: "item", title: "금고 메모지", text: "개관일 0919." } },
        "rm_trash": { clue: { ownerGroup: "남경매", tier: 1, iconKey: "item", title: "찢어진 공지문", text: "경매 연기 안내 초안." } },
        "rm_coat": { clue: { ownerGroup: "남경매", tier: 1, iconKey: "item", title: "경매용 망치 케이스", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "남경매", tier: 1, iconKey: "item", title: "이사회 소집 통지", text: "12/08 09:00." } },
        "rm_c_top": { clue: { ownerGroup: "남경매", tier: 1, iconKey: "item", title: "약관 발췌문", text: "위작 환불 조항 밑줄." } }
      },
      phoneData: {
        calls: [{ name: "고화가", type: "수신", duration: "01:32", time: "21:12" }],
        kakao: [
          { room: "진큐레", roomType: "dm", msgs: [{ sender: "진큐레", time: "21:16", text: "0919 금고 감정서 진짜 터지는 거야?" }, { sender: "남경매", time: "21:17", text: "이사회에서 다 까겠다고 했어." }] },
          { room: "경매장 운영 단톡", roomType: "group", msgs: [{ sender: "문관장", time: "20:00", text: "22시 제1 수장고 순찰 시작합니다." }] },
          { room: "경매 시스템 알림", roomType: "ad", msgs: [{ sender: "옥션넷", time: "12:30", text: "[광고] VIP 응찰 시스템 점검 (3308)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:05", linkTitle: "경매사 위작 환불 약관", linkUrl: "https://archive.local/auction/rule-3308" }] }
        ],
        sms: [{ from: "이사회", time: "20:40", text: "내일 09:00 자료 제출." }],
        notes: [{ title: "경매 메모", body: "• 3308\n• 금고: 0919" }],
        searches: [{ query: "경매 위작 배상 책임", time: "20:55" }],
        gallery: [{ title: "출품 목록", desc: "VIP 라운지 대조." }],
        bank: [{ label: "급여", date: "12/01", amt: "+6,200,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "이사회" }]
      }
    },

    "문관장": {
      age: 56, isCulprit: false, phonePin: "0501", phoneHint: "보안 관제실 코드.",
      past: "본관 관리관장 겸 야간 보안 책임자. 22:00 시신을 최초 발견했다.",
      motive: "수장고 사각지대 관리 책임으로 문책을 받았다.",
      alibi: "• 21:00 ~ 21:59 : 보안 관제실\n• 22:00 : 제1 수장고 확인",
      weakness: "21:44 마스터키 재접촉 알림을 끄고 15분간 방치했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "문관장", tier: 1, iconKey: "item", title: "관제실 코드표", text: "0501." } },
        "rm_pillow": { clue: { ownerGroup: "문관장", tier: 1, iconKey: "item", title: "순찰 무전기", text: "22:00 교신 기록." } },
        "rm_underbed": { clue: { ownerGroup: "문관장", tier: 2, iconKey: "item", title: "경보 음소거 로그", text: "21:44 수장고 태그 알림 해제." } },
        "rm_d1": { clue: { ownerGroup: "문관장", tier: 1, iconKey: "item", title: "경고장 사본", text: "사각지대 미점검 문책." } },
        "rm_d2": { clue: { ownerGroup: "문관장", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 480만 원." } },
        "rm_trash": { clue: { ownerGroup: "문관장", tier: 1, iconKey: "item", title: "구겨진 체크표", text: "21:50 순찰 예정." } },
        "rm_coat": { clue: { ownerGroup: "문관장", tier: 1, iconKey: "item", title: "관리관장 점퍼", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "문관장", tier: 1, iconKey: "item", title: "출입 기록 대장", text: "22:01 경찰 신고." } },
        "rm_c_top": { clue: { ownerGroup: "문관장", tier: 1, iconKey: "item", title: "교대 근무표", text: "12/08 08:00 종료." } }
      },
      phoneData: {
        calls: [{ name: "경찰서", type: "발신", duration: "01:15", time: "22:01" }],
        kakao: [
          { room: "경매장 운영 단톡", roomType: "group", msgs: [{ sender: "문관장", time: "20:00", text: "22시 제1 수장고 순찰 시작합니다." }] },
          { room: "보안장비 알림", roomType: "ad", msgs: [{ sender: "세큐텍", time: "10:30", text: "[광고] 출입 경보 모듈 (0501)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:10", linkTitle: "수장고 경보 오작동 보고서", linkUrl: "https://archive.local/sec/vault-0501" }] }
        ],
        sms: [{ from: "관제", time: "22:02", text: "출입구 봉쇄 완료." }],
        notes: [{ title: "보안 메모", body: "• 0501\n• 22:00 발견" }],
        searches: [{ query: "보안 로그 지연 보고 책임", time: "22:03" }],
        gallery: [{ title: "순찰 기록", desc: "22:00 제1 수장고." }],
        bank: [{ label: "급여", date: "12/01", amt: "+4,800,000", type: "in" }],
        calendar: [{ date: "12/08 08:00", title: "교대 종료" }]
      }
    },

    "배복원": {
      age: 41, isCulprit: true, phonePin: "0919", phoneHint: "경매장 개관일 (MMDD).",
      past: "수석 보존·복원가. 안료 분석과 위작 감정을 맡아 왔다.",
      motive: "위작 감정 조작 및 차명 경매 정산 장부가 내일 오전 제출되면 파면과 형사 처벌이 확실했다.",
      alibi: "• 21:33 ~ 21:40 : 제1 수장고\n• 21:41 ~ 21:55 : (주장) 복원실 정리",
      weakness: "마스터키로 21:44 제1 수장고에 재진입해 황동 조각칼로 수석 감정사를 가격했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "배복원", tier: 2, iconKey: "item", title: "감정서 수정 사본", text: "VAULT-0919-FAKE 정품 판정 기재." } },
        "rm_pillow": { clue: { ownerGroup: "배복원", tier: 1, iconKey: "item", title: "경매사 연락 메모", text: "20:35 대금 정산 보류." } },
        "rm_underbed": { clue: { ownerGroup: "배복원", tier: 3, iconKey: "item", title: "톨루엔 묻은 극세사 천", text: "황동 조각칼 칼날을 닦아낸 흔적과 미세 혈흔." } },
        "rm_d1": { clue: { ownerGroup: "배복원", tier: 3, iconKey: "item", title: "제1 수장고 마스터키", text: "21:44 재접촉 기록이 남은 공용 열쇠." } },
        "rm_d2": { clue: { ownerGroup: "배복원", tier: 2, iconKey: "receipt", type: "receipt", title: "해외 경매 정산표", text: "11/28 3,100만 원 차명 입금." } },
        "rm_trash": { clue: { ownerGroup: "배복원", tier: 2, iconKey: "item", title: "찢어진 라벨 여분", text: "수장고 라벨과 동일 재질." } },
        "rm_coat": { clue: { ownerGroup: "배복원", tier: 2, iconKey: "item", title: "짙은 청색 작업복 소매", text: "톨루엔 자국 및 미세 뜯김." } },
        "rm_c_btm": { clue: { ownerGroup: "배복원", tier: 1, iconKey: "item", title: "이사회 제출 통지", text: "12/08 09:00 예정." } },
        "rm_c_top": { clue: { ownerGroup: "배복원", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "0919." } }
      },
      phoneData: {
        calls: [{ name: "수석 감정사", type: "발신", duration: "00:48", time: "21:29" }, { name: "양수집", type: "수신", duration: "01:02", time: "20:45" }],
        kakao: [
          { room: "양수집", roomType: "dm", msgs: [{ sender: "양수집", time: "20:43", text: "0919 금고 장부 넘어가면 우리 둘 다 끝장이야." }, { sender: "배복원", time: "20:44", text: "내가 직접 수장고 가서 정리할게." }] },
          { room: "경매장 운영 단톡", roomType: "group", msgs: [{ sender: "배복원", time: "20:04", text: "복원실 소등 완료." }] },
          { room: "복원재료 알림", roomType: "ad", msgs: [{ sender: "아트서플라이", time: "14:15", text: "[광고] 톨루엔 세척제·조각 공구 (0919)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "20:05", linkTitle: "금속 공구 혈흔 세척 메모", linkUrl: "https://archive.local/note/chisel-0919" }] }
        ],
        sms: [{ from: "경매사", time: "20:35", text: "정산 보류." }],
        notes: [{ title: "복원 체크", body: "• 금고: 0919\n• 마스터키 반납 확인" }],
        searches: [{ query: "황동 표면 혈흔 제거", time: "21:17" }],
        gallery: [{ title: "감정서", desc: "수정 전후 비교." }],
        bank: [{ label: "해외 경매 정산", date: "11/28", amt: "+31,000,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "이사회 제출" }]
      }
    },

    "양수집": {
      age: 54, isCulprit: false, phonePin: "8020", phoneHint: "VIP 고객 코드.",
      past: "대형 미술품 수집가이자 사모펀드 대표.",
      motive: "위작 매입 대금을 돌려달라며 수석 감정사와 격렬히 다퉜다.",
      alibi: "• 21:00 ~ 21:55 : VIP 라운지 바",
      weakness: "배복원과 범행 전 통화하며 장부를 걱정했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "양수집", tier: 1, iconKey: "item", title: "VIP 고객 패", text: "8020." } },
        "rm_pillow": { clue: { ownerGroup: "양수집", tier: 1, iconKey: "item", title: "매입 계약서 사본", text: "2,400만 원 지급 기록." } },
        "rm_underbed": { clue: { ownerGroup: "양수집", tier: 2, iconKey: "item", title: "환불 요구 내용증명", text: "위작 판명 시 전액 반환 조항." } },
        "rm_d1": { clue: { ownerGroup: "양수집", tier: 1, iconKey: "item", title: "배복원 통화 메모", text: "20:45 0919 금고 장부 우려 통화." } },
        "rm_d2": { clue: { ownerGroup: "양수집", tier: 1, iconKey: "item", title: "송금 영수증", text: "11/20 2,400만 원." } },
        "rm_trash": { clue: { ownerGroup: "양수집", tier: 1, iconKey: "item", title: "찢어진 초청장", text: "VIP 프리뷰." } },
        "rm_coat": { clue: { ownerGroup: "양수집", tier: 1, iconKey: "item", title: "캐시미어 코트", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "양수집", tier: 1, iconKey: "item", title: "세무 자문 메모", text: "기부금 공제 검토." } },
        "rm_c_top": { clue: { ownerGroup: "양수집", tier: 1, iconKey: "item", title: "귀국 항공권", text: "12/09." } }
      },
      phoneData: {
        calls: [{ name: "배복원", type: "발신", duration: "01:02", time: "20:45" }],
        kakao: [
          { room: "배복원", roomType: "dm", msgs: [{ sender: "양수집", time: "20:43", text: "0919 금고 장부 넘어가면 우리 둘 다 끝장이야." }, { sender: "배복원", time: "20:44", text: "내가 직접 수장고 가서 정리할게." }] },
          { room: "프라이빗 뱅킹", roomType: "ad", msgs: [{ sender: "VIP센터", time: "12:50", text: "[광고] 아트 펀드 상담 (8020)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:15", linkTitle: "미술품 매매 하자담보 책임", linkUrl: "https://archive.local/law/art-8020" }] }
        ],
        sms: [{ from: "변호사", time: "21:38", text: "내일 증빙 정리하겠습니다." }],
        notes: [{ title: "수집 메모", body: "• 8020\n• 라운지 바 체류" }],
        searches: [{ query: "위작 매매 계약 취소", time: "20:25" }],
        gallery: [{ title: "계약서", desc: "2,400만 원 지급." }],
        bank: [{ label: "매입 송금", date: "11/20", amt: "-24,000,000", type: "out" }],
        calendar: [{ date: "12/09", title: "귀국 항공편" }]
      }
    },

    "진큐레": {
      age: 35, isCulprit: false, phonePin: "2409", phoneHint: "기획전 코드.",
      past: "수석 큐레이터. VIP 소장품 전시와 대여를 총괄했다.",
      motive: "위작 논란이 터지면 전시 기획 경력이 끝장난다.",
      alibi: "• 21:06 ~ 21:30 : VIP 라운지\n• 21:31 ~ 21:55 : 메인 전시홀",
      weakness: "수장고 대여 대장 일부를 수정한 흔적이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "진큐레", tier: 1, iconKey: "item", title: "기획전 도록", text: "전시 코드 2409." } },
        "rm_pillow": { clue: { ownerGroup: "진큐레", tier: 1, iconKey: "item", title: "작품 리스트", text: "21:06 라운지 대조 메모." } },
        "rm_underbed": { clue: { ownerGroup: "진큐레", tier: 2, iconKey: "item", title: "대여 대장 수정본", text: "0919 금고 열람 이력 정정 시도." } },
        "rm_d1": { clue: { ownerGroup: "진큐레", tier: 1, iconKey: "item", title: "남경매 통화 메모", text: "21:18 위작 의혹 언급." } },
        "rm_d2": { clue: { ownerGroup: "진큐레", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 580만 원." } },
        "rm_trash": { clue: { ownerGroup: "진큐레", tier: 1, iconKey: "item", title: "찢어진 보도자료", text: "전시 연기 초안." } },
        "rm_coat": { clue: { ownerGroup: "진큐레", tier: 1, iconKey: "item", title: "큐레이터 배지", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "진큐레", tier: 1, iconKey: "item", title: "이사회 일정표", text: "12/08 09:00." } },
        "rm_c_top": { clue: { ownerGroup: "진큐레", tier: 1, iconKey: "item", title: "위작 분쟁 판례", text: "참고 출력물." } }
      },
      phoneData: {
        calls: [{ name: "남경매", type: "발신", duration: "01:44", time: "21:18" }],
        kakao: [
          { room: "진큐레", roomType: "dm", msgs: [{ sender: "진큐레", time: "21:16", text: "0919 금고 감정서 진짜 터지는 거야?" }, { sender: "남경매", time: "21:17", text: "이사회에서 다 까겠다고 했어." }] },
          { room: "전시자재 알림", roomType: "ad", msgs: [{ sender: "뮤지엄프로", time: "13:20", text: "[광고] UV 작품 조명 모듈 (2409)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:05", linkTitle: "미술품 위작 분쟁 판례", linkUrl: "https://archive.local/art/fake-2409" }] }
        ],
        sms: [{ from: "이사회", time: "20:40", text: "내일 09:00 자료 제출." }],
        notes: [{ title: "전시 메모", body: "• 2409\n• 금고: 0919" }],
        searches: [{ query: "전시 위작 책임 범위", time: "21:40" }],
        gallery: [{ title: "작품 대조", desc: "VIP 라운지 촬영." }],
        bank: [{ label: "급여", date: "12/01", amt: "+5,800,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "이사회" }]
      }
    }
  }
};