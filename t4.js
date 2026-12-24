// =========================================================================
// 테마 04: 청담동 하이엔드 성형외과 원장 살인 (t4.js)
// - 용의자 6인 전원 상세 서사/동선 + 8개 앱 풀 스펙 스마트폰 + 단서 풀 구성
// - 무힌트 -> 1회 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t4"] = {
  id: 4,
  code: "t4",
  culpritAlias: "차브로",
  trueWeapon: "황금 트로피",
  causeDesc: "측두부 사각 모서리 함몰 골절 및 급성 지주막하출혈",
  culpritMotive: "회복실 CCTV 백업과 불법 마약·대리수술 장부가 경찰에 넘어가기 직전이었다.",
  safeCode: "0814",
  safeHint: "병원 개원일.",
  guardLog: `[청담 라움클리닉 야간 보안 일지]
작성일: 2026.12.07 (월) / 당직: 박보안

21:00  1층 로비 셔터 하강 및 지하 주차장 출입 통제.
21:08  VIP 회복실 조명 점등 확인 (류원장 차트 검토 중).
21:19  약제실 도어 센서 감지 (3분 후 복귀).
21:25  노간호, 회복실 수액·진통제 세팅 후 퇴실.
21:33  VIP 회복실 복도에서 류원장과 윤사모 언쟁 청취.
21:41  엘리베이터 홀 발소리 감지 (마부원 주장: 흡연).
21:43  VIP 회복실 카드키 태그 [개방] (마스터 #02).
21:50  VIP 회복실 카드키 태그 [폐쇄].
21:52  김실장, 1층 로비에서 차브로와 마주침 (차브로 소매 젖음).
22:10  박배우, 회복실 문이 열린 채 있는 것을 보고 호출 -> 신고.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '야간 보안 일지', photoUrl: './clues/펼쳐진노트.png', text: `[청담 라움클리닉 야간 보안 일지]
작성일: 2026.12.07 (월) / 당직: 박보안

