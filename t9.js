window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t9"] = {
  culpritAlias: "진복원",
  trueWeapon: "황동 조각칼",
  causeDesc: "경동맥 및 좌측 흉부 자창(깊이 8.5cm)에 의한 급성 출혈사 (21:45경 추정)",
  culpritMotive: "해외 소장품 위작 감정 조작 및 수장고 반출 장부가 한관장 금고에 들어갔고, 내일 오전 이사회·검찰 제출을 막기 위해 범행.",
  safeCode: "0919",
  safeHint: "미술관 개관일 (MMDD).",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "수장고·복원실 야간 출입 일지", photoUrl: "./clues/펼쳐진노트.png",
        text: "[미술관 보안·복원 로그 - 12월 7일]\n21:07 유큐레·서평론 VIP 라운지 작품 대조.\n21:21 정운반 목상자 창고 이송 점검.\n21:33 진복원 수장고·복원실 구역 입실 (한관장과 언쟁).\n21:40 진복원 퇴실.\n21:44 VIP 수장고 도어 마스터키 재접촉.\n21:51 복도 조명 소등 및 잠금 확인.\n22:00 오보안 순찰 중 시신 발견." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "복원 이젤 밑 봉인 라벨 조각",
        text: "수장고 이송용 랙 아래에서 회수된 찢어진 라벨 조각. 'VAULT-0919-FAKE' 표기." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "안료·용제 반입 전표",
        text: "당일 14:15 아트서플라이 구매 내역. 톨루엔 세척제 및 황동 공구 포함." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "황동 조각칼 (세척 흔적)", photoUrl: "./weapons/조각칼.png",
        text: "복원실 분석대 서랍 뒤편에서 발견된 중량형 황동 조각칼. 칼날은 닦여 있으나 손잡이 이음새에 혈흔 반응 양성." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "마스터키 사용 대장",
        text: "21:44 VIP 수장고 도어 마스터키 재접촉 기록. 반납자란 공란." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "수장고 온습도 로거 정지",
        text: "수장고 내부 전원 일시 차단으로 기록이 끊긴 시각 21:46." }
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
      isLocked: true, unlockCode: "0919", lockHint: "미술관 개관일 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 서류 - 위작·반출 원장",
        text: "[내일 09:00 제출 예정 문건]\n• 진복원 명의 위작 감정서 조작 내역\n• 해외 경매사 차명 정산 영수증" }
    }
  },

  roles: {
    "유큐레": {
      age: 39, isCulprit: false, phonePin: "2409", phoneHint: "기획전 코드.",
      past: "수석 큐레이터. VIP 소장품 전시와 대여를 총괄했다.",
      motive: "위작 논란이 터지면 전시 기획 경력이 끝장난다.",
      alibi: "• 21:07 ~ 21:30 : VIP 라운지\n• 21:31 ~ 21:55 : 메인 전시홀",
      weakness: "수장고 대여 대장 일부를 수정한 흔적이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "유큐레", tier: 1, iconKey: "item", title: "기획전 도록", text: "전시 코드 2409." } },
        "rm_pillow": { clue: { ownerGroup: "유큐레", tier: 1, iconKey: "item", title: "작품 리스트", text: "21:07 라운지 대조 메모." } },
        "rm_underbed": { clue: { ownerGroup: "유큐레", tier: 2, iconKey: "item", title: "대여 대장 수정본", text: "0919 금고 열람 이력 정정 시도." } },
        "rm_d1": { clue: { ownerGroup: "유큐레", tier: 1, iconKey: "item", title: "서평론 통화 메모", text: "21:15 위작 의혹 언급." } },
        "rm_d2": { clue: { ownerGroup: "유큐레", tier: 1, iconKey: "item", title: "금고 메모지", text: "개관일 0919." } },
        "rm_trash": { clue: { ownerGroup: "유큐레", tier: 1, iconKey: "item", title: "찢어진 보도자료", text: "전시 연기 초안." } },
        "rm_coat": { clue: { ownerGroup: "유큐레", tier: 1, iconKey: "item", title: "큐레이터 배지", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "유큐레", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 580만 원." } },
        "rm_c_top": { clue: { ownerGroup: "유큐레", tier: 1, iconKey: "item", title: "이사회 일정표", text: "12/08 09:00." } }
      },
      phoneData: {
        calls: [{ name: "서평론", type: "수신", duration: "01:44", time: "21:15" }],
        kakao: [
          { room: "서평론", roomType: "dm", msgs: [{ sender: "서평론", time: "21:12", text: "0919 금고 감정서 진짜 터지는 거야?" }, { sender: "유큐레", time: "21:14", text: "관장님이 내일 다 까겠다고 했어." }] },
          { room: "미술관 운영 단톡", roomType: "group", msgs: [{ sender: "오보안", time: "20:00", text: "22시 수장고 순찰 시작합니다." }, { sender: "진복원", time: "20:04", text: "복원실 소등 완료." }] },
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
    },

    "서평론": {
      age: 52, isCulprit: false, phonePin: "1988", phoneHint: "비평집 출간 연도.",
      past: "미술 평론가 겸 자문위원.",
      motive: "과거 보증 서한 철회 요구로 한관장과 대립했다.",
      alibi: "• 21:07 ~ 21:55 : VIP 라운지",
      weakness: "위작 감정서 일부를 사전에 검토하고도 침묵했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "비평집 초판", text: "1988 발행." } },
        "rm_pillow": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "감정 의견서 초안", text: "수정 전 서명본." } },
        "rm_underbed": { clue: { ownerGroup: "서평론", tier: 2, iconKey: "item", title: "보증 철회 요청서", text: "한관장 수신 확인 메모." } },
        "rm_d1": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "유큐레 통화 메모", text: "21:15 통화 기록." } },
        "rm_d2": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "자문료 입금표", text: "12/02 320만 원." } },
        "rm_trash": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "찢어진 칼럼", text: "해외 소장품 관련." } },
        "rm_coat": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "안경 케이스", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "저작권 자문 메모", text: "명예훼손 검토." } },
        "rm_c_top": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "기고 일정표", text: "12/12 마감." } }
      },
      phoneData: {
        calls: [{ name: "유큐레", type: "발신", duration: "01:44", time: "21:15" }],
        kakao: [
          { room: "서평론", roomType: "dm", msgs: [{ sender: "서평론", time: "21:12", text: "0919 금고 감정서 진짜 터지는 거야?" }, { sender: "유큐레", time: "21:14", text: "관장님이 내일 다 까겠다고 했어." }] },
          { room: "출판/비평 알림", roomType: "ad", msgs: [{ sender: "아트북스", time: "11:40", text: "[광고] 도록 인쇄 특별가 (1988)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "15:20", linkTitle: "감정 보증 철회 절차", linkUrl: "https://archive.local/art/cert-1988" }] }
        ],
        sms: [{ from: "편집장", time: "19:10", text: "칼럼 보류." }],
        notes: [{ title: "검토 메모", body: "• 1988\n• 라운지 체류" }],
        searches: [{ query: "미술품 감정 오류 법적책임", time: "20:10" }],
        gallery: [{ title: "의견서", desc: "서명본 사진." }],
        bank: [{ label: "자문료", date: "12/02", amt: "+3,200,000", type: "in" }],
        calendar: [{ date: "12/12", title: "기고 마감" }]
      }
    },

    "정운반": {
      age: 37, isCulprit: false, phonePin: "6604", phoneHint: "물류 창고 코드.",
      past: "미술품 특수 운반 및 목상자 포장 책임자.",
      motive: "통관 지연 위약금 문제로 한관장과 마찰을 빚었다.",
      alibi: "• 21:00 ~ 21:21 : 목상자 창고\n• 21:22 ~ 21:55 : 하역장 대기",
      weakness: "미등록 목상자 1개를 수장고 복도에 세워 두었다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "정운반", tier: 1, iconKey: "item", title: "창고 구역표", text: "코드 6604." } },
        "rm_pillow": { clue: { ownerGroup: "정운반", tier: 1, iconKey: "item", title: "진동 센서 로그", text: "이송 중 이상 없음." } },
        "rm_underbed": { clue: { ownerGroup: "정운반", tier: 2, iconKey: "item", title: "미등록 상자 화물표", text: "진복원 지시로 반입된 상자." } },
        "rm_d1": { clue: { ownerGroup: "정운반", tier: 1, iconKey: "item", title: "진복원 통화 메모", text: "20:45 목상자 대기 지시." } },
        "rm_d2": { clue: { ownerGroup: "정운반", tier: 1, iconKey: "item", title: "운송비 정산표", text: "12/03 490만 원." } },
        "rm_trash": { clue: { ownerGroup: "정운반", tier: 1, iconKey: "item", title: "찢어진 세관서", text: "통관 지연 경위서." } },
        "rm_coat": { clue: { ownerGroup: "정운반", tier: 1, iconKey: "item", title: "방진 장갑", text: "특이 혈흔 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "정운반", tier: 1, iconKey: "item", title: "보험 증권 사본", text: "운송 중 파손 특약." } },
        "rm_c_top": { clue: { ownerGroup: "정운반", tier: 1, iconKey: "item", title: "출차 예정표", text: "12/08 08:00." } }
      },
      phoneData: {
        calls: [{ name: "진복원", type: "수신", duration: "01:02", time: "20:45" }],
        kakao: [
          { room: "진복원", roomType: "dm", msgs: [{ sender: "진복원", time: "20:43", text: "목상자 하나 복도 구석에 빼 둬." }, { sender: "정운반", time: "20:44", text: "송장 없이 두면 걸려요." }] },
          { room: "미술관 운영 단톡", roomType: "group", msgs: [{ sender: "오보안", time: "20:00", text: "22시 수장고 순찰 시작합니다." }] },
          { room: "물류장비 알림", roomType: "ad", msgs: [{ sender: "카고넷", time: "14:15", text: "[광고] 충격 센서 팩 (6604)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:40", linkTitle: "특수운송 파손 면책 기준", linkUrl: "https://archive.local/cargo/art-6604" }] }
        ],
        sms: [{ from: "하역장", time: "21:50", text: "차량 대기 중." }],
        notes: [{ title: "운반 메모", body: "• 6604\n• 21:21 창고 점검" }],
        searches: [{ query: "무신고 미술품 반입 처벌", time: "21:10" }],
        gallery: [{ title: "화물표", desc: "미등록 상자 사진." }],
        bank: [{ label: "운송비", date: "12/03", amt: "+4,900,000", type: "in" }],
        calendar: [{ date: "12/08 08:00", title: "출차 예정" }]
      }
    },

    "진복원": {
      age: 45, isCulprit: true, phonePin: "0919", phoneHint: "미술관 개관일 (MMDD).",
      past: "수석 보존·복원가. 안료 분석과 위작 감정을 맡아 왔다.",
      motive: "위작 감정 조작 및 차명 경매 정산 장부가 내일 오전 제출되면 파면과 형사 처벌이 확실했다.",
      alibi: "• 21:33 ~ 21:40 : 수장고·복원실\n• 21:41 ~ 21:55 : (주장) 분석실 정리",
      weakness: "마스터키로 21:44 VIP 수장고에 재진입해 황동 조각칼로 한관장을 가격했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "진복원", tier: 2, iconKey: "item", title: "감정서 수정 사본", text: "VAULT-0919-FAKE 정품 판정 기재." } },
        "rm_pillow": { clue: { ownerGroup: "진복원", tier: 1, iconKey: "item", title: "경매사 연락 메모", text: "20:35 대금 정산 보류." } },
        "rm_underbed": { clue: { ownerGroup: "진복원", tier: 3, iconKey: "item", title: "톨루엔 묻은 극세사 천", text: "황동 조각칼 칼날을 닦아낸 흔적과 미세 혈흔." } },
        "rm_d1": { clue: { ownerGroup: "진복원", tier: 3, iconKey: "item", title: "VIP 수장고 마스터키", text: "21:44 재접촉 기록이 남은 공용 열쇠." } },
        "rm_d2": { clue: { ownerGroup: "진복원", tier: 2, iconKey: "receipt", type: "receipt", title: "해외 경매 정산표", text: "11/28 3,100만 원 차명 입금." } },
        "rm_trash": { clue: { ownerGroup: "진복원", tier: 2, iconKey: "item", title: "찢어진 라벨 여분", text: "수장고 라벨과 동일 재질." } },
        "rm_coat": { clue: { ownerGroup: "진복원", tier: 2, iconKey: "item", title: "짙은 청색 작업복 소매", text: "톨루엔 자국 및 미세 뜯김." } },
        "rm_c_btm": { clue: { ownerGroup: "진복원", tier: 1, iconKey: "item", title: "이사회 제출 통지", text: "12/08 09:00 예정." } },
        "rm_c_top": { clue: { ownerGroup: "진복원", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "0919." } }
      },
      phoneData: {
        calls: [{ name: "한관장", type: "발신", duration: "00:48", time: "21:29" }, { name: "정운반", type: "발신", duration: "01:02", time: "20:45" }],
        kakao: [
          { room: "한관장", roomType: "dm", msgs: [{ sender: "한관장", time: "21:27", text: "0919 금고 위작 장부 내일 9시에 넘긴다." }, { sender: "진복원", time: "21:28", text: "수장고 쪽으로 내려가겠습니다." }] },
          { room: "미술관 운영 단톡", roomType: "group", msgs: [{ sender: "진복원", time: "20:04", text: "복원실 소등 완료." }] },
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

    "한후원": {
      age: 56, isCulprit: false, phonePin: "8020", phoneHint: "후원회 코드.",
      past: "미술관 주요 후원자이자 사모펀드 대표.",
      motive: "소장품 매입 자금 세탁 의혹이 불거질 위기였다.",
      alibi: "• 21:00 ~ 21:55 : VIP 라운지 바",
      weakness: "위작 매입 대금을 돌려달라며 한관장과 격렬히 다퉜다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "한후원", tier: 1, iconKey: "item", title: "후원회 패", text: "8020." } },
        "rm_pillow": { clue: { ownerGroup: "한후원", tier: 1, iconKey: "item", title: "매입 계약서 사본", text: "2,400만 원 지급 기록." } },
        "rm_underbed": { clue: { ownerGroup: "한후원", tier: 2, iconKey: "item", title: "환불 요구 내용증명", text: "위작 판명 시 전액 반환 조항." } },
        "rm_d1": { clue: { ownerGroup: "한후원", tier: 1, iconKey: "item", title: "변호사 통화 메모", text: "21:35 분쟁 대응." } },
        "rm_d2": { clue: { ownerGroup: "한후원", tier: 1, iconKey: "item", title: "송금 영수증", text: "11/20 2,400만 원." } },
        "rm_trash": { clue: { ownerGroup: "한후원", tier: 1, iconKey: "item", title: "찢어진 초청장", text: "VIP 프리뷰." } },
        "rm_coat": { clue: { ownerGroup: "한후원", tier: 1, iconKey: "item", title: "캐시미어 코트", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "한후원", tier: 1, iconKey: "item", title: "세무 자문 메모", text: "기부금 공제 검토." } },
        "rm_c_top": { clue: { ownerGroup: "한후원", tier: 1, iconKey: "item", title: "귀국 항공권", text: "12/09." } }
      },
      phoneData: {
        calls: [{ name: "변호사", type: "발신", duration: "02:10", time: "21:35" }],
        kakao: [
          { room: "미술관 운영 단톡", roomType: "group", msgs: [{ sender: "오보안", time: "20:00", text: "22시 수장고 순찰 시작합니다." }] },
          { room: "프라이빗 뱅킹", roomType: "ad", msgs: [{ sender: "VIP센터", time: "12:50", text: "[광고] 아트 펀드 상담 (8020)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:15", linkTitle: "미술품 매매 하자담보 책임", linkUrl: "https://archive.local/law/art-8020" }] }
        ],
        sms: [{ from: "변호사", time: "21:38", text: "내일 증빙 정리하겠습니다." }],
        notes: [{ title: "후원 메모", body: "• 8020\n• 라운지 바 체류" }],
        searches: [{ query: "위작 매매 계약 취소", time: "20:25" }],
        gallery: [{ title: "계약서", desc: "2,400만 원 지급." }],
        bank: [{ label: "매입 송금", date: "11/20", amt: "-24,000,000", type: "out" }],
        calendar: [{ date: "12/09", title: "귀국 항공편" }]
      }
    },

    "오보안": {
      age: 41, isCulprit: false, phonePin: "0501", phoneHint: "보안 관제실 코드.",
      past: "야간 수장고 보안팀장. 22:00 시신을 최초 발견했다.",
      motive: "CCTV 사각지대 관리 책임으로 문책을 받았다.",
      alibi: "• 21:00 ~ 21:59 : 보안 관제실\n• 22:00 : 수장고 확인",
      weakness: "21:44 마스터키 재접촉 알림을 끄고 15분간 방치했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "오보안", tier: 1, iconKey: "item", title: "관제실 코드표", text: "0501." } },
        "rm_pillow": { clue: { ownerGroup: "오보안", tier: 1, iconKey: "item", title: "순찰 무전기", text: "22:00 교신 기록." } },
        "rm_underbed": { clue: { ownerGroup: "오보안", tier: 2, iconKey: "item", title: "경보 음소거 로그", text: "21:44 수장고 태그 알림 해제." } },
        "rm_d1": { clue: { ownerGroup: "오보안", tier: 1, iconKey: "item", title: "경고장 사본", text: "사각지대 미점검 문책." } },
        "rm_d2": { clue: { ownerGroup: "오보안", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 370만 원." } },
        "rm_trash": { clue: { ownerGroup: "오보안", tier: 1, iconKey: "item", title: "구겨진 체크표", text: "21:50 순찰 예정." } },
        "rm_coat": { clue: { ownerGroup: "오보안", tier: 1, iconKey: "item", title: "보안 점퍼", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "오보안", tier: 1, iconKey: "item", title: "출입 기록 대장", text: "22:01 경찰 신고." } },
        "rm_c_top": { clue: { ownerGroup: "오보안", tier: 1, iconKey: "item", title: "교대 근무표", text: "12/08 08:00 종료." } }
      },
      phoneData: {
        calls: [{ name: "경찰서", type: "발신", duration: "01:15", time: "22:01" }],
        kakao: [
          { room: "미술관 운영 단톡", roomType: "group", msgs: [{ sender: "오보안", time: "20:00", text: "22시 수장고 순찰 시작합니다." }] },
          { room: "보안장비 알림", roomType: "ad", msgs: [{ sender: "세큐텍", time: "10:30", text: "[광고] 출입 경보 모듈 (0501)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:10", linkTitle: "수장고 경보 오작동 보고서", linkUrl: "https://archive.local/sec/vault-0501" }] }
        ],
        sms: [{ from: "관제", time: "22:02", text: "출입구 봉쇄 완료." }],
        notes: [{ title: "보안 메모", body: "• 0501\n• 22:00 발견" }],
        searches: [{ query: "보안 로그 지연 보고 책임", time: "22:03" }],
        gallery: [{ title: "순찰 기록", desc: "22:00 수장고." }],
        bank: [{ label: "급여", date: "12/01", amt: "+3,700,000", type: "in" }],
        calendar: [{ date: "12/08 08:00", title: "교대 종료" }]
      }
    },

    "한관장": {
      age: 61, isCulprit: false, phonePin: "0919", phoneHint: "미술관 개관일 4자리.",
      past: "피해자 명단 내 역할자이자 관장직 승계 관련자.",
      motive: "이사회 직전 위작 장부를 공개하려 했다.",
      alibi: "• 21:00 ~ 21:44 : VIP 수장고",
      weakness: "감정 조작 서류를 금고에 보관해 왔다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "한관장", tier: 1, iconKey: "item", title: "개관 기념패", text: "0919." } },
        "rm_pillow": { clue: { ownerGroup: "한관장", tier: 1, iconKey: "item", title: "금고 다이얼 메모", text: "0919." } },
        "rm_underbed": { clue: { ownerGroup: "한관장", tier: 2, iconKey: "item", title: "자진신고 검토 메모", text: "12/08 09:00 제출 예정." } },
        "rm_d1": { clue: { ownerGroup: "한관장", tier: 1, iconKey: "item", title: "진복원 통화 메모", text: "21:29 수장고 방문 확인." } },
        "rm_d2": { clue: { ownerGroup: "한관장", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 950만 원." } },
        "rm_trash": { clue: { ownerGroup: "한관장", tier: 1, iconKey: "item", title: "찢어진 사직서", text: "이사회 제출용." } },
        "rm_coat": { clue: { ownerGroup: "한관장", tier: 1, iconKey: "item", title: "관장실 열쇠", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "한관장", tier: 1, iconKey: "item", title: "이사회 정관", text: "긴급 안건 절차." } },
        "rm_c_top": { clue: { ownerGroup: "한관장", tier: 1, iconKey: "item", title: "법률 자문서", text: "내부 고발 보호." } }
      },
      phoneData: {
        calls: [{ name: "진복원", type: "수신", duration: "00:48", time: "21:29" }],
        kakao: [
          { room: "한관장", roomType: "dm", msgs: [{ sender: "한관장", time: "21:27", text: "0919 금고 위작 장부 내일 9시에 넘긴다." }, { sender: "진복원", time: "21:28", text: "수장고 쪽으로 내려가겠습니다." }] },
          { room: "이사회 알림", roomType: "ad", msgs: [{ sender: "아트보드", time: "10:15", text: "[광고] 개관 기념 전시 안내 (0919)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:00", linkTitle: "내부 고발 제출 절차", linkUrl: "https://archive.local/art/report-0919" }] }
        ],
        sms: [{ from: "이사장", time: "19:30", text: "내일 09:00 대기." }],
        notes: [{ title: "관장 메모", body: "• 0919\n• 위작 장부 제출" }],
        searches: [{ query: "미술관 내부 고발 보호", time: "20:00" }],
        gallery: [{ title: "금고 사진", desc: "0919 다이얼." }],
        bank: [{ label: "급여", date: "12/01", amt: "+9,500,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "이사회" }]
      }
    }
  }
};