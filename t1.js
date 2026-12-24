window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t1"] = {
  culpritAlias: "정주치",
  trueWeapon: "유리 문진",
  causeDesc: "우측 두개골 반구형 함몰 골절 및 급성 뇌출혈 (21:45경 사망 추정)",
  culpritMotive: "불법 임상·제약사 리베이트 장부가 강회장 손에 들어갔고, 내일 오전 09:00 검찰 고발장 접수를 막기 위해 범행.",
  safeCode: "0419",
  safeHint: "둘째의 기일.",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "경비실 야간 일지", photoUrl: "./clues/펼쳐진노트.png",
        text: "[블랙우드 대저택 경비실 야간 일지 - 12월 7일]\n21:05 강비서·최변호 1F 응접실 입실 확인.\n21:18 조셰프 주방 복귀.\n21:22 박사모 2F 복도 통화 후 안방 입실.\n21:33 강비서 2F 비밀 서재 입실 (고성 언쟁 청취).\n21:40 강비서 서재 퇴실.\n21:43 서재 문 재개방 (센서 로그 기록).\n21:50 서재 문 폐쇄 및 외부 잠금.\n22:02 조셰프 마스터키 개방, 시신 발견." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "의자 밑 라텍스 조각",
        text: "서재 회전의자 바퀴 틈에 낀 파란색 의료용 니트릴(라텍스) 장갑 조각. 미세 혈흔 반응 양성." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "창가 탁자 소독 티슈",
        text: "의료용 고농도 알코올 스왑 빈 포장지 2매. 개봉 후 얼마 지나지 않아 알코올 향이 강함." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "유리 문진 (세척 흔적)", photoUrl: "./weapons/문진.png",
        text: "벽난로 옆 환기구 안쪽에서 발견된 반구형 유리 문진. 표면은 닦여 있으나 바닥 틈새에 희미한 혈흔과 소독솜 섬유가 남아 있음." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "유언장 변경 초안 (3차)",
        text: "강회장의 친필 수정본. 강비서 퇴직 보상 조항 취소선, 장학재단 기부 비율 70% 상향 표시." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "탁상시계 파손 기록",
        text: "책상 모서리에서 떨어져 멈춘 탁상시계. 멈춘 시각 21:46." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "카펫 위 신발 자국",
        text: "265~270mm 크기 실내화 밑창에 묻은 소독약 얼룩과 흰색 분진 자국." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 부위를 선택하십시오.",
      choices: [
        { label: "우측 두부 손상 부위 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "현장 감식 소견서",
          text: "• 사망 추정 시각: 21:43 ~ 21:49\n• 직접 사인: 우측 두개골 반구형 함몰 골절 및 급성 뇌출혈\n• 특이사항: 상처 단면이 둥글고 매끄러운 중량 유리 물체와 일치." } },
        { label: "왼손 손톱 밑 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "손톱 밑 미세 섬유",
          text: "파란색 니트릴 장갑 미세 입자 검출." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "찢어진 메모지 귀퉁이에 적힌 글씨: '12/08 09:00 8824 접수 — 변명 불가'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "0419", lockHint: "둘째의 기일 (4자리).",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 기밀 서류 - 리베이트 장부",
        text: "[검찰 고발 예정 목록]\n• 대상: 정주치\n• 혐의: 불법 임상시험 데이터 조작 및 H제약 리베이트 4.2억 수수\n• 접수 예정: 12월 8일 09:00 서울중앙지검\n• 첨부: 차명계좌(끝자리 8824) 입출금 원본" }
    }
  },

  roles: {
    "강비서": {
      age: 31, isCulprit: false, phonePin: "7319", phoneHint: "공증 사건번호 끝 4자리.",
      past: "7년간 블랙우드 대저택과 그룹의 결재·비자금·일정을 총괄한 최측근 비서.",
      motive: "새 유언장에서 자신의 퇴직 보상과 지분 약속이 전면 취소되었다는 사실을 당일 저녁 통보받았다.",
      alibi: "• 21:05 ~ 21:20 : 1F 응접실\n• 21:33 ~ 21:40 : 2F 비밀 서재 언쟁\n• 21:41 ~ 21:55 : 1F 비서실",
      weakness: "21:33 언쟁 직후 책상 위 유언장 사본 1장을 몰래 챙겨 나왔다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "강비서", tier: 1, iconKey: "item", title: "공증 사건번호 메모", text: "책상 액자 뒤 포스트잇: 사건번호 2026-7319." } },
        "rm_pillow": { clue: { ownerGroup: "강비서", tier: 1, iconKey: "item", title: "두통약 봉투", text: "당일 저녁 복용한 편두통약 빈 봉투." } },
        "rm_underbed": { clue: { ownerGroup: "강비서", tier: 2, iconKey: "letter", type: "a4", title: "빼돌린 유언장 사본", text: "21:33 서재에서 몰래 가져온 유언장 사본 1장. 강비서 몫 삭제 표시." } },
        "rm_d1": { clue: { ownerGroup: "강비서", tier: 2, iconKey: "receipt", type: "receipt", title: "비서실 PC 인증 로그", text: "21:41 1F 비서실 PC 로그인 인증번호 [4821] 발급." } },
        "rm_d2": { clue: { ownerGroup: "강비서", tier: 1, iconKey: "item", title: "금고 기일 메모", text: "가족관계증명서 메모: 둘째 기일 0419." } },
        "rm_trash": { clue: { ownerGroup: "강비서", tier: 1, iconKey: "item", title: "찢어진 사직서 초안", text: "서명되지 않은 사직서 초안." } },
        "rm_coat": { clue: { ownerGroup: "강비서", tier: 1, iconKey: "item", title: "대성 퀵서비스 영수증", text: "19:15 서류 봉투 수령 확인증." } },
        "rm_c_btm": { clue: { ownerGroup: "강비서", tier: 2, iconKey: "item", title: "고발장 제출 일정표", text: "12/08 09:00 서울중앙지검 접수 동행 예정." } },
        "rm_c_top": { clue: { ownerGroup: "강비서", tier: 1, iconKey: "item", title: "여분 마스터키 보관함", text: "비서실용 예비 열쇠는 미사용 봉인 상태." } }
      },
      phoneData: {
        calls: [{ name: "강회장", type: "수신", duration: "01:12", time: "21:28" }, { name: "최변호", type: "발신", duration: "02:40", time: "21:46" }],
        kakao: [
          { room: "강회장", roomType: "dm", msgs: [{ sender: "강회장", time: "20:42", text: "오늘 밤 9시 30분, 서재로 유언장 원본 들고 올라오게." }, { sender: "강비서", time: "20:44", text: "알겠습니다, 회장님." }] },
          { room: "최변호", roomType: "dm", msgs: [{ sender: "최변호", time: "21:45", text: "서재 쪽에서 고성 들리던데 괜찮습니까?" }, { sender: "강비서", time: "21:47", text: "사본만 챙겨 내려왔습니다. 저는 1층 비서실입니다." }] },
          { room: "블랙우드 집행부 단톡", roomType: "group", msgs: [{ sender: "박사모", time: "18:10", text: "저녁 식사는 7시입니다." }, { sender: "정주치", time: "18:22", text: "회장님 혈압약 복용 후 9시 전에는 술 줄여주세요." }] },
          { room: "법률 공증 알림", roomType: "ad", msgs: [{ sender: "대한공증센터", time: "17:02", text: "[광고/안내] 유언공정증서 사본 발급(2026-7319)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:30", linkTitle: "유언장 변경 조항 PDF", linkUrl: "https://archive.local/doc/will-2026-rev3" }] }
        ],
        sms: [{ from: "1588-XXXX", time: "21:41", text: "[보안] 1F 비서실 PC 로그인 인증 [4821]" }],
        notes: [{ title: "금일 확인 항목", body: "• 공증번호: 7319\n• 금고: 둘째 기일\n• 고발장: 12/08 09:00" }],
        searches: [{ query: "유언장 사본 효력", time: "20:11" }],
        gallery: [{ title: "유언장 스캔", desc: "지분 승계 조항 취소선 표시." }],
        bank: [{ label: "그룹 급여", date: "12/01", amt: "+6,800,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "서울중앙지검 고발장 제출" }]
      }
    },

    "박사모": {
      age: 52, isCulprit: false, phonePin: "1104", phoneHint: "스위스 출국 예정일 (4자리).",
      past: "강회장의 배우자이자 저택의 안주인.",
      motive: "강회장이 자신의 가족 몫 지분을 장학재단에 넘기려 해 극심한 갈등을 빚었다.",
      alibi: "• 21:22 ~ 21:35 : 2F 복도 통화\n• 21:36 ~ 21:55 : 2F 안방",
      weakness: "21:42경 2F 복도 끝에서 파란 장갑을 낀 인영을 봤으나 숨겼다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "박사모", tier: 1, iconKey: "item", title: "취리히 항공권 예약표", text: "출국 변경일 코드 1104 편도 항공권." } },
        "rm_pillow": { clue: { ownerGroup: "박사모", tier: 1, iconKey: "item", title: "수면안대 및 귀마개", text: "안방 침대 위." } },
        "rm_underbed": { clue: { ownerGroup: "박사모", tier: 2, iconKey: "item", title: "비상 현금 봉투", text: "외화 현금 다발과 여권 사본." } },
        "rm_d1": { clue: { ownerGroup: "박사모", tier: 2, iconKey: "letter", type: "a4", title: "지인 통화 메모", text: "21:22~21:35 취리히 지인 통화 기록." } },
        "rm_d2": { clue: { ownerGroup: "박사모", tier: 1, iconKey: "item", title: "갤러리 경매 내역", text: "12/03 4,500만 원 입금 확인증." } },
        "rm_trash": { clue: { ownerGroup: "박사모", tier: 1, iconKey: "item", title: "구겨진 편지", text: "이장남에게 보내려다 만 당부 메모." } },
        "rm_coat": { clue: { ownerGroup: "박사모", tier: 2, iconKey: "item", title: "목격 메모 조각", text: "코트 주머니 속 메모: '21:42 파란 장갑'" } },
        "rm_c_btm": { clue: { ownerGroup: "박사모", tier: 1, iconKey: "item", title: "귀금속 케이스", text: "일부 비어 있음." } },
        "rm_c_top": { clue: { ownerGroup: "박사모", tier: 1, iconKey: "item", title: "유류분 상담 자료", text: "상속 유류분 청구 기간 안내문." } }
      },
      phoneData: {
        calls: [{ name: "취리히 지인", type: "수신", duration: "13:02", time: "21:22" }],
        kakao: [
          { room: "이장남", roomType: "dm", msgs: [{ sender: "이장남", time: "19:40", text: "아버지가 정말 재단으로 다 돌리신답니까?" }, { sender: "박사모", time: "19:43", text: "조용히 있어. 11월 4일부터 준비해 둔 건 있다." }] },
          { room: "대한항공 알림톡", roomType: "ad", msgs: [{ sender: "대한항공", time: "16:20", text: "[광고] 인천-취리히 예약(코드 1104)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "14:10", linkTitle: "취리히 PB 계좌 안내", linkUrl: "https://archive.local/bank/zurich-vip" }] }
        ],
        sms: [{ from: "해외송금", time: "13:05", text: "[승인] 외화 예치 수수료 결제" }],
        notes: [{ title: "출국 체크", body: "• 코드: 1104\n• 여권/인감 확인" }],
        searches: [{ query: "상속 유류분 반환 청구 기간", time: "18:55" }],
        gallery: [{ title: "항공권 캡처", desc: "편도 예약 화면." }],
        bank: [{ label: "경매 입금", date: "12/03", amt: "+45,000,000", type: "in" }],
        calendar: [{ date: "12/10", title: "취리히 출국" }]
      }
    },

    "이장남": {
      age: 34, isCulprit: false, phonePin: "0420", phoneHint: "당구장 단골 회원번호/날짜.",
      past: "강회장의 장남. 해외 투자 실패로 거액의 빚을 지고 있다.",
      motive: "상속에서 배제되면 당장 채권자들의 압류가 들어오는 처지다.",
      alibi: "• 21:05 ~ 21:25 : 별관 당구장\n• 21:26 ~ 21:55 : 2F 본인 방",
      weakness: "당일 저녁 정주치에게 급전 융통을 부탁했다가 거절당했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "이장남", tier: 1, iconKey: "item", title: "당구장 회원카드", text: "단골 회원번호 0420." } },
        "rm_pillow": { clue: { ownerGroup: "이장남", tier: 1, iconKey: "item", title: "독촉 문자 캡처본", text: "12/09 압류 예고." } },
        "rm_underbed": { clue: { ownerGroup: "이장남", tier: 2, iconKey: "receipt", type: "receipt", title: "차용증 사본", text: "A캐피탈 1.2억, 지인 차용 3,000만." } },
        "rm_d1": { clue: { ownerGroup: "이장남", tier: 1, iconKey: "item", title: "정주치 거절 메모", text: "20:51 통화 — 정주치도 여유 없다며 거절." } },
        "rm_d2": { clue: { ownerGroup: "이장남", tier: 1, iconKey: "item", title: "투자 실패 내역", text: "해외 선물 손실 리포트." } },
        "rm_trash": { clue: { ownerGroup: "이장남", tier: 1, iconKey: "item", title: "찢어진 송금 영수증", text: "한도 초과로 취소된 이체 전표." } },
        "rm_coat": { clue: { ownerGroup: "이장남", tier: 1, iconKey: "item", title: "당구 초크 가루", text: "오른쪽 주머니에서 발견." } },
        "rm_c_btm": { clue: { ownerGroup: "이장남", tier: 1, iconKey: "item", title: "개인회생 팸플릿", text: "법률구조공단 안내지." } },
        "rm_c_top": { clue: { ownerGroup: "이장남", tier: 1, iconKey: "item", title: "신용카드 명세서", text: "12/05 840만 원 출금." } }
      },
      phoneData: {
        calls: [{ name: "정주치", type: "발신", duration: "00:48", time: "20:51" }],
        kakao: [
          { room: "정주치", roomType: "dm", msgs: [{ sender: "이장남", time: "20:48", text: "원장님, 3천만 좀 융통 안 되겠습니까?" }, { sender: "정주치", time: "20:50", text: "회장님 건 때문에 여유 없습니다." }] },
          { room: "OK저축 알림", roomType: "ad", msgs: [{ sender: "OK대출", time: "15:10", text: "[광고] 연체 D-2 대환대출(0420)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "11:20", linkTitle: "개인회생 신청 자격", linkUrl: "https://archive.local/law/debt-relief" }] }
        ],
        sms: [{ from: "캐피탈", time: "19:00", text: "[독촉] 12/09 미납액 입금 요망." }],
        notes: [{ title: "상환 리스트", body: "• A캐피탈: 1.2억\n• 지인 차용: 3,000만" }],
        searches: [{ query: "한정승인 상속 포기 절차", time: "21:31" }],
        gallery: [{ title: "독촉장 사진", desc: "12/09 압류 예고장." }],
        bank: [{ label: "카드 대금", date: "12/05", amt: "-8,400,000", type: "out" }],
        calendar: [{ date: "12/09", title: "대출 만기일" }]
      }
    },

    "정주치": {
      age: 41, isCulprit: true, phonePin: "8824", phoneHint: "처방/차명계좌 끝 4자리.",
      past: "강회장의 건강을 5년간 전담한 주치의.",
      motive: "H제약 리베이트 및 불법 임상시험 장부가 강회장 금고에 들어갔고, 내일 오전 9시 검찰 고발을 막기 위해 살해했다.",
      alibi: "• 21:19 ~ 21:24 : 1F 주방\n• 21:25 ~ 21:41 : 2F 의무실\n• 21:42 ~ 21:51 : (주장) 의무실 휴식",
      weakness: "21:43 서재 문이 다시 열렸을 때 의료용 라텍스 장갑을 착용한 채 유리 문진으로 가격했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "정주치", tier: 2, iconKey: "item", title: "H제약 리베이트 자문계약서", text: "연간 자문료 1.2억 원 수취 명시." } },
        "rm_pillow": { clue: { ownerGroup: "정주치", tier: 1, iconKey: "item", title: "진정제 처방전 사본", text: "강회장 복용 약물 농도 메모." } },
        "rm_underbed": { clue: { ownerGroup: "정주치", tier: 3, iconKey: "item", title: "젖은 파란 니트릴 장갑", text: "왼손 검지 부분이 찢어져 있으며 알코올 냄새와 미세 혈흔 흔적." } },
        "rm_d1": { clue: { ownerGroup: "정주치", tier: 2, iconKey: "receipt", type: "receipt", title: "메디컬몰 배송 영수증", text: "14:55 파란 니트릴 장갑 100매, 알코올 스왑 5박스 수령." } },
        "rm_d2": { clue: { ownerGroup: "정주치", tier: 3, iconKey: "item", title: "차명계좌 카드 (끝자리 8824)", text: "H제약 입출금용 차명 체크카드." } },
        "rm_trash": { clue: { ownerGroup: "정주치", tier: 2, iconKey: "item", title: "알코올 솜 뭉치", text: "유리 표면 닦기에 사용된 흔적." } },
        "rm_coat": { clue: { ownerGroup: "정주치", tier: 2, iconKey: "item", title: "가운 소매 소독약 얼룩", text: "우측 소매 끝에 고농도 소독약 자국." } },
        "rm_c_btm": { clue: { ownerGroup: "정주치", tier: 2, iconKey: "item", title: "실내화 밑창 분진", text: "서재 카펫 자국과 동일한 270mm 밑창." } },
        "rm_c_top": { clue: { ownerGroup: "정주치", tier: 1, iconKey: "item", title: "금고 번호 쪽지", text: "0419 (강비서 언급 확인)." } }
      },
      phoneData: {
        calls: [{ name: "H제약 김상무", type: "수신", duration: "04:12", time: "20:05" }, { name: "강회장", type: "수신", duration: "00:38", time: "21:12" }],
        kakao: [
          { room: "H제약 김상무", roomType: "dm", msgs: [{ sender: "H제약 김상무", time: "20:01", text: "8824 계좌 내역 확보했다는데 사실입니까?" }, { sender: "정주치", time: "20:03", text: "내일 아침 9시 접수 전에 막겠습니다." }] },
          { room: "블랙우드 집행부 단톡", roomType: "group", msgs: [{ sender: "정주치", time: "18:22", text: "9시 전에는 술 줄여주세요." }] },
          { room: "메디컬몰 배송알림", roomType: "ad", msgs: [{ sender: "메디컬몰", time: "14:55", text: "[광고/배송] 니트릴 장갑 100매, 알코올 스왑 5박스." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "19:30", linkTitle: "혈흔 알코올 제거 여부 검색", linkUrl: "https://archive.local/search/blood-clean" }] }
        ],
        sms: [{ from: "H제약", time: "21:55", text: "정리됐나? 연락 바람." }],
        notes: [{ title: "정리 대상", body: "• 차명계좌: 8824\n• 금고: 0419" }],
        searches: [{ query: "니트릴 장갑 혈흔 투과 여부", time: "20:59" }, { query: "유리 표면 지문 알코올 제거", time: "21:16" }],
        gallery: [{ title: "H제약 입금 캡처", desc: "8824 계좌 4.2억 입금." }],
        bank: [{ label: "H제약 자문료", date: "11/28", amt: "+120,000,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "검찰 고발장 접수 예정" }]
      }
    },

    "조셰프": {
      age: 38, isCulprit: false, phonePin: "1508", phoneHint: "첫 근무 연월 (YYMM).",
      past: "대저택 전담 셰프. 22:02 마스터키로 서재를 열어 시신을 최초 발견했다.",
      motive: "식자재 단가 문제로 강회장에게 크게 질책받고 해고 위기에 놓여 있었다.",
      alibi: "• 21:05 ~ 21:18 : 1F 주방\n• 21:19 ~ 21:24 : 정주치에게 온수 전달\n• 21:58 ~ 22:02 : 2F 서재 방문 및 발견",
      weakness: "와인잔에 수면제 성분이 섞였는지 의심해 발견 직후 잔을 치워 버렸다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "조셰프", tier: 1, iconKey: "item", title: "입사 임명장", text: "2015년 08월 입사 (1508)." } },
        "rm_pillow": { clue: { ownerGroup: "조셰프", tier: 1, iconKey: "item", title: "주방 마감표", text: "21:18 주방 정리 완료." } },
        "rm_underbed": { clue: { ownerGroup: "조셰프", tier: 2, iconKey: "item", title: "숨겨둔 와인잔", text: "서재 발견 직후 치운 잔. 독극물 반응 음성." } },
        "rm_d1": { clue: { ownerGroup: "조셰프", tier: 2, iconKey: "receipt", type: "receipt", title: "도매상 거래명세서", text: "12/04 142만 원 결제." } },
        "rm_d2": { clue: { ownerGroup: "조셰프", tier: 1, iconKey: "item", title: "온수 전달 메모", text: "21:19 정주치 요청으로 주방에서 온수 건넴." } },
        "rm_trash": { clue: { ownerGroup: "조셰프", tier: 1, iconKey: "item", title: "빈 와인 코르크", text: "저녁 연회용 코르크." } },
        "rm_coat": { clue: { ownerGroup: "조셰프", tier: 1, iconKey: "item", title: "마스터키 수령증", text: "22:02 서재 개방용." } },
        "rm_c_btm": { clue: { ownerGroup: "조셰프", tier: 1, iconKey: "item", title: "계약 갱신 통지서", text: "12/15 면담 예정." } },
        "rm_c_top": { clue: { ownerGroup: "조셰프", tier: 1, iconKey: "item", title: "향신료 보관함", text: "특이사항 없음." } }
      },
      phoneData: {
        calls: [{ name: "식자재 도매", type: "발신", duration: "01:45", time: "17:10" }],
        kakao: [
          { room: "블랙우드 집행부 단톡", roomType: "group", msgs: [{ sender: "조셰프", time: "18:14", text: "메인 코스와 와인 준비하겠습니다." }] },
          { room: "주방 식자재 특가알림", roomType: "ad", msgs: [{ sender: "셰프마트", time: "12:00", text: "[광고] 연말 와인글라스 30%(1508)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "10:15", linkTitle: "12월 저택 연회 레시피", linkUrl: "https://archive.local/menu/dec-course" }] }
        ],
        sms: [{ from: "택배", time: "16:10", text: "와인 2박스 배송 완료." }],
        notes: [{ title: "주방 마감 체크", body: "• 입사: 1508\n• 21:19 정주치 온수\n• 21:58 노크 무응답" }],
        searches: [{ query: "와인 수면제 맛 변화", time: "21:52" }],
        gallery: [{ title: "저녁 와인 테이블", desc: "빈 와인병 사진." }],
        bank: [{ label: "도매상 결제", date: "12/04", amt: "-1,420,000", type: "out" }],
        calendar: [{ date: "12/15", title: "주방 계약 갱신" }]
      }
    },

    "최변호": {
      age: 49, isCulprit: false, phonePin: "2026", phoneHint: "현재 공증 연도 (4자리).",
      past: "블랙우드 그룹 고문 변호사.",
      motive: "강회장이 자신의 성공보수 계약을 재협상하려 해 불만이 있었다.",
      alibi: "• 21:05 ~ 21:20 : 1F 응접실\n• 21:21 ~ 21:55 : 1F 응접실 서류 정리",
      weakness: "고발장 초안을 미리 빼돌려 협상용으로 쓰려던 흔적이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "최변호", tier: 1, iconKey: "item", title: "대한변협 안내문", text: "2026년 전자소송 수수료 감면." } },
        "rm_pillow": { clue: { ownerGroup: "최변호", tier: 1, iconKey: "item", title: "안경 케이스", text: "독서용 안경." } },
        "rm_underbed": { clue: { ownerGroup: "최변호", tier: 2, iconKey: "letter", type: "a4", title: "고발장 초안 사본", text: "피고발인: 정주치. 내일 09:00 접수 예정." } },
        "rm_d1": { clue: { ownerGroup: "최변호", tier: 1, iconKey: "item", title: "성공보수 재협상서", text: "보수율 3% → 1.5% 감액안." } },
        "rm_d2": { clue: { ownerGroup: "최변호", tier: 1, iconKey: "item", title: "강비서 통화 메모", text: "21:46 강비서가 1F 비서실에 있음을 확인." } },
        "rm_trash": { clue: { ownerGroup: "최변호", tier: 1, iconKey: "item", title: "파쇄된 메모지", text: "조각난 영문 약자들." } },
        "rm_coat": { clue: { ownerGroup: "최변호", tier: 1, iconKey: "item", title: "로펌 명함철", text: "제약사 자문 변호사 명함 포함." } },
        "rm_c_btm": { clue: { ownerGroup: "최변호", tier: 1, iconKey: "item", title: "판례집", text: "배임수재 양형 기준 페이지 접힘." } },
        "rm_c_top": { clue: { ownerGroup: "최변호", tier: 1, iconKey: "item", title: "서류 가방", text: "전자서명 토큰 보관." } }
      },
      phoneData: {
        calls: [{ name: "강비서", type: "수신", duration: "02:40", time: "21:46" }],
        kakao: [
          { room: "강비서", roomType: "dm", msgs: [{ sender: "최변호", time: "21:45", text: "서재 고성 괜찮습니까?" }, { sender: "강비서", time: "21:47", text: "1층 비서실입니다." }] },
          { room: "대한변협 알림톡", roomType: "ad", msgs: [{ sender: "대한변협", time: "14:00", text: "[광고] 2026년 형사 고발 안내." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:22", linkTitle: "리베이트 고발장 초안", linkUrl: "https://archive.local/law/draft-8824" }] }
        ],
        sms: [{ from: "로펌", time: "18:02", text: "내일 09:00 최종 서명 대기." }],
        notes: [{ title: "사건 메모", body: "• 연도: 2026\n• 정주치 고발 건 준비 완료" }],
        searches: [{ query: "배임수재 양형 기준", time: "16:30" }],
        gallery: [{ title: "고발장 표지", desc: "피고발인: 정주치." }],
        bank: [{ label: "자문료", date: "12/01", amt: "+15,000,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "검찰 고발장 접수" }]
      }
    }
  }
};