21:00  1층 로비 셔터 하강 및 지하 주차장 출입 통제.
21:08  VIP 회복실 조명 점등 확인 (류원장 차트 검토 중).
21:19  약제실 도어 센서 감지 (3분 후 복귀).
21:25  노간호, 회복실 수액·진통제 세팅 후 퇴실.
21:33  VIP 회복실 복도에서 류원장과 윤사모 언쟁 청취.
21:41  엘리베이터 홀 발소리 감지 (마부원 주장: 흡연).
21:43  VIP 회복실 카드키 태그 [개방] (마스터 #02).
21:50  VIP 회복실 카드키 태그 [폐쇄].
21:52  김실장, 1층 로비에서 차브로와 마주침 (차브로 소매 젖음).
22:10  박배우, 회복실 문이 열린 채 있는 것을 보고 호출 -> 신고.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '류원장의 폰',
        owner: '류원장', pinCode: "2145", pinHint: "회복실 벽시계가 멈춘 시각.",
        phoneData: {
          calls: [
            { name: "차브로", type: "수신", time: "21:06:12", duration: "1분 28초" },
            { name: "윤사모", type: "발신", time: "21:28:04", duration: "0분 55초" },
            { name: "강남경찰서 수사관", type: "발신", time: "20:19:00", duration: "6분 12초" }
          ],
          kakao: [
            { room: "차브로", msgs: [{ sender: "류원장", time: "20:38", text: "내일 오전 10시에 대리수술·향정 장부 원본 제출한다." }] },
            { room: "김실장", msgs: [{ sender: "류원장", time: "21:01", text: "개원일 금고에 계약서 파기 문건 넣어뒀어." }] }
          ],
          sms: [
            { from: "[클리닉보안]", time: "21:43:12", text: "VIP 회복실 마스터키 #02 [개방]" },
            { from: "[클리닉보안]", time: "21:50:04", text: "VIP 회복실 마스터키 #02 [폐쇄]" }
          ],
          notes: [{ title: "금고", body: "개원일 4자리.\n장부 사본은 내 방에도 있음." }],
          searches: [{ query: "의료법 위반 자수 감경", time: "19:45" }],
          gallery: [{ title: "DRUG_LOG.jpg", desc: "향정신성의약품 반출 대장 사진." }],
          bank: [{ date: "12.07 14:10", label: "로비 현금 인출", amt: "-80,000,000원", type: "out" }],
          calendar: [{ date: "12.08 10:00", title: "장부 원본 제출" }, { date: "12.08 14:00", title: "윤사모 위자료 합의" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 회복실 바닥 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "측두부 함몰 형태 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '현장 검시 메모', text: `우측 측두부에 직각 모서리가 찍힌 함몰 골절.\n도금 입자 미세 검출.\n수액 라인은 21:47경 임의 잠금 상태.` } },
        { label: "손목 링거 바늘 확인", emptyMsg: "이탈 흔적 없음. 진정제 혼합 여부 확인 필요." },
        { label: "가운 주머니 확인", emptyMsg: "처방전 메모지 1장." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "0814", lockHint: "병원 개원일.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 속 기밀 서류 (장부/합의서)', photoUrl: './clues/보석함 속 종이.png', text: `[대리수술·향정 반출 장부]\n연루 인원: 차브로 외 2명\n제출 예정: 2026.12.08 10:00\n\n[별첨: 윤사모 시술 부작용 합의 파기서]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '데스크 녹음기', photoUrl: './clues/녹음기.png', text: `[21:43:20] 도어락 해제.\n[21:45:02] 금속 타격음.\n[21:49:40] 세면대 물 틀고 끄는 소리.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '세면대 배수구 닦은 거즈', photoUrl: './clues/금간 시계.png', text: `희석된 혈흔과 금색 도금 흔적.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '찢어진 합의서 초안', photoUrl: './clues/검은 단추.png', text: `21:33 언쟁 중 구겨진 서류.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '수액 병 라벨', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `21:25 노간호 세팅 기록과 일치.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '마스터키 반납 대장', photoUrl: './clues/알약 봉투.png', text: `21:12 #02 반출 서명란 번짐.` } }
  },

  roles: {
    "김실장": {
      age: 35, isCulprit: false, phonePin: "3508", phoneHint: "나이·개원월.",
      past: "클리닉 총괄 실장. VIP 고객 관리와 정산을 맡았다.",
      motive: "정산 누락 의혹을 받고 있었으나, 21:52 로비에서 차브로의 젖은 소매를 봤다.",
      alibi: "• 21:00 ~ 21:50 : 데스크 정산\n• 21:52 : 1층 로비에서 차브로 목격",
      weakness: "비공식 VIP 할인 장부를 숨김.",
      phoneData: {
        calls: [{ name: "차브로", type: "수신", time: "21:53:10", duration: "0분 19초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "김실장", time: "21:55", text: "차브로 소매 끝이 젖어 있었음." }] }],
        sms: [{ from: "[세무]", time: "16:00:00", text: "현금 영수증 누락 소명 요청." }],
        notes: [{ title: "메모", body: "개원일 0814." }],
        searches: [{ query: "병원장 사망 시 채권 회수", time: "22:15" }],
        gallery: [{ title: "VIP_LIST.jpg", desc: "고객 명단." }],
        bank: [{ date: "12.07 13:00", label: "급여", amt: "+5,800,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "경찰 조사 협조" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "김실장", tier: 1, iconKey: 'letter', type: 'a4', title: '김실장: VIP 장부 사본', text: `할인 내역.` } },
        'rm_window': { clue: { ownerGroup: "김실장", tier: 2, iconKey: 'item', type: 'item', title: '김실장: 로비 목격 메모', text: `21:52 차브로 소매 젖음 기록.` } },
        'rm_pillow': { clue: { ownerGroup: "김실장", tier: 1, iconKey: 'item', type: 'item', title: '김실장: 태블릿 케이스', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "김실장", tier: 1, iconKey: 'receipt', type: 'receipt', title: '김실장: 꽃배달 영수증', text: `개원 기념.` } },
        'rm_rug': { clue: { ownerGroup: "김실장", tier: 1, iconKey: 'letter', type: 'a4', title: '김실장: 퇴직금 계산서', text: `미확정.` } },
        'rm_d1': { clue: { ownerGroup: "김실장", tier: 1, iconKey: 'item', type: 'item', title: '김실장: 도장', text: `법인 인감 아님.` } },
        'rm_coat': { clue: { ownerGroup: "김실장", tier: 1, iconKey: 'item', type: 'item', title: '김실장: 블레이저', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "김실장", tier: 1, iconKey: 'item', type: 'item', title: '김실장: 서류함', text: `정산표.` } },
        'rm_c_top': { clue: { ownerGroup: "김실장", tier: 1, iconKey: 'receipt', type: 'receipt', title: '김실장: 주차권', text: `B2.` } }
      }
    },

    "노간호": {
      age: 28, isCulprit: false, phonePin: "2819", phoneHint: "나이·약제실 코드.",
      past: "수술실·회복실 전담 간호사. 21:19 약제실 출입 기록이 있다.",
      motive: "향정 재고 실수로 징계 위기였으나 살해 의도는 없음.",
      alibi: "• 21:00 ~ 21:18 : 스테이션\n• 21:19 ~ 21:22 : 약제실\n• 21:25 : 회복실 세팅 후 퇴실",
      weakness: "재고 오기입을 감추려 함.",
      phoneData: {
        calls: [{ name: "류원장", type: "수신", time: "21:18:00", duration: "0분 40초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "노간호", time: "21:26", text: "수액 세팅 완료." }] }],
        sms: [{ from: "[약국]", time: "15:00:00", text: "마약류 관리대장 점검." }],
        notes: [{ title: "메모", body: "21:25 시점 회복실 정상." }],
        searches: [{ query: "향정 분실 경위서", time: "20:00" }],
        gallery: [{ title: "IV_01.jpg", desc: "수액 세팅 사진." }],
        bank: [{ date: "12.07 12:00", label: "급여", amt: "+3,900,000원", type: "in" }],
        calendar: [{ date: "12.08 08:00", title: "당직 교대" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "노간호", tier: 1, iconKey: 'letter', type: 'a4', title: '노간호: 간호사 면허증', text: `정상.` } },
        'rm_window': { clue: { ownerGroup: "노간호", tier: 1, iconKey: 'item', type: 'item', title: '노간호: 약제실 키', text: `21:19 사용.` } },
        'rm_pillow': { clue: { ownerGroup: "노간호", tier: 1, iconKey: 'item', type: 'item', title: '노간호: 스크럽 상의', text: `혈흔 없음.` } },
        'rm_underbed': { clue: { ownerGroup: "노간호", tier: 2, iconKey: 'receipt', type: 'receipt', title: '노간호: 재고 수정 메모', text: `2정 차감 누락.` } },
        'rm_rug': { clue: { ownerGroup: "노간호", tier: 1, iconKey: 'letter', type: 'a4', title: '노간호: 인수인계서', text: `21:25 기록.` } },
        'rm_d1': { clue: { ownerGroup: "노간호", tier: 1, iconKey: 'item', type: 'item', title: '노간호: 펜라이트', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "노간호", tier: 1, iconKey: 'item', type: 'item', title: '노간호: 카디건', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "노간호", tier: 1, iconKey: 'item', type: 'item', title: '노간호: 파우치', text: `화장품.` } },
        'rm_c_top': { clue: { ownerGroup: "노간호", tier: 1, iconKey: 'receipt', type: 'receipt', title: '노간호: 편의점 영수증', text: `커피.` } }
      }
    },

    "마부원": {
      age: 45, isCulprit: false, phonePin: "4502", phoneHint: "나이·마스터키 번호.",
      past: "부원장. 대리수술 지분 분쟁으로 류원장과 갈등했다.",
      motive: "지분 정산 요구는 했으나 직접 범행하지 않았다.",
      alibi: "• 21:00 ~ 21:39 : 상담실\n• 21:40 ~ 21:46 : 엘리베이터 홀\n• 21:48 ~ 22:05 : 상담실",
      weakness: "마스터키 #02 분실 사실을 늦게 보고함.",
      phoneData: {
        calls: [{ name: "류원장", type: "발신", time: "21:20:00", duration: "1분 05초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "마부원", time: "21:47", text: "홀에서 복귀." }] }],
        sms: [{ from: "[보안]", time: "21:43:12", text: "VIP 회복실 #02 개방" }],
        notes: [{ title: "메모", body: "개원일 0814." }],
        searches: [{ query: "공동개원 지분 분쟁", time: "19:30" }],
        gallery: [{ title: "SHARE.jpg", desc: "지분 계약서." }],
        bank: [{ date: "12.07 11:00", label: "배당금", amt: "+25,000,000원", type: "in" }],
        calendar: [{ date: "12.08 15:00", title: "법률 상담" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "마부원", tier: 2, iconKey: 'letter', type: 'a4', title: '마부원: 공동개원 계약서', text: `지분 30% 기재.` } },
        'rm_window': { clue: { ownerGroup: "마부원", tier: 1, iconKey: 'item', type: 'item', title: '마부원: 라이터', text: `흡연 흔적.` } },
        'rm_pillow': { clue: { ownerGroup: "마부원", tier: 1, iconKey: 'item', type: 'item', title: '마부원: 가운', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "마부원", tier: 2, iconKey: 'receipt', type: 'receipt', title: '마부원: 키 분실 메모', text: `#02 행방불명.` } },
        'rm_rug': { clue: { ownerGroup: "마부원", tier: 1, iconKey: 'letter', type: 'a4', title: '마부원: 세무 자료', text: `정상.` } },
        'rm_d1': { clue: { ownerGroup: "마부원", tier: 1, iconKey: 'item', type: 'item', title: '마부원: 안경 케이스', text: `비어 있음.` } },
        'rm_coat': { clue: { ownerGroup: "마부원", tier: 1, iconKey: 'item', type: 'item', title: '마부원: 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "마부원", tier: 1, iconKey: 'item', type: 'item', title: '마부원: 서류봉투', text: `미사용.` } },
        'rm_c_top': { clue: { ownerGroup: "마부원", tier: 1, iconKey: 'receipt', type: 'receipt', title: '마부원: 주차 영수증', text: `정상.` } }
      }
    },

    "박배우": {
      age: 27, isCulprit: false, phonePin: "2709", phoneHint: "나이·촬영월.",
      past: "VIP 단골 배우. 시술 협찬과 비밀 유지 계약으로 얽혀 있다.",
      motive: "스캔들 유출 우려가 있었으나 22:10 최초 신고자다.",
      alibi: "• 21:00 ~ 22:08 : VIP 대기실\n• 22:10 : 회복실 확인 후 신고",
      weakness: "협찬 계약서 일부를 숨김.",
      phoneData: {
        calls: [{ name: "매니저", type: "발신", time: "21:15:00", duration: "2분 40초" }],
        kakao: [{ room: "매니저", msgs: [{ sender: "박배우", time: "21:18", text: "원장님 내일 장부 낸대." }] }],
        sms: [{ from: "[에이전시]", time: "17:00:00", text: "광고주 미팅 주의." }],
        notes: [{ title: "메모", body: "22:10 신고 완료." }],
        searches: [{ query: "비밀유지계약 위반 위약금", time: "20:10" }],
        gallery: [{ title: "SELFIE.jpg", desc: "대기실 사진." }],
        bank: [{ date: "12.07 10:00", label: "출연료", amt: "+40,000,000원", type: "in" }],
        calendar: [{ date: "12.08 13:00", title: "광고 촬영" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'letter', type: 'a4', title: '박배우: 비밀유지 계약서', text: `시술 비공개 조항.` } },
        'rm_window': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'item', type: 'item', title: '박배우: 마스크 팩', text: `미개봉.` } },
        'rm_pillow': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'item', type: 'item', title: '박배우: 베개 커버', text: `화장품 자국.` } },
        'rm_underbed': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박배우: 카페 영수증', text: `아메리카노.` } },
        'rm_rug': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'letter', type: 'a4', title: '박배우: 대본', text: `드라마 대본.` } },
        'rm_d1': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'item', type: 'item', title: '박배우: 선글라스', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'item', type: 'item', title: '박배우: 롱코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'item', type: 'item', title: '박배우: 화장품 함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "박배우", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박배우: 발레 영수증', text: `청담.` } }
      }
    },

    "윤사모": {
      age: 47, isCulprit: false, phonePin: "4712", phoneHint: "나이·결혼월.",
      past: "의료사고 소송을 준비 중이던 VIP 고객. 21:33 복도에서 언쟁했다.",
      motive: "합의 파기 통보에 분노했으나 현장을 떠난 뒤였다.",
      alibi: "• 21:00 ~ 21:31 : 상담실\n• 21:33 ~ 21:38 : 회복실 복도 언쟁\n• 21:40 ~ 22:05 : 로비 대기",
      weakness: "위자료 협박 문자 기록.",
      phoneData: {
        calls: [{ name: "변호사", type: "발신", time: "21:39:00", duration: "3분 10초" }],
        kakao: [{ room: "변호사", msgs: [{ sender: "윤사모", time: "21:40", text: "합의서 찢어졌어. 소송 들어가." }] }],
        sms: [{ from: "[법무]", time: "14:00:00", text: "손해배상 청구 초안 송부." }],
        notes: [{ title: "메모", body: "21:38 복도 퇴장." }],
        searches: [{ query: "성형 부작용 위자료 판례", time: "19:20" }],
        gallery: [{ title: "SCAR.jpg", desc: "시술 부위 사진." }],
        bank: [{ date: "12.07 09:30", label: "송금", amt: "-50,000,000원", type: "out" }],
        calendar: [{ date: "12.08 14:00", title: "합의 미팅" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "윤사모", tier: 2, iconKey: 'letter', type: 'a4', title: '윤사모: 합의서 사본', text: `3억 원 배상 약정.` } },
        'rm_window': { clue: { ownerGroup: "윤사모", tier: 1, iconKey: 'item', type: 'item', title: '윤사모: 숄', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "윤사모", tier: 1, iconKey: 'item', type: 'item', title: '윤사모: 진통제', text: `처방약.` } },
        'rm_underbed': { clue: { ownerGroup: "윤사모", tier: 1, iconKey: 'receipt', type: 'receipt', title: '윤사모: 택시 영수증', text: `청담 도착.` } },
        'rm_rug': { clue: { ownerGroup: "윤사모", tier: 1, iconKey: 'letter', type: 'a4', title: '윤사모: 진단서', text: `부종 소견.` } },
        'rm_d1': { clue: { ownerGroup: "윤사모", tier: 1, iconKey: 'item', type: 'item', title: '윤사모: 핸드백', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "윤사모", tier: 1, iconKey: 'item', type: 'item', title: '윤사모: 밍크 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "윤사모", tier: 1, iconKey: 'item', type: 'item', title: '윤사모: 서류철', text: `사진 자료.` } },
        'rm_c_top': { clue: { ownerGroup: "윤사모", tier: 1, iconKey: 'receipt', type: 'receipt', title: '윤사모: 주차권', text: `정상.` } }
      }
    },

    "차브로": {
      age: 40, isCulprit: true, phonePin: "8014", phoneHint: "현금 인출 앞자리와 개원일.",
      past: "대리수술 및 향정 유통을 함께 벌여온 공동 원장급 인물.",
      motive: "류원장이 장부 원본을 경찰에 넘기려 하자 범행을 결심했다.",
      alibi: "• 21:00 ~ 21:40 : 행정실\n• 21:43 ~ 21:50 : (실제) 마스터키 #02로 회복실 진입 후 타격·세면대 세척\n• 21:52 ~ 22:05 : 로비 — 김실장과 조우",
      weakness: "젖은 셔츠 소매, 마스터키 로그, 가방 속 황금 트로피.",
      phoneData: {
        calls: [
          { name: "류원장", type: "발신", time: "21:06:12", duration: "1분 28초" },
          { name: "김실장", type: "발신", time: "21:53:10", duration: "0분 19초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "차브로", time: "21:42", text: "마스터키 #02 사용. 장부 회수 확인." },
            { sender: "차브로", time: "21:54", text: "소매 젖음. 트로피 세척 완료." }
          ]}
        ],
        sms: [{ from: "[클리닉보안]", time: "21:43:12", text: "VIP 회복실 #02 [개방]" }],
        notes: [{ title: "기밀", body: "개원일 금고 0814." }],
        searches: [{ query: "금속 도금 혈흔 제거", time: "19:50" }, { query: "대리수술 공범 처벌", time: "20:35" }],
        gallery: [{ title: "TROPHY_01.jpg", desc: "개원 기념 황금 트로피 사진." }],
        bank: [{ date: "12.07 14:15", label: "현금 수령", amt: "+80,000,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "장부 회수 저지" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "차브로", tier: 2, iconKey: 'letter', type: 'a4', title: '차브로: 대리수술 스케줄표', text: `수술실 배정 기록.` } },
        'rm_window': { clue: { ownerGroup: "차브로", tier: 3, iconKey: 'item', type: 'item', title: '차브로: 젖은 셔츠 소매', text: `21:52 로비에서 목격된 젖은 소매.` } },
        'rm_pillow': { clue: { ownerGroup: "차브로", tier: 2, iconKey: 'receipt', type: 'receipt', title: '차브로: 향정 반출 메모', text: `대장 누락 내역.` } },
        'rm_underbed': { clue: { ownerGroup: "차브로", tier: 3, iconKey: 'letter', type: 'a4', title: '차브로: 현금 수령 영수증', text: `8,000만 원.` } },
        'rm_rug': { clue: { ownerGroup: "차브로", tier: 2, iconKey: 'item', type: 'item', title: '차브로: 세정제 통', text: `현장 거즈와 동일 성분.` } },
        'rm_d1': { clue: { ownerGroup: "차브로", tier: 2, iconKey: 'letter', type: 'a4', title: '차브로: 위조 동의서', text: `수술 동의서.` } },
        'rm_coat': { clue: { ownerGroup: "차브로", tier: 2, iconKey: 'item', type: 'item', title: '차브로: 의사 가운', text: `소매 끝 습기 흔적.` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "차브로 가방 하단 감식", actionDesc: "무거운 상자가 천으로 감겨 있습니다.",
          choices: [
            { label: "천을 풀고 확인", clue: { ownerGroup: "차브로", tier: 3, iconKey: 'weapon', type: 'weapon', title: '차브로: 황금 트로피', photoUrl: './weapons/트로피.png', text: `사각 모서리에 미세 혈흔 및 도금 손상.\n류원장 측두부 골절과 일치.` } },
            { label: "외부만 확인", emptyMsg: "천 뭉치만 보임." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "차브로", tier: 1, iconKey: 'receipt', type: 'receipt', title: '차브로: 주차 등록증', text: `정상.` } }
      }
    }
  }
};