// =========================================================================
// 테마 02: 시베리아 횡단 특급열차 밀실 살인 (t2.js)
// - 진범(고정): 송외교 / 흉기(고정): 삼베 밧줄
// - 용의자 6인 전원 상세 서사/동선 + 8개 앱 풀 스펙 스마트폰 + 단서 풀 구성
// - 무힌트 -> 1회 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t2"] = {
  id: 2,
  code: "t2",
  culpritAlias: "송외교",
  trueWeapon: "삼베 밧줄",
  causeDesc: "경부 압박에 의한 기계적 질식사 (밧줄 매듭 흔적 일치)",
  culpritMotive: "남궁장이 보유한 비밀 외교 비자금 장부와 대북·제재 위반 녹취 원본이 내일 국경 세관 조사관에게 넘어가기 직전이었다.",
  safeCode: "1129",
  safeHint: "열차가 마지막 역을 지난 시각과 날짜.",
  guardLog: `[시베리아 횡단 특급열차 승무원 당직 일지]
작성일: 2026.12.07 (월) / 구간: 이르쿠츠크 -> 옴스크

21:00  1호차~6호차 객실 도어 잠금 점검 완료.
21:08  특등석 라운지 칸 조명 정상 점등 (남궁장 독서 중).
21:19  3호차 통로 복도 비상등 일시 점멸 (송외교 이동 목격).
21:25  한승무, 라운지 칸에 보드카·다과 세팅 후 퇴실.
21:33  라운지 칸 내부에서 남궁장과 강차장 언쟁 청취.
21:41  2호차~3호차 연결부에서 발소리 감지 (권승객 주장: 화장실).
21:43  특등석 라운지 칸 마스터키 태그 기록 [개방] (송외교 명의).
21:50  특등석 라운지 칸 마스터키 태그 기록 [폐쇄].
21:52  유사업, 식당칸에서 송외교와 마주침 (송외교 커프스 단추 분실).
22:10  백작가, 라운지 칸 문이 열린 것을 보고 비명 -> 차장 호출.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '승무원 당직 일지', photoUrl: './clues/펼쳐진노트.png', text: `[시베리아 횡단 특급열차 승무원 당직 일지]
작성일: 2026.12.07 (월) / 구간: 이르쿠츠크 -> 옴스크

