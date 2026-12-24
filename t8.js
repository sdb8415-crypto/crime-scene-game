// =========================================================================
// 테마 08: K-POP 대형 기획사 연습생 데뷔조 살인사건 (t8.js)
// - 무힌트 -> 1회 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t8"] = {
  id: 8,
  code: "t8",
  culpritAlias: "한매니",
  trueWeapon: "황금 트로피",
  causeDesc: "좌측 두정부 함몰 골절 및 급성 뇌출혈",
  culpritMotive: "데뷔조 투표 조작 및 정산 횡령 장부가 언론과 감사팀에 넘어가기 직전, 증거를 없애기 위해 범행했다.",
  safeCode: "0824",
  safeHint: "데뷔조 결성일.",
  guardLog: `[레이블 B1 스튜디오 야간 보안 일지]
작성일: 2026.12.07 / 당직: 정보안

21:00  B1 메인 녹음실 출입 카드 통제 개시.
21:08  녹음실 조명 점등 확인 (손프로 마스터 트랙 검토 중).
21:19  장비 창고 도어 센서 감지 (3분 후 복귀).
21:25  서안무, 녹음실에 음료·악보 전달 후 퇴실.
21:33  녹음실 복도에서 손프로와 윤대표 언쟁 청취.
21:41  비상계단 발소리 감지 (김센터 주장: 환기).
21:43  메인 녹음실 마스터키 태그 [개방] (#08).
21:50  메인 녹음실 마스터키 태그 [폐쇄].
21:52  박작곡, 로비에서 한매니와 조우 (한매니 소매 젖음).
22:10  강보컬, 녹음실 문이 열린 것을 보고 호출 -> 신고.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '야간 보안 일지', photoUrl: './clues/펼쳐진노트.png', text: `[레이블 B1 스튜디오 야간 보안 일지]
작성일: 2026.12.07 / 당직: 정보안

