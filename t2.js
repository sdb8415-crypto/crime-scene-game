window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t2"] = {
  culpritAlias: "송외교",
  trueWeapon: "크롬 아령",
  causeDesc: "정수리 좌열창 및 두개골 함몰 골절 (21:45경 사망 추정)",
  culpritMotive: "남궁장이 보유한 외교 비자·밀수 장부 원본이 다음 정차역 세관에 넘어가기 직전이라 범행.",
  safeCode: "0914",
  safeHint: "블라디보스토크 출발일 (MMDD).",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "특등석 라운지 승무원 일지", photoUrl: "./clues/펼쳐진노트.png",
        text: "[시베리아 횡단 특급열차 승무 일지 - 3호차 라운지]\n21:10 강차장·남궁장 서류 열람 시작.\n21:24 백작가 복도 통화 후 2호실 복귀.\n21:35 송외교 라운지 입실 (남궁장과 언쟁).\n21:41 송외교 퇴실.\n21:44 라운지 비상등 점멸 (문 잠금 센서 기록).\n21:52 한승무 차 전달 시도 → 잠금 확인.\n22:01 마스터키 개방, 남궁장 사망 확인." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "소파 틈 외교행낭 태그 조각",
        text: "라운지 소파 틈새에서 떨어져 나간 찢어진 방수 태그 조각. 'DIPLO-0914' 인쇄." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "창가 테이블 영수증",
        text: "4호차 식당칸 주문 전표. 21:32 강차장 서명 확인." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "크롬 아령 (닦인 손잡이)", photoUrl: "./weapons/아령.png",
        text: "라운지 난방 덕트 뒤에서 회수된 5kg 크롬 아령. 한쪽 끝 크롬 코팅이 벗겨졌고 혈흔 반응 양성." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "화물 운송 계약서 사본",
        text: "남궁장이 검토하던 운임 정산 계약서. '국경 세관 입회 06:00' 메모." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "탁상시계 멈춤 기록",
        text: "충격으로 바닥에 떨어져 멈춘 열차용 시계. 멈춘 시각 21:46." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "카펫 위 금속 파편",
        text: "크롬 도금 미세 조각과 흰색 극세사 보풀." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 항목을 선택하십시오.",
      choices: [
        { label: "정수리 타격 흔적 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "열차 내 검시 소견",
          text: "• 사망 추정 시각: 21:44 ~ 21:50\n• 직접 사인: 정수리 좌열창 및 두개골 골절\n• 특이사항: 원통형 금속 손잡이 자국과 크롬 도금 미세 입자 검출." } },
        { label: "외투 소매 및 손목 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "소매 끝 섬유 흔적",
          text: "고급 짙은 남색 코트 섬유가 소매 단추에 걸려 있음." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "구겨진 메모지: '다음 역 06:00 세관 — 0914 원본 제출'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "0914", lockHint: "출발일 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "라운지 금고 문서 - 밀수 원장",
        text: "[세관 제출 직전 문건]\n• 송외교 명의 외교행낭 반입 내역\n• 유사업 자금 세탁 루트\n• 제출 기한: 다음 역 06:00" }
    }
  },

  roles: {
    "강차장": {
      age: 44, isCulprit: false, phonePin: "3310", phoneHint: "노선 코드 끝 4자리.",
      past: "물류 계열사 차장. 남궁장의 화물 계약을 관리해 왔다.",
      motive: "운임 정산 보류로 회사 손실 책임을 떠안을 위기였다.",
      alibi: "• 21:10 ~ 21:30 : 3호차 라운지\n• 21:31 ~ 21:58 : 4호차 식당칸",
      weakness: "라운지 서류 일부를 가방에 넣은 채 4호차로 이동했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "강차장", tier: 1, iconKey: "item", title: "노선 코드 메모", text: "운송 노선 번호 3310." } },
        "rm_pillow": { clue: { ownerGroup: "강차장", tier: 1, iconKey: "item", title: "피로회복제 빈 병", text: "야간 서류 작업용." } },
        "rm_underbed": { clue: { ownerGroup: "강차장", tier: 2, iconKey: "letter", type: "a4", title: "가방 속 운임 정산서", text: "라운지에서 챙겨온 사본." } },
        "rm_d1": { clue: { ownerGroup: "강차장", tier: 2, iconKey: "receipt", type: "receipt", title: "4호차 식당칸 영수증", text: "21:32 결제 확인 (알리바이 보조)." } },
        "rm_d2": { clue: { ownerGroup: "강차장", tier: 1, iconKey: "item", title: "선하증권 사본", text: "봉인 일자 09/14." } },
        "rm_trash": { clue: { ownerGroup: "강차장", tier: 1, iconKey: "item", title: "찢어진 출장 보고서", text: "손실 책임 해명 초안." } },
        "rm_coat": { clue: { ownerGroup: "강차장", tier: 1, iconKey: "item", title: "컨테이너 봉인표", text: "봉인번호 3310 기재." } },
        "rm_c_btm": { clue: { ownerGroup: "강차장", tier: 1, iconKey: "item", title: "출장비 정산 내역", text: "12/06 92만 원 출금." } },
        "rm_c_top": { clue: { ownerGroup: "강차장", tier: 1, iconKey: "item", title: "열차 시간표", text: "다음 국경역 06:00 도착." } }
      },
      phoneData: {
        calls: [{ name: "남궁장", type: "수신", duration: "02:18", time: "21:02" }],
        kakao: [
          { room: "남궁장", roomType: "dm", msgs: [{ sender: "남궁장", time: "20:55", text: "운임 장부는 9시 10분에 라운지에서 보여줄게." }, { sender: "강차장", time: "20:57", text: "알겠습니다. 송외교 쪽 서류도 같이 있습니까?" }] },
          { room: "3호차 탑승객 단톡", roomType: "group", msgs: [{ sender: "한승무", time: "20:00", text: "야간 차 서비스는 21:50에 마감합니다." }, { sender: "백작가", time: "20:05", text: "감사합니다." }] },
          { room: "철도 물류 알림", roomType: "ad", msgs: [{ sender: "유라시아화물", time: "14:20", text: "[광고] 환적 컨테이너 봉인번호 3310 확인 완료." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:12", linkTitle: "세관 통관 지연 배상 조항", linkUrl: "https://archive.local/cargo/claim-3310" }] }
        ],
        sms: [{ from: "본사", time: "21:33", text: "정산 보고서 내일 08시까지 제출." }],
        notes: [{ title: "노선 메모", body: "• 코드: 3310\n• 라운지 금고: 0914" }],
        searches: [{ query: "화물 압류 해제 절차", time: "21:40" }],
        gallery: [{ title: "선하증권 사진", desc: "봉인 일자 09/14." }],
        bank: [{ label: "출장비 정산", date: "12/06", amt: "-920,000", type: "out" }],
        calendar: [{ date: "12/08 06:00", title: "국경 세관 입회" }]
      }
    },

    "권승객": {
      age: 37, isCulprit: false, phonePin: "6102", phoneHint: "좌석/객실 번호 조합.",
      past: "익명 제보자를 자처하는 프리랜서 조사관.",
      motive: "남궁장이 과거 취재원을 협박한 녹취를 거래하려 했다.",
      alibi: "• 21:15 ~ 21:55 : 5호차 침대칸",
      weakness: "남궁장에게 건넨 봉투의 출처를 밝히지 않는다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "권승객", tier: 1, iconKey: "item", title: "열차 승차권", text: "5호차 좌석/객실 코드 6102." } },
        "rm_pillow": { clue: { ownerGroup: "권승객", tier: 1, iconKey: "item", title: "소형 녹음기", text: "배터리 방전 직전, 특이 녹음 없음." } },
        "rm_underbed": { clue: { ownerGroup: "권승객", tier: 2, iconKey: "item", title: "익명 제보 봉투", text: "0914 파일 사본 요청 메모." } },
        "rm_d1": { clue: { ownerGroup: "권승객", tier: 1, iconKey: "item", title: "취재 수첩", text: "송외교·유사업 자금 루트 약식 메모." } },
        "rm_d2": { clue: { ownerGroup: "권승객", tier: 1, iconKey: "item", title: "여행자 보험 증서", text: "특약 코드 6102." } },
        "rm_trash": { clue: { ownerGroup: "권승객", tier: 1, iconKey: "item", title: "구겨진 영수증", text: "승강장 매점 결제 내역." } },
        "rm_coat": { clue: { ownerGroup: "권승객", tier: 1, iconKey: "item", title: "망원 렌즈 캡", text: "5호차 복도 촬영용." } },
        "rm_c_btm": { clue: { ownerGroup: "권승객", tier: 1, iconKey: "item", title: "외장하드 케이스", text: "비어 있음." } },
        "rm_c_top": { clue: { ownerGroup: "권승객", tier: 1, iconKey: "item", title: "검문소 약도", text: "국경 검문소 CCTV 사각지대 표시." } }
      },
      phoneData: {
        calls: [{ name: "발신자표시제한", type: "발신", duration: "01:05", time: "20:40" }],
        kakao: [
          { room: "유사업", roomType: "dm", msgs: [{ sender: "권승객", time: "20:10", text: "남궁장이 0914 파일 가지고 있던데?" }, { sender: "유사업", time: "20:12", text: "건드리지 마. 송외교가 직접 정리한다고 했어." }] },
          { room: "여행자 보험 안내", roomType: "ad", msgs: [{ sender: "세이프투어", time: "13:00", text: "[광고] 열차 지연·분실 특약 (코드 6102)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:05", linkTitle: "국경 검문소 CCTV 사각지대", linkUrl: "https://archive.local/rail/blindspot" }] }
        ],
        sms: [{ from: "편집국", time: "19:20", text: "원본 확보되면 바로 송고." }],
        notes: [{ title: "대조 번호", body: "• 6102\n• 5호차 체류" }],
        searches: [{ query: "열차 내 녹취 증거능력", time: "21:11" }],
        gallery: [{ title: "승강장 사진", desc: "09:14 출발 시각 전광판." }],
        bank: [{ label: "취재비 인출", date: "12/05", amt: "-500,000", type: "out" }],
        calendar: [{ date: "12/09", title: "귀국 항공편 확인" }]
      }
    },

    "백작가": {
      age: 48, isCulprit: false, phonePin: "2408", phoneHint: "출판 계약일.",
      past: "논픽션 작가. 남궁장의 자서전 대필을 맡았다.",
      motive: "원고료 미지급과 초고 무단 수정으로 마찰을 빚었다.",
      alibi: "• 21:00 ~ 21:24 : 3호차 라운지\n• 21:25 ~ 21:58 : 2호실",
      weakness: "남궁장 방 열쇠를 한때 소지하고 있었다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "백작가", tier: 1, iconKey: "item", title: "출판 계약서", text: "계약일 2408, 선인세 300만 원." } },
        "rm_pillow": { clue: { ownerGroup: "백작가", tier: 1, iconKey: "item", title: "만년필 잉크병", text: "검은색 잉크, 사용 흔적 적음." } },
        "rm_underbed": { clue: { ownerGroup: "백작가", tier: 2, iconKey: "item", title: "남궁장 예비 열쇠", text: "자서전 자료 수령용으로 빌렸던 열쇠." } },
        "rm_d1": { clue: { ownerGroup: "백작가", tier: 1, iconKey: "item", title: "자서전 교정지", text: "7장 밀수 관련 단락 삭제 표시." } },
        "rm_d2": { clue: { ownerGroup: "백작가", tier: 1, iconKey: "item", title: "출판사 통화 메모", text: "21:25~21:30 인세 보류 통화." } },
        "rm_trash": { clue: { ownerGroup: "백작가", tier: 1, iconKey: "item", title: "찢어진 원고지", text: "삭제된 챕터 초안." } },
        "rm_coat": { clue: { ownerGroup: "백작가", tier: 1, iconKey: "item", title: "독서 안경", text: "왼쪽 테 미세 긁힘." } },
        "rm_c_btm": { clue: { ownerGroup: "백작가", tier: 1, iconKey: "item", title: "참고 도서", text: "시베리아 철도 역사서." } },
        "rm_c_top": { clue: { ownerGroup: "백작가", tier: 1, iconKey: "item", title: "계약 해지 안내문", text: "위약금 조항 형광펜." } }
      },
      phoneData: {
        calls: [{ name: "출판사", type: "수신", duration: "05:14", time: "21:25" }],
        kakao: [
          { room: "3호차 탑승객 단톡", roomType: "group", msgs: [{ sender: "한승무", time: "20:00", text: "야간 차 서비스는 21:50 마감." }, { sender: "백작가", time: "20:05", text: "감사합니다." }] },
          { room: "문구/노트 특가", roomType: "ad", msgs: [{ sender: "아르코", time: "11:40", text: "[광고] 만년필 잉크 세트 2408 한정판." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "15:30", linkTitle: "자서전 7장 삭제 초안", linkUrl: "https://archive.local/draft/ch7" }] }
        ],
        sms: [{ from: "출판사", time: "21:30", text: "인세 입금 보류됨." }],
        notes: [{ title: "원고 체크", body: "• 2408\n• 밀수 장부 페이지 미기재" }],
        searches: [{ query: "출판 계약 해지 위약금", time: "20:02" }],
        gallery: [{ title: "교정지 사진", desc: "삭제 표시된 단락." }],
        bank: [{ label: "선인세", date: "11/20", amt: "+3,000,000", type: "in" }],
        calendar: [{ date: "12/12", title: "교정 마감" }]
      }
    },

    "송외교": {
      age: 46, isCulprit: true, phonePin: "0914", phoneHint: "출발일 (MMDD).",
      past: "대사관 참사관 출신 외교관. 외교행낭 특권을 이용해 왔다.",
      motive: "남궁장이 금고에 보관한 밀수 원장이 내일 세관에 제출되면 외교관 면책과 경력이 끝난다.",
      alibi: "• 21:35 ~ 21:41 : 3호차 라운지\n• 21:42 ~ 21:55 : (주장) 1호실 휴식",
      weakness: "21:41 퇴실 직후 비상등 점멸 직전 라운지에 다시 들어가 크롬 아령으로 가격했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "송외교", tier: 2, iconKey: "item", title: "외교관 여권 사본", text: "출발일 09/14 스탬프." } },
        "rm_pillow": { clue: { ownerGroup: "송외교", tier: 1, iconKey: "item", title: "면세점 영수증", text: "DIPLO-0914 패스 픽업 기록." } },
        "rm_underbed": { clue: { ownerGroup: "송외교", tier: 3, iconKey: "item", title: "젖은 극세사 천", text: "크롬 도금 미세 가루와 옅은 혈흔이 묻어 있음." } },
        "rm_d1": { clue: { ownerGroup: "송외교", tier: 3, iconKey: "item", title: "교체용 행낭 태그", text: "DIPLO-0914 여분 태그 (라운지 태그와 동일 재질)." } },
        "rm_d2": { clue: { ownerGroup: "송외교", tier: 2, iconKey: "receipt", type: "receipt", title: "해외 컨설팅 입금표", text: "12/01 2,800만 원 입금." } },
        "rm_trash": { clue: { ownerGroup: "송외교", tier: 2, iconKey: "item", title: "찢어진 세관 메모", text: "'06:00 전 회수 완료'." } },
        "rm_coat": { clue: { ownerGroup: "송외교", tier: 2, iconKey: "item", title: "짙은 남색 코트 소매", text: "단추 하나가 떨어져 나간 흔적." } },
        "rm_c_btm": { clue: { ownerGroup: "송외교", tier: 1, iconKey: "item", title: "외교행낭 규정집", text: "검색 금지 조항 밑줄." } },
        "rm_c_top": { clue: { ownerGroup: "송외교", tier: 1, iconKey: "item", title: "금고 번호 쪽지", text: "0914." } }
      },
      phoneData: {
        calls: [{ name: "세관 연락관", type: "발신", duration: "00:29", time: "20:19" }, { name: "유사업", type: "수신", duration: "03:02", time: "21:08" }],
        kakao: [
          { room: "유사업", roomType: "dm", msgs: [{ sender: "유사업", time: "21:04", text: "남궁장이 0914 장부 넘긴다고 했어." }, { sender: "송외교", time: "21:06", text: "라운지에서 직접 회수한다." }] },
          { room: "남궁장", roomType: "dm", msgs: [{ sender: "남궁장", time: "21:32", text: "금고 번호는 네가 잘 알지. 06시에 세관에 넘긴다." }, { sender: "송외교", time: "21:34", text: "지금 올라간다." }] },
          { room: "면세점 VIP 알림", roomType: "ad", msgs: [{ sender: "듀티프리", time: "14:05", text: "[광고] 외교관 패스 픽업 완료 (0914)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "19:45", linkTitle: "외교행낭 검색 금지 조항", linkUrl: "https://archive.local/diplo/bag-rule" }] }
        ],
        sms: [{ from: "유사업", time: "21:54", text: "끝났어?" }],
        notes: [{ title: "회수 목록", body: "• 금고: 0914\n• 행낭 태그 교체 완료" }],
        searches: [{ query: "크롬 도금 혈흔 제거", time: "21:20" }],
        gallery: [{ title: "봉인 라벨", desc: "DIPLO-0914." }],
        bank: [{ label: "해외 컨설팅", date: "12/01", amt: "+28,000,000", type: "in" }],
        calendar: [{ date: "12/08 06:00", title: "세관 통과 예정" }]
      }
    },

    "유사업": {
      age: 39, isCulprit: false, phonePin: "5519", phoneHint: "법인 계좌 끝 4자리.",
      past: "국경 무역 브로커.",
      motive: "밀수 원장이 공개되면 자금 세탁 계좌가 동결된다.",
      alibi: "• 21:00 ~ 21:55 : 6호차 객실",
      weakness: "송외교와 범행 전후로 통화·메시지를 주고받았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "유사업", tier: 1, iconKey: "item", title: "법인 계좌 카드", text: "계좌 끝자리 5519." } },
        "rm_pillow": { clue: { ownerGroup: "유사업", tier: 1, iconKey: "item", title: "환전 영수증", text: "루블·달러 환전 내역." } },
        "rm_underbed": { clue: { ownerGroup: "유사업", tier: 2, iconKey: "item", title: "이중 장부 사본", text: "무역 대금 1,950만 원 입금 기록." } },
        "rm_d1": { clue: { ownerGroup: "유사업", tier: 1, iconKey: "item", title: "송외교 통화 메모", text: "21:08 통화 — 라운지에서 직접 회수 언급." } },
        "rm_d2": { clue: { ownerGroup: "유사업", tier: 1, iconKey: "item", title: "브로커 명함", text: "국경 환적 담당자." } },
        "rm_trash": { clue: { ownerGroup: "유사업", tier: 1, iconKey: "item", title: "찢어진 송금표", text: "5519 계좌 관련 메모." } },
        "rm_coat": { clue: { ownerGroup: "유사업", tier: 1, iconKey: "item", title: "면세 담배갑", text: "내부에 접선 시각 메모." } },
        "rm_c_btm": { clue: { ownerGroup: "유사업", tier: 1, iconKey: "item", title: "외국환거래법 발췌", text: "처벌 기준 밑줄." } },
        "rm_c_top": { clue: { ownerGroup: "유사업", tier: 1, iconKey: "item", title: "휴대용 계산기", text: "세탁 수수료 계산 흔적." } }
      },
      phoneData: {
        calls: [{ name: "송외교", type: "발신", duration: "03:02", time: "21:08" }],
        kakao: [
          { room: "송외교", roomType: "dm", msgs: [{ sender: "유사업", time: "21:04", text: "남궁장이 0914 장부 넘긴다고 했어." }, { sender: "송외교", time: "21:06", text: "라운지에서 직접 회수한다." }] },
          { room: "환전 프로모션", roomType: "ad", msgs: [{ sender: "글로벌FX", time: "12:15", text: "[광고] 루블/달러 우대 환전 (계좌 5519)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:02", linkTitle: "역외 계좌 동결 회피 체크", linkUrl: "https://archive.local/fx/5519" }] }
        ],
        sms: [{ from: "송외교", time: "21:54", text: "끝났어?" }],
        notes: [{ title: "계좌 메모", body: "• 5519\n• 장부 회수 여부 확인" }],
        searches: [{ query: "외국환거래법 위반 처벌", time: "20:44" }],
        gallery: [{ title: "송금 확인서", desc: "5519 입금 내역." }],
        bank: [{ label: "무역 대금", date: "12/03", amt: "+19,500,000", type: "in" }],
        calendar: [{ date: "12/08", title: "브로커 접선" }]
      }
    },

    "한승무": {
      age: 29, isCulprit: false, phonePin: "0301", phoneHint: "호차/근무조 코드.",
      past: "특등석 전담 승무원. 22:01 시신을 최초 확인했다.",
      motive: "남궁장의 폭언과 승무 일지 조작 강요에 시달렸다.",
      alibi: "• 21:00 ~ 21:51 : 4호차 준비실\n• 21:52 ~ 22:01 : 3호차 라운지 확인",
      weakness: "21:44 비상등 점멸 기록을 보고하지 않고 7분 늦게 이동했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "한승무", tier: 1, iconKey: "item", title: "근무조 배치표", text: "3호차 1조 코드 0301." } },
        "rm_pillow": { clue: { ownerGroup: "한승무", tier: 1, iconKey: "item", title: "방한 조끼", text: "주머니에 마스터키 규정집." } },
        "rm_underbed": { clue: { ownerGroup: "한승무", tier: 2, iconKey: "item", title: "차량 점검표", text: "21:44 비상등 점멸 기록 수기 기재." } },
        "rm_d1": { clue: { ownerGroup: "한승무", tier: 1, iconKey: "item", title: "마스터키 대장", text: "22:01 개방 서명." } },
        "rm_d2": { clue: { ownerGroup: "한승무", tier: 1, iconKey: "item", title: "차 서비스 체크표", text: "21:50 마감." } },
        "rm_trash": { clue: { ownerGroup: "한승무", tier: 1, iconKey: "item", title: "사용한 티백 봉지", text: "특이사항 없음." } },
        "rm_coat": { clue: { ownerGroup: "한승무", tier: 1, iconKey: "item", title: "승무원 명찰", text: "3호차 전담." } },
        "rm_c_btm": { clue: { ownerGroup: "한승무", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 340만 원." } },
        "rm_c_top": { clue: { ownerGroup: "한승무", tier: 1, iconKey: "item", title: "교대 근무 안내", text: "12/08 06:00 종료." } }
      },
      phoneData: {
        calls: [{ name: "기관사", type: "수신", duration: "00:41", time: "22:02" }],
        kakao: [
          { room: "3호차 탑승객 단톡", roomType: "group", msgs: [{ sender: "한승무", time: "20:00", text: "야간 차 서비스는 21:50 마감." }] },
          { room: "철도복지몰", roomType: "ad", msgs: [{ sender: "코레일샵", time: "10:30", text: "[광고] 승무원 방한 조끼 (0301)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:00", linkTitle: "3호차 마스터키 사용 규정", linkUrl: "https://archive.local/rail/masterkey" }] }
        ],
        sms: [{ from: "관제", time: "22:03", text: "3호차 현장 보존 유지." }],
        notes: [{ title: "근무 체크", body: "• 0301\n• 21:52 잠금 확인" }],
        searches: [{ query: "열차 도어 센서 오작동", time: "21:56" }],
        gallery: [{ title: "차량 점검표", desc: "3호차 잠금 장치 정상." }],
        bank: [{ label: "급여", date: "12/01", amt: "+3,400,000", type: "in" }],
        calendar: [{ date: "12/08 06:00", title: "교대 근무 종료" }]
      }
    }
  }
};