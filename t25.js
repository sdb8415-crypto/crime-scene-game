// =========================================================================
// 테마 25: 설산 리조트 케이블카 정지 밀실 살인 (t25.js)
// - 용의자 6인 전원 상세 서사/동선 + 8개 앱 풀 스펙 스마트폰 + 단서 풀 구성
// - 무힌트 -> 1회 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t25"] = {
  id: 25,
  code: "t25",
  culpritAlias: "오설비",
  trueWeapon: "크롬 아령",
  causeDesc: "좌측 후두부 둔기 함몰 골절 및 급성 뇌출혈",
  culpritMotive: "케이블카 정비 부실 은폐와 하청 리베이트 장부가 감찰단에 넘어가기 직전이었다.",
  safeCode: "2518",
  safeHint: "정상 고도(2,500m)와 비상 정지 시각의 분.",
  guardLog: `[설산 리조트 야간 관제 일지]
작성일: 2026.12.07 / 당직: 김관제

21:00  상부 전망대 라운지 도어 잠금 및 발전기 정상 가동.
21:08  전망대 라운지 조명 점등 확인 (윤대표 서류 검토 중).
21:19  기계실 비상 해치 센서 감지 (3분 후 복귀).
21:25  박강사, 라운지에 핫초코·담요 전달 후 퇴실.
21:33  라운지 복도에서 윤대표와 서스키 언쟁 청취.
21:41  계단참 발소리 감지 (조코치 주장: 체온 조절).
21:43  전망대 라운지 마스터키 태그 [개방] (#25).
21:50  전망대 라운지 마스터키 태그 [폐쇄].
21:52  최사진, 로비에서 오설비와 조우 (오설비 소매 젖음).
22:10  정투숙, 라운지 문이 열린 채 있는 것을 보고 신고.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '야간 관제 일지', photoUrl: './clues/펼쳐진노트.png', text: `[설산 리조트 야간 관제 일지]
작성일: 2026.12.07 / 당직: 김관제

