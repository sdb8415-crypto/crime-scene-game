// =========================================================================
// 테마 07: 5성급 호텔 펜트하우스 파티 추락사 (t7.js)
// - 무힌트 -> 1회 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t7"] = {
  id: 7,
  code: "t7",
  culpritAlias: "장보디",
  trueWeapon: "크롬 아령",
  causeDesc: "후두부 복합 타격 후 테라스 난간 추락사",
  culpritMotive: "서회장의 비자금 세탁 및 마약 반입 장부가 검찰에 넘어가기 직전, 증거를 없애고 사고사로 위장하려 했다.",
  safeCode: "2709",
  safeHint: "펜트하우스 층수와 파티 초대 인원.",
  guardLog: `[스카이 호텔 야간 보안 일지]
작성일: 2026.12.07 / 당직: 이보안

21:00  27층 펜트하우스 전용 엘리베이터 카드 통제 개시.
21:08  스카이 테라스 조명 점등 확인 (서회장 서류 검토 중).
21:19  서비스 계단 비상구 도어 센서 감지 (3분 후 복귀).
21:25  민디자, 테라스에 샴페인·잔 세팅 후 퇴실.
21:33  테라스 입구에서 서회장과 하감독 언쟁 청취.
21:41  27층 복도 발소리 감지 (안모델 주장: 통화).
21:43  펜트하우스 마스터키 태그 [개방] (#07).
21:50  펜트하우스 마스터키 태그 [폐쇄].
21:52  신지배, 로비에서 장보디와 조우 (장보디 손등 상처).
22:10  구매니, 테라스 난간 파손 확인 후 신고.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '야간 보안 일지', photoUrl: './clues/펼쳐진노트.png', text: `[스카이 호텔 야간 보안 일지]
작성일: 2026.12.07 / 당직: 이보안

