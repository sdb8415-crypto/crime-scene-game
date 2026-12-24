// =========================================================================
// 테마 03: 심해 3,000m 해저기지 산소 차단 사건 (t3.js)
// - 진범(고정): 배통신 / 흉기(고정): 크롬 아령
// - 용의자 6인 전원 상세 서사/동선 + 8개 앱 풀 스펙 스마트폰 + 단서 풀 구성
// - 무힌트 -> 1회 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t3"] = {
  id: 3,
  code: "t3",
  culpritAlias: "배통신",
  trueWeapon: "크롬 아령",
  causeDesc: "정수리 좌열창 및 두개골 함몰 골절 (산소 차단 병행 위장)",
  culpritMotive: "도소장이 심해 열수구 광맥 독점 계약과 통신 로그 조작 증거를 본사 감사단에 제출하려 하자, 사고사로 위장해 범행했다.",
  safeCode: "3019",
  safeHint: "수심 3,000m와 통신 로그 암호 끝 두 자리.",
  guardLog: `[심해 3,000m 해저기지 당직 일지]
작성일: 2026.12.07 (월) / 섹터: 중앙 통제실

21:00  외부 해치 잠금 및 산소 순환률 20.9% 유지 확인.
21:08  중앙 통제실 조명 점등 확인 (도소장 로그 검토 중).
21:19  통신실 중계기 패킷 일시 차단 (배통신 단독 체류).
21:25  오엔지, 통제실 산소 밸브 점검 후 복귀.
21:33  통제실 인터컴에서 도소장과 조대장 언쟁 청취.
21:41  C-링 복도 발소리 감지 (고잠수 주장: 장비 점검).
21:43  중앙 통제실 도어 태그 [개방] (배통신 비상키).
21:50  중앙 통제실 도어 태그 [폐쇄].
21:52  안의무, 의무실 복도에서 배통신과 마주침 (손등 찰과상).
22:10  문생물, 통제실 밸브 경보 확인 후 시신 발견 -> 신고.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '해저기지 당직 일지', photoUrl: './clues/펼쳐진노트.png', text: `[심해 3,000m 해저기지 당직 일지]
작성일: 2026.12.07 (월) / 섹터: 중앙 통제실

