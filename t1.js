// =========================================================================
// 테마 01: 블랙우드 대저택 유언장 살인사건 (t1.js)
// - 진범(고정): 정주치 / 흉기(고정): 유리 문진
// - 용의자 6인 전원 각 10개 단서 (총 60개) + 현장 9개 단서
// - 8개 앱 풀 스펙 스마트폰 / 무힌트 -> 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t1"] = {
  id: 1,
  code: "t1",
  culpritAlias: "정주치",
  trueWeapon: "유리 문진",
  causeDesc: "우측 두개골 반구형 함몰 골절 및 급성 뇌출혈",
  culpritMotive: "불법 임상·제약사 리베이트 장부가 강회장 손에 들어갔고, 내일 오전 09:00 검찰 고발장 접수를 막기 위해 범행.",
  safeCode: "0419",
  safeHint: "둘째의 기일.",
  guardLog: `[블랙우드 대저택 경비실 야간 일지]
작성일: 2026.12.07 (월) / 당직: 김경비

21:00  정문 및 지하 주차장 시건 완료. 외부인 출입 없음.
21:08  2F 테라스 조명 점등 확인 (박사모 체류 추정).
21:19  1F 주방 뒷문 개폐 센서 감지 (3분 후 복귀).
21:25  조셰프, 2F 계단으로 홍차 쟁반 이동 목격.
21:33  2F 비밀 서재 내부 고성 들림 (약 5분간 지속).
21:41  2F 서재 복도 방향 발소리 감지. 인원 미확인.
21:43  2F 비밀 서재 출입문 센서 [개방] 기록.
21:50  2F 비밀 서재 출입문 센서 [폐쇄] 기록.
21:52  최변호, 정주치 1F 로비에서 조우 (정주치 땀 흘림).
22:10  이장남, 2F 서재 문 열림 확인 후 비명 -> 신고.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '경비실 야간 일지', photoUrl: './clues/펼쳐진노트.png', text: `[블랙우드 대저택 경비실 야간 일지]
작성일: 2026.12.07 (월) / 당직: 김경비