21:00  상부 전망대 라운지 도어 잠금 및 발전기 정상 가동.
21:08  전망대 라운지 조명 점등 확인 (윤대표 서류 검토 중).
21:19  기계실 비상 해치 센서 감지 (3분 후 복귀).
21:25  박강사, 라운지에 핫초코·담요 전달 후 퇴실.
21:33  라운지 복도에서 윤대표와 서스키 언쟁 청취.
21:41  계단참 발소리 감지 (조코치 주장: 체온 조절).
21:43  전망대 라운지 마스터키 태그 [개방] (#25).
21:50  전망대 라운지 마스터키 태그 [폐쇄].
21:52  최사진, 로비에서 오설비와 조우 (오설비 소매 젖음).
22:10  정투숙, 라운지 문이 열린 채 있는 것을 보고 신고.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '윤대표의 폰',
        owner: '윤대표', pinCode: "2145", pinHint: "라운지 벽시계가 멈춘 시각.",
        phoneData: {
          calls: [
            { name: "오설비", type: "수신", time: "21:05:20", duration: "1분 31초" },
            { name: "서스키", type: "발신", time: "21:29:40", duration: "0분 47초" },
            { name: "안전감찰단", type: "발신", time: "20:14:00", duration: "5분 10초" }
          ],
          kakao: [
            { room: "오설비", msgs: [{ sender: "윤대표", time: "20:37", text: "내일 오전 정비 부실·리베이트 장부 원본 제출한다." }] },
            { room: "정투숙", msgs: [{ sender: "윤대표", time: "21:01", text: "금고에 위약금 문건 넣어뒀어." }] }
          ],
          sms: [
            { from: "[리조트보안]", time: "21:43:12", text: "전망대 라운지 #25 [개방]" },
            { from: "[리조트보안]", time: "21:50:04", text: "전망대 라운지 #25 [폐쇄]" }
          ],
          notes: [{ title: "금고", body: "고도 25 + 분 18.\n백업은 별도 보관." }],
          searches: [{ query: "케이블카 사고 배임 책임", time: "19:22" }],
          gallery: [{ title: "MAINT_LOG.jpg", desc: "정비 점검 누락 기록 캡처." }],
          bank: [{ date: "12.07 13:20", label: "하청 정산", amt: "-110,000,000원", type: "out" }],
          calendar: [{ date: "12.08 09:30", title: "감찰단 자료 제출" }, { date: "12.08 14:00", title: "스폰서 계약 해지" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 라운지 바닥 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "후두부 함몰 형태 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '현장 검시 메모', text: `좌측 후두부에 금속 타격흔 확인.\n크롬 도금 미세 입자 및 윤활유 잔여물 검출.\n핫초코 잔은 엎어져 있고 바닥에 물기 자국.` } },
        { label: "손목 시계 확인", emptyMsg: "21:45 정지." },
        { label: "외투 주머니 확인", emptyMsg: "출입 카드와 메모 1장." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "2518", lockHint: "정상 고도(2,500m)와 비상 정지 시각의 분.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 속 기밀 서류 (리베이트 장부/해지서)', photoUrl: './clues/보석함 속 종이.png', text: `[하청 리베이트 장부]\n누락 금액: 1.1억 원 (오설비 관리)\n제출 예정: 2026.12.08 09:30\n\n[별첨: 스폰서 계약 해지 통보서]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '관제 녹음기', photoUrl: './clues/녹음기.png', text: `[21:43:22] 도어 해제.\n[21:45:01] 둔탁한 금속 타격음.\n[21:49:35] 세면대 물소리.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '윤활유 묻은 수건', photoUrl: './clues/금간 시계.png', text: `기계실 그리스 성분과 일치. 미세 혈흔 반응.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '찢어진 계약서', photoUrl: './clues/검은 단추.png', text: `21:33 언쟁 중 구겨진 서류.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '핫초코 컵 메모', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `21:25 박강사 전달 기록.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '마스터키 대장', photoUrl: './clues/알약 봉투.png', text: `21:12 #25 반출 기록.` } }
  },

  roles: {
    "정투숙": {
      age: 34, phonePin: "3412", phoneHint: "나이·투숙월.",
      past: "VIP 투숙객. 22:10 최초 신고자다.",
      motive: "환불 분쟁이 있었으나 살해 의도는 없다.",
      alibi: "• 21:00 ~ 22:08 : 로비 대기\n• 22:10 : 라운지 확인 후 신고",
      weakness: "미신고 장비 반입 기록.",
      phoneData: {
        calls: [{ name: "윤대표", type: "수신", time: "21:01:00", duration: "0분 30초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "정투숙", time: "22:11", text: "문이 열려 있었음." }] }],
        sms: [{ from: "[리조트]", time: "15:00:00", text: "상부 객실 체크인." }],
        notes: [{ title: "메모", body: "금고 2518." }],
        searches: [{ query: "리조트 환불 소송", time: "20:00" }],
        gallery: [{ title: "SNOW_25.jpg", desc: "전망대 사진." }],
        bank: [{ date: "12.07 10:00", label: "숙박 결제", amt: "-2,800,000원", type: "out" }],
        calendar: [{ date: "12.08 10:00", title: "조사 출석" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'letter', type: 'a4', title: '정투숙: 예약 확인서', text: `VIP 스위트.` } },
        'rm_window': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'item', type: 'item', title: '정투숙: 고글', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'item', type: 'item', title: '정투숙: 담요', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'receipt', type: 'receipt', title: '정투숙: 카페 영수증', text: `커피.` } },
        'rm_rug': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'letter', type: 'a4', title: '정투숙: 환불 메모', text: `미처리.` } },
        'rm_d1': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'item', type: 'item', title: '정투숙: 핫팩', text: `미개봉.` } },
        'rm_coat': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'item', type: 'item', title: '정투숙: 다운 자켓', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'item', type: 'item', title: '정투숙: 트렁크', text: `의류.` } },
        'rm_c_top': { clue: { ownerGroup: "정투숙", tier: 1, iconKey: 'receipt', type: 'receipt', title: '정투숙: 리프트권', text: `정상.` } }
      }
    },

    "박강사": {
      age: 28, phonePin: "2801", phoneHint: "나이·시즌월.",
      past: "스키 강사. 21:25 핫초코·담요를 전달했다.",
      motive: "강습료 정산 갈등이 있었으나 살해 동기는 약하다.",
      alibi: "• 21:00 ~ 21:25 : 전달\n• 21:28 ~ 22:05 : 라운지 대기",
      weakness: "무면허 개인 강습 기록.",
      phoneData: {
        calls: [{ name: "윤대표", type: "수신", time: "21:24:00", duration: "0분 22초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "박강사", time: "21:26", text: "전달 완료." }] }],
        sms: [{ from: "[스쿨]", time: "14:00:00", text: "야간 강습 종료." }],
        notes: [{ title: "메모", body: "21:25 생존." }],
        searches: [{ query: "스키 강사 보수 분쟁", time: "19:30" }],
        gallery: [{ title: "SLOPE_01.jpg", desc: "슬로프 사진." }],
        bank: [{ date: "12.07 11:00", label: "강습료", amt: "+1,900,000원", type: "in" }],
        calendar: [{ date: "12.08 09:00", title: "강습 배정" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'letter', type: 'a4', title: '박강사: 강사 계약서', text: `정상.` } },
        'rm_window': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'item', type: 'item', title: '박강사: 보온병', text: `세척 완료.` } },
        'rm_pillow': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'item', type: 'item', title: '박강사: 비니', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박강사: 장비 영수증', text: `폴대.` } },
        'rm_rug': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'letter', type: 'a4', title: '박강사: 정산 메모', text: `차액.` } },
        'rm_d1': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'item', type: 'item', title: '박강사: 장갑', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'item', type: 'item', title: '박강사: 스키복', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'item', type: 'item', title: '박강사: 백팩', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "박강사", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박강사: 숙소표', text: `직원동.` } }
      }
    },

    "조코치": {
      age: 36, phonePin: "3602", phoneHint: "나이·팀 번호.",
      past: "알파인 스키 코치. 21:41 계단참에서 체온 조절을 했다고 주장한다.",
      motive: "훈련비 분쟁이 있었으나 살해 동기는 없다.",
      alibi: "• 21:00 ~ 21:39 : 휴게실\n• 21:40 ~ 21:46 : 계단참\n• 21:48 ~ 22:05 : 휴게실",
      weakness: "장비 반출 기록 누락.",
      phoneData: {
        calls: [{ name: "협회", type: "발신", time: "21:18:00", duration: "1분 12초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "조코치", time: "21:47", text: "계단참에서 그림자 목격." }] }],
        sms: [{ from: "[협회]", time: "15:00:00", text: "전지훈련 일정." }],
        notes: [{ title: "메모", body: "금고 2518." }],
        searches: [{ query: "전지훈련 지원금", time: "19:50" }],
        gallery: [{ title: "TEAM_25.jpg", desc: "팀 사진." }],
        bank: [{ date: "12.07 12:00", label: "수당", amt: "+4,100,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "코스 점검" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "조코치", tier: 1, iconKey: 'letter', type: 'a4', title: '조코치: 훈련 계획서', text: `정상.` } },
        'rm_window': { clue: { ownerGroup: "조코치", tier: 2, iconKey: 'item', type: 'item', title: '조코치: 계단 메모', text: `21:43 라운지 방향 이동.` } },
        'rm_pillow': { clue: { ownerGroup: "조코치", tier: 1, iconKey: 'item', type: 'item', title: '조코치: 스톱워치', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "조코치", tier: 1, iconKey: 'receipt', type: 'receipt', title: '조코치: 왁스 영수증', text: `스키 왁스.` } },
        'rm_rug': { clue: { ownerGroup: "조코치", tier: 1, iconKey: 'letter', type: 'a4', title: '조코치: 예산표', text: `정상.` } },
        'rm_d1': { clue: { ownerGroup: "조코치", tier: 1, iconKey: 'item', type: 'item', title: '조코치: 보온병', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "조코치", tier: 1, iconKey: 'item', type: 'item', title: '조코치: 패딩', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "조코치", tier: 1, iconKey: 'item', type: 'item', title: '조코치: 장비함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "조코치", tier: 1, iconKey: 'receipt', type: 'receipt', title: '조코치: 숙박권', text: `정상.` } }
      }
    },

    "최사진": {
      age: 31, phonePin: "3112", phoneHint: "나이·촬영월.",
      past: "리조트 홍보 사진작가. 21:52 로비에서 오설비를 목격했다.",
      motive: "촬영료 지연 갈등이 있었으나 살해 동기는 없다.",
      alibi: "• 21:00 ~ 21:50 : 현상실\n• 21:52 : 로비 조우",
      weakness: "미공개 컷 보관.",
      phoneData: {
        calls: [{ name: "오설비", type: "수신", time: "21:53:05", duration: "0분 15초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "최사진", time: "21:55", text: "오설비 소매가 젖어 있었음." }] }],
        sms: [{ from: "[홍보팀]", time: "14:00:00", text: "보정본 납품." }],
        notes: [{ title: "메모", body: "2518 금고." }],
        searches: [{ query: "저작권료 청구", time: "19:40" }],
        gallery: [{ title: "LENS_25.jpg", desc: "전망대 컷." }],
        bank: [{ date: "12.07 11:00", label: "촬영비", amt: "+3,500,000원", type: "in" }],
        calendar: [{ date: "12.08 11:00", title: "납품 미팅" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "최사진", tier: 1, iconKey: 'letter', type: 'a4', title: '최사진: 촬영 계약서', text: `정상.` } },
        'rm_window': { clue: { ownerGroup: "최사진", tier: 2, iconKey: 'item', type: 'item', title: '최사진: 로비 목격 메모', text: `21:52 오설비 소매 젖음.` } },
        'rm_pillow': { clue: { ownerGroup: "최사진", tier: 1, iconKey: 'item', type: 'item', title: '최사진: 필터 케이스', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "최사진", tier: 1, iconKey: 'receipt', type: 'receipt', title: '최사진: 필름 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "최사진", tier: 1, iconKey: 'letter', type: 'a4', title: '최사진: 메모', text: `보정 일정.` } },
        'rm_d1': { clue: { ownerGroup: "최사진", tier: 1, iconKey: 'item', type: 'item', title: '최사진: 메모리 카드', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "최사진", tier: 1, iconKey: 'item', type: 'item', title: '최사진: 자켓', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "최사진", tier: 1, iconKey: 'item', type: 'item', title: '최사진: 카메라 가방', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "최사진", tier: 1, iconKey: 'receipt', type: 'receipt', title: '최사진: 주차권', text: `정상.` } }
      }
    },

    "서스키": {
      age: 25, phonePin: "2503", phoneHint: "나이·후원월.",
      past: "프로 스키 선수. 21:33 복도에서 스폰서 건으로 언쟁했다.",
      motive: "계약 해지 통보에 반발했으나 직접 살해하지 않았다.",
      alibi: "• 21:00 ~ 21:31 : 라운지\n• 21:33 ~ 21:38 : 언쟁\n• 21:40 ~ 22:05 : 객실",
      weakness: "위약금 협상 기록.",
      phoneData: {
        calls: [{ name: "윤대표", type: "발신", time: "21:29:40", duration: "0분 47초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "서스키", time: "21:39", text: "언쟁 후 복귀." }] }],
        sms: [{ from: "[에이전트]", time: "14:00:00", text: "스폰서 해지 검토." }],
        notes: [{ title: "메모", body: "2518 금고." }],
        searches: [{ query: "스폰서 계약 위약금", time: "19:30" }],
        gallery: [{ title: "SKI_01.jpg", desc: "대회 사진." }],
        bank: [{ date: "12.07 10:00", label: "출금", amt: "-12,000,000원", type: "out" }],
        calendar: [{ date: "12.08 14:00", title: "계약 미팅" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "서스키", tier: 2, iconKey: 'letter', type: 'a4', title: '서스키: 후원 계약서', text: `해지 조항.` } },
        'rm_window': { clue: { ownerGroup: "서스키", tier: 1, iconKey: 'item', type: 'item', title: '서스키: 고글', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "서스키", tier: 1, iconKey: 'item', type: 'item', title: '서스키: 베개', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "서스키", tier: 1, iconKey: 'receipt', type: 'receipt', title: '서스키: 항공 영수증', text: `도착.` } },
        'rm_rug': { clue: { ownerGroup: "서스키", tier: 1, iconKey: 'letter', type: 'a4', title: '서스키: 메모', text: `위약금.` } },
        'rm_d1': { clue: { ownerGroup: "서스키", tier: 1, iconKey: 'item', type: 'item', title: '서스키: 장갑', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "서스키", tier: 1, iconKey: 'item', type: 'item', title: '서스키: 슈트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "서스키", tier: 1, iconKey: 'item', type: 'item', title: '서스키: 가방', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "서스키", tier: 1, iconKey: 'receipt', type: 'receipt', title: '서스키: 리프트권', text: `정상.` } }
      }
    },

    "오설비": {
      age: 43, phonePin: "1125", phoneHint: "정산 금액 앞자리와 키 번호.",
      past: "리조트 케이블카·설비 총괄. 하청 정산과 점검을 맡아왔다.",
      motive: "내일 오전 감찰단 제출 전 증거를 없애려 했다.",
      alibi: "• 21:00 ~ 21:18 : 설비실\n• 21:19 ~ 21:42 : 비상 해치 점검 주장\n• 21:43 ~ 21:50 : 라운지 출입 기록\n• 21:52 : 로비 조우",
      weakness: "젖은 소매, 마스터키 #25 로그, 아령 도금 흔적.",
      phoneData: {
        calls: [
          { name: "윤대표", type: "발신", time: "21:05:20", duration: "1분 31초" },
          { name: "하청업체", type: "발신", time: "21:51:50", duration: "0분 19초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "오설비", time: "21:42", text: "#25 사용. 장부 회수." },
            { sender: "오설비", time: "21:54", text: "소매 젖음. 아령 세척." }
          ]}
        ],
        sms: [{ from: "[리조트보안]", time: "21:43:12", text: "#25 개방" }],
        notes: [{ title: "기밀", body: "금고 2518." }],
        searches: [{ query: "크롬 도금 혈흔 세척", time: "19:45" }, { query: "정비 일지 위조", time: "20:30" }],
        gallery: [{ title: "KEY_25.jpg", desc: "마스터키 사진." }],
        bank: [{ date: "12.07 13:25", label: "하청 입금", amt: "+110,000,000원", type: "in" }],
        calendar: [{ date: "12.08 09:30", title: "장부 회수" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "오설비", tier: 2, iconKey: 'letter', type: 'a4', title: '오설비: 하청 장부 사본', text: `1.1억 원 누락.` } },
        'rm_window': { clue: { ownerGroup: "오설비", tier: 3, iconKey: 'item', type: 'item', title: '오설비: 젖은 소매', text: `21:52 로비 조우 시 목격.` } },
        'rm_pillow': { clue: { ownerGroup: "오설비", tier: 2, iconKey: 'receipt', type: 'receipt', title: '오설비: 키 수령증', text: `#25 서명.` } },
        'rm_underbed': { clue: { ownerGroup: "오설비", tier: 3, iconKey: 'letter', type: 'a4', title: '오설비: 점검 누락 메모', text: `케이블카 브레이크 기록.` } },
        'rm_rug': { clue: { ownerGroup: "오설비", tier: 2, iconKey: 'item', type: 'item', title: '오설비: 윤활유 캔', text: `현장 수건과 동일 성분.` } },
        'rm_d1': { clue: { ownerGroup: "오설비", tier: 2, iconKey: 'letter', type: 'a4', title: '오설비: 계좌 메모', text: `1125.` } },
        'rm_coat': { clue: { ownerGroup: "오설비", tier: 2, iconKey: 'item', type: 'item', title: '오설비: 작업 점퍼', text: `소매 습기.` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "설비실 하단 함 감식", actionDesc: "묵직한 금속이 수건에 싸여 있습니다.",
          choices: [
            { label: "수건 제거 후 확인", clue: { ownerGroup: "오설비", tier: 3, iconKey: 'weapon', type: 'weapon', title: '오설비: 크롬 아령', photoUrl: './weapons/아령.png', text: `모서리에 미세 혈흔 및 두피 흔적.\n윤대표 후두부 골절과 일치.` } },
            { label: "외부만 확인", emptyMsg: "수건 뭉치만 보임." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "오설비", tier: 1, iconKey: 'receipt', type: 'receipt', title: '오설비: 해치 점검표', text: `21:19 기록.` } }
      }
    }
  }
};