21:00  외부 해치 잠금 및 산소 순환률 20.9% 유지 확인.
21:08  중앙 통제실 조명 점등 확인 (도소장 로그 검토 중).
21:19  통신실 중계기 패킷 일시 차단 (배통신 단독 체류).
21:25  오엔지, 통제실 산소 밸브 점검 후 복귀.
21:33  통제실 인터컴에서 도소장과 조대장 언쟁 청취.
21:41  C-링 복도 발소리 감지 (고잠수 주장: 장비 점검).
21:43  중앙 통제실 도어 태그 [개방] (배통신 비상키).
21:50  중앙 통제실 도어 태그 [폐쇄].
21:52  안의무, 의무실 복도에서 배통신과 마주침 (손등 찰과상).
22:10  문생물, 통제실 밸브 경보 확인 후 시신 발견 -> 신고.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '도소장의 폰',
        owner: '도소장', pinCode: "2145", pinHint: "통제실 벽시계가 멈춘 시각.",
        phoneData: {
          calls: [
            { name: "배통신", type: "수신", time: "21:05:14", duration: "1분 42초" },
            { name: "조대장", type: "발신", time: "21:30:22", duration: "0분 58초" },
            { name: "본사 감사실", type: "발신", time: "20:18:00", duration: "5분 03초" }
          ],
          kakao: [
            { room: "배통신", msgs: [{ sender: "도소장", time: "20:42", text: "위성 패킷 조작 내역과 광맥 계약서 내일 감사단에 넘긴다." }] },
            { room: "조대장", msgs: [{ sender: "도소장", time: "21:12", text: "잠수 작전 중단 지시는 번복 없다." }] }
          ],
          sms: [
            { from: "[기지보안]", time: "21:43:12", text: "중앙 통제실 비상키 태그 [개방] #B2" },
            { from: "[기지보안]", time: "21:50:04", text: "중앙 통제실 비상키 태그 [폐쇄] #B2" }
          ],
          notes: [{ title: "금고", body: "수심 30 + 로그 끝 19.\n배통신 조작 증거 백업 완료." }],
          searches: [{ query: "해저기지 산소 차단 과실치사", time: "19:25" }],
          gallery: [{ title: "PACKET_LOG.jpg", desc: "21:19 중계기 차단 로그 캡처." }],
          bank: [{ date: "12.07 11:30", label: "광맥 컨설팅", amt: "-210,000,000원", type: "out" }],
          calendar: [{ date: "12.08 09:00", title: "본사 감사단 화상 보고" }, { date: "12.08 13:00", title: "잠수 작전 중단 공고" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 통제 콘솔 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "정수리 열창 및 크롬 잔여물 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '시신 검시 메모', text: `정수리에 폭 6cm 직선·원형 복합 열창.\n금속 도금 미세 입자와 윤활유 잔여물 검출.\n산소 밸브는 21:48경 수동 잠금 조작된 흔적.` } },
        { label: "산소 마스크 확인", emptyMsg: "외부 손상 없음. 밸브만 닫혀 있음." },
        { label: "방수복 주머니 확인", emptyMsg: "출입 카드와 메모지만 있음." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "3019", lockHint: "수심 3,000m와 통신 로그 암호 끝 두 자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 속 기밀 서류 (광맥 계약서/로그)', photoUrl: './clues/보석함 속 종이.png', text: `[심해 광맥 독점 계약서]\n배통신 위성 중계 조작 대가: 6.4억 원\n제출 대상: 본사 특별 감사단\n\n[별첨: 잠수 작전 중단 명령서]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '통제실 블랙박스', photoUrl: './clues/녹음기.png', text: `[21:43:19] 비상키 해제.\n[21:44:40] 금속 타격음 1회.\n[21:48:05] 산소 공급 밸브 수동 차단음.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '금속 윤활유 묻은 헝겊', photoUrl: './clues/금간 시계.png', text: `통신실 장비 정비함과 동일 성분. 21:52 배통신 손등 상처와 연관 추정.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '구겨진 작전 중단서', photoUrl: './clues/검은 단추.png', text: `조대장이 21:33 인터컴 항의 직후 남겨둔 서류.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '산소 센서 보정 메모', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `21:25 오엔지 점검 당시 센서 이상 없음.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '비상키 발급 영수증', photoUrl: './clues/알약 봉투.png', text: `21:14 / 통신실 / #B2 비상키 수령 서명: 배통신.` } }
  },

  roles: {
    "고잠수": {
      age: 36, isCulprit: false, phonePin: "3612", phoneHint: "나이·월 조합.",
      past: "심해 ROV 및 포화잠수 파일럿. 도소장의 작전 중단으로 성과급이 무산됐다.",
      motive: "작전 연기를 요구했으나 살해 의도는 없었다.",
      alibi: "• 21:05 ~ 21:38 : 격납고 — ROV 점검\n• 21:40 ~ 21:47 : C-링 복도 — 발소리 청취\n• 21:49 ~ 22:05 : 숙소 복귀",
      weakness: "21:41 C-링에서 본 인물의 신원 일부를 숨김.",
      phoneData: {
        calls: [{ name: "조대장", type: "발신", time: "21:20:00", duration: "1분 15초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "고잠수", time: "21:46", text: "C-링에서 통신실 쪽으로 가는 그림자 목격." }] }],
        sms: [{ from: "[작전실]", time: "17:00:00", text: "심해 채굴 보너스 보류." }],
        notes: [{ title: "메모", body: "3019는 금고 번호." }],
        searches: [{ query: "포화잠수 감압 일정", time: "20:10" }],
        gallery: [{ title: "ROV_01.jpg", desc: "격납고 점검 사진." }],
        bank: [{ date: "12.07 10:00", label: "수당", amt: "+3,200,000원", type: "in" }],
        calendar: [{ date: "12.08 08:00", title: "ROV 재점검" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "고잠수", tier: 1, iconKey: 'letter', type: 'a4', title: '고잠수: 잠수 자격증', text: `수심 3,500m 인증.` } },
        'rm_window': { clue: { ownerGroup: "고잠수", tier: 2, iconKey: 'item', type: 'item', title: '고잠수: C-링 목격 메모', text: `21:43 통제실 방향 이동 기록.` } },
        'rm_pillow': { clue: { ownerGroup: "고잠수", tier: 1, iconKey: 'item', type: 'item', title: '고잠수: 방수 패드', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "고잠수", tier: 1, iconKey: 'receipt', type: 'receipt', title: '고잠수: 장비 청구서', text: `케이블 교체.` } },
        'rm_rug': { clue: { ownerGroup: "고잠수", tier: 1, iconKey: 'letter', type: 'a4', title: '고잠수: 성과급 이의서', text: `미제출.` } },
        'rm_d1': { clue: { ownerGroup: "고잠수", tier: 1, iconKey: 'item', type: 'item', title: '고잠수: 헤드램프', text: `배터리 잔량 90%.` } },
        'rm_coat': { clue: { ownerGroup: "고잠수", tier: 1, iconKey: 'item', type: 'item', title: '고잠수: 네오프렌 상의', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "고잠수", tier: 1, iconKey: 'item', type: 'item', title: '고잠수: 공구함', text: `렌치·드라이버.` } },
        'rm_c_top': { clue: { ownerGroup: "고잠수", tier: 1, iconKey: 'receipt', type: 'receipt', title: '고잠수: 보급 신청서', text: `산소 탱크.` } }
      }
    },

    "문생물": {
      age: 32, isCulprit: false, phonePin: "3207", phoneHint: "나이·연구동 번호.",
      past: "심해 미생물 연구원. 22:10 밸브 경보 확인 후 시신을 발견했다.",
      motive: "연구 예산 삭감으로 갈등이 있었으나 범행 동기는 약하다.",
      alibi: "• 21:00 ~ 22:08 : 바이오 랩 — 시료 배양\n• 22:10 : 통제실 발견 및 신고",
      weakness: "무단 반출한 시료 USB를 숨김.",
      phoneData: {
        calls: [{ name: "연구본부", type: "발신", time: "21:11:00", duration: "3분 02초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "문생물", time: "21:20", text: "21:19 통신 끊김 확인." }] }],
        sms: [{ from: "[랩알림]", time: "19:00:00", text: "배양기 온도 정상." }],
        notes: [{ title: "실험", body: "열수구 샘플 백업." }],
        searches: [{ query: "저산소 뇌손상 시간", time: "22:12" }],
        gallery: [{ title: "BIO_03.jpg", desc: "시료 사진." }],
        bank: [{ date: "12.07 14:00", label: "연구비", amt: "+2,700,000원", type: "in" }],
        calendar: [{ date: "12.08 11:00", title: "시료 분석 보고" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "문생물", tier: 1, iconKey: 'letter', type: 'a4', title: '문생물: 예산 삭감 통보', text: `2027년도 연구비.` } },
        'rm_window': { clue: { ownerGroup: "문생물", tier: 1, iconKey: 'item', type: 'item', title: '문생물: 피펫 랙', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "문생물", tier: 1, iconKey: 'item', type: 'item', title: '문생물: 실험복', text: `혈흔 없음.` } },
        'rm_underbed': { clue: { ownerGroup: "문생물", tier: 2, iconKey: 'item', type: 'item', title: '문생물: 암호화 USB', text: `미승인 샘플 데이터.` } },
        'rm_rug': { clue: { ownerGroup: "문생물", tier: 1, iconKey: 'receipt', type: 'receipt', title: '문생물: 시약 영수증', text: `배양액.` } },
        'rm_d1': { clue: { ownerGroup: "문생물", tier: 1, iconKey: 'letter', type: 'a4', title: '문생물: 관찰 일지', text: `21:00~22:08 기록.` } },
        'rm_coat': { clue: { ownerGroup: "문생물", tier: 1, iconKey: 'item', type: 'item', title: '문생물: 보안 카드', text: `랩 전용.` } },
        'rm_c_btm': { clue: { ownerGroup: "문생물", tier: 1, iconKey: 'item', type: 'item', title: '문생물: 냉각 팩', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "문생물", tier: 1, iconKey: 'receipt', type: 'receipt', title: '문생물: 택배 송장', text: `본사 발송.` } }
      }
    },

    "배통신": {
      age: 39, isCulprit: true, phonePin: "6419", phoneHint: "광맥 계약 대가 앞자리와 로그 끝자리.",
      past: "해저기지 통신·위성 관제 책임자. 비밀 광맥 계약 중계로 거액을 챙겼다.",
      motive: "도소장이 위성 패킷 조작 증거를 감사단에 넘기려 하자 범행을 결심했다.",
      alibi: "• 21:00 ~ 21:18 : 통신실\n• 21:19 ~ 21:42 : 중계기 점검했다고 주장\n• 21:43 ~ 21:50 : (실제) 비상키로 통제실 진입 후 크롬 아령 타격·산소 차단\n• 21:52 ~ 22:05 : 의무실 복도 — 안의무와 조우",
      weakness: "[진범] 비상키 #B2 발급 기록, 손등 찰과상, 사물함 속 크롬 아령.",
      phoneData: {
        calls: [
          { name: "도소장", type: "발신", time: "21:05:14", duration: "1분 42초" },
          { name: "위성브로커", type: "발신", time: "21:51:30", duration: "0분 21초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "배통신", time: "21:42", text: "비상키 #B2 사용. 밸브 잠그고 나옴." },
            { sender: "배통신", time: "21:53", text: "손등 까짐. 아령 닦고 숨길 것." }
          ]}
        ],
        sms: [{ from: "[기지보안]", time: "21:43:12", text: "통제실 비상키 태그 [개방] #B2" }],
        notes: [{ title: "기밀", body: "감사 전 로그 삭제.\n금고 3019." }],
        searches: [{ query: "크롬 도금 혈흔 세척", time: "19:40" }, { query: "산소 차단 사고 위장", time: "20:25" }],
        gallery: [{ title: "KEY_B2.jpg", desc: "비상키 사진." }],
        bank: [{ date: "12.07 13:00", label: "해외 중계 입금", amt: "+640,000,000원", type: "in" }],
        calendar: [{ date: "12.08 09:00", title: "감사 대응" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "배통신", tier: 2, iconKey: 'letter', type: 'a4', title: '배통신: 위성 중계 계약서', text: `6.4억 원 수수 약정.` } },
        'rm_window': { clue: { ownerGroup: "배통신", tier: 3, iconKey: 'item', type: 'item', title: '배통신: 피 묻은 거즈', text: `21:52 손등 찰과상을 지혈한 흔적.` } },
        'rm_pillow': { clue: { ownerGroup: "배통신", tier: 2, iconKey: 'receipt', type: 'receipt', title: '배통신: 비상키 수령증', text: `#B2 서명 확인.` } },
        'rm_underbed': { clue: { ownerGroup: "배통신", tier: 3, iconKey: 'letter', type: 'a4', title: '배통신: 패킷 삭제 스크립트', text: `21:19 실행 로그.` } },
        'rm_rug': { clue: { ownerGroup: "배통신", tier: 2, iconKey: 'item', type: 'item', title: '배통신: 윤활유 캔', text: `현장 헝겊과 동일 성분.` } },
        'rm_d1': { clue: { ownerGroup: "배통신", tier: 2, iconKey: 'letter', type: 'a4', title: '배통신: 브로커 메모', text: `연락처 및 계좌.` } },
        'rm_coat': { clue: { ownerGroup: "배통신", tier: 2, iconKey: 'item', type: 'item', title: '배통신: 관제 자켓', text: `소매 미세 혈흔.` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "배통신 사물함 하단 감식", actionDesc: "무거운 금속이 수건에 싸여 있습니다.",
          choices: [
            { label: "수건 제거 후 확인", clue: { ownerGroup: "배통신", tier: 3, iconKey: 'weapon', type: 'weapon', title: '배통신: 크롬 아령', photoUrl: './weapons/아령.png', text: `모서리에 미세 두피 조직과 혈흔 잔류.\n도소장 정수리 열창과 일치.` } },
            { label: "외부만 확인", emptyMsg: "수건 뭉치만 보임." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "배통신", tier: 1, iconKey: 'receipt', type: 'receipt', title: '배통신: 통신비 청구서', text: `정상.` } }
      }
    },

    "안의무": {
      age: 43, isCulprit: false, phonePin: "4308", phoneHint: "나이·근무월.",
      past: "기지 의무관. 21:52 복도에서 배통신의 손등 상처를 목격했다.",
      motive: "의약품 재고 누락을 숨기고 있었으나 살해 동기는 없음.",
      alibi: "• 21:00 ~ 21:50 : 의무실\n• 21:52 : 배통신 목격",
      weakness: "진정제 재고 일부 누락.",
      phoneData: {
        calls: [{ name: "배통신", type: "수신", time: "21:52:40", duration: "0분 14초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "안의무", time: "21:55", text: "배통신 손등 상처가 꽤 깊어 보였음." }] }],
        sms: [{ from: "[약국]", time: "14:00:00", text: "재고 감사 예정." }],
        notes: [{ title: "메모", body: "저산소 사망은 21:48 이후." }],
        searches: [{ query: "두부 함몰 골절 즉사 여부", time: "22:15" }],
        gallery: [{ title: "MED_01.jpg", desc: "의무실 약품 목록." }],
        bank: [{ date: "12.07 12:00", label: "급여", amt: "+5,100,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "정기 검진" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "안의무", tier: 1, iconKey: 'letter', type: 'a4', title: '안의무: 면허증', text: `응급의학과 전문의.` } },
        'rm_window': { clue: { ownerGroup: "안의무", tier: 2, iconKey: 'item', type: 'item', title: '안의무: 목격 메모', text: `21:52 배통신 손등 찰과상 기록.` } },
        'rm_pillow': { clue: { ownerGroup: "안의무", tier: 1, iconKey: 'item', type: 'item', title: '안의무: 청진기', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "안의무", tier: 1, iconKey: 'receipt', type: 'receipt', title: '안의무: 약품 명세', text: `진정제 일부 누락.` } },
        'rm_rug': { clue: { ownerGroup: "안의무", tier: 1, iconKey: 'letter', type: 'a4', title: '안의무: 검시 초안', text: `두부 타격 우선.` } },
        'rm_d1': { clue: { ownerGroup: "안의무", tier: 1, iconKey: 'item', type: 'item', title: '안의무: 소독약', text: `미개봉.` } },
        'rm_coat': { clue: { ownerGroup: "안의무", tier: 1, iconKey: 'item', type: 'item', title: '안의무: 가운', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "안의무", tier: 1, iconKey: 'item', type: 'item', title: '안의무: 구급함', text: `거즈·붕대.` } },
        'rm_c_top': { clue: { ownerGroup: "안의무", tier: 1, iconKey: 'receipt', type: 'receipt', title: '안의무: 보급 영수증', text: `정상.` } }
      }
    },

    "오엔지": {
      age: 35, isCulprit: false, phonePin: "3502", phoneHint: "나이·설비동 번호.",
      past: "생명유지장치 엔지니어. 21:25 통제실 밸브 점검을 마쳤다.",
      motive: "과로 불만이 있었으나 살해 의도는 없음.",
      alibi: "• 21:00 ~ 21:24 : 기계실\n• 21:25 : 통제실 밸브 점검\n• 21:28 ~ 22:05 : 기계실",
      weakness: "점검 로그 서명 누락.",
      phoneData: {
        calls: [{ name: "도소장", type: "수신", time: "21:24:00", duration: "0분 25초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "오엔지", time: "21:26", text: "밸브 이상 없음." }] }],
        sms: [{ from: "[설비]", time: "18:30:00", text: "산소 탱크 압력 정상." }],
        notes: [{ title: "점검", body: "21:25 시점 정상." }],
        searches: [{ query: "수동 밸브 잠금 토크", time: "21:30" }],
        gallery: [{ title: "VALVE_01.jpg", desc: "점검 사진." }],
        bank: [{ date: "12.07 11:00", label: "급여", amt: "+4,000,000원", type: "in" }],
        calendar: [{ date: "12.08 09:00", title: "필터 교체" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'letter', type: 'a4', title: '오엔지: 밸브 도면', text: `중앙 통제실 계통.` } },
        'rm_window': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'item', type: 'item', title: '오엔지: 토크 렌치', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'item', type: 'item', title: '오엔지: 작업복', text: `기름때만 있음.` } },
        'rm_underbed': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'receipt', type: 'receipt', title: '오엔지: 부품 청구서', text: `가스켓.` } },
        'rm_rug': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'letter', type: 'a4', title: '오엔지: 점검 체크리스트', text: `21:25 기록.` } },
        'rm_d1': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'item', type: 'item', title: '오엔지: 멀티미터', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'item', type: 'item', title: '오엔지: 방진복', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'item', type: 'item', title: '오엔지: 스페어 밸브', text: `미사용.` } },
        'rm_c_top': { clue: { ownerGroup: "오엔지", tier: 1, iconKey: 'receipt', type: 'receipt', title: '오엔지: 정비 일지', text: `정상.` } }
      }
    },

    "조대장": {
      age: 51, isCulprit: false, phonePin: "5101", phoneHint: "나이·기지 1호.",
      past: "해저기지 현장 대장. 도소장의 작전 중단 지시에 반발했다.",
      motive: "언쟁은 있었으나 직접 살해하지 않았다.",
      alibi: "• 21:00 ~ 21:32 : 작전실\n• 21:33 : 인터컴 언쟁\n• 21:35 ~ 22:05 : 작전실",
      weakness: "중단 명령서 항의 기록.",
      phoneData: {
        calls: [{ name: "도소장", type: "수신", time: "21:30:22", duration: "0분 58초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "조대장", time: "21:35", text: "언쟁 후 복귀. 통제실 안 들어감." }] }],
        sms: [{ from: "[본부]", time: "16:00:00", text: "작전 중단 지시." }],
        notes: [{ title: "메모", body: "배통신 비상키 관리 확인." }],
        searches: [{ query: "해저기지 지휘권 분쟁", time: "20:00" }],
        gallery: [{ title: "CMD_01.jpg", desc: "명령서 사진." }],
        bank: [{ date: "12.07 10:00", label: "급여", amt: "+6,200,000원", type: "in" }],
        calendar: [{ date: "12.08 13:00", title: "작전 중단 회의" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'letter', type: 'a4', title: '조대장: 작전 중단 명령서', text: `도소장 서명.` } },
        'rm_window': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'item', type: 'item', title: '조대장: 해저 지도', text: `열수구 구역.` } },
        'rm_pillow': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'item', type: 'item', title: '조대장: 모자', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'receipt', type: 'receipt', title: '조대장: 보급 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'letter', type: 'a4', title: '조대장: 항의서 초안', text: `미제출.` } },
        'rm_d1': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'item', type: 'item', title: '조대장: 무전기', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'item', type: 'item', title: '조대장: 지휘관 자켓', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'item', type: 'item', title: '조대장: 서류함', text: `작전 기록.` } },
        'rm_c_top': { clue: { ownerGroup: "조대장", tier: 1, iconKey: 'receipt', type: 'receipt', title: '조대장: 출장비', text: `정상.` } }
      }
    }
  }
};