21:00  27층 펜트하우스 전용 엘리베이터 카드 통제 개시.
21:08  스카이 테라스 조명 점등 확인 (서회장 서류 검토 중).
21:19  서비스 계단 비상구 도어 센서 감지 (3분 후 복귀).
21:25  민디자, 테라스에 샴페인·잔 세팅 후 퇴실.
21:33  테라스 입구에서 서회장과 하감독 언쟁 청취.
21:41  27층 복도 발소리 감지 (안모델 주장: 통화).
21:43  펜트하우스 마스터키 태그 [개방] (#07).
21:50  펜트하우스 마스터키 태그 [폐쇄].
21:52  신지배, 로비에서 장보디와 조우 (장보디 손등 상처).
22:10  구매니, 테라스 난간 파손 확인 후 신고.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '서회장의 폰',
        owner: '서회장', pinCode: "2145", pinHint: "테라스 벽시계가 멈춘 시각.",
        phoneData: {
          calls: [
            { name: "장보디", type: "수신", time: "21:05:40", duration: "1분 18초" },
            { name: "하감독", type: "발신", time: "21:29:10", duration: "0분 46초" },
            { name: "특수부 수사관", type: "발신", time: "20:11:00", duration: "5분 22초" }
          ],
          kakao: [
            { room: "장보디", msgs: [{ sender: "서회장", time: "20:33", text: "내일 오전 자수 조건으로 세탁 장부 제출한다." }] },
            { room: "구매니", msgs: [{ sender: "서회장", time: "21:00", text: "금고에 출국 저지 문건 넣어뒀어." }] }
          ],
          sms: [
            { from: "[호텔보안]", time: "21:43:12", text: "펜트하우스 마스터키 #07 [개방]" },
            { from: "[호텔보안]", time: "21:50:04", text: "펜트하우스 마스터키 #07 [폐쇄]" }
          ],
          notes: [{ title: "금고", body: "층수+인원 4자리.\n백업은 별도 보관." }],
          searches: [{ query: "공익제보자 신변보호", time: "19:20" }],
          gallery: [{ title: "WASH_LOG.jpg", desc: "자금 세탁 계좌 캡처." }],
          bank: [{ date: "12.07 13:10", label: "경호비 지급", amt: "-95,000,000원", type: "out" }],
          calendar: [{ date: "12.08 09:30", title: "장부 제출" }, { date: "12.08 15:00", title: "영화 투자 철회" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 테라스 난간 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "후두부 타격흔 및 난간 비교", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '현장 검시 메모', text: `추락 전 후두부에 금속 타격흔 확인.\n난간 볼트는 21:48경 인위적으로 풀린 상태.\n크롬 도금 미세 입자 검출.` } },
        { label: "손목 시계 확인", emptyMsg: "21:45 정지." },
        { label: "정장 주머니 확인", emptyMsg: "카드키와 메모 1장." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "2709", lockHint: "펜트하우스 층수와 파티 초대 인원.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 속 기밀 서류 (세탁 장부/철회서)', photoUrl: './clues/보석함 속 종이.png', text: `[자금 세탁 장부]\n경호 명목 유출: 9.5억 원 (장보디 관리)\n제출 예정: 2026.12.08 09:30\n\n[별첨: 영화 투자 철회 통보서]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '테라스 녹음기', photoUrl: './clues/녹음기.png', text: `[21:43:25] 도어 해제.\n[21:44:58] 둔탁한 금속 타격음.\n[21:48:30] 렌치 마찰음.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '기름 묻은 작업 장갑', photoUrl: './clues/금간 시계.png', text: `난간 볼트 그리스와 동일 성분. 혈흔 반응.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '찢어진 투자 계약서', photoUrl: './clues/검은 단추.png', text: `21:33 언쟁 중 구겨진 서류.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '샴페인 잔 메모', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `21:25 민디자 세팅 기록.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '마스터키 발급표', photoUrl: './clues/알약 봉투.png', text: `21:13 #07 반출 기록.` } }
  },

  roles: {
    "구매니": {
      age: 33, phonePin: "3309", phoneHint: "나이·입사월.",
      past: "서회장의 수행 매니저. 22:10 난간 파손을 확인했다.",
      motive: "과로 불만이 있었으나 최초 신고자다.",
      alibi: "• 21:00 ~ 22:08 : 라운지 대기\n• 22:10 : 테라스 확인 후 신고",
      weakness: "비상연락망 일부 누락.",
      phoneData: {
        calls: [{ name: "서회장", type: "수신", time: "21:00:00", duration: "0분 30초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "구매니", time: "22:11", text: "난간 볼트가 풀려 있었음." }] }],
        sms: [{ from: "[호텔]", time: "16:00:00", text: "파티 인원 9명 확정." }],
        notes: [{ title: "메모", body: "2709 금고." }],
        searches: [{ query: "추락사 과실치사", time: "22:15" }],
        gallery: [{ title: "RAIL_27.jpg", desc: "난간 사진." }],
        bank: [{ date: "12.07 12:00", label: "급여", amt: "+4,500,000원", type: "in" }],
        calendar: [{ date: "12.08 09:30", title: "조사 출석" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'letter', type: 'a4', title: '구매니: 초대 명단', text: `총 9명 기재.` } },
        'rm_window': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'item', type: 'item', title: '구매니: 무전기', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'item', type: 'item', title: '구매니: 태블릿', text: `일정표.` } },
        'rm_underbed': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'receipt', type: 'receipt', title: '구매니: 케이터링 영수증', text: `샴페인.` } },
        'rm_rug': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'letter', type: 'a4', title: '구매니: 메모', text: `22:10 기록.` } },
        'rm_d1': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'item', type: 'item', title: '구매니: 펜', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'item', type: 'item', title: '구매니: 수트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'item', type: 'item', title: '구매니: 서류가방', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "구매니", tier: 1, iconKey: 'receipt', type: 'receipt', title: '구매니: 주차권', text: `VIP.` } }
      }
    },

    "민디자": {
      age: 30, phonePin: "3005", phoneHint: "나이·계약월.",
      past: "펜트하우스 인테리어 디자이너. 21:25 세팅 후 퇴실했다.",
      motive: "잔금 지연 갈등이 있었으나 살해 의도는 없다.",
      alibi: "• 21:00 ~ 21:25 : 세팅\n• 21:28 ~ 22:05 : 로비 대기",
      weakness: "하청 대금 미지급.",
      phoneData: {
        calls: [{ name: "시공사", type: "발신", time: "21:30:00", duration: "1분 40초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "민디자", time: "21:26", text: "세팅 완료." }] }],
        sms: [{ from: "[디자인]", time: "14:00:00", text: "잔금 입금 대기." }],
        notes: [{ title: "메모", body: "21:25 생존." }],
        searches: [{ query: "인테리어 잔금 소송", time: "19:40" }],
        gallery: [{ title: "PENT_01.jpg", desc: "도면 사진." }],
        bank: [{ date: "12.07 11:00", label: "기성금", amt: "+12,000,000원", type: "in" }],
        calendar: [{ date: "12.08 13:00", title: "준공 점검" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'letter', type: 'a4', title: '민디자: 시공 도면', text: `27층 테라스.` } },
        'rm_window': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'item', type: 'item', title: '민디자: 줄자', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'item', type: 'item', title: '민디자: 노트북', text: `미사용.` } },
        'rm_underbed': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'receipt', type: 'receipt', title: '민디자: 자재 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'letter', type: 'a4', title: '민디자: 잔금 청구서', text: `미수금.` } },
        'rm_d1': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'item', type: 'item', title: '민디자: 색상표', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'item', type: 'item', title: '민디자: 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'item', type: 'item', title: '민디자: 샘플북', text: `대리석.` } },
        'rm_c_top': { clue: { ownerGroup: "민디자", tier: 1, iconKey: 'receipt', type: 'receipt', title: '민디자: 택시비', text: `정상.` } }
      }
    },

    "신지배": {
      age: 45, phonePin: "4507", phoneHint: "나이·호텔월.",
      past: "스카이 호텔 총지배인. 21:52 로비에서 장보디를 목격했다.",
      motive: "VIP 민원 압박이 있었으나 살해 동기는 없다.",
      alibi: "• 21:00 ~ 21:50 : 오피스\n• 21:52 : 로비 조우",
      weakness: "마스터키 #07 관리 소홀.",
      phoneData: {
        calls: [{ name: "장보디", type: "수신", time: "21:53:00", duration: "0분 16초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "신지배", time: "21:55", text: "장보디 손등에 상처가 있었음." }] }],
        sms: [{ from: "[보안]", time: "21:43:12", text: "#07 개방" }],
        notes: [{ title: "메모", body: "2709 금고." }],
        searches: [{ query: "호텔 보안 책임", time: "22:15" }],
        gallery: [{ title: "KEY_07.jpg", desc: "마스터키 사진." }],
        bank: [{ date: "12.07 10:00", label: "급여", amt: "+7,000,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "경찰 면담" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "신지배", tier: 1, iconKey: 'letter', type: 'a4', title: '신지배: 키 대장', text: `#07 기록.` } },
        'rm_window': { clue: { ownerGroup: "신지배", tier: 2, iconKey: 'item', type: 'item', title: '신지배: 로비 목격 메모', text: `21:52 장보디 손등 상처.` } },
        'rm_pillow': { clue: { ownerGroup: "신지배", tier: 1, iconKey: 'item', type: 'item', title: '신지배: 수트', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "신지배", tier: 1, iconKey: 'receipt', type: 'receipt', title: '신지배: 정산표', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "신지배", tier: 1, iconKey: 'letter', type: 'a4', title: '신지배: 공지문', text: `파티 통제.` } },
        'rm_d1': { clue: { ownerGroup: "신지배", tier: 1, iconKey: 'item', type: 'item', title: '신지배: 만년필', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "신지배", tier: 1, iconKey: 'item', type: 'item', title: '신지배: 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "신지배", tier: 1, iconKey: 'item', type: 'item', title: '신지배: 서류함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "신지배", tier: 1, iconKey: 'receipt', type: 'receipt', title: '신지배: 주차권', text: `정상.` } }
      }
    },

    "안모델": {
      age: 26, phonePin: "2610", phoneHint: "나이·촬영월.",
      past: "파티 초대 모델. 21:41 복도에서 통화했다.",
      motive: "협찬 계약 분쟁이 있었으나 살해 의도는 없다.",
      alibi: "• 21:00 ~ 21:39 : 라운지\n• 21:40 ~ 21:46 : 복도 통화\n• 21:48 ~ 22:05 : 라운지",
      weakness: "미공개 사진 보관.",
      phoneData: {
        calls: [{ name: "에이전시", type: "발신", time: "21:41:00", duration: "2분 15초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "안모델", time: "21:47", text: "복도에서 경호원 스쳐 감." }] }],
        sms: [{ from: "[에이전시]", time: "15:00:00", text: "파티 참석 확인." }],
        notes: [{ title: "메모", body: "21:41 통화." }],
        searches: [{ query: "초상권 침해 배상", time: "20:00" }],
        gallery: [{ title: "PARTY_27.jpg", desc: "파티 사진." }],
        bank: [{ date: "12.07 11:00", label: "출연료", amt: "+9,000,000원", type: "in" }],
        calendar: [{ date: "12.08 14:00", title: "화보 촬영" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'letter', type: 'a4', title: '안모델: 협찬 계약서', text: `정상.` } },
        'rm_window': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'item', type: 'item', title: '안모델: 향수병', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'item', type: 'item', title: '안모델: 드레스', text: `특이 흔적 없음.` } },
        'rm_underbed': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'receipt', type: 'receipt', title: '안모델: 택시 영수증', text: `도착.` } },
        'rm_rug': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'letter', type: 'a4', title: '안모델: 메모', text: `복도 통화.` } },
        'rm_d1': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'item', type: 'item', title: '안모델: 클러치', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'item', type: 'item', title: '안모델: 퍼 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'item', type: 'item', title: '안모델: 화장품 함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "안모델", tier: 1, iconKey: 'receipt', type: 'receipt', title: '안모델: 주차권', text: `정상.` } }
      }
    },

    "장보디": {
      age: 39, phonePin: "9507", phoneHint: "경호비 앞자리와 키 번호.",
      past: "서회장의 전속 경호실장. 자금 세탁 라인을 관리해 왔다.",
      motive: "내일 오전 장부 제출 전 증거 인멸과 사고사 위장을 시도했다.",
      alibi: "• 21:00 ~ 21:18 : 복도 대기\n• 21:19 ~ 21:42 : 비상구 점검 주장\n• 21:43 ~ 21:50 : 펜트하우스 출입 기록\n• 21:52 : 로비 조우",
      weakness: "손등 상처, 마스터키 #07 로그, 아령 도금 흔적.",
      phoneData: {
        calls: [
          { name: "서회장", type: "발신", time: "21:05:40", duration: "1분 18초" },
          { name: "세탁책", type: "발신", time: "21:51:50", duration: "0분 20초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "장보디", time: "21:42", text: "#07 사용. 장부 회수." },
            { sender: "장보디", time: "21:54", text: "손등 상처 소독. 아령 은닉." }
          ]}
        ],
        sms: [{ from: "[호텔보안]", time: "21:43:12", text: "#07 개방" }],
        notes: [{ title: "기밀", body: "금고 2709." }],
        searches: [{ query: "크롬 도금 혈흔 세척", time: "19:45" }, { query: "추락사 위장 흔적", time: "20:25" }],
        gallery: [{ title: "KEY_07.jpg", desc: "마스터키 사진." }],
        bank: [{ date: "12.07 13:15", label: "경호비 입금", amt: "+95,000,000원", type: "in" }],
        calendar: [{ date: "12.08 09:30", title: "장부 회수" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "장보디", tier: 2, iconKey: 'letter', type: 'a4', title: '장보디: 경호 계약서', text: `9,500만 원.` } },
        'rm_window': { clue: { ownerGroup: "장보디", tier: 3, iconKey: 'item', type: 'item', title: '장보디: 손등 찰과상 거즈', text: `21:52 로비 상처 흔적.` } },
        'rm_pillow': { clue: { ownerGroup: "장보디", tier: 2, iconKey: 'receipt', type: 'receipt', title: '장보디: 키 수령증', text: `#07 서명.` } },
        'rm_underbed': { clue: { ownerGroup: "장보디", tier: 3, iconKey: 'letter', type: 'a4', title: '장보디: 세탁 계좌 메모', text: `9507.` } },
        'rm_rug': { clue: { ownerGroup: "장보디", tier: 2, iconKey: 'item', type: 'item', title: '장보디: 렌치 세트', text: `난간 볼트 규격.` } },
        'rm_d1': { clue: { ownerGroup: "장보디", tier: 2, iconKey: 'letter', type: 'a4', title: '장보디: 위장 계획 메모', text: `초안.` } },
        'rm_coat': { clue: { ownerGroup: "장보디", tier: 2, iconKey: 'item', type: 'item', title: '장보디: 경호 수트', text: `소매 미세 혈흔.` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "경호 가방 하단 감식", actionDesc: "무거운 금속이 수건에 감겨 있습니다.",
          choices: [
            { label: "수건 제거 후 확인", clue: { ownerGroup: "장보디", tier: 3, iconKey: 'weapon', type: 'weapon', title: '장보디: 크롬 아령', photoUrl: './weapons/아령.png', text: `모서리에 미세 혈흔 및 두피 흔적.\n서회장 후두부 타격흔과 일치.` } },
            { label: "외부만 확인", emptyMsg: "수건 뭉치만 보임." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "장보디", tier: 1, iconKey: 'receipt', type: 'receipt', title: '장보디: 비상구 점검표', text: `21:19 기록.` } }
      }
    },

    "하감독": {
      age: 48, phonePin: "4812", phoneHint: "나이·개봉월.",
      past: "영화감독. 21:33 테라스에서 투자 건으로 언쟁했다.",
      motive: "투자 철회 통보에 반발했으나 직접 살해하지 않았다.",
      alibi: "• 21:00 ~ 21:31 : 라운지\n• 21:33 ~ 21:38 : 언쟁\n• 21:40 ~ 22:05 : 로비",
      weakness: "제작비 정산 분쟁.",
      phoneData: {
        calls: [{ name: "서회장", type: "발신", time: "21:29:10", duration: "0분 46초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "하감독", time: "21:39", text: "언쟁 후 복귀." }] }],
        sms: [{ from: "[제작사]", time: "14:00:00", text: "투자 철회 공문." }],
        notes: [{ title: "메모", body: "21:38 퇴장." }],
        searches: [{ query: "영화 투자 계약 해지", time: "19:30" }],
        gallery: [{ title: "FILM_01.jpg", desc: "콘티 사진." }],
        bank: [{ date: "12.07 10:00", label: "제작비", amt: "-10,000,000원", type: "out" }],
        calendar: [{ date: "12.08 15:00", title: "투자 회의" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "하감독", tier: 2, iconKey: 'letter', type: 'a4', title: '하감독: 투자 계약서', text: `철회 조항.` } },
        'rm_window': { clue: { ownerGroup: "하감독", tier: 1, iconKey: 'item', type: 'item', title: '하감독: 콘티북', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "하감독", tier: 1, iconKey: 'item', type: 'item', title: '하감독: 모자', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "하감독", tier: 1, iconKey: 'receipt', type: 'receipt', title: '하감독: 호텔 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "하감독", tier: 1, iconKey: 'letter', type: 'a4', title: '하감독: 메모', text: `제작비.` } },
        'rm_d1': { clue: { ownerGroup: "하감독", tier: 1, iconKey: 'item', type: 'item', title: '하감독: 선글라스', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "하감독", tier: 1, iconKey: 'item', type: 'item', title: '하감독: 자켓', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "하감독", tier: 1, iconKey: 'item', type: 'item', title: '하감독: 가방', text: `서류.` } },
        'rm_c_top': { clue: { ownerGroup: "하감독", tier: 1, iconKey: 'receipt', type: 'receipt', title: '하감독: 주차권', text: `정상.` } }
      }
    }
  }
};