21:00  정문 및 지하 주차장 시건 완료. 외부인 출입 없음.
21:08  2F 테라스 조명 점등 확인 (박사모 체류 추정).
21:19  1F 주방 뒷문 개폐 센서 감지 (3분 후 복귀).
21:25  조셰프, 2F 계단으로 홍차 쟁반 이동 목격.
21:33  2F 비밀 서재 내부 고성 들림 (약 5분간 지속).
21:41  2F 서재 복도 방향 발소리 감지. 인원 미확인.
21:43  2F 비밀 서재 출입문 센서 [개방] 기록.
21:50  2F 비밀 서재 출입문 센서 [폐쇄] 기록.
21:52  최변호, 정주치 1F 로비에서 조우 (정주치 땀 흘림).
22:10  이장남, 2F 서재 문 열림 확인 후 비명 -> 신고.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '강회장의 폰',
        owner: '강회장', pinCode: "2145", pinHint: "멈춰버린 시계의 시각.",
        phoneData: {
          calls: [
            { name: "정주치", type: "수신", time: "21:02:11", duration: "1분 12초" },
            { name: "박사모", type: "발신", time: "20:55:10", duration: "0분 44초" },
            { name: "강비서", type: "발신", time: "21:31:45", duration: "0분 22초" }
          ],
          kakao: [
            { room: "정주치", msgs: [{ sender: "강회장", time: "20:40", text: "내일 오전 9시 검찰청에 리베이트 장부 원본 제출한다." }] },
            { room: "최변호", msgs: [{ sender: "강회장", time: "20:50", text: "박사모 이혼/지분 회수 공증서 서재 금고에 보관 완료." }] }
          ],
          sms: [
            { from: "[보안]", time: "21:43:12", text: "2F 비밀 서재 출입문 [개방]" },
            { from: "[보안]", time: "21:50:04", text: "2F 비밀 서재 출입문 [폐쇄]" }
          ],
          notes: [{ title: "금고", body: "둘째의 기일.\n검찰 고발 대상: 정주치" }],
          searches: [{ query: "불법 임상 고발 절차", time: "19:30" }],
          gallery: [{ title: "LEDGER_SCAN.jpg", desc: "정주치 제약사 리베이트 장부 원본 스캔본." }],
          bank: [{ date: "12.07 15:00", label: "OO법무법인", amt: "-20,000,000원", type: "out" }],
          calendar: [{ date: "12.08 09:00", title: "검찰 고발장 접수" }, { date: "12.08 11:00", title: "이혼 및 지분 회수 공증" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 바닥 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "머리 상처와 시반·바닥 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '시신·바닥 관찰 소견', text: `우측 두개골에 반구형 함몰 골절.\n홍차 찻잔이 엎어져 있고 바닥에 유리 파편은 없음.\n시신은 천장을 보고 누워 있으며 손에 미세한 약물 졸음 반응 추정.` } },
        { label: "손톱 밑 채취", emptyMsg: "특이 각질 없음." },
        { label: "상의 주머니 확인", emptyMsg: "비어 있음." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "0419", lockHint: "둘째의 기일.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 원본 서류 (고발장/공증서)', photoUrl: './clues/보석함 속 종이.png', text: `[검찰 고발장 초안]\n피고발인: 정주치\n혐의: 불법 임상 및 리베이트 14억 수수\n접수 예정: 2026.12.08 09:00\n\n[별첨: 박사모 이혼·지분 회수 공증서]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '소형 녹음기', photoUrl: './clues/녹음기.png', text: `[21:43:15] 문 열리는 소리.\n[21:44:50] 둔탁한 타격음 1회.\n[21:49:58] 서재 시계 바늘 조작음.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '금간 탁상시계', photoUrl: './clues/금간 시계.png', text: `정지 시각: 21:45:00\n시침에 손자국이 문질러져 있음.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '검은 양복 단추', photoUrl: './clues/검은 단추.png', text: `남성용 비서복 단추. 강비서의 21:33 언쟁 흔적으로 보임.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '식어버린 홍차 찻잔 메모', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `바닥에 하얀 침전물 소량 잔류.\n강회장이 반 잔 이상 마심.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '처방전 봉투 조각', photoUrl: './clues/알약 봉투.png', text: `RX-88 / 졸피뎀 10mg\n10정 중 2정 비어 있음.` } }
  },

  roles: {
    "강비서": {
      age: 31, isCulprit: false, phonePin: "7319", phoneHint: "자주 다루던 공증 번호.",
      past: "7년간 블랙우드 대저택과 그룹의 결재·비자금·일정을 총괄한 최측근 비서. 최근 강회장이 자신의 모든 권한을 회수하고 이장남에게 넘기려 한다는 사실을 알았다.",
      motive: "강회장에게 7년간의 노고를 배신당한 분노. 유언장 사본을 빼돌려 최변호와 거래할 계획이었다.",
      alibi: "• 21:05 ~ 21:20 : 1F 응접실 — 최변호와 유언장 봉인 상태 확인\n• 21:25 ~ 21:32 : 1F 주방 앞 — 조셰프에게 서재용 홍차 전달 지시\n• 21:33 ~ 21:40 : 2F 비밀 서재 — 강회장과 격렬한 언쟁 후 쫓겨남\n• 21:41 ~ 21:55 : 1F 복도/비서실 — CCTV 사각지대에서 최변호에게 문자 전송",
      weakness: "21:33 서재 언쟁 중 유언장 사본 1장 빼돌림. 단추 떨어졌는지 확인 필요.",
      phoneData: {
        calls: [
          { name: "최변호", type: "발신", time: "21:03:12", duration: "1분 04초" },
          { name: "강회장", type: "수신", time: "21:31:45", duration: "0분 22초" },
          { name: "24시 마트", type: "발신", time: "21:24:09", duration: "0분 18초" },
          { name: "최변호", type: "부재중", time: "21:48:33", duration: "부재" }
        ],
        kakao: [
          { room: "최변호", msgs: [
            { sender: "최변호", time: "21:08", text: "봉인 번호 7319 그대로지? 내일 오전 9시 전에는 절대 열면 안 돼." },
            { sender: "강비서", time: "21:42", text: "사본 1장 확보함. 1층 복도에서 잠깐 보자." }
          ]},
          { room: "나와의 채팅", msgs: [
            { sender: "강비서", time: "21:28", text: "21:28 마트 영수증 챙길 것." },
            { sender: "강비서", time: "21:39", text: "아까 단추 떨어진 것 같음. 꼭 다시 확인." }
          ]}
        ],
        sms: [
          { from: "[카드]", time: "21:28:11", text: "승인 ****-4819 / 24시 마트 / 18,400원 (표백제 외)" },
          { from: "[비서실]", time: "19:40:00", text: "내일(12/8) 09:00 검찰청 민원실 예약 확정." }
        ],
        notes: [
          { title: "업무 체크", body: "유언장 원본: 2F 서재 금고\n사본 1부: 내 방 액자 뒤\n출국일 메모: 박사모 편명 끝 04일" },
          { title: "급함", body: "21:33 서재. 고성 오감. 회장님 살아 계셨음. 21:40 나오면서 문 닫음." }
        ],
        searches: [
          { query: "유언장 사본 법적 효력", time: "21:14" },
          { query: "저택 CCTV 저장 주기", time: "20:52" },
          { query: "24시 마트 위치", time: "20:10" }
        ],
        gallery: [
          { title: "IMG_2136.jpg", desc: "2F 비밀 서재 책상 위 유언장 사본을 급하게 찍은 사진. 배경에 [유리 문진]이 제자리에 놓여 있음." },
          { title: "IMG_2128.jpg", desc: "표백제와 청테이프 구매 영수증(21:28). 본인의 자취방 청소용으로 샀다고 주장." }
        ],
        bank: [
          { date: "12.07 15:10", label: "월급 입금 (블랙우드)", amt: "+6,500,000원", type: "in" },
          { date: "12.07 21:28", label: "24시 생활마트", amt: "-18,400원", type: "out" },
          { date: "12.06 23:40", label: "변호사 자문료(차명)", amt: "-3,000,000원", type: "out" }
        ],
        calendar: [
          { date: "12.07 21:00", title: "최변호와 유언장 봉인 점검" },
          { date: "12.08 09:00", title: "강회장 검찰 고발장 접수 수행" },
          { date: "12.08 11:00", title: "박사모 이혼 공증 미팅" }
        ]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "강비서", tier: 2, iconKey: 'letter', type: 'a4', title: '강비서: 유언장 사본 1부', photoUrl: './clues/클립 고정 된 종이.png', text: `서재에서 21:38 몰래 빼돌린 사본.\n뒷면 메모: "출국일 04일"` } },
        'rm_window': { clue: { ownerGroup: "강비서", tier: 2, iconKey: 'receipt', type: 'receipt', title: '강비서: CCTV 사각지대 메모', text: `[1F 복도 카메라 배치]\n비서실 앞 3m 구간 사각지대.\n21:41 ~ 21:55 체류 예정.` } },
        'rm_pillow': { clue: { ownerGroup: "강비서", tier: 1, iconKey: 'item', type: 'item', title: '강비서: 수면 안대 및 메모', text: `"최근 3일간 야근. 스트레스 심함."` } },
        'rm_underbed': { clue: { ownerGroup: "강비서", tier: 2, iconKey: 'receipt', type: 'receipt', title: '강비서: 24시 마트 영수증', photoUrl: './clues/영수증_긴거.png', text: `2026.12.07 21:28:11\n카드 ****-4819\n표백제 2L / 청테이프 / 18,400원` } },
        'rm_rug': { clue: { ownerGroup: "강비서", tier: 2, iconKey: 'letter', type: 'a4', title: '강비서: 퇴사 통보 이메일 출력본', text: `발신: 강회장\n내용: 금월 말일부로 그룹 모든 결재 권한 회수 및 퇴사 조치함.` } },
        'rm_d1': { clue: { ownerGroup: "강비서", tier: 2, iconKey: 'letter', type: 'a4', title: '강비서: 2026 일정 수첩', text: `12/08 09:00 검찰청 민원실 예약\n12/08 11:00 박사모 이혼 공증` } },
        'rm_coat': { clue: { ownerGroup: "강비서", tier: 2, iconKey: 'item', type: 'item', title: '단추 하나 떨어진 자켓', text: `왼쪽 소매 단추 1개 분실. 현장 2F 서재 의자 밑 단추와 동일 규격.` } },
        'rm_c_btm': { clue: { ownerGroup: "강비서", tier: 1, iconKey: 'item', type: 'item', title: '표백제 2L (미개봉)', text: `21:28 마트에서 구매한 표백제. 뚜껑 봉인이 뜯기지 않음.` } },
        'rm_c_top': { clue: { ownerGroup: "강비서", tier: 2, iconKey: 'letter', type: 'a4', title: '강비서: 최변호 자문료 이체증', text: `12.06 차명 계좌로 3,000,000원 송금 내역.` } }
      }
    },

    "박사모": {
      age: 52, isCulprit: false, phonePin: "1104", phoneHint: "곧 떠날 편명과 날짜.",
      past: "겉으론 조용한 안주인이지만 실제로는 가문 차명 지분 28%와 해외 법인 자금을 직접 굴리는 실세. 강회장이 내일 오전 이혼과 지분 전량 회수를 통보했다.",
      motive: "이혼 시 지분과 경영권이 모두 박탈되는 위기. 해외로 자산과 함께 출국할 항공권을 이미 예매해 두었다.",
      alibi: "• 21:00 ~ 21:18 : 안방 — 정주치와 혈압약 처방 건으로 언쟁\n• 21:22 ~ 21:35 : 2F 테라스 복도 — 외부 지인과 12분간 비밀 통화\n• 21:38 ~ 21:42 : 2F 서재 문 앞 — 안에서 강회장의 전화 목소리를 들었으나 돌아섬\n• 21:45 ~ 22:05 : 안방 — 혼자 있었음 (목격자 없음)",
      weakness: "21:41 서재 문 앞에서 강회장 생존 목소리 들었음. 비밀 통화 때문에 숨김.",
      phoneData: {
        calls: [
          { name: "정주치", type: "발신", time: "21:19:02", duration: "부재중" },
          { name: "김이사(해외법인)", type: "발신", time: "21:22:40", duration: "12분 11초" },
          { name: "강회장", type: "수신", time: "20:55:10", duration: "0분 44초" }
        ],
        kakao: [
          { room: "김이사", msgs: [
            { sender: "박사모", time: "21:21", text: "내일 KE-11 04일 변경건 확정. 자금부터 빼." },
            { sender: "김이사", time: "21:36", text: "알겠습니다. 강회장 쪽 공증만 막으면 됩니다." }
          ]},
          { room: "나와의 채팅", msgs: [
            { sender: "박사모", time: "21:42", text: "서재 안 통화 소리 들음. 살아 있었음. 언급 금지." }
          ]}
        ],
        sms: [
          { from: "[대한항공]", time: "17:12:00", text: "KE-11 인천->뉴욕 예약번호 1104 발권 완료." },
          { from: "[법무팀]", time: "20:10:00", text: "내일 오전 이혼/지분 회수 공증서 강회장 서재 금고 보관." }
        ],
        notes: [
          { title: "정리", body: "정주치 21:19에 안 받음. 주방 쪽으로 간 듯.\n금고 둘째 기일 뒤 숫자: 19" }
        ],
        searches: [
          { query: "차명 지분 해외 이전", time: "21:05" },
          { query: "이혼 재산분할 방어", time: "19:40" }
        ],
        gallery: [
          { title: "TICKET_1104.jpg", desc: "KE-11 항공권 예매 캡처. 편도." },
          { title: "MEMO_0419.jpg", desc: "둘째 아이 기일 메모 조각 (19일)." }
        ],
        bank: [
          { date: "12.07 14:20", label: "해외법인 송금 (차명)", amt: "-300,000,000원", type: "out" },
          { date: "12.07 17:12", label: "대한항공 결제", amt: "-4,850,000원", type: "out" }
        ],
        calendar: [
          { date: "12.08 09:20", title: "KE-11 출국" },
          { date: "12.08 11:00", title: "강회장 이혼 공증 (회피 예정)" }
        ]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "박사모", tier: 2, iconKey: 'letter', type: 'a4', title: '박사모: 국제선 티켓 조각', photoUrl: './clues/지갑속 비행티켓.png', text: `KE-11 인천 ➔ 뉴욕\n예약번호: 1104 (편도)` } },
        'rm_window': { clue: { ownerGroup: "박사모", tier: 2, iconKey: 'letter', type: 'a4', title: '박사모: 2F 테라스 열쇠', text: `21:22 테라스에서 김이사와 통화할 때 사용.` } },
        'rm_pillow': { clue: { ownerGroup: "박사모", tier: 1, iconKey: 'item', type: 'item', title: '박사모: 혈압약 봉투', text: `정주치와 21:00 처방전 변경 건으로 언쟁했던 약봉투.` } },
        'rm_underbed': { clue: { ownerGroup: "박사모", tier: 2, iconKey: 'letter', type: 'a4', title: '박사모: 차명 지분 28% 목록', text: `해외 페이퍼 컴퍼니 3곳으로 분산된 지분 내역.` } },
        'rm_rug': { clue: { ownerGroup: "박사모", tier: 2, iconKey: 'receipt', type: 'receipt', title: '박사모: 해외법인 송금 영수증', text: `2026.12.07 14:20\n출금액: 300,000,000원` } },
        'rm_d1': { clue: { ownerGroup: "박사모", tier: 2, iconKey: 'letter', type: 'a4', title: '박사모: 찢긴 노트 조각', photoUrl: './clues/찢긴 노트.png', text: `둘째 기일 뒷 숫자: 19` } },
        'rm_coat': { clue: { ownerGroup: "박사모", tier: 1, iconKey: 'item', type: 'item', title: '박사모: 실크 스카프', text: `밤바람에 젖어 있음. 21:22~21:35 테라스 체류 흔적.` } },
        'rm_c_btm': { clue: { ownerGroup: "박사모", tier: 2, iconKey: 'letter', type: 'a4', title: '박사모: 이혼 소장 초안', text: `강회장이 내일 접수하려던 이혼 청구서 사본.` } },
        'rm_c_top': { clue: { ownerGroup: "박사모", tier: 1, iconKey: 'item', type: 'item', title: '박사모: 명품 캐리어 태그', text: `출발지 ICN / 도착지 JFK.` } }
      }
    },

    "이장남": {
      age: 34, isCulprit: false, phonePin: "0420", phoneHint: "둘째가 떠난 달과 내 생일.",
      past: "해외 사업 실패로 18억 원의 사채 빚을 지고 있는 장남. 경영권 승계를 기대했으나 유전자 불일치 소문으로 불안해하고 있다.",
      motive: "상속에서 배제될까 두려웠으나, 아버지를 해칠 담력은 없어 사채 독촉만 막으려 했다.",
      alibi: "• 21:05 ~ 21:25 : 1F 당구장 — 조셰프가 가져다준 위스키 음주\n• 21:28 ~ 21:40 : 개인 방 — 사채업자 독촉 문자에 답장 및 송금 시도\n• 21:42 ~ 21:55 : 2F 복도 — 서재 쪽에서 문 닫히는 소리를 들었으나 박사모와 마주치기 싫어 숨음",
      weakness: "21:35 사채업자에게 5천만 원 송금 시도. 21:43 서재 문 소리 들었음.",
      phoneData: {
        calls: [
          { name: "장사장(사채)", type: "수신", time: "21:29:14", duration: "1분 50초" },
          { name: "조셰프", type: "발신", time: "21:04:11", duration: "0분 15초" }
        ],
        kakao: [
          { room: "장사장", msgs: [
            { sender: "장사장", time: "21:28", text: "오늘 자정까지 5천 안 들어오면 내일 강회장 집에 내용증명 보낸다." },
            { sender: "이장남", time: "21:34", text: "지금 이체 중입니다. 제발 아버지께는..." }
          ]}
        ],
        sms: [
          { from: "[은행]", time: "21:35:02", text: "한도 초과로 이체 실패 (50,000,000원)." }
        ],
        notes: [
          { title: "메모", body: "서재 금고 앞 숫자: 04 (둘째 기일 4월).\n21:43 서재 문 닫히는 소리 들음." }
        ],
        searches: [
          { query: "사채 연체 내용증명 막는 법", time: "21:15" },
          { query: "1회 이체 한도 증액", time: "21:36" }
        ],
        gallery: [
          { title: "FAMILY_04.jpg", desc: "오래된 가족사진 뒷면: '둘째 기일 04월'." }
        ],
        bank: [
          { date: "12.07 21:35", label: "장사장 이체 (실패)", amt: "0원", type: "out" },
          { date: "12.05 18:00", label: "카드값 자동이체", amt: "-8,420,000원", type: "out" }
        ],
        calendar: [
          { date: "12.07 23:59", title: "사채 이자 납입 마감" }
        ]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "이장남", tier: 2, iconKey: 'letter', type: 'a4', title: '이장남: 가족사진 뒷면', photoUrl: './clues/찢긴 폴라로이드.png', text: `메모: 둘째가 떠난 달은 04월.` } },
        'rm_window': { clue: { ownerGroup: "이장남", tier: 1, iconKey: 'item', type: 'item', title: '이장남: 빈 위스키 잔', text: `21:05 당구장에서 조셰프가 가져다준 위스키 잔.` } },
        'rm_pillow': { clue: { ownerGroup: "이장남", tier: 1, iconKey: 'letter', type: 'a4', title: '이장남: 유학 시절 퇴학 경고장', text: `해외 사업 실패 이전의 학사 경고 기록.` } },
        'rm_underbed': { clue: { ownerGroup: "이장남", tier: 2, iconKey: 'letter', type: 'a4', title: '이장남: 차용증 사본 (18억)', text: `채권자: 장사장 / 원리금 합계 18억 원.` } },
        'rm_rug': { clue: { ownerGroup: "이장남", tier: 2, iconKey: 'receipt', type: 'receipt', title: '이장남: 이체 실패 영수증', text: `2026.12.07 21:35:02\n한도 초과로 50,000,000원 이체 실패.` } },
        'rm_d1': { clue: { ownerGroup: "이장남", tier: 2, iconKey: 'letter', type: 'a4', title: '이장남: 사채 독촉장', photoUrl: './clues/찢긴 종이.png', text: `원리금 18억. 금일 자정까지 5천만 원 미입금 시 가족 통보.` } },
        'rm_coat': { clue: { ownerGroup: "이장남", tier: 1, iconKey: 'item', type: 'item', title: '이장남: 카지노 VIP 칩', text: `마카오 카지노 칩 2개.` } },
        'rm_c_btm': { clue: { ownerGroup: "이장남", tier: 2, iconKey: 'letter', type: 'a4', title: '이장남: 친자 확인 검사 의뢰서', text: `결과지 부분은 찢어져 사라져 있음.` } },
        'rm_c_top': { clue: { ownerGroup: "이장남", tier: 1, iconKey: 'item', type: 'item', title: '이장남: 손목시계 (정상)', text: `21:43 서재 문 닫히는 소리를 들었을 때 시계를 확인함.` } }
      }
    },

    "정주치": {
      age: 41, isCulprit: true, phonePin: "8824", phoneHint: "어제의 최종 처방 코드.",
      past: "10년간 블랙우드 일가의 건강을 전담한 주치의. 겉으론 차분하고 과묵하지만, 뒤에서는 제약사 리베이트와 불법 임상 시험을 주도했다.",
      motive: "내일 오전 09:00 강회장이 자신의 불법 임상·리베이트 장부 원본을 검찰에 제출할 예정. 이를 막기 위해 범행을 결심했다.",
      alibi: "• 21:00 ~ 21:18 : 안방 — 박사모와 혈압약 처방 건으로 언쟁\n• 21:19 ~ 21:24 : 1F 주방 — 물 마시러 잠깐 들렀다고 주장\n• 21:25 ~ 21:42 : 의무실 — 진료 기록 정리했다고 주장\n• 21:52 ~ 22:05 : 1F 로비 — 최변호와 마주침",
      weakness: "[진범] 21:19 주방에서 홍차에 졸피뎀 2정 투여. 21:43 서재 진입 후 유리 문진으로 타격. 21:50 퇴실.",
      phoneData: {
        calls: [
          { name: "강회장", type: "발신", time: "21:02:11", duration: "1분 12초" },
          { name: "김부장(제약사)", type: "수신", time: "21:10:45", duration: "0분 42초" },
          { name: "박사모", type: "부재중", time: "21:19:02", duration: "부재" },
          { name: "사설 소각장", type: "발신", time: "21:51:10", duration: "0분 15초" }
        ],
        kakao: [
          { room: "김부장(제약사)", msgs: [
            { sender: "김부장(제약사)", time: "21:08", text: "강회장이 내일 9시에 검찰 넘긴다는데 진짜입니까?" },
            { sender: "정주치", time: "21:11", text: "오늘 밤 안에 끝낸다. 연락하지 마." }
          ]},
          { room: "나와의 채팅", msgs: [
            { sender: "정주치", time: "21:18", text: "RX-88 / 진료 24 / 홍차 2정." },
            { sender: "정주치", time: "21:50", text: "문진 밑면 닦기. 시계 21:45 고정." }
          ]}
        ],
        sms: [
          { from: "[보안]", time: "21:43:12", text: "2F 비밀 서재 출입문 센서 [개방]" },
          { from: "[보안]", time: "21:50:04", text: "2F 비밀 서재 출입문 센서 [폐쇄]" },
          { from: "[카드]", time: "20:42:18", text: "승인 ****-7302 / 편의점 / 4,500원 (니트릴 장갑)" }
        ],
        notes: [
          { title: "처방 코드", body: "RX-88 (졸피뎀 10mg)\n진료코드 24\n21:19 주방 뒷문 사용." },
          { title: "긴급", body: "내일 오전 09:00 검찰 고발 전 원본 회수 필수." }
        ],
        searches: [
          { query: "졸피뎀 홍차 용해 속도", time: "20:15" },
          { query: "유리 문진 지문 세척", time: "20:30" },
          { query: "사후 시반 형성 시간", time: "21:55" },
          { query: "사설 문서 소각장 야간", time: "21:48" }
        ],
        gallery: [
          { title: "RX_LEDGER.jpg", desc: "제약사 리베이트 장부 촬영본. 총액 14억 원." },
          { title: "STUDY_SAFE.jpg", desc: "서재 책상 위 [유리 문진] 위치 확인 사진." }
        ],
        bank: [
          { date: "12.06 16:40", label: "OO제약 (자문료 명목)", amt: "+120,000,000원", type: "in" },
          { date: "12.07 20:42", label: "심야 편의점", amt: "-4,500원", type: "out" }
        ],
        calendar: [
          { date: "12.08 09:00", title: "강회장 검찰 고발장 접수 (저지 필요)" },
          { date: "12.08 14:00", title: "OO제약 김부장 접선" }
        ]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "정주치", tier: 1, iconKey: 'letter', type: 'a4', title: '정주치: 의사 면허증 사본', text: `10년간 블랙우드 일가 전담 주치의.` } },
        'rm_window': { clue: { ownerGroup: "정주치", tier: 2, iconKey: 'item', type: 'item', title: '정주치: 사용한 니트릴 장갑 1짝', text: `알코올 소독약 냄새와 미세한 유리 가루가 묻어 있음.` } },
        'rm_pillow': { clue: { ownerGroup: "정주치", tier: 2, iconKey: 'letter', type: 'a4', title: '정주치: 젖은 손수건', text: `21:52 1F 로비에서 최변호와 마주쳤을 때 땀을 닦은 손수건.` } },
        'rm_underbed': { clue: { ownerGroup: "정주치", tier: 3, iconKey: 'letter', type: 'a4', title: '정주치: 리베이트 장부 사본', text: `OO제약 등 4개사로부터 14억 원 수수 내역.` } },
        'rm_rug': { clue: { ownerGroup: "정주치", tier: 2, iconKey: 'item', type: 'item', title: '정주치: 빈 알코올 스왑 3장', text: `급하게 무언가를 닦아낸 흔적.` } },
        'rm_d1': { clue: { ownerGroup: "정주치", tier: 2, iconKey: 'item', type: 'item', title: '졸피뎀 빈 약통', photoUrl: './clues/빈 약통.png', text: `RX-88 라벨 흔적. 21:19 주방에서 2정 투여 추정.` } },
        'rm_coat': { clue: { ownerGroup: "정주치", tier: 3, iconKey: 'receipt', type: 'receipt', title: '정주치: 편의점 영수증', photoUrl: './clues/영수증_짧은거.png', text: `2026.12.07 20:42:18\n카드 ****-7302\n니트릴 장갑(L) / 진료코드 24` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "정주치 수납장 하단 정밀 감식", actionDesc: "희미한 세정제 냄새가 납니다.",
          choices: [
            { label: "최하단 이중 밑판 분리", clue: { ownerGroup: "정주치", tier: 3, iconKey: 'weapon', type: 'weapon', title: '정주치: 유리 문진', photoUrl: './weapons/문진.png', text: `밑면 테두리에 닦다 남은 미세 혈흔 및 머리카락 1가닥.\n강회장 두부 골절 부위와 형태 일치.` } },
            { label: "중간 선반 확인", emptyMsg: "소독용 알코올만 있음." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "정주치", tier: 2, iconKey: 'receipt', type: 'receipt', title: '정주치: 사설 문서 소각장 명함', text: `21:51 전화 발신한 야간 문서 소각 업체 명함.` } }
      }
    },

    "조셰프": {
      age: 38, isCulprit: false, phonePin: "1508", phoneHint: "형님이 누명을 쓴 해와 달.",
      past: "대저택 식음 총괄. 15년 전 식중독 사고로 누명을 쓰고 해고된 전임 주방장의 친동생이다.",
      motive: "강회장에게 원한이 깊어 언젠가 진실을 밝히려 했으나, 오늘 밤 살인은 자신의 계획이 아니다.",
      alibi: "• 21:05 ~ 21:18 : 1F 주방 — 서재용 홍차와 다과 준비\n• 21:19 ~ 21:24 : 식자재 창고 — 잠시 자리 비움\n• 21:25 ~ 21:33 : 2F 서재 앞 — 강비서에게 쟁반 인계\n• 21:34 ~ 22:00 : 1F 주방 — 혼자 뒷정리 (강회장이 먹던 와인잔 깬 뒤 숨김)",
      weakness: "21:19~21:24 주방 비웠을 때 뒷문 센서 울림. 깬 와인잔 숨김.",
      phoneData: {
        calls: [
          { name: "강비서", type: "수신", time: "21:25:01", duration: "0분 12초" },
          { name: "이장남", type: "수신", time: "21:04:11", duration: "0분 15초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "조셰프", time: "21:24", text: "주방 돌아오니 홍차 쟁반 위치 조금 틀어져 있었음. 기분 탓인가." },
            { sender: "조셰프", time: "21:40", text: "와인잔 깨뜨림. 버리지 말고 수납장에 일단 숨김." }
          ]}
        ],
        sms: [
          { from: "[식자재]", time: "18:00:00", text: "내일 오전 배송 예정." }
        ],
        notes: [
          { title: "메모", body: "15년 전 8월 사고 원본 기록 꼭 찾을 것.\n21:19 뒷문 열림." }
        ],
        searches: [
          { query: "15년 전 식중독 공소시효", time: "19:20" }
        ],
        gallery: [
          { title: "TEA_TRAY.jpg", desc: "21:17 완성한 서재용 홍차 쟁반 사진." }
        ],
        bank: [
          { date: "12.07 15:10", label: "월급 입금 (블랙우드)", amt: "+4,200,000원", type: "in" }
        ],
        calendar: [
          { date: "12.07 21:15", title: "서재 홍차/다과 준비" }
        ]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "조셰프", tier: 1, iconKey: 'letter', type: 'a4', title: '15년 전 해고 통지서', text: `조셰프 친형 해고 기록 (2011.08).` } },
        'rm_window': { clue: { ownerGroup: "조셰프", tier: 2, iconKey: 'item', type: 'item', title: '조셰프: 주방 뒷문 센서 메모', text: `21:19 식자재 창고 간 사이 뒷문 센서 울림.` } },
        'rm_pillow': { clue: { ownerGroup: "조셰프", tier: 1, iconKey: 'item', type: 'item', title: '조셰프: 홍차 찻잎 통', text: `일반 얼그레이 찻잎. 약물 성분 없음.` } },
        'rm_underbed': { clue: { ownerGroup: "조셰프", tier: 1, iconKey: 'letter', type: 'a4', title: '조셰프: 형님에게 보내는 편지', text: `"곧 진실을 밝혀내겠다. 오늘 밤은 아니다."` } },
        'rm_rug': { clue: { ownerGroup: "조셰프", tier: 1, iconKey: 'item', type: 'item', title: '조셰프: 쟁반 영수증 메모', text: `21:25 강비서에게 서재용 홍차 쟁반 인계 완료.` } },
        'rm_d1': { clue: { ownerGroup: "조셰프", tier: 1, iconKey: 'letter', type: 'a4', title: '조셰프: 식단 기록표', text: `12/07 야식: 서재 홍차 1잔, 당구장 위스키 1병.` } },
        'rm_coat': { clue: { ownerGroup: "조셰프", tier: 1, iconKey: 'item', type: 'item', title: '조셰프: 앞치마', text: `소스 자국만 있음. 혈흔 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "조셰프", tier: 2, iconKey: 'item', type: 'item', title: '깨진 와인잔 조각', text: `혈흔 없음. 단순히 설거지 중 깨진 것으로 보임.` } },
        'rm_c_top': { clue: { ownerGroup: "조셰프", tier: 1, iconKey: 'item', type: 'item', title: '조셰프: 식자재 창고 열쇠', text: `21:19~21:24 창고 출입 시 사용.` } }
      }
    },

    "최변호": {
      age: 49, isCulprit: false, phonePin: "2026", phoneHint: "올해 유언장 봉인 연도.",
      past: "대저택 고문 변호사. 유언장 공증을 담당하며 강회장의 탈세 자료를 일부 쥐고 있다.",
      motive: "공증 후 두둑한 성공 보수를 챙길 계획이었으나, 강비서와 사본을 두고 신경전을 벌였다.",
      alibi: "• 21:05 ~ 21:20 : 1F 응접실 — 강비서와 유언장 봉인 확인\n• 21:22 ~ 21:40 : 1F 응접실 — 강회장 호출 대기\n• 21:41 ~ 21:50 : 1F 복도 — 강비서와 문자 교환\n• 21:52 ~ 22:05 : 1F 로비 — 정주치가 땀을 닦으며 내려오는 것을 목격",
      weakness: "21:42 강비서에게 유언장 사본을 넘기라고 압박함.",
      phoneData: {
        calls: [
          { name: "강비서", type: "수신", time: "21:03:12", duration: "1분 04초" },
          { name: "강비서", type: "발신", time: "21:48:33", duration: "부재중" }
        ],
        kakao: [
          { room: "강비서", msgs: [
            { sender: "최변호", time: "21:08", text: "봉인 번호 7319 그대로지? 내일 오전 9시 전에는 절대 열면 안 돼." },
            { sender: "강비서", time: "21:42", text: "사본 1장 확보함. 1층 복도에서 잠깐 보자." }
          ]}
        ],
        sms: [
          { from: "[법무법인]", time: "16:30:00", text: "공증 제2026-7319호 접수 완료." }
        ],
        notes: [
          { title: "목격", body: "21:52 1F 로비. 정주치 계단에서 급하게 내려옴. 손수건으로 이마 닦음." }
        ],
        searches: [
          { query: "유언장 사본 위조 처벌", time: "21:10" }
        ],
        gallery: [
          { title: "SEAL_7319.jpg", desc: "봉인된 유언장 봉투 라벨 (공증 제2026-7319호)." }
        ],
        bank: [
          { date: "12.07 11:00", label: "고문료 입금", amt: "+15,000,000원", type: "in" }
        ],
        calendar: [
          { date: "12.08 11:00", title: "박사모 이혼/지분 회수 공증" }
        ]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "최변호", tier: 2, iconKey: 'letter', type: 'a4', title: '최변호: 공증 봉투 라벨', photoUrl: './clues/고급 명함.png', text: `공증 제2026-7319호\n(강비서와 동일한 번호 관리)` } },
        'rm_window': { clue: { ownerGroup: "최변호", tier: 1, iconKey: 'item', type: 'item', title: '최변호: 1F 로비 목격 메모', text: `21:52 정주치, 2층 계단에서 급하게 내려오며 땀을 닦음.` } },
        'rm_pillow': { clue: { ownerGroup: "최변호", tier: 1, iconKey: 'letter', type: 'a4', title: '최변호: 성공 보수 계약서', text: `유언장 공증 완료 시 성공 보수 2억 원 지급 약정.` } },
        'rm_underbed': { clue: { ownerGroup: "최변호", tier: 2, iconKey: 'letter', type: 'a4', title: '최변호: 강회장 탈세 자료 사본', text: `공증 후 협상 카드로 보관 중이던 자료.` } },
        'rm_rug': { clue: { ownerGroup: "최변호", tier: 1, iconKey: 'item', type: 'item', title: '최변호: 만년필', text: `공증 서류 서명용 만년필.` } },
        'rm_d1': { clue: { ownerGroup: "최변호", tier: 1, iconKey: 'letter', type: 'a4', title: '최변호: 명함첩', text: `검찰청 민원실 담당자 명함 포함.` } },
        'rm_coat': { clue: { ownerGroup: "최변호", tier: 1, iconKey: 'item', type: 'item', title: '최변호: 서류 가방', text: `법률 서적과 공증 도장만 들어 있음.` } },
        'rm_c_btm': { clue: { ownerGroup: "최변호", tier: 2, iconKey: 'letter', type: 'a4', title: '최변호: 강비서에게 보낸 압박 초안', text: `"사본 1부는 내 쪽으로 넘기는 게 안전할 거다."` } },
        'rm_c_top': { clue: { ownerGroup: "최변호", tier: 1, iconKey: 'receipt', type: 'receipt', title: '최변호: 법무법인 고문료 영수증', text: `2026.12.07 11:00 입금 15,000,000원.` } }
      }
    }
  }
};