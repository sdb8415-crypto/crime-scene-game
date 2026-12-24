window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t6"] = {
  culpritAlias: "배지관",
  trueWeapon: "유리 문진",
  causeDesc: "우측 두개골 반구형 함몰 골절 및 급성 뇌출혈 (21:45경 사망 추정)",
  culpritMotive: "종갓집 임야 매각 대금 횡령 및 가계도 위조 장부가 박종손 금고에 들어갔고, 내일 문중 총회 공개를 막기 위해 범행.",
  safeCode: "0815",
  safeHint: "별장 준공일 (MMDD).",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "별장 수위실 야간 기록부", photoUrl: "./clues/펼쳐진노트.png",
        text: "[종갓집 별장 수위 일지 - 12월 7일]\n21:06 김며느·이종부 제사상 점검 종료.\n21:20 박차남 사랑채 퇴실 후 마당 이동.\n21:33 배지관 안채 대청마루 입실 (박종손과 언쟁).\n21:40 배지관 퇴실.\n21:44 대청마루 쪽문 개방 센서 작동 (보조열쇠).\n21:51 문 잠금 확인.\n22:01 오관리 순찰 중 시신 발견." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "툇마루 아래 한지 조각",
        text: "제사 축문 옆에서 발견된 찢어진 한지 조각. '임야 매각 위임장' 문구 일부." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "선산 벌목·매각 계약서 사본",
        text: "배지관 명의 계약서 사본. 5,500만 원 계약금 입금 내역 확인." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "유리 문진 (화롯재 인근)", photoUrl: "./weapons/문진.png",
        text: "대청마루 화로 뒤편에서 회수된 유리 문진. 닦인 흔적이 있으나 테두리에 혈흔 반응 양성." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "대청마루 쪽문 센서 로그",
        text: "21:44 보조열쇠로 쪽문이 다시 개방된 센서 기록." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "탁상시계 멈춤 기록",
        text: "충격으로 바닥에 떨어져 멈춘 시계. 멈춘 시각 21:46." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "바닥 화롯재 및 섬유 흔적",
        text: "화로 앞에서 문틀까지 이어진 미세한 화롯재 발자국과 짙은 회색 한복 소매 섬유." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 항목을 선택하십시오.",
      choices: [
        { label: "우측 두부 손상 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "검시 소견서",
          text: "• 사망 추정 시각: 21:44 ~ 21:50\n• 직접 사인: 우측 두개골 반구형 함몰 골절\n• 특이사항: 반구형 유리 문진과 곡률 및 중량 일치." } },
        { label: "손톱 및 소매 끝 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "손톱 밑 미세 잔여물",
          text: "유리 표면 미세 파편과 묵향 성분 검출." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "찢어진 메모지: '12/08 10:00 문중 총회 — 0815 금고 서류 전체 공개'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "0815", lockHint: "별장 준공일 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 서류 - 임야 매각 원장",
        text: "[문중 총회 제출 예정 자료]\n• 배지관 명의 선산 벌목·매각 계약서\n• 차명 수취 계좌 내역\n• 공개 예정: 12월 8일 10:00" }
    }
  },

  roles: {
    "김며느": {
      age: 42, isCulprit: false, phonePin: "2209", phoneHint: "혼인 신고일.",
      past: "종손의 배우자. 제사 준비와 가사 전반을 맡아 왔다.",
      motive: "제사 권한과 별장 관리권이 친척들에게 넘어갈 위기였다.",
      alibi: "• 21:06 ~ 21:30 : 행랑채 주방\n• 21:31 ~ 21:58 : 안방",
      weakness: "축문 일부를 치운 사실을 숨겼다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "김며느", tier: 1, iconKey: "item", title: "혼인 기념액자", text: "혼인 신고일 2209." } },
        "rm_pillow": { clue: { ownerGroup: "김며느", tier: 1, iconKey: "item", title: "제사상 점검표", text: "21:06 점검 종료 서명." } },
        "rm_underbed": { clue: { ownerGroup: "김며느", tier: 2, iconKey: "item", title: "치워둔 축문 사본", text: "종손과 친척들 갈등 내용이 담긴 초안." } },
        "rm_d1": { clue: { ownerGroup: "김며느", tier: 1, iconKey: "item", title: "이종부 통화 메모", text: "21:18 통화 — 내일 총회 장부 공개 언급." } },
        "rm_d2": { clue: { ownerGroup: "김며느", tier: 1, iconKey: "item", title: "금고 메모지", text: "별장 준공일 0815." } },
        "rm_trash": { clue: { ownerGroup: "김며느", tier: 1, iconKey: "item", title: "찢어진 관리권 각서", text: "서명되지 않은 초안." } },
        "rm_coat": { clue: { ownerGroup: "김며느", tier: 1, iconKey: "item", title: "행랑채 앞치마", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "김며느", tier: 1, iconKey: "item", title: "생활비 입금 내역", text: "12/01 400만 원." } },
        "rm_c_top": { clue: { ownerGroup: "김며느", tier: 1, iconKey: "item", title: "종중 재산 판례", text: "토지 처분 무효 요약." } }
      },
      phoneData: {
        calls: [{ name: "이종부", type: "수신", duration: "02:10", time: "21:18" }],
        kakao: [
          { room: "이종부", roomType: "dm", msgs: [{ sender: "이종부", time: "21:15", text: "종손이 내일 총회에서 임야 장부 까겠다고 했어." }, { sender: "김며느", time: "21:17", text: "우리는 제사만 끝나면 조용히 나가자." }] },
          { room: "종갓집 제사 단톡", roomType: "group", msgs: [{ sender: "배지관", time: "18:00", text: "향로와 제기는 대청마루에 세팅했습니다." }, { sender: "오관리", time: "18:05", text: "수위실 문단속은 22시에 합니다." }] },
          { room: "전통혼례/예단 알림", roomType: "ad", msgs: [{ sender: "한옥예단", time: "13:00", text: "[광고] 유기 제기 세척제 할인 (2209)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:20", linkTitle: "종중 재산 분배 판례 요약", linkUrl: "https://archive.local/clan/case-2209" }] }
        ],
        sms: [{ from: "정친척", time: "21:40", text: "대청마루 쪽 시끄럽다." }],
        notes: [{ title: "제사 체크", body: "• 2209\n• 금고: 0815" }],
        searches: [{ query: "종중 토지 처분 무효", time: "20:05" }],
        gallery: [{ title: "제사상 사진", desc: "21:06 촬영." }],
        bank: [{ label: "생활비", date: "12/01", amt: "+4,000,000", type: "in" }],
        calendar: [{ date: "12/08 10:00", title: "문중 총회" }]
      }
    },

    "박차남": {
      age: 45, isCulprit: false, phonePin: "6612", phoneHint: "사업자 등록 끝 4자리.",
      past: "박종손의 사촌 동생이자 건설업자.",
      motive: "별장 리모델링 대금 지급이 보류돼 자금난을 겪었다.",
      alibi: "• 21:00 ~ 21:20 : 사랑채\n• 21:21 ~ 21:55 : 별채 객실",
      weakness: "임야 개발권을 두고 종손과 언쟁했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "박차남", tier: 1, iconKey: "item", title: "사업자 등록증 사본", text: "끝자리 6612." } },
        "rm_pillow": { clue: { ownerGroup: "박차남", tier: 1, iconKey: "item", title: "하청 독촉 메모", text: "기성금 지급 요청." } },
        "rm_underbed": { clue: { ownerGroup: "박차남", tier: 2, iconKey: "item", title: "임야 측량 도면", text: "별장 배후 개발 예정지 표시." } },
        "rm_d1": { clue: { ownerGroup: "박차남", tier: 1, iconKey: "item", title: "배지관 통화 메모", text: "20:22 통화 기록." } },
        "rm_d2": { clue: { ownerGroup: "박차남", tier: 1, iconKey: "item", title: "자재 결제 영수증", text: "12/04 980만 원 출금." } },
        "rm_trash": { clue: { ownerGroup: "박차남", tier: 1, iconKey: "item", title: "찢어진 견적서", text: "리모델링 추가 비용." } },
        "rm_coat": { clue: { ownerGroup: "박차남", tier: 1, iconKey: "item", title: "작업용 장갑", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "박차남", tier: 1, iconKey: "item", title: "유치권 안내문", text: "공사대금 행사 조건." } },
        "rm_c_top": { clue: { ownerGroup: "박차남", tier: 1, iconKey: "item", title: "사랑채 퇴실 메모", text: "21:20 별채 이동." } }
      },
      phoneData: {
        calls: [{ name: "배지관", type: "발신", duration: "01:12", time: "20:22" }],
        kakao: [
          { room: "종갓집 제사 단톡", roomType: "group", msgs: [{ sender: "배지관", time: "18:00", text: "향로와 제기는 대청마루에 세팅했습니다." }] },
          { room: "건자재 도매 알림", roomType: "ad", msgs: [{ sender: "한성건재", time: "11:30", text: "[광고] 한옥 기와 보수 자재 견적 (6612)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "15:40", linkTitle: "공사대금 유치권 행사 조건", linkUrl: "https://archive.local/build/lien-6612" }] }
        ],
        sms: [{ from: "하청", time: "19:15", text: "기성금 언제 들어옵니까." }],
        notes: [{ title: "현장 메모", body: "• 6612\n• 21:20 사랑채 퇴실" }],
        searches: [{ query: "문중 임야 매각 동의 요건", time: "20:50" }],
        gallery: [{ title: "측량 도면", desc: "별장 배후 임야." }],
        bank: [{ label: "자재 결제", date: "12/04", amt: "-9,800,000", type: "out" }],
        calendar: [{ date: "12/09", title: "하청 미팅" }]
      }
    },

    "배지관": {
      age: 57, isCulprit: true, phonePin: "0815", phoneHint: "별장 준공일 (MMDD).",
      past: "종갓집 대소사를 관장해 온 지관 겸 집사.",
      motive: "임야 매각 대금 횡령 사실이 내일 문중 총회에서 폭로될 위기에 처하자 범행했다.",
      alibi: "• 21:33 ~ 21:40 : 안채 대청마루\n• 21:41 ~ 21:55 : (주장) 고택 마당",
      weakness: "보조열쇠로 21:44 대청마루 쪽문을 다시 열고 유리 문진으로 박종손을 가격했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "배지관", tier: 2, iconKey: "item", title: "별장 준공 기념패", text: "0815 각인." } },
        "rm_pillow": { clue: { ownerGroup: "배지관", tier: 1, iconKey: "item", title: "총회 대응 메모", text: "12/08 10:00 총회 전 회수 필요." } },
        "rm_underbed": { clue: { ownerGroup: "배지관", tier: 3, iconKey: "item", title: "젖은 명주 천", text: "유리 문진을 닦아낸 흔적과 화롯재·미세 혈흔 묻음." } },
        "rm_d1": { clue: { ownerGroup: "배지관", tier: 3, iconKey: "item", title: "대청마루 쪽문 보조열쇠", text: "21:44 센서 작동에 사용된 보조열쇠." } },
        "rm_d2": { clue: { ownerGroup: "배지관", tier: 2, iconKey: "receipt", type: "receipt", title: "매각 계약금 입금표", text: "11/26 5,500만 원 개인 계좌 입금." } },
        "rm_trash": { clue: { ownerGroup: "배지관", tier: 2, iconKey: "item", title: "찢어진 위임장 조각", text: "선산 벌목·매각 위임장 일부." } },
        "rm_coat": { clue: { ownerGroup: "배지관", tier: 2, iconKey: "item", title: "회색 한복 소매 끝", text: "화롯재가 묻어 있고 미세하게 뜯긴 자국." } },
        "rm_c_btm": { clue: { ownerGroup: "배지관", tier: 1, iconKey: "item", title: "공소시효 메모", text: "업무상 횡령 시효 확인." } },
        "rm_c_top": { clue: { ownerGroup: "배지관", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "0815." } }
      },
      phoneData: {
        calls: [{ name: "박차남", type: "수신", duration: "01:12", time: "20:22" }, { name: "박종손", type: "발신", duration: "00:39", time: "21:29" }],
        kakao: [
          { room: "박종손", roomType: "dm", msgs: [{ sender: "박종손", time: "21:27", text: "0815 금고 서류, 내일 총회에서 전부 공개한다." }, { sender: "배지관", time: "21:28", text: "대청마루로 올라가겠습니다." }] },
          { room: "종갓집 제사 단톡", roomType: "group", msgs: [{ sender: "배지관", time: "18:00", text: "향로와 제기는 대청마루에 세팅했습니다." }] },
          { room: "골동품/유물 알림", roomType: "ad", msgs: [{ sender: "고미술관", time: "14:05", text: "[광고] 유리 문진·벼루 감정 예약 (0815)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "19:50", linkTitle: "화롯재 분진 세척 메모", linkUrl: "https://archive.local/note/ash-clean" }] }
        ],
        sms: [{ from: "매수자", time: "20:00", text: "계약서 원본 확인 요청." }],
        notes: [{ title: "총회 대비", body: "• 금고: 0815\n• 보조열쇠 위치 확인" }],
        searches: [{ query: "유리 표면 혈흔 제거", time: "21:19" }],
        gallery: [{ title: "위임장 사진", desc: "임야 매각 서류." }],
        bank: [{ label: "계약금 입금", date: "11/26", amt: "+55,000,000", type: "in" }],
        calendar: [{ date: "12/08 10:00", title: "문중 총회" }]
      }
    },

    "오관리": {
      age: 49, isCulprit: false, phonePin: "3108", phoneHint: "관리동 출입 코드.",
      past: "별장 시설 관리인. 22:01 시신을 최초 발견했다.",
      motive: "장기 미지급 관리비 문제로 종손과 다퉜다.",
      alibi: "• 21:00 ~ 21:59 : 관리동\n• 22:00 ~ 22:01 : 대청마루 확인",
      weakness: "21:44 쪽문 센서 경보를 끄고 수위실에 알리지 않았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "오관리", tier: 1, iconKey: "item", title: "관리동 출입 코드표", text: "3108." } },
        "rm_pillow": { clue: { ownerGroup: "오관리", tier: 1, iconKey: "item", title: "순찰용 손전등", text: "22:01 발견 당시 사용." } },
        "rm_underbed": { clue: { ownerGroup: "오관리", tier: 2, iconKey: "item", title: "센서 경보 음소거 기록", text: "21:44 쪽문 개방 알림 해제." } },
        "rm_d1": { clue: { ownerGroup: "오관리", tier: 1, iconKey: "item", title: "정친척 통화 메모", text: "22:02 즉시 보고." } },
        "rm_d2": { clue: { ownerGroup: "오관리", tier: 1, iconKey: "item", title: "보조열쇠 분실 대장", text: "열쇠 반납 확인란 공란." } },
        "rm_trash": { clue: { ownerGroup: "오관리", tier: 1, iconKey: "item", title: "구겨진 청구서", text: "미지급 관리비 내역." } },
        "rm_coat": { clue: { ownerGroup: "오관리", tier: 1, iconKey: "item", title: "관리인 점퍼", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "오관리", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 310만 원." } },
        "rm_c_top": { clue: { ownerGroup: "오관리", tier: 1, iconKey: "item", title: "야간 교대 안내", text: "12/08 근무 종료." } }
      },
      phoneData: {
        calls: [{ name: "정친척", type: "수신", duration: "01:02", time: "22:02" }],
        kakao: [
          { room: "종갓집 제사 단톡", roomType: "group", msgs: [{ sender: "오관리", time: "18:05", text: "수위실 문단속은 22시에 합니다." }] },
          { room: "보안장비 알림", roomType: "ad", msgs: [{ sender: "가드텍", time: "12:15", text: "[광고] 출입 센서 음소거 모듈 (3108)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:30", linkTitle: "보조열쇠 분실 보고 절차", linkUrl: "https://archive.local/ops/key-3108" }] }
        ],
        sms: [{ from: "경비", time: "22:03", text: "경찰 출동 준비." }],
        notes: [{ title: "순찰 메모", body: "• 3108\n• 22:01 발견" }],
        searches: [{ query: "도어 센서 로그 삭제", time: "21:46" }],
        gallery: [{ title: "자물쇠 사진", desc: "쪽문 잠금 상태." }],
        bank: [{ label: "급여", date: "12/01", amt: "+3,100,000", type: "in" }],
        calendar: [{ date: "12/08", title: "야간 근무 종료" }]
      }
    },

    "이종부": {
      age: 47, isCulprit: false, phonePin: "7021", phoneHint: "문중 회비 계좌 끝 4자리.",
      past: "종손의 사촌 형수.",
      motive: "제사 분담금 불공정 문제로 갈등을 빚었다.",
      alibi: "• 21:06 ~ 21:55 : 행랑채",
      weakness: "김며느와 나눈 21:15 대화를 숨겼다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "이종부", tier: 1, iconKey: "item", title: "문중 회비 통장 사본", text: "끝자리 7021." } },
        "rm_pillow": { clue: { ownerGroup: "이종부", tier: 1, iconKey: "item", title: "한복 보관함", text: "특이사항 없음." } },
        "rm_underbed": { clue: { ownerGroup: "이종부", tier: 2, iconKey: "item", title: "회비 분담금 이의서", text: "불공정 배분 항의 메모." } },
        "rm_d1": { clue: { ownerGroup: "이종부", tier: 1, iconKey: "item", title: "김며느 통화 메모", text: "21:18 통화 기록." } },
        "rm_d2": { clue: { ownerGroup: "이종부", tier: 1, iconKey: "item", title: "회비 이체 영수증", text: "12/02 150만 원." } },
        "rm_trash": { clue: { ownerGroup: "이종부", tier: 1, iconKey: "item", title: "찢어진 메모지", text: "총회 불참 고민 흔적." } },
        "rm_coat": { clue: { ownerGroup: "이종부", tier: 1, iconKey: "item", title: "외출용 숄", text: "특이 얼룩 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "이종부", tier: 1, iconKey: "item", title: "총회 의결 규정집", text: "정족수 안내 페이지." } },
        "rm_c_top": { clue: { ownerGroup: "이종부", tier: 1, iconKey: "item", title: "제사 축문 초안", text: "종손 서명본." } }
      },
      phoneData: {
        calls: [{ name: "김며느", type: "발신", duration: "02:10", time: "21:18" }],
        kakao: [
          { room: "이종부", roomType: "dm", msgs: [{ sender: "이종부", time: "21:15", text: "종손이 내일 총회에서 임야 장부 까겠다고 했어." }, { sender: "김며느", time: "21:17", text: "우리는 제사만 끝나면 조용히 나가자." }] },
          { room: "생활용품 알림", roomType: "ad", msgs: [{ sender: "온누리몰", time: "10:50", text: "[광고] 한복 보관함 특가 (7021)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "14:40", linkTitle: "종중 총회 의결 정족수 안내", linkUrl: "https://archive.local/clan/quorum-7021" }] }
        ],
        sms: [{ from: "가족", time: "20:10", text: "제사 끝나고 출발." }],
        notes: [{ title: "회비 메모", body: "• 7021\n• 행랑채 체류" }],
        searches: [{ query: "제사 주재자 변경 분쟁", time: "19:30" }],
        gallery: [{ title: "축문 초안", desc: "종손 서명." }],
        bank: [{ label: "회비 이체", date: "12/02", amt: "-1,500,000", type: "out" }],
        calendar: [{ date: "12/08 10:00", title: "문중 총회" }]
      }
    },

    "정친척": {
      age: 38, isCulprit: false, phonePin: "9411", phoneHint: "차량 번호 끝 4자리.",
      past: "원거리 친척.",
      motive: "상속 지분 배제에 불만을 품고 있었다.",
      alibi: "• 21:00 ~ 21:55 : 별채 마당",
      weakness: "대청마루 근처에서 서성인 사실이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "정친척", tier: 1, iconKey: "item", title: "차량 등록증", text: "끝자리 9411." } },
        "rm_pillow": { clue: { ownerGroup: "정친척", tier: 1, iconKey: "item", title: "톨게이트 영수증", text: "12/07 14,200원." } },
        "rm_underbed": { clue: { ownerGroup: "정친척", tier: 2, iconKey: "item", title: "유류분 청구 메모", text: "청구 기한 계산 흔적." } },
        "rm_d1": { clue: { ownerGroup: "정친척", tier: 1, iconKey: "item", title: "마당 목격 메모", text: "21:40 대청마루 쪽 소란 청취." } },
        "rm_d2": { clue: { ownerGroup: "정친척", tier: 1, iconKey: "item", title: "오관리 통화 메모", text: "22:02 사건 소식 수신." } },
        "rm_trash": { clue: { ownerGroup: "정친척", tier: 1, iconKey: "item", title: "빈 커피컵", text: "마당 대기용." } },
        "rm_coat": { clue: { ownerGroup: "정친척", tier: 1, iconKey: "item", title: "차량 키", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "정친척", tier: 1, iconKey: "item", title: "진입로 약도", text: "CCTV 위치 표시." } },
        "rm_c_top": { clue: { ownerGroup: "정친척", tier: 1, iconKey: "item", title: "귀가 예정표", text: "12/08 출발." } }
      },
      phoneData: {
        calls: [{ name: "오관리", type: "발신", duration: "01:02", time: "22:02" }],
        kakao: [
          { room: "종갓집 제사 단톡", roomType: "group", msgs: [{ sender: "배지관", time: "18:00", text: "향로와 제기는 대청마루에 세팅했습니다." }] },
          { room: "주유/정비 알림", roomType: "ad", msgs: [{ sender: "모빌리티", time: "15:00", text: "[광고] 장거리 주행 점검 (9411)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:10", linkTitle: "별장 진입로 CCTV 위치", linkUrl: "https://archive.local/map/cctv-9411" }] }
        ],
        sms: [{ from: "김며느", time: "21:40", text: "대청마루 쪽 시끄럽다." }],
        notes: [{ title: "이동 메모", body: "• 9411\n• 21:40 마당 확인" }],
        searches: [{ query: "유류분 청구 기한", time: "20:12" }],
        gallery: [{ title: "차량 계기판", desc: "주행 거리 기록." }],
        bank: [{ label: "톨게이트", date: "12/07", amt: "-14,200", type: "out" }],
        calendar: [{ date: "12/08", title: "귀가 예정" }]
      }
    }
  }
};