21:00  B1 메인 녹음실 출입 카드 통제 개시.
21:08  녹음실 조명 점등 확인 (손프로 마스터 트랙 검토 중).
21:19  장비 창고 도어 센서 감지 (3분 후 복귀).
21:25  서안무, 녹음실에 음료·악보 전달 후 퇴실.
21:33  녹음실 복도에서 손프로와 윤대표 언쟁 청취.
21:41  비상계단 발소리 감지 (김센터 주장: 환기).
21:43  메인 녹음실 마스터키 태그 [개방] (#08).
21:50  메인 녹음실 마스터키 태그 [폐쇄].
21:52  박작곡, 로비에서 한매니와 조우 (한매니 소매 젖음).
22:10  강보컬, 녹음실 문이 열린 것을 보고 호출 -> 신고.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '손프로의 폰',
        owner: '손프로', pinCode: "2145", pinHint: "부스 벽시계가 멈춘 시각.",
        phoneData: {
          calls: [
            { name: "한매니", type: "수신", time: "21:04:50", duration: "1분 22초" },
            { name: "윤대표", type: "발신", time: "21:29:15", duration: "0분 49초" },
            { name: "감사팀장", type: "발신", time: "20:16:00", duration: "4분 05초" }
          ],
          kakao: [
            { room: "한매니", msgs: [{ sender: "손프로", time: "20:39", text: "내일 오전에 투표 조작·정산 장부 원본 제출한다." }] },
            { room: "강보컬", msgs: [{ sender: "손프로", time: "21:03", text: "결성일 금고에 계약서 파기 문건 넣어뒀어." }] }
          ],
          sms: [
            { from: "[사옥보안]", time: "21:43:12", text: "메인 녹음실 #08 [개방]" },
            { from: "[사옥보안]", time: "21:50:04", text: "메인 녹음실 #08 [폐쇄]" }
          ],
          notes: [{ title: "금고", body: "결성일 4자리.\n백업은 별도 보관." }],
          searches: [{ query: "음원 정산 횡령 고발", time: "19:22" }],
          gallery: [{ title: "SETTLE_LOG.jpg", desc: "정산 누락 내역 캡처." }],
          bank: [{ date: "12.07 13:30", label: "활동비 이체", amt: "-65,000,000원", type: "out" }],
          calendar: [{ date: "12.08 10:00", title: "감사팀 자료 제출" }, { date: "12.08 14:00", title: "데뷔조 라인업 재조정" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 콘솔 주변 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "두정부 함몰 형태 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '현장 검시 메모', text: `좌측 두정부에 직각 모서리 함몰 골절.\n금속 도금 미세 잔여물 검출.\n음료 컵은 엎어져 있고 바닥에 물기 자국.` } },
        { label: "헤드폰 확인", emptyMsg: "외부 파손 없음." },
        { label: "주머니 확인", emptyMsg: "출입 카드와 메모 1장." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "0824", lockHint: "데뷔조 결성일.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 속 기밀 서류 (정산 장부/조정안)', photoUrl: './clues/보석함 속 종이.png', text: `[투표·정산 장부]\n누락 금액: 6.5억 원 (한매니 관리)\n제출 예정: 2026.12.08 10:00\n\n[별첨: 데뷔조 멤버 교체 통보서]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '녹음 트랙 백업', photoUrl: './clues/녹음기.png', text: `[21:43:21] 도어 해제.\n[21:44:55] 금속 타격음.\n[21:49:38] 세면대 물소리.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '젖은 타월 조각', photoUrl: './clues/금간 시계.png', text: `희석된 혈흔 및 도금 입자 검출.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '찢어진 계약서', photoUrl: './clues/검은 단추.png', text: `21:33 언쟁 중 구겨진 서류.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '음료 컵 메모', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `21:25 서안무 전달 기록.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '마스터키 대장', photoUrl: './clues/알약 봉투.png', text: `21:12 #08 반출 기록.` } }
  },

  roles: {
    "강보컬": {
      age: 21, phonePin: "2108", phoneHint: "나이·결성월.",
      past: "데뷔조 메인 보컬. 22:10 최초 호출자다.",
      motive: "파트 분배 갈등이 있었으나 살해 의도는 없다.",
      alibi: "• 21:00 ~ 22:08 : 보컬 연습실\n• 22:10 : 녹음실 확인 후 신고",
      weakness: "비공개 데모 음원 유출 의혹.",
      phoneData: {
        calls: [{ name: "손프로", type: "수신", time: "21:03:00", duration: "0분 40초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "강보컬", time: "22:11", text: "문이 열려 있었음." }] }],
        sms: [{ from: "[레이블]", time: "15:00:00", text: "0824 결성일 기념 촬영." }],
        notes: [{ title: "메모", body: "금고 0824." }],
        searches: [{ query: "데뷔조 교체 기준", time: "20:00" }],
        gallery: [{ title: "VOCAL_01.jpg", desc: "연습실 사진." }],
        bank: [{ date: "12.07 11:00", label: "활동비", amt: "+1,200,000원", type: "in" }],
        calendar: [{ date: "12.08 14:00", title: "라인업 회의" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'letter', type: 'a4', title: '강보컬: 파트 분배표', text: `수정 전 초안.` } },
        'rm_window': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'item', type: 'item', title: '강보컬: 마이크 커버', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'item', type: 'item', title: '강보컬: 인이어', text: `케이스 보관.` } },
        'rm_underbed': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'receipt', type: 'receipt', title: '강보컬: 목캔디 영수증', text: `편의점.` } },
        'rm_rug': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'letter', type: 'a4', title: '강보컬: 가사 노트', text: `자작 메모.` } },
        'rm_d1': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'item', type: 'item', title: '강보컬: 보습제', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'item', type: 'item', title: '강보컬: 후드집업', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'item', type: 'item', title: '강보컬: 백팩', text: `악보.` } },
        'rm_c_top': { clue: { ownerGroup: "강보컬", tier: 1, iconKey: 'receipt', type: 'receipt', title: '강보컬: 택시 영수증', text: `사옥 도착.` } }
      }
    },

    "김센터": {
      age: 20, phonePin: "2009", phoneHint: "나이·입사월.",
      past: "데뷔조 센터 연습생. 21:41 비상계단에서 환기했다고 주장한다.",
      motive: "투표 순위 압박이 있었으나 살해 동기는 약하다.",
      alibi: "• 21:00 ~ 21:39 : 안무실\n• 21:40 ~ 21:46 : 비상계단\n• 21:48 ~ 22:05 : 안무실",
      weakness: "숙소 외출 기록 누락.",
      phoneData: {
        calls: [{ name: "한매니", type: "발신", time: "21:15:00", duration: "1분 02초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "김센터", time: "21:47", text: "계단에서 그림자 목격." }] }],
        sms: [{ from: "[매니지먼트]", time: "14:00:00", text: "컨디션 관리 주의." }],
        notes: [{ title: "메모", body: "0824 금고." }],
        searches: [{ query: "데뷔조 투표 규정", time: "19:30" }],
        gallery: [{ title: "DANCE_01.jpg", desc: "거울 셀카." }],
        bank: [{ date: "12.07 10:00", label: "지원금", amt: "+800,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "보컬 레슨" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "김센터", tier: 1, iconKey: 'letter', type: 'a4', title: '김센터: 연습생 계약서', text: `표준 계약.` } },
        'rm_window': { clue: { ownerGroup: "김센터", tier: 2, iconKey: 'item', type: 'item', title: '김센터: 계단 메모', text: `21:43 녹음실 방향 이동.` } },
        'rm_pillow': { clue: { ownerGroup: "김센터", tier: 1, iconKey: 'item', type: 'item', title: '김센터: 수면대', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "김센터", tier: 1, iconKey: 'receipt', type: 'receipt', title: '김센터: 카페 영수증', text: `아이스티.` } },
        'rm_rug': { clue: { ownerGroup: "김센터", tier: 1, iconKey: 'letter', type: 'a4', title: '김센터: 평가표', text: `월말 평가.` } },
        'rm_d1': { clue: { ownerGroup: "김센터", tier: 1, iconKey: 'item', type: 'item', title: '김센터: 틴트', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "김센터", tier: 1, iconKey: 'item', type: 'item', title: '김센터: 패딩', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "김센터", tier: 1, iconKey: 'item', type: 'item', title: '김센터: 운동화 함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "김센터", tier: 1, iconKey: 'receipt', type: 'receipt', title: '김센터: 레슨비 영수증', text: `정상.` } }
      }
    },

    "박작곡": {
      age: 34, phonePin: "3405", phoneHint: "나이·데뷔월.",
      past: "전속 작곡가. 21:52 로비에서 한매니를 목격했다.",
      motive: "저작권료 미정산 갈등이 있었으나 살해 동기는 없다.",
      alibi: "• 21:00 ~ 21:50 : 작업실\n• 21:52 : 로비 조우",
      weakness: "미등록 트랙 파일 보관.",
      phoneData: {
        calls: [{ name: "한매니", type: "수신", time: "21:53:00", duration: "0분 17초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "박작곡", time: "21:55", text: "한매니 소매가 젖어 있었음." }] }],
        sms: [{ from: "[저작권]", time: "15:00:00", text: "신탁 등록 완료." }],
        notes: [{ title: "메모", body: "0824 금고." }],
        searches: [{ query: "음원 저작권 정산 분쟁", time: "20:00" }],
        gallery: [{ title: "WAVE_08.jpg", desc: "파형 캡처." }],
        bank: [{ date: "12.07 12:00", label: "선급금", amt: "+15,000,000원", type: "in" }],
        calendar: [{ date: "12.08 11:00", title: "믹싱 회의" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "박작곡", tier: 1, iconKey: 'letter', type: 'a4', title: '박작곡: 저작권 정산서', text: `미지급 내역.` } },
        'rm_window': { clue: { ownerGroup: "박작곡", tier: 2, iconKey: 'item', type: 'item', title: '박작곡: 로비 목격 메모', text: `21:52 한매니 소매 젖음.` } },
        'rm_pillow': { clue: { ownerGroup: "박작곡", tier: 1, iconKey: 'item', type: 'item', title: '박작곡: 헤드셋', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "박작곡", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박작곡: 장비 영수증', text: `오디오 인터페이스.` } },
        'rm_rug': { clue: { ownerGroup: "박작곡", tier: 1, iconKey: 'letter', type: 'a4', title: '박작곡: 악보 시트', text: `데모.` } },
        'rm_d1': { clue: { ownerGroup: "박작곡", tier: 1, iconKey: 'item', type: 'item', title: '박작곡: USB', text: `트랙 백업.` } },
        'rm_coat': { clue: { ownerGroup: "박작곡", tier: 1, iconKey: 'item', type: 'item', title: '박작곡: 자켓', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "박작곡", tier: 1, iconKey: 'item', type: 'item', title: '박작곡: 케이블 함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "박작곡", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박작곡: 주차권', text: `B1.` } }
      }
    },

    "서안무": {
      age: 29, phonePin: "2906", phoneHint: "나이·계약월.",
      past: "퍼포먼스 디렉터. 21:25 음료·악보를 전달했다.",
      motive: "안무 크레딧 누락 불만이 있었으나 살해 의도는 없다.",
      alibi: "• 21:00 ~ 21:25 : 전달\n• 21:28 ~ 22:05 : 안무실",
      weakness: "하청 트레이너 비용 미정산.",
      phoneData: {
        calls: [{ name: "손프로", type: "수신", time: "21:24:00", duration: "0분 22초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "서안무", time: "21:26", text: "전달 완료." }] }],
        sms: [{ from: "[레이블]", time: "14:00:00", text: "동선 시안 확정." }],
        notes: [{ title: "메모", body: "21:25 생존." }],
        searches: [{ query: "안무 저작권 분쟁", time: "19:30" }],
        gallery: [{ title: "CHOREO.jpg", desc: "동선 메모." }],
        bank: [{ date: "12.07 10:00", label: "용역비", amt: "+6,000,000원", type: "in" }],
        calendar: [{ date: "12.08 13:00", title: "리허설" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'letter', type: 'a4', title: '서안무: 동선 시안', text: `정상.` } },
        'rm_window': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'item', type: 'item', title: '서안무: 트레이너 컵', text: `세척 완료.` } },
        'rm_pillow': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'item', type: 'item', title: '서안무: 타월', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'receipt', type: 'receipt', title: '서안무: 음료 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'letter', type: 'a4', title: '서안무: 크레딧 메모', text: `누락 항의.` } },
        'rm_d1': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'item', type: 'item', title: '서안무: 스톱워치', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'item', type: 'item', title: '서안무: 트레이닝복', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'item', type: 'item', title: '서안무: 가방', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "서안무", tier: 1, iconKey: 'receipt', type: 'receipt', title: '서안무: 주차권', text: `정상.` } }
      }
    },

    "윤대표": {
      age: 46, phonePin: "4611", phoneHint: "나이·설립월.",
      past: "기획사 대표. 21:33 복도에서 손프로와 언쟁했다.",
      motive: "감사 대응 갈등이 있었으나 직접 살해하지 않았다.",
      alibi: "• 21:00 ~ 21:31 : 대표실\n• 21:33 ~ 21:38 : 언쟁\n• 21:40 ~ 22:05 : 대표실",
      weakness: "비자금 계좌 일부 기록.",
      phoneData: {
        calls: [{ name: "손프로", type: "발신", time: "21:29:15", duration: "0분 49초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "윤대표", time: "21:39", text: "언쟁 후 복귀." }] }],
        sms: [{ from: "[감사팀]", time: "14:00:00", text: "장부 제출 요청." }],
        notes: [{ title: "메모", body: "0824 금고." }],
        searches: [{ query: "연예기획사 배임 처벌", time: "19:40" }],
        gallery: [{ title: "CEO_01.jpg", desc: "계약서." }],
        bank: [{ date: "12.07 10:00", label: "출금", amt: "-30,000,000원", type: "out" }],
        calendar: [{ date: "12.08 10:00", title: "감사 대응" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "윤대표", tier: 2, iconKey: 'letter', type: 'a4', title: '윤대표: 계약서 사본', text: `정산 조항.` } },
        'rm_window': { clue: { ownerGroup: "윤대표", tier: 1, iconKey: 'item', type: 'item', title: '윤대표: 만년필', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "윤대표", tier: 1, iconKey: 'item', type: 'item', title: '윤대표: 수트', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "윤대표", tier: 1, iconKey: 'receipt', type: 'receipt', title: '윤대표: 호텔 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "윤대표", tier: 1, iconKey: 'letter', type: 'a4', title: '윤대표: 메모', text: `라인업 조정.` } },
        'rm_d1': { clue: { ownerGroup: "윤대표", tier: 1, iconKey: 'item', type: 'item', title: '윤대표: 시계함', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "윤대표", tier: 1, iconKey: 'item', type: 'item', title: '윤대표: 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "윤대표", tier: 1, iconKey: 'item', type: 'item', title: '윤대표: 서류함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "윤대표", tier: 1, iconKey: 'receipt', type: 'receipt', title: '윤대표: 주차권', text: `정상.` } }
      }
    },

    "한매니": {
      age: 37, phonePin: "6508", phoneHint: "누락 금액 앞자리와 키 번호.",
      past: "데뷔조 총괄 매니저. 투표·정산 자금을 관리해 왔다.",
      motive: "내일 오전 감사팀 제출 전 증거를 없애려 했다.",
      alibi: "• 21:00 ~ 21:18 : 매니저실\n• 21:19 ~ 21:42 : 창고 점검 주장\n• 21:43 ~ 21:50 : 녹음실 출입 기록\n• 21:52 : 로비 조우",
      weakness: "젖은 소매, 마스터키 #08 로그, 트로피 도금 흔적.",
      phoneData: {
        calls: [
          { name: "손프로", type: "발신", time: "21:04:50", duration: "1분 22초" },
          { name: "정산책", type: "발신", time: "21:51:55", duration: "0분 18초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "한매니", time: "21:42", text: "#08 사용. 장부 회수." },
            { sender: "한매니", time: "21:54", text: "소매 젖음. 트로피 세척." }
          ]}
        ],
        sms: [{ from: "[사옥보안]", time: "21:43:12", text: "#08 개방" }],
        notes: [{ title: "기밀", body: "금고 0824." }],
        searches: [{ query: "금속 도금 혈흔 제거", time: "19:45" }, { query: "정산 장부 파기", time: "20:30" }],
        gallery: [{ title: "KEY_08.jpg", desc: "마스터키 사진." }],
        bank: [{ date: "12.07 13:35", label: "활동비 입금", amt: "+65,000,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "장부 회수" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "한매니", tier: 2, iconKey: 'letter', type: 'a4', title: '한매니: 정산 장부 사본', text: `6.5억 원 누락.` } },
        'rm_window': { clue: { ownerGroup: "한매니", tier: 3, iconKey: 'item', type: 'item', title: '한매니: 젖은 소매', text: `21:52 로비 조우 시 목격.` } },
        'rm_pillow': { clue: { ownerGroup: "한매니", tier: 2, iconKey: 'receipt', type: 'receipt', title: '한매니: 키 수령증', text: `#08 서명.` } },
        'rm_underbed': { clue: { ownerGroup: "한매니", tier: 3, iconKey: 'letter', type: 'a4', title: '한매니: 투표 조작 메모', text: `순위 조정 내역.` } },
        'rm_rug': { clue: { ownerGroup: "한매니", tier: 2, iconKey: 'item', type: 'item', title: '한매니: 젖은 타월', text: `현장 조각과 유사.` } },
        'rm_d1': { clue: { ownerGroup: "한매니", tier: 2, iconKey: 'letter', type: 'a4', title: '한매니: 계좌 메모', text: `6508.` } },
        'rm_coat': { clue: { ownerGroup: "한매니", tier: 2, iconKey: 'item', type: 'item', title: '한매니: 점퍼', text: `소매 습기.` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "매니저실 하단 함 감식", actionDesc: "묵직한 금속 물체가 천에 싸여 있습니다.",
          choices: [
            { label: "천을 풀고 확인", clue: { ownerGroup: "한매니", tier: 3, iconKey: 'weapon', type: 'weapon', title: '한매니: 황금 트로피', photoUrl: './weapons/트로피.png', text: `모서리에 미세 혈흔 및 도금 손상.\n손프로 두정부 골절과 일치.` } },
            { label: "외부만 확인", emptyMsg: "천 뭉치만 보임." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "한매니", tier: 1, iconKey: 'receipt', type: 'receipt', title: '한매니: 창고 점검표', text: `21:19 기록.` } }
      }
    }
  }
};