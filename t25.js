window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t25"] = {
  culpritAlias: "오수집",
  trueWeapon: "비디오 모니터 암",
  causeDesc: "우측 두개골 함몰 골절 및 급성 뇌출혈 (21:45경 사망 추정)",
  culpritMotive: "절판 VHS 마스터 테이프 불법 복제·암거래 장부가 박사장 금고에 들어갔고, 내일 오전 저작권 단속·고발 접수를 막기 위해 범행.",
  safeCode: "0707",
  safeHint: "7번 부스 번호 조합.",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "카운터 야간 대여·출입 장부", photoUrl: "./clues/펼쳐진노트.png",
        text: "[심야 비디오방 영업 로그 - 12월 7일]\n21:08 서평론·문감독 4번 부스 자료 검토.\n21:22 강단골 5번 부스 이동.\n21:34 오수집 7번 부스 복도 접근 (박사장과 언쟁).\n21:40 오수집 퇴실.\n21:44 영사실 마스터키 재접촉.\n21:51 7번 부스 전원 차단 및 잠금.\n22:00 도알바 확인 중 시신 발견." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "선반 아래 봉인 스티커 조각",
        text: "7번 부스 선반 아래에서 회수된 조각. 'MASTER-0707' 인쇄." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "AV 부품 주문 전표",
        text: "당일 14:20 테크몰 VESA 모니터 암 브래킷 호환표 확인 기록." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "비디오 모니터 암 (분리된 브래킷)", photoUrl: "./t25/w_video_arm.png",
        text: "영사실 예비 부품함에서 발견된 분리형 모니터 암. 닦인 자국과 함께 암 끝단에 혈흔 반응 양성." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "영사실 마스터키 태깅 대장",
        text: "21:44 영사실 마스터키 재접촉 기록. 대출자란 공란." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "7번 부스 전원 차단 기록",
        text: "부스 내부 비디오 데크와 모니터 전원이 강제 종료된 시각 21:46." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "바닥 알루미늄 분진 흔적",
        text: "부스 입구에서 영사실 방향까지 이어진 미세한 금속 가루와 젖은 극세사 보풀." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 항목을 선택하십시오.",
      choices: [
        { label: "우측 두부 손상 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "검시 소견서",
          text: "• 사망 추정 시각: 21:44 ~ 21:50\n• 직접 사인: 우측 두개골 함몰 골절\n• 특이사항: 관절형 브래킷 모서리와 타격 흔적 일치." } },
        { label: "손톱 및 소매 끝 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "손톱 밑 미세 잔여물",
          text: "검은색 알루미늄 코팅 조각과 테이프 접착 성분 검출." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "찢어진 메모지: '12/08 09:00 저작권 단속 접수 — 0707 금고 원본'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "0707", lockHint: "7번 부스 코드 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 서류 - 암거래·복제 장부",
        text: "[내일 09:00 제출 예정 문건]\n• 오수집 명의 절판 VHS 복제 거래 내역\n• 영사실 데크 반출 일지" }
    }
  },

  roles: {
    "도알바": {
      age: 24, isCulprit: false, phonePin: "0701", phoneHint: "카운터 교대 코드.",
      past: "심야 시간대 아르바이트생. 22:00 시신을 최초 발견했다.",
      motive: "임금 체불과 불법 복제 테이프 반출 지시에 시달렸다.",
      alibi: "• 21:00 ~ 21:59 : 카운터\n• 22:00 : 7번 부스 확인",
      weakness: "21:44 영사실 키 태깅 기록을 즉시 보고하지 않았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "도알바", tier: 1, iconKey: "item", title: "교대 근무 코드표", text: "0701." } },
        "rm_pillow": { clue: { ownerGroup: "도알바", tier: 1, iconKey: "item", title: "임금 체불 메모", text: "미지급 시급 정산표." } },
        "rm_underbed": { clue: { ownerGroup: "도알바", tier: 2, iconKey: "item", title: "박사장 지시 메모", text: "21:18 7번 부스 불 꺼지면 올라올 것." } },
        "rm_d1": { clue: { ownerGroup: "도알바", tier: 1, iconKey: "item", title: "헤드셋 교체 기록", text: "20:00 4번·7번 부스 교체 완료." } },
        "rm_d2": { clue: { ownerGroup: "도알바", tier: 1, iconKey: "item", title: "편의점 영수증", text: "12/07 6,500원 결제." } },
        "rm_trash": { clue: { ownerGroup: "도알바", tier: 1, iconKey: "item", title: "구겨진 진정서 초안", text: "임금체불 신고 양식." } },
        "rm_coat": { clue: { ownerGroup: "도알바", tier: 1, iconKey: "item", title: "카운터 명찰", text: "야간 전담." } },
        "rm_c_btm": { clue: { ownerGroup: "도알바", tier: 1, iconKey: "item", title: "금고 번호 쪽지", text: "0707." } },
        "rm_c_top": { clue: { ownerGroup: "도알바", tier: 1, iconKey: "item", title: "CCTV 열람 청구 안내", text: "야간 근무 확인용." } }
      },
      phoneData: {
        calls: [{ name: "박사장", type: "수신", duration: "00:46", time: "21:20" }],
        kakao: [
          { room: "박사장", roomType: "dm", msgs: [{ sender: "박사장", time: "21:18", text: "7번 부스 불 꺼지면 바로 올라와." }, { sender: "도알바", time: "21:19", text: "네, 알겠습니다." }] },
          { room: "비디오방 근무 단톡", roomType: "group", msgs: [{ sender: "도알바", time: "20:00", text: "4번·7번 부스 헤드셋 교체 완료." }] },
          { room: "알바구인 알림", roomType: "ad", msgs: [{ sender: "워크넷", time: "12:10", text: "[광고] 야간 매장 관리 수당 (0701)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:30", linkTitle: "임금체불 진정서 작성 방법", linkUrl: "https://archive.local/labor/wage-0701" }] }
        ],
        sms: [{ from: "경찰", time: "22:05", text: "현장 보존 유지." }],
        notes: [{ title: "교대 메모", body: "• 0701\n• 금고: 0707" }],
        searches: [{ query: "야간 근무 CCTV 열람 청구", time: "21:55" }],
        gallery: [{ title: "정산표", desc: "미지급 시급 메모." }],
        bank: [{ label: "편의점 결제", date: "12/07", amt: "-6,500", type: "out" }],
        calendar: [{ date: "12/08 07:00", title: "퇴근 예정" }]
      }
    },

    "오수집": {
      age: 44, isCulprit: true, phonePin: "0707", phoneHint: "7번 부스 코드 4자리.",
      past: "희귀 VHS·레이저디스크 수집가이자 암거래 브로커.",
      motive: "절판 마스터 테이프 복제 및 판매 장부가 내일 오전 접수되면 형사 처벌과 거래망 붕괴가 불가피했다.",
      alibi: "• 21:34 ~ 21:40 : 7번 부스 복도\n• 21:41 ~ 21:55 : (주장) 1번 부스 대기",
      weakness: "영사실 마스터키로 21:44 재진입해 분리된 모니터 암으로 가격했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "오수집", tier: 2, iconKey: "item", title: "VHS 라벨 사본", text: "MASTER-0707 표기." } },
        "rm_pillow": { clue: { ownerGroup: "오수집", tier: 1, iconKey: "item", title: "바이어 문자 메모", text: "20:40 테이프 입금 보류." } },
        "rm_underbed": { clue: { ownerGroup: "오수집", tier: 3, iconKey: "item", title: "젖은 극세사 천 및 볼트", text: "모니터 암 끝단 혈흔을 닦아낸 흔적과 분리된 브래킷 볼트." } },
        "rm_d1": { clue: { ownerGroup: "오수집", tier: 3, iconKey: "item", title: "영사실 마스터키", text: "21:44 재접촉 기록이 남은 공용 열쇠." } },
        "rm_d2": { clue: { ownerGroup: "오수집", tier: 2, iconKey: "receipt", type: "receipt", title: "해외 송금 입금표", text: "11/29 1,750만 원 암거래 대금." } },
        "rm_trash": { clue: { ownerGroup: "오수집", tier: 2, iconKey: "item", title: "찢어진 거래 장부 조각", text: "복제 테이프 판매 내역 일부." } },
        "rm_coat": { clue: { ownerGroup: "오수집", tier: 2, iconKey: "item", title: "소매 끝 금속 분진", text: "7번 부스 바닥과 동일한 알루미늄 가루." } },
        "rm_c_btm": { clue: { ownerGroup: "오수집", tier: 1, iconKey: "item", title: "단속 일정 메모", text: "12/08 09:00 고발 접수 예정." } },
        "rm_c_top": { clue: { ownerGroup: "오수집", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "0707." } }
      },
      phoneData: {
        calls: [{ name: "박사장", type: "발신", duration: "01:02", time: "21:31" }, { name: "강단골", type: "수신", duration: "00:39", time: "21:05" }],
        kakao: [
          { room: "박사장", roomType: "dm", msgs: [{ sender: "박사장", time: "21:29", text: "0707 금고 장부 내일 9시에 넘긴다." }, { sender: "오수집", time: "21:30", text: "지금 7번 쪽으로 간다." }] },
          { room: "강단골", roomType: "dm", msgs: [{ sender: "강단골", time: "21:03", text: "마스터 테이프 건은 조용히 처리해." }, { sender: "오수집", time: "21:04", text: "걱정 마." }] },
          { room: "AV부품/공구 알림", roomType: "ad", msgs: [{ sender: "테크몰", time: "14:20", text: "[광고] VESA 모니터 암 브래킷 (0707)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "20:10", linkTitle: "금속 브래킷 세척 메모", linkUrl: "https://archive.local/note/arm-clean" }] }
        ],
        sms: [{ from: "바이어", time: "20:40", text: "테이프 입금 보류." }],
        notes: [{ title: "수집 메모", body: "• 금고: 0707\n• 부품함 암 위치 확인" }],
        searches: [{ query: "알루미늄 브래킷 혈흔 제거", time: "21:16" }],
        gallery: [{ title: "VHS 라벨", desc: "MASTER-0707." }],
        bank: [{ label: "해외 송금", date: "11/29", amt: "+17,500,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "단속 예정" }]
      }
    },

    "서평론": {
      age: 49, isCulprit: false, phonePin: "1998", phoneHint: "영화제 연도.",
      past: "고전 영화 평론가.",
      motive: "미공개 필름 자료 독점 계약이 파기돼 갈등을 겪었다.",
      alibi: "• 21:08 ~ 21:55 : 4번 부스",
      weakness: "복제 테이프 일부를 열람하고도 신고하지 않았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "회고전 도록", text: "1998 영화제." } },
        "rm_pillow": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "원고 메모지", text: "4번 부스 체류 기록." } },
        "rm_underbed": { clue: { ownerGroup: "서평론", tier: 2, iconKey: "item", title: "열람한 복제 테이프 목록", text: "릴 번호 기재." } },
        "rm_d1": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "문감독 통화 메모", text: "21:12 0707 장부 우려 통화." } },
        "rm_d2": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "기고료 입금표", text: "12/02 240만 원." } },
        "rm_trash": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "찢어진 칼럼 초안", text: "계약 파기 관련." } },
        "rm_coat": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "독서 안경", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "아카이브 규정집", text: "인용 기준 안내." } },
        "rm_c_top": { clue: { ownerGroup: "서평론", tier: 1, iconKey: "item", title: "강연 일정표", text: "12/12 강연." } }
      },
      phoneData: {
        calls: [{ name: "문감독", type: "수신", duration: "02:15", time: "21:12" }],
        kakao: [
          { room: "문감독", roomType: "dm", msgs: [{ sender: "문감독", time: "21:10", text: "0707 장부 터지면 우리 칼럼도 직격탄이야." }, { sender: "서평론", time: "21:11", text: "일단 4번 부스에서만 얘기하자." }] },
          { room: "시네마 알림", roomType: "ad", msgs: [{ sender: "필름아카이브", time: "13:00", text: "[광고] 1998 회고전 도록 예약." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:40", linkTitle: "아카이브 자료 인용 규정", linkUrl: "https://archive.local/film/cite-1998" }] }
        ],
        sms: [{ from: "출판사", time: "19:00", text: "원고 확인 중." }],
        notes: [{ title: "자료 메모", body: "• 1998\n• 4번 부스 체류" }],
        searches: [{ query: "절판 영상물 소장 합법성", time: "20:30" }],
        gallery: [{ title: "메모지", desc: "릴 번호 기재." }],
        bank: [{ label: "기고료", date: "12/02", amt: "+2,400,000", type: "in" }],
        calendar: [{ date: "12/12", title: "강연 일정" }]
      }
    },

    "문감독": {
      age: 41, isCulprit: false, phonePin: "3502", phoneHint: "단편작 코드.",
      past: "독립영화 감독.",
      motive: "초기 판권 분쟁으로 박사장과 대립했다.",
      alibi: "• 21:08 ~ 21:55 : 4번 부스",
      weakness: "영사실 예비 키 위치를 알고 있었다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "문감독", tier: 1, iconKey: "item", title: "단편작 코드패", text: "3502." } },
        "rm_pillow": { clue: { ownerGroup: "문감독", tier: 1, iconKey: "item", title: "스틸컷 사진", text: "현장 참조용." } },
        "rm_underbed": { clue: { ownerGroup: "문감독", tier: 2, iconKey: "item", title: "판권 회수 신청서", text: "박사장 대립 문건." } },
        "rm_d1": { clue: { ownerGroup: "문감독", tier: 1, iconKey: "item", title: "서평론 통화 메모", text: "21:12 4번 부스 체류 확인." } },
        "rm_d2": { clue: { ownerGroup: "문감독", tier: 1, iconKey: "item", title: "보조금 입금표", text: "11/25 500만 원." } },
        "rm_trash": { clue: { ownerGroup: "문감독", tier: 1, iconKey: "item", title: "구겨진 콘티", text: "특이사항 없음." } },
        "rm_coat": { clue: { ownerGroup: "문감독", tier: 1, iconKey: "item", title: "장비 대여 영수증", text: "16mm 스캐너." } },
        "rm_c_btm": { clue: { ownerGroup: "문감독", tier: 1, iconKey: "item", title: "등급분류 안내문", text: "위반 기준 요약." } },
        "rm_c_top": { clue: { ownerGroup: "문감독", tier: 1, iconKey: "item", title: "시사회 일정", text: "12/15 예정." } }
      },
      phoneData: {
        calls: [{ name: "서평론", type: "발신", duration: "02:15", time: "21:12" }],
        kakao: [
          { room: "서평론", roomType: "dm", msgs: [{ sender: "문감독", time: "21:10", text: "0707 장부 터지면 우리 칼럼도 직격탄이야." }, { sender: "서평론", time: "21:11", text: "일단 4번 부스에서만 얘기하자." }] },
          { room: "장비대여 알림", roomType: "ad", msgs: [{ sender: "렌탈캠", time: "11:15", text: "[광고] 16mm 스캐너 대여 (3502)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "15:20", linkTitle: "독립영화 판권 회수 절차", linkUrl: "https://archive.local/film/rights-3502" }] }
        ],
        sms: [{ from: "제작사", time: "18:45", text: "편집본 송부 요청." }],
        notes: [{ title: "촬영 메모", body: "• 3502\n• 4번 부스" }],
        searches: [{ query: "영상물 등급분류 위반", time: "20:05" }],
        gallery: [{ title: "스틸컷", desc: "현장 참조용." }],
        bank: [{ label: "보조금", date: "11/25", amt: "+5,000,000", type: "in" }],
        calendar: [{ date: "12/15", title: "시사회" }]
      }
    },

    "강단골": {
      age: 36, isCulprit: false, phonePin: "5505", phoneHint: "단골 회원번호.",
      past: "심야 비디오방 상습 이용객.",
      motive: "복제 테이프 거래 대금 정산 문제로 얽혀 있다.",
      alibi: "• 21:22 ~ 21:55 : 5번 부스",
      weakness: "오수집과 범행 전 통화한 기록이 있다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "강단골", tier: 1, iconKey: "item", title: "단골 회원카드", text: "5505." } },
        "rm_pillow": { clue: { ownerGroup: "강단골", tier: 1, iconKey: "item", title: "5번 부스 이용권", text: "21:22 입실 영수증." } },
        "rm_underbed": { clue: { ownerGroup: "강단골", tier: 2, iconKey: "item", title: "현금 인출 영수증", text: "12/06 280만 원 출금." } },
        "rm_d1": { clue: { ownerGroup: "강단골", tier: 1, iconKey: "item", title: "오수집 통화 메모", text: "21:05 마스터 테이프 건 통화." } },
        "rm_d2": { clue: { ownerGroup: "강단골", tier: 1, iconKey: "item", title: "오수집 문자 메모", text: "21:52 잠시 연락 자제." } },
        "rm_trash": { clue: { ownerGroup: "강단골", tier: 1, iconKey: "item", title: "찢어진 거래표", text: "복제물 정산 내역." } },
        "rm_coat": { clue: { ownerGroup: "강단골", tier: 1, iconKey: "item", title: "데크 수리 쿠폰", text: "레트로샵 5505." } },
        "rm_c_btm": { clue: { ownerGroup: "강단골", tier: 1, iconKey: "item", title: "처벌 기준 메모", text: "불법 복제물 소지 관련." } },
        "rm_c_top": { clue: { ownerGroup: "강단골", tier: 1, iconKey: "item", title: "접선 일정", text: "12/09 예정." } }
      },
      phoneData: {
        calls: [{ name: "오수집", type: "발신", duration: "00:39", time: "21:05" }],
        kakao: [
          { room: "오수집", roomType: "dm", msgs: [{ sender: "강단골", time: "21:03", text: "마스터 테이프 건은 조용히 처리해." }, { sender: "오수집", time: "21:04", text: "걱정 마." }] },
          { room: "중고거래 알림", roomType: "ad", msgs: [{ sender: "레트로샵", time: "14:50", text: "[광고] VHS 데크 수리 쿠폰 (5505)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:50", linkTitle: "암거래 현금 세탁 주의사항", linkUrl: "https://archive.local/ops/cash-5505" }] }
        ],
        sms: [{ from: "오수집", time: "21:52", text: "잠시 연락 자제." }],
        notes: [{ title: "거래 메모", body: "• 5505\n• 5번 부스" }],
        searches: [{ query: "불법 복제물 소지 처벌", time: "21:10" }],
        gallery: [{ title: "영수증", desc: "5번 부스 이용권." }],
        bank: [{ label: "현금 인출", date: "12/06", amt: "-2,800,000", type: "out" }],
        calendar: [{ date: "12/09", title: "접선 예정" }]
      }
    },

    "박사장": {
      age: 53, isCulprit: false, phonePin: "0707", phoneHint: "부스 코드 4자리.",
      past: "매장 운영자이자 피해자 명단 내 역할자.",
      motive: "단속 직전 장부를 외부에 넘기려 했다.",
      alibi: "• 21:00 ~ 21:44 : 7번 부스",
      weakness: "복제 영업 장부를 금고에 보관해 왔다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "박사장", tier: 1, iconKey: "item", title: "7번 부스 도어락 안내", text: "점검 코드 0707." } },
        "rm_pillow": { clue: { ownerGroup: "박사장", tier: 1, iconKey: "item", title: "금고 다이얼 사진", text: "0707." } },
        "rm_underbed": { clue: { ownerGroup: "박사장", tier: 2, iconKey: "item", title: "자진신고 감면 메모", text: "12/08 09:00 제출 예정." } },
        "rm_d1": { clue: { ownerGroup: "박사장", tier: 1, iconKey: "item", title: "오수집 통화 메모", text: "21:31 7번 부스로 오겠다고 함." } },
        "rm_d2": { clue: { ownerGroup: "박사장", tier: 1, iconKey: "item", title: "도알바 지시 메모", text: "21:18 불 꺼지면 올라올 것." } },
        "rm_trash": { clue: { ownerGroup: "박사장", tier: 1, iconKey: "item", title: "찢어진 세무서 안내", text: "장부 제출 기한 통지." } },
        "rm_coat": { clue: { ownerGroup: "박사장", tier: 1, iconKey: "item", title: "매장 열쇠 꾸러미", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "박사장", tier: 1, iconKey: "item", title: "매출 입금 내역", text: "12/05 460만 원." } },
        "rm_c_top": { clue: { ownerGroup: "박사장", tier: 1, iconKey: "item", title: "영업정지 처분 기준", text: "단속 대비 출력물." } }
      },
      phoneData: {
        calls: [{ name: "오수집", type: "수신", duration: "01:02", time: "21:31" }],
        kakao: [
          { room: "오수집", roomType: "dm", msgs: [{ sender: "박사장", time: "21:29", text: "0707 금고 장부 내일 9시에 넘긴다." }, { sender: "오수집", time: "21:30", text: "지금 7번 쪽으로 간다." }] },
          { room: "도알바", roomType: "dm", msgs: [{ sender: "박사장", time: "21:18", text: "7번 부스 불 꺼지면 바로 올라와." }, { sender: "도알바", time: "21:19", text: "네, 알겠습니다." }] },
          { room: "보안업체 알림", roomType: "ad", msgs: [{ sender: "세콤링크", time: "10:20", text: "[광고] 7번 부스 도어락 점검 (0707)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:10", linkTitle: "자진신고 감면 요건 확인", linkUrl: "https://archive.local/law/report-0707" }] }
        ],
        sms: [{ from: "세무서", time: "19:30", text: "장부 제출 기한 안내." }],
        notes: [{ title: "매장 코드", body: "• 0707\n• 내일 09:00 제출" }],
        searches: [{ query: "영업정지 처분 기준", time: "20:00" }],
        gallery: [{ title: "금고 사진", desc: "0707 다이얼." }],
        bank: [{ label: "매출 입금", date: "12/05", amt: "+4,600,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "자료 제출" }]
      }
    }
  }
};