21:00  1호차~6호차 객실 도어 잠금 점검 완료.
21:08  특등석 라운지 칸 조명 정상 점등 (남궁장 독서 중).
21:19  3호차 통로 복도 비상등 일시 점멸 (송외교 이동 목격).
21:25  한승무, 라운지 칸에 보드카·다과 세팅 후 퇴실.
21:33  라운지 칸 내부에서 남궁장과 강차장 언쟁 청취.
21:41  2호차~3호차 연결부에서 발소리 감지 (권승객 주장: 화장실).
21:43  특등석 라운지 칸 마스터키 태그 기록 [개방] (송외교 명의).
21:50  특등석 라운지 칸 마스터키 태그 기록 [폐쇄].
21:52  유사업, 식당칸에서 송외교와 마주침 (송외교 커프스 단추 분실).
22:10  백작가, 라운지 칸 문이 열린 것을 보고 비명 -> 차장 호출.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '남궁장의 폰',
        owner: '남궁장', pinCode: "2145", pinHint: "객실 벽시계가 멈춘 시각.",
        phoneData: {
          calls: [
            { name: "송외교", type: "수신", time: "21:04:19", duration: "2분 08초" },
            { name: "강차장", type: "발신", time: "21:29:40", duration: "0분 51초" },
            { name: "국경세관 감사관", type: "발신", time: "20:12:00", duration: "4분 15초" }
          ],
          kakao: [
            { room: "송외교", msgs: [{ sender: "남궁장", time: "20:35", text: "내일 국경 검문소에서 비자금 장부와 녹취 파일 넘긴다." }] },
            { room: "강차장", msgs: [{ sender: "남궁장", time: "21:10", text: "노선 물류 계약 파기 통보서는 금고에 넣어뒀어." }] }
          ],
          sms: [
            { from: "[열차보안]", time: "21:43:12", text: "특등석 라운지 마스터키 태그 [개방] #04" },
            { from: "[열차보안]", time: "21:50:04", text: "특등석 라운지 마스터키 태그 [폐쇄] #04" }
          ],
          notes: [{ title: "금고", body: "마지막 통과 시각+날짜.\n송외교 녹취 사본 보관 중." }],
          searches: [{ query: "외교관 면책특권 국경 수색", time: "19:15" }],
          gallery: [{ title: "VOICE_LOG.jpg", desc: "송외교와의 통화 녹취 파일 메타데이터 캡처." }],
          bank: [{ date: "12.07 13:20", label: "제네바 신탁 계좌", amt: "-450,000,000원", type: "out" }],
          calendar: [{ date: "12.08 08:30", title: "국경 세관 비자금 장부 제출" }, { date: "12.08 12:00", title: "강차장 물류 계약 해지 통보" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 소파 주변 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "목 졸림 흔적 및 매듭 패턴 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '시신 검시 메모', text: `경부에 3회전 교차 압박흔.\n거친 삼베 섬유가 피부 표피에 얕게 박혀 있음.\n저항흔이 약해 진정제 또는 음주 직후 배후 기습 추정.` } },
        { label: "손목 시계 확인", emptyMsg: "21:45에서 멈춤. 충격으로 유리 금이 감." },
        { label: "코트 안주머니 확인", emptyMsg: "만년필과 열차 승차권만 있음." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "1129", lockHint: "열차가 마지막 역을 지난 시각과 날짜.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 속 기밀 서류 (비자금 장부/녹취록)', photoUrl: './clues/보석함 속 종이.png', text: `[외교 비자금 장부 요약]\n송외교 관리 계좌: 9.2억 루블 상당\n제출 대상: 국경 세관 특별 감사관\n\n[별첨: 강차장 물류 계약 해지 공문]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '객실 도청 장치', photoUrl: './clues/녹음기.png', text: `[21:43:18] 잠금 해제음.\n[21:44:12] "이 장부는 넘길 수 없어."\n[21:46:30] 밧줄 마찰음 및 발버둥.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '은색 커프스 단추', photoUrl: './clues/금간 시계.png', text: `외교부 휘장 각인 단추. 21:52 식당칸에서 송외교가 잃어버린 것과 일치.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '구겨진 물류 계약서', photoUrl: './clues/검은 단추.png', text: `강차장이 21:33 언쟁 중 던진 것으로 보이는 서류.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '보드카 잔 메모', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `잔 바닥에 수면제 잔류물 미량 검출.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '차내 면세점 영수증', photoUrl: './clues/알약 봉투.png', text: `21:11 / 4호차 / 마스터키 분실 신고 접수 이력.` } }
  },

  roles: {
    "강차장": {
      age: 44, isCulprit: false, phonePin: "4408", phoneHint: "나이 앞자리와 계약 해지 날짜.",
      past: "대륙 철도 물류 총괄 차장. 남궁장의 노선 독점 계약 해지 통보로 회사 전체가 위기에 처했다.",
      motive: "계약 해지를 철회시키려 했으나, 살해까지 결심할 정도는 아니었다.",
      alibi: "• 21:05 ~ 21:25 : 식당칸 — 서류 검토\n• 21:28 ~ 21:38 : 특등석 라운지 — 남궁장과 계약 건으로 고성\n• 21:40 ~ 21:55 : 1호차 침대칸 — 혼자 진정제 복용 후 휴식",
      weakness: "21:33 언쟁 중 남궁장에게 위협 발언을 한 목격자가 있음.",
      phoneData: {
        calls: [
          { name: "남궁장", type: "수신", time: "21:29:40", duration: "0분 51초" },
          { name: "물류 본사", type: "발신", time: "21:42:10", duration: "3분 12초" }
        ],
        kakao: [
          { room: "물류 본사", msgs: [
            { sender: "강차장", time: "21:41", text: "라운지에서 나왔다. 계약 건은 내일 다시 담판 짓는다." }
          ]}
        ],
        sms: [{ from: "[철도청]", time: "18:00:00", text: "노선 계약 갱신 보류 통보." }],
        notes: [{ title: "메모", body: "21:38 퇴실 시 남궁장 생존 확인." }],
        searches: [{ query: "철도 물류 계약 분쟁 중재", time: "20:05" }],
        gallery: [{ title: "CONTRACT.jpg", desc: "해지 통보서 사진." }],
        bank: [{ date: "12.07 12:00", label: "출장비 정산", amt: "+2,400,000원", type: "in" }],
        calendar: [{ date: "12.08 12:00", title: "노선 계약 최종 담판" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "강차장", tier: 2, iconKey: 'letter', type: 'a4', title: '강차장: 계약 해지 통보서', text: `남궁장 서명이 들어간 물류 독점 해지 공문.` } },
        'rm_window': { clue: { ownerGroup: "강차장", tier: 1, iconKey: 'item', type: 'item', title: '강차장: 차창 성에 메모', text: `21:45 이후 창가 커튼을 닫아둔 흔적.` } },
        'rm_pillow': { clue: { ownerGroup: "강차장", tier: 1, iconKey: 'item', type: 'item', title: '강차장: 위장약 블리스터', text: `스트레스성 위염약.` } },
        'rm_underbed': { clue: { ownerGroup: "강차장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '강차장: 식당칸 영수증', text: `21:05 ~ 21:24 커피·샌드위치 결제.` } },
        'rm_rug': { clue: { ownerGroup: "강차장", tier: 1, iconKey: 'letter', type: 'a4', title: '강차장: 노선 원가표', text: `대체 노선 견적서.` } },
        'rm_d1': { clue: { ownerGroup: "강차장", tier: 2, iconKey: 'letter', type: 'a4', title: '강차장: 항의 메모 초안', text: `"장부 건드리지 말고 계약만 살려라."` } },
        'rm_coat': { clue: { ownerGroup: "강차장", tier: 1, iconKey: 'item', type: 'item', title: '강차장: 방한 코트', text: `혈흔·섬유 부착 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "강차장", tier: 1, iconKey: 'item', type: 'item', title: '강차장: 여행용 가방', text: `서류와 갈아입을 셔츠만 있음.` } },
        'rm_c_top': { clue: { ownerGroup: "강차장", tier: 1, iconKey: 'receipt', type: 'receipt', title: '강차장: 승차권 영수증', text: `1호차 침대석.` } }
      }
    },

    "권승객": {
      age: 37, isCulprit: false, phonePin: "0917", phoneHint: "밀수품 거래 예정일.",
      past: "고미술품·귀금속 브로커. 국경 검문을 피해 열차에 탑승했다.",
      motive: "남궁장이 자신의 밀수 루트를 세관에 흘렸다는 소문을 듣고 초조해했다.",
      alibi: "• 21:05 ~ 21:38 : 3호차 객실 — 보석 감정\n• 21:40 ~ 21:46 : 연결부 화장실 — 복도 발소리 청취\n• 21:48 ~ 22:05 : 객실 복귀",
      weakness: "21:41 연결부에서 본 인물의 실루엣을 숨기고 있다.",
      phoneData: {
        calls: [{ name: "미상(위성)", type: "수신", time: "21:39:00", duration: "0분 38초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "권승객", time: "21:45", text: "연결부 쪽에 외교관 마크 달린 코트 스쳐 지나감." }] }],
        sms: [{ from: "[세관정보]", time: "17:20:00", text: "국경 검문 강화 예고." }],
        notes: [{ title: "메모", body: "1129는 마지막 역 통과 기록." }],
        searches: [{ query: "시베리아 열차 국경 X선 검사", time: "20:40" }],
        gallery: [{ title: "GEM_01.jpg", desc: "보석 감정서 사진." }],
        bank: [{ date: "12.07 09:00", label: "현금 인출", amt: "-15,000,000원", type: "out" }],
        calendar: [{ date: "12.08 07:00", title: "국경 하차 준비" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "권승객", tier: 1, iconKey: 'letter', type: 'a4', title: '권승객: 감정서 사본', text: `루비·사파이어 감정 기록.` } },
        'rm_window': { clue: { ownerGroup: "권승객", tier: 2, iconKey: 'item', type: 'item', title: '권승객: 연결부 목격 메모', text: `21:43 라운지 방향으로 가는 인물 목격.` } },
        'rm_pillow': { clue: { ownerGroup: "권승객", tier: 1, iconKey: 'item', type: 'item', title: '권승객: 돋보기 루페', text: `보석 세공용.` } },
        'rm_underbed': { clue: { ownerGroup: "권승객", tier: 2, iconKey: 'item', type: 'item', title: '권승객: 이중 바닥 파우치', text: `미신고 시계 2점.` } },
        'rm_rug': { clue: { ownerGroup: "권승객", tier: 1, iconKey: 'receipt', type: 'receipt', title: '권승객: 환전 영수증', text: `루블 환전 내역.` } },
        'rm_d1': { clue: { ownerGroup: "권승객", tier: 1, iconKey: 'letter', type: 'a4', title: '권승객: 열차 노선표', text: `이르쿠츠크~옴스크 구간 메모.` } },
        'rm_coat': { clue: { ownerGroup: "권승객", tier: 1, iconKey: 'item', type: 'item', title: '권승객: 모직 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "권승객", tier: 1, iconKey: 'item', type: 'item', title: '권승객: 빈 케이스', text: `보석함.` } },
        'rm_c_top': { clue: { ownerGroup: "권승객", tier: 1, iconKey: 'letter', type: 'a4', title: '권승객: 여권 사본', text: `위조 여부 미확인.` } }
      }
    },

    "백작가": {
      age: 33, isCulprit: false, phonePin: "3312", phoneHint: "나이·월 조합.",
      past: "탐사 르포 작가. 남궁장의 비자금 취재 차 동승했다.",
      motive: "특종 기사를 막으려는 압박을 받았으나, 22:10 최초 발견자로서 신고했다.",
      alibi: "• 21:00 ~ 21:55 : 2호차 — 취재 노트 정리\n• 22:08 ~ 22:12 : 특등석 라운지 — 시신 발견",
      weakness: "취재용 녹음기 일부를 숨기고 있다.",
      phoneData: {
        calls: [{ name: "편집국장", type: "발신", time: "21:15:00", duration: "2분 01초" }],
        kakao: [{ room: "편집국장", msgs: [{ sender: "백작가", time: "21:18", text: "남궁장이 장부 공개 직전이야." }] }],
        sms: [{ from: "[출판사]", time: "15:00:00", text: "원고 마감 12월 15일." }],
        notes: [{ title: "취재", body: "송외교가 21:19 복도에서 초조해함." }],
        searches: [{ query: "공익제보자 보호법", time: "20:20" }],
        gallery: [{ title: "TRAIN_02.jpg", desc: "복도 사진." }],
        bank: [{ date: "12.07 11:00", label: "취재비", amt: "+1,800,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "국경 인터뷰" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "백작가", tier: 2, iconKey: 'letter', type: 'a4', title: '백작가: 취재 노트', text: `남궁장·송외교 관련 메모.` } },
        'rm_window': { clue: { ownerGroup: "백작가", tier: 1, iconKey: 'item', type: 'item', title: '백작가: 카메라 렌즈', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "백작가", tier: 1, iconKey: 'item', type: 'item', title: '백작가: 만년필', text: `잉크 잔량 충분.` } },
        'rm_underbed': { clue: { ownerGroup: "백작가", tier: 1, iconKey: 'receipt', type: 'receipt', title: '백작가: 필름 구매 영수증', text: `35mm 흑백 필름.` } },
        'rm_rug': { clue: { ownerGroup: "백작가", tier: 1, iconKey: 'letter', type: 'a4', title: '백작가: 출판 계약서', text: `르포집 계약.` } },
        'rm_d1': { clue: { ownerGroup: "백작가", tier: 1, iconKey: 'item', type: 'item', title: '백작가: 보조 배터리', text: `충전 중.` } },
        'rm_coat': { clue: { ownerGroup: "백작가", tier: 1, iconKey: 'item', type: 'item', title: '백작가: 야상 자켓', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "백작가", tier: 1, iconKey: 'item', type: 'item', title: '백작가: 빈 서류봉투', text: `미사용.` } },
        'rm_c_top': { clue: { ownerGroup: "백작가", tier: 1, iconKey: 'letter', type: 'a4', title: '백작가: 명함', text: `주간지 기자.` } }
      }
    },

    "송외교": {
      age: 48, isCulprit: true, phonePin: "0920", phoneHint: "비자금 계좌 끝 4자리.",
      past: "국경 관할 외교관. 비밀 계좌와 제재 회피 자금을 남궁장과 함께 굴려왔다.",
      motive: "남궁장이 세관 감사관에게 장부와 녹취를 넘기려 하자 범행을 결심했다.",
      alibi: "• 21:00 ~ 21:18 : 4호차 — 서류 정리\n• 21:19 ~ 21:42 : 3호차 복도 — 전화 통화했다고 주장\n• 21:43 ~ 21:50 : (실제) 마스터키로 라운지 진입 후 삼베 밧줄로 교살\n• 21:52 ~ 22:05 : 식당칸 — 유사업과 조우",
      weakness: "[진범] 21:43~21:50 마스터키 태그 기록과 커프스 단추 분실, 밧줄 섬유 흔적.",
      phoneData: {
        calls: [
          { name: "남궁장", type: "발신", time: "21:04:19", duration: "2분 08초" },
          { name: "대사관 당직실", type: "발신", time: "21:51:20", duration: "0분 19초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "송외교", time: "21:42", text: "마스터키 #04 사용. 밧줄 흔적 정리." },
            { sender: "송외교", time: "21:53", text: "커프스 단추 하나 빠짐. 회수 불가 시 부인." }
          ]}
        ],
        sms: [{ from: "[열차보안]", time: "21:43:12", text: "라운지 마스터키 태그 [개방] #04" }],
        notes: [{ title: "기밀", body: "세관 제출 전 장부 회수 필수.\n금고 암호 1129." }],
        searches: [{ query: "삼베 로프 매듭 자국", time: "19:50" }, { query: "외교관 가방 압수 제한", time: "20:30" }],
        gallery: [{ title: "KEY_04.jpg", desc: "마스터키 #04 사진." }],
        bank: [{ date: "12.07 14:00", label: "해외 신탁 이체", amt: "+920,000,000원", type: "in" }],
        calendar: [{ date: "12.08 08:30", title: "국경 검문 통과" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "송외교", tier: 2, iconKey: 'letter', type: 'a4', title: '송외교: 외교 신분증 사본', text: `특권 면제 기재.` } },
        'rm_window': { clue: { ownerGroup: "송외교", tier: 3, iconKey: 'item', type: 'item', title: '송외교: 삼베 섬유 잔여물', text: `소매 안감에 끼어 있는 거친 삼베 실밥.` } },
        'rm_pillow': { clue: { ownerGroup: "송외교", tier: 2, iconKey: 'receipt', type: 'receipt', title: '송외교: 마스터키 분실 허위 신고서', text: `실제 반납 전 작성된 미제출 용지.` } },
        'rm_underbed': { clue: { ownerGroup: "송외교", tier: 3, iconKey: 'letter', type: 'a4', title: '송외교: 비자금 계좌 메모', text: `계좌 끝자리 0920.` } },
        'rm_rug': { clue: { ownerGroup: "송외교", tier: 2, iconKey: 'item', type: 'item', title: '송외교: 빈 커프스 케이스', text: `짝이 맞지 않는 은색 단추 1개만 남음.` } },
        'rm_d1': { clue: { ownerGroup: "송외교", tier: 2, iconKey: 'letter', type: 'a4', title: '송외교: 세관 로비 장부', text: `감사관 매수 계획 메모.` } },
        'rm_coat': { clue: { ownerGroup: "송외교", tier: 2, iconKey: 'item', type: 'item', title: '송외교: 외교관 코트', text: `21:52 식당칸 착용 코트.` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "송외교 캐리어 이중 바닥 감식", actionDesc: "하단 지퍼가 억지로 잠겨 있습니다.",
          choices: [
            { label: "이중 바닥 개봉", clue: { ownerGroup: "송외교", tier: 3, iconKey: 'weapon', type: 'weapon', title: '송외교: 삼베 밧줄', photoUrl: './weapons/밧줄.png', text: `끝부분에 미세 상피세포와 매듭 흔적 잔류.\n시신 경부 압박흔과 일치.` } },
            { label: "외부 포켓만 확인", emptyMsg: "여권 케이스만 있음." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "송외교", tier: 1, iconKey: 'receipt', type: 'receipt', title: '송외교: 식당칸 결제 내역', text: `21:52 음료 결제.` } }
      }
    },

    "유사업": {
      age: 46, isCulprit: false, phonePin: "7701", phoneHint: "법인 설립 연도 끝 4자리.",
      past: "자원 개발 사업가. 남궁장과 합작 분쟁 중이다.",
      motive: "합작 파기로 손실을 입었으나, 21:52 식당칸에서 송외교를 목격했다.",
      alibi: "• 21:00 ~ 21:50 : 5호차 — 통화\n• 21:52 ~ 22:05 : 식당칸 — 송외교 목격",
      weakness: "합작 분쟁 문서를 숨김.",
      phoneData: {
        calls: [{ name: "법무팀", type: "발신", time: "21:20:00", duration: "4분 10초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "유사업", time: "21:54", text: "송외교 커프스 단추 하나가 없었음." }] }],
        sms: [{ from: "[은행]", time: "16:00:00", text: "신용장 개설 완료." }],
        notes: [{ title: "메모", body: "21:52 송외교 목격." }],
        searches: [{ query: "합작 계약 손해배상", time: "19:00" }],
        gallery: [{ title: "MINE_MAP.jpg", desc: "광산 지분 지도." }],
        bank: [{ date: "12.07 10:00", label: "법인 이체", amt: "-50,000,000원", type: "out" }],
        calendar: [{ date: "12.08 14:00", title: "중재 위원회" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "유사업", tier: 2, iconKey: 'letter', type: 'a4', title: '유사업: 합작 계약서', text: `남궁장과의 분쟁 조항.` } },
        'rm_window': { clue: { ownerGroup: "유사업", tier: 1, iconKey: 'item', type: 'item', title: '유사업: 목격 메모', text: `21:52 식당칸 송외교 단추 분실 기록.` } },
        'rm_pillow': { clue: { ownerGroup: "유사업", tier: 1, iconKey: 'item', type: 'item', title: '유사업: 시가 케이스', text: `미개봉.` } },
        'rm_underbed': { clue: { ownerGroup: "유사업", tier: 1, iconKey: 'receipt', type: 'receipt', title: '유사업: 호텔 영수증', text: `이르쿠츠크 숙박.` } },
        'rm_rug': { clue: { ownerGroup: "유사업", tier: 1, iconKey: 'letter', type: 'a4', title: '유사업: 감사 보고서', text: `분쟁 자료.` } },
        'rm_d1': { clue: { ownerGroup: "유사업", tier: 1, iconKey: 'item', type: 'item', title: '유사업: 위성폰 충전기', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "유사업", tier: 1, iconKey: 'item', type: 'item', title: '유사업: 캐시미어 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "유사업", tier: 1, iconKey: 'item', type: 'item', title: '유사업: 서류가방', text: `계약서 사본.` } },
        'rm_c_top': { clue: { ownerGroup: "유사업", tier: 1, iconKey: 'receipt', type: 'receipt', title: '유사업: 항공권', text: `예비 일정.` } }
      }
    },

    "한승무": {
      age: 29, isCulprit: false, phonePin: "2904", phoneHint: "나이·입사월.",
      past: "특등석 담당 승무원. 21:25 보드카 세팅 후 퇴실했다.",
      motive: "팁 분쟁이 있었으나 살해 동기는 없음.",
      alibi: "• 21:00 ~ 21:25 : 라운지 세팅\n• 21:26 ~ 22:05 : 6호차 승무원실",
      weakness: "마스터키 관리 소홀을 감추려 함.",
      phoneData: {
        calls: [{ name: "차장실", type: "수신", time: "22:11:00", duration: "0분 30초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "한승무", time: "21:26", text: "21:25 세팅 완료. 남궁장 생존." }] }],
        sms: [{ from: "[근무표]", time: "08:00:00", text: "야간 당직 배정." }],
        notes: [{ title: "메모", body: "마스터키 #04는 송외교가 소지." }],
        searches: [{ query: "열차 마스터키 로그 조회", time: "21:55" }],
        gallery: [{ title: "TRAY_02.jpg", desc: "21:25 세팅 사진." }],
        bank: [{ date: "12.07 01:00", label: "급여", amt: "+2,900,000원", type: "in" }],
        calendar: [{ date: "12.08 06:00", title: "교대 근무" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "한승무", tier: 1, iconKey: 'letter', type: 'a4', title: '한승무: 승무원 근무표', text: `21:25 라운지 퇴실 기록.` } },
        'rm_window': { clue: { ownerGroup: "한승무", tier: 2, iconKey: 'receipt', type: 'receipt', title: '한승무: 마스터키 로그 사본', text: `21:43 개방 / 21:50 폐쇄 (#04).` } },
        'rm_pillow': { clue: { ownerGroup: "한승무", tier: 1, iconKey: 'item', type: 'item', title: '한승무: 제복 모자', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "한승무", tier: 1, iconKey: 'item', type: 'item', title: '한승무: 여분 냅킨', text: `미사용.` } },
        'rm_rug': { clue: { ownerGroup: "한승무", tier: 1, iconKey: 'letter', type: 'a4', title: '한승무: 메뉴판', text: `보드카·다과 목록.` } },
        'rm_d1': { clue: { ownerGroup: "한승무", tier: 1, iconKey: 'item', type: 'item', title: '한승무: 손전등', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "한승무", tier: 1, iconKey: 'item', type: 'item', title: '한승무: 승무원 외투', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "한승무", tier: 1, iconKey: 'item', type: 'item', title: '한승무: 음료 트레이', text: `세척 완료.` } },
        'rm_c_top': { clue: { ownerGroup: "한승무", tier: 1, iconKey: 'receipt', type: 'receipt', title: '한승무: 비품 청구서', text: `로프·케이블 목록.` } }
      }
    }
  }
};