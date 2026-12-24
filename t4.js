window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t4"] = {
  culpritAlias: "마부원",
  trueWeapon: "고급 과도",
  causeDesc: "좌측 흉부 자창(깊이 9cm) 및 실혈사 (21:45경 사망 추정)",
  culpritMotive: "대리수술(유령수술) 및 의료사고 은폐 장부가 류원장 금고에 들어갔고, 내일 오전 09:00 보건소·검찰 자수 예고를 막기 위해 범행.",
  safeCode: "1028",
  safeHint: "병원 개원 기념일 (MMDD).",

  sceneObjects: {
    "sc_b1": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "VIP 회복실 간호·출입 일지", photoUrl: "./clues/펼쳐진노트.png",
        text: "[청담 하이엔드 성형외과 야간 출입 로그 - 12월 7일]\n21:05 김실장·윤사모 상담실 결제 정산.\n21:18 박배우 VIP 2호실 입실 (마스크 착용).\n21:32 마부원 VIP 회복실(류원장 체류) 입실 기록.\n21:39 마부원 퇴실.\n21:43 VIP 회복실 카드키 재접촉 (수술실 공용키).\n21:49 복도 비상등 점등 후 문 잠금.\n21:58 노간호 링거 교체 방문 → 시신 발견." }
    },
    "sc_chair": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "문틀 아래 지혈 거즈 조각",
        text: "회복실 보조 의자 옆 문틀 아래에서 회수된 미세 거즈 조각. 포비돈(소독약)과 붉은 혈흔이 소량 묻어 있음." }
    },
    "sc_curtain_l": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "receipt", type: "receipt", title: "상담실 결제 정산 전표",
        text: "윤사모 시술 결제 취소 요청서. 21:08 김실장 접수 확인." }
    },
    "sc_fireplace": {
      clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "weapon", title: "고급 과도 (소독 흔적)", photoUrl: "./weapons/고급 과도.png",
        text: "회복실 보조 카트 하단 멸균포 사이에서 발견된 고급 과도. 칼날이 소독액으로 닦여 있으나 손잡이 이음새에 혈흔 반응 양성." }
    },
    "sc_shelf": {
      clue: { ownerGroup: "현장", tier: 1, iconKey: "letter", type: "a4", title: "수술실 공용키 관리대장",
        text: "21:40경 수술실 트레이에 있던 공용 카드키가 사라지고 21:43 VIP 회복실에 태깅된 기록." }
    },
    "sc_clock": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "바이탈 모니터 정지 시각",
        text: "회복실 보조 모니터 전원 차단 시각 21:46." }
    },
    "sc_rug": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "바닥 포비돈 얼룩",
        text: "보조 카트에서 문 앞까지 이어진 미세한 소독약 방울 자국." }
    },
    "sc_blood": {
      isActionSpot: true, actionTitle: "시신 정밀 감식", actionDesc: "확인할 부위를 선택하십시오.",
      choices: [
        { label: "좌측 흉부 자창 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: "weapon", type: "a4", title: "현장 검시 소견서",
          text: "• 사망 추정 시각: 21:43 ~ 21:49\n• 직접 사인: 좌측 흉부 자창(깊이 9cm)에 의한 급성 실혈사\n• 특이사항: 단면이 매우 예리하고 정교한 1차 절개 각도. 해부학적 급소를 한 번에 관통." } },
        { label: "왼손 가운 소매 확인", clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "수술용 실밥 조각",
          text: "류원장 가운 소매에 걸려 있는 멸균포 섬유 조각." } }
      ]
    },
    "sc_ink": {
      clue: { ownerGroup: "현장", tier: 2, iconKey: "item", title: "피해자 만년필 및 메모지",
        text: "찢어진 메모지: '12/08 09:00 검찰 자수 — 1028 금고 대리수술 14건 원본 제출'" }
    },
    "sc_b4": {
      isLocked: true, unlockCode: "1028", lockHint: "병원 개원일 4자리.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: "letter", type: "a4", title: "금고 기밀 파일 - 대리수술 원장",
        text: "[내일 09:00 자수 및 제출 예정 문건]\n• 집도의 조작 내역: 마부원 대리수술 14건\n• 차명 수수료 정산: 차브로 경유\n• 의료사고 합의금 미지급 명단 포함" }
    }
  },

  roles: {
    "김실장": {
      age: 35, isCulprit: false, phonePin: "3812", phoneHint: "VIP 상담 예약 코드.",
      past: "성형외과 총괄 상담실장. 매출과 브로커 정산을 담당했다.",
      motive: "류원장이 자수하면 인센티브와 영업 비밀이 모두 날아간다.",
      alibi: "• 21:05 ~ 21:30 : 3F 상담실\n• 21:31 ~ 21:55 : 1F 데스크 정산",
      weakness: "차브로에게 건넨 현금 봉투 내역을 숨겼다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "김실장", tier: 1, iconKey: "item", title: "VIP 예약 코드표", text: "상담 코드 3812." } },
        "rm_pillow": { clue: { ownerGroup: "김실장", tier: 1, iconKey: "item", title: "매출 결산 수첩", text: "12월 브로커 정산 메모." } },
        "rm_underbed": { clue: { ownerGroup: "김실장", tier: 2, iconKey: "receipt", type: "receipt", title: "현금 봉투 영수증", text: "차브로 알선 수수료 20% 지급 내역." } },
        "rm_d1": { clue: { ownerGroup: "김실장", tier: 1, iconKey: "item", title: "법인카드 승인 전표", text: "21:12 상담실 결제 확인." } },
        "rm_d2": { clue: { ownerGroup: "김실장", tier: 1, iconKey: "item", title: "개원 기념일 메모", text: "병원 개원일 1028." } },
        "rm_trash": { clue: { ownerGroup: "김실장", tier: 1, iconKey: "item", title: "찢어진 환불 요청서", text: "윤사모 시술 환불 요구." } },
        "rm_coat": { clue: { ownerGroup: "김실장", tier: 1, iconKey: "item", title: "명함 지갑", text: "VIP 고객 및 브로커 명함." } },
        "rm_c_btm": { clue: { ownerGroup: "김실장", tier: 1, iconKey: "item", title: "성과급 명세서", text: "12/01 840만 원 입금." } },
        "rm_c_top": { clue: { ownerGroup: "김실장", tier: 1, iconKey: "item", title: "사무장 병원 판례", text: "처벌 기준 출력물." } }
      },
      phoneData: {
        calls: [{ name: "차브로", type: "수신", duration: "01:42", time: "20:48" }],
        kakao: [
          { room: "차브로", roomType: "dm", msgs: [{ sender: "차브로", time: "20:44", text: "오늘 윤사모 건 수수료 20% 맞죠?" }, { sender: "김실장", time: "20:46", text: "류원장님이 내일 자수한다니 입 다물고 기다리세요." }] },
          { room: "청담 본원 스태프 단톡", roomType: "group", msgs: [{ sender: "노간호", time: "19:50", text: "VIP 회복실 마스터키는 수술실 트레이에 뒀습니다." }, { sender: "마부원", time: "19:54", text: "확인했습니다." }] },
          { room: "뷰티CRM 알림", roomType: "ad", msgs: [{ sender: "뷰티CRM", time: "15:10", text: "[광고/안내] VIP 예약 관리 코드 3812 연장 혜택." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "17:20", linkTitle: "12월 브로커 정산표 엑셀", linkUrl: "https://archive.local/clinic/settle-3812" }] }
        ],
        sms: [{ from: "카드사", time: "21:12", text: "[승인] 상담실 법인카드 결제 완료" }],
        notes: [{ title: "정산 코드", body: "• 3812\n• 개원일 금고: 1028" }],
        searches: [{ query: "성형외과 사무장 병원 처벌", time: "20:05" }],
        gallery: [{ title: "상담 차트", desc: "윤사모 결제 내역." }],
        bank: [{ label: "성과급 입금", date: "12/01", amt: "+8,400,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "류원장 외출 예정" }]
      }
    },

    "노간호": {
      age: 30, isCulprit: false, phonePin: "0519", phoneHint: "간호사 면허 갱신일.",
      past: "VIP 회복실 전담 간호사. 21:58 시신을 최초 발견했다.",
      motive: "대리수술 방조 지시와 야간 초과근무 강요에 시달렸다.",
      alibi: "• 21:00 ~ 21:57 : 2F 간호 스테이션\n• 21:58 : VIP 회복실 입실 및 발견",
      weakness: "수술실 공용키가 사라진 걸 21:40에 눈치챘으나 바로 보고하지 않았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "노간호", tier: 1, iconKey: "item", title: "간호사 면허 사본", text: "갱신일 0519." } },
        "rm_pillow": { clue: { ownerGroup: "노간호", tier: 1, iconKey: "item", title: "수술실 트레이 사진", text: "21:40 촬영 — 공용키 빈자리." } },
        "rm_underbed": { clue: { ownerGroup: "노간호", tier: 2, iconKey: "item", title: "공익신고 안내 책자", text: "보호 제도 페이지 접힘." } },
        "rm_d1": { clue: { ownerGroup: "노간호", tier: 2, iconKey: "receipt", type: "receipt", title: "보안 태깅 알림지", text: "21:43 공용카드키 VIP 회복실 태깅 기록." } },
        "rm_d2": { clue: { ownerGroup: "노간호", tier: 1, iconKey: "item", title: "근무 교대표", text: "12/08 야간 교대." } },
        "rm_trash": { clue: { ownerGroup: "노간호", tier: 1, iconKey: "item", title: "사용한 일회용 마스크", text: "특이사항 없음." } },
        "rm_coat": { clue: { ownerGroup: "노간호", tier: 1, iconKey: "item", title: "간호복 명찰", text: "VIP 회복실 전담." } },
        "rm_c_btm": { clue: { ownerGroup: "노간호", tier: 1, iconKey: "item", title: "멸균 거즈 재고표", text: "포비돈/거즈 정상 수량." } },
        "rm_c_top": { clue: { ownerGroup: "노간호", tier: 1, iconKey: "item", title: "급여 명세서", text: "12/01 320만 원." } }
      },
      phoneData: {
        calls: [{ name: "류원장", type: "발신(부재)", duration: "-", time: "21:52" }],
        kakao: [
          { room: "청담 본원 스태프 단톡", roomType: "group", msgs: [{ sender: "노간호", time: "19:50", text: "VIP 회복실 마스터키는 수술실 트레이에 뒀습니다." }, { sender: "마부원", time: "19:54", text: "확인했습니다." }] },
          { room: "의료소모품 알림", roomType: "ad", msgs: [{ sender: "메디라인", time: "12:30", text: "[광고] 멸균 거즈/포비돈 할인 (0519)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:05", linkTitle: "공익신고 보호 제도 요약", linkUrl: "https://archive.local/law/whistle-0519" }] }
        ],
        sms: [{ from: "수술실", time: "21:43", text: "[보안] 공용카드키 VIP 회복실 태깅됨." }],
        notes: [{ title: "인계 메모", body: "• 0519\n• 21:43 공용키 태깅 기록" }],
        searches: [{ query: "대리수술 간호사 형사책임", time: "20:15" }],
        gallery: [{ title: "트레이 사진", desc: "수술실 트레이에 공용키 없음." }],
        bank: [{ label: "급여", date: "12/01", amt: "+3,200,000", type: "in" }],
        calendar: [{ date: "12/08", title: "야간 교대" }]
      }
    },

    "마부원": {
      age: 43, isCulprit: true, phonePin: "1028", phoneHint: "병원 개원 기념일 (MMDD).",
      past: "청담 성형외과 부원장. 실제 대리수술을 도맡아 왔다.",
      motive: "류원장이 내일 오전 09:00 대리수술 원장을 검찰에 넘기고 자수하겠다고 통보하자, 이를 막기 위해 범행했다.",
      alibi: "• 21:32 ~ 21:39 : VIP 회복실\n• 21:40 ~ 21:55 : (주장) 4F 원장실",
      weakness: "수술실 공용키를 챙겨 21:43 회복실에 재입실한 뒤 고급 과도로 좌측 흉부를 정확히 찔렀다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "마부원", tier: 2, iconKey: "item", title: "대리수술 원장 사본", text: "14건 목록 중 마부원 서명 강조." } },
        "rm_pillow": { clue: { ownerGroup: "마부원", tier: 1, iconKey: "item", title: "개원 기념일 패", text: "1028 각인." } },
        "rm_underbed": { clue: { ownerGroup: "마부원", tier: 3, iconKey: "item", title: "포비돈 묻은 수술 거즈", text: "고급 과도 칼날을 닦는 데 사용된 흔적과 미세 혈흔." } },
        "rm_d1": { clue: { ownerGroup: "마부원", tier: 3, iconKey: "item", title: "수술실 공용 카드키", text: "21:43 VIP 회복실 태깅 이력이 남은 공용키." } },
        "rm_d2": { clue: { ownerGroup: "마부원", tier: 2, iconKey: "receipt", type: "receipt", title: "서지칼몰 주문 영수증", text: "14:15 멸균 소독액 및 절개구 세트 구매." } },
        "rm_trash": { clue: { ownerGroup: "마부원", tier: 2, iconKey: "item", title: "찢어진 메모지", text: "'09:00 자수 저지 — 오늘 밤 회수'." } },
        "rm_coat": { clue: { ownerGroup: "마부원", tier: 2, iconKey: "item", title: "가운 소매 소독약 얼룩", text: "우측 소매 끝에 포비돈 자국." } },
        "rm_c_btm": { clue: { ownerGroup: "마부원", tier: 1, iconKey: "item", title: "병원 배당금 입금표", text: "11/30 2,200만 원 입금." } },
        "rm_c_top": { clue: { ownerGroup: "마부원", tier: 1, iconKey: "item", title: "금고 코드 쪽지", text: "1028." } }
      },
      phoneData: {
        calls: [{ name: "류원장", type: "수신", duration: "01:08", time: "21:20" }, { name: "차브로", type: "발신", duration: "00:52", time: "21:30" }],
        kakao: [
          { room: "류원장", roomType: "dm", msgs: [{ sender: "류원장", time: "21:18", text: "1028 금고에 있는 14건 원장, 내일 9시에 다 제출한다." }, { sender: "마부원", time: "21:19", text: "지금 회복실로 내려가겠습니다." }] },
          { room: "차브로", roomType: "dm", msgs: [{ sender: "마부원", time: "21:29", text: "내일 아침에 끝장난다. 내가 직접 막을게." }, { sender: "차브로", time: "21:30", text: "무슨 짓을 하려는 거예요?" }] },
          { room: "수술도구 특가알림", roomType: "ad", msgs: [{ sender: "서지칼몰", time: "14:15", text: "[광고] 멸균 소독액 및 절개구 세트 (1028)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "20:10", linkTitle: "혈흔 소독약 분해 반응 메모", linkUrl: "https://archive.local/note/povidone-clean" }] }
        ],
        sms: [{ from: "수술실", time: "21:43", text: "[알림] VIP 회복실 출입 승인." }],
        notes: [{ title: "정리 항목", body: "• 금고: 1028\n• 공용키 반납 전 확인" }],
        searches: [{ query: "소독약 혈흔 지문 제거", time: "21:12" }],
        gallery: [{ title: "대리수술 원장 사진", desc: "14건 목록 중 마부원 서명 강조." }],
        bank: [{ label: "병원 배당금", date: "11/30", amt: "+22,000,000", type: "in" }],
        calendar: [{ date: "12/08 09:00", title: "류원장 자수 예정 (저지)" }]
      }
    },

    "박배우": {
      age: 29, isCulprit: false, phonePin: "0704", phoneHint: "팬미팅 날짜.",
      past: "성형 후유증으로 비밀리에 재수술 상담을 받으러 온 배우.",
      motive: "재수술 실패와 사진 유출 협박에 극심한 불안을 겪었다.",
      alibi: "• 21:18 ~ 21:55 : VIP 2호실 대기",
      weakness: "복도에서 마부원이 소독약을 들고 나오는 모습을 목격했다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "박배우", tier: 1, iconKey: "item", title: "팬미팅 포스터", text: "일정 0704." } },
        "rm_pillow": { clue: { ownerGroup: "박배우", tier: 1, iconKey: "item", title: "검은 모자·마스크", text: "VIP 2호실 입실 시 착용." } },
        "rm_underbed": { clue: { ownerGroup: "박배우", tier: 2, iconKey: "item", title: "재수술 상담 차트", text: "시술 부작용 소견 기재." } },
        "rm_d1": { clue: { ownerGroup: "박배우", tier: 1, iconKey: "item", title: "목격 메모", text: "21:44 복도에서 거즈 든 마부원 목격." } },
        "rm_d2": { clue: { ownerGroup: "박배우", tier: 1, iconKey: "item", title: "예약금 영수증", text: "12/04 500만 원 결제." } },
        "rm_trash": { clue: { ownerGroup: "박배우", tier: 1, iconKey: "item", title: "구겨진 대본", text: "12/15 촬영 복귀용." } },
        "rm_coat": { clue: { ownerGroup: "박배우", tier: 1, iconKey: "item", title: "선글라스", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "박배우", tier: 1, iconKey: "item", title: "의료분쟁 안내문", text: "조정 신청 절차." } },
        "rm_c_top": { clue: { ownerGroup: "박배우", tier: 1, iconKey: "item", title: "매니저 명함", text: "긴급 연락처 기재." } }
      },
      phoneData: {
        calls: [{ name: "소속사 매니저", type: "수신", duration: "03:20", time: "21:24" }],
        kakao: [
          { room: "소속사 매니저", roomType: "dm", msgs: [{ sender: "박배우", time: "21:44", text: "부원장님 방금 지나가셨는데 손에 거즈 들고 있었어요." }, { sender: "소속사 매니저", time: "21:45", text: "조용히 방 안에만 있어." }] },
          { room: "팬클럽 공지", roomType: "ad", msgs: [{ sender: "스타몰", time: "11:00", text: "[광고] 0704 팬미팅 MD 예약." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "16:40", linkTitle: "성형 부작용 의료분쟁 조정", linkUrl: "https://archive.local/med/dispute-0704" }] }
        ],
        sms: [{ from: "매니저", time: "21:50", text: "모자 눌러쓰고 대기." }],
        notes: [{ title: "일정 메모", body: "• 0704\n• VIP 2호실" }],
        searches: [{ query: "성형외과 CCTV 열람 요청", time: "20:30" }],
        gallery: [{ title: "재수술 상담 메모", desc: "부작용 소견." }],
        bank: [{ label: "병원 예약금", date: "12/04", amt: "-5,000,000", type: "out" }],
        calendar: [{ date: "12/15", title: "촬영 복귀" }]
      }
    },

    "윤사모": {
      age: 48, isCulprit: false, phonePin: "8810", phoneHint: "VIP 회원번호 끝 4자리.",
      past: "청담동 VIP 단골 고객.",
      motive: "시술 부작용에 대한 합의금을 거절당해 거칠게 항의했다.",
      alibi: "• 21:05 ~ 21:30 : 3F 상담실\n• 21:31 ~ 21:55 : 1F 라운지",
      weakness: "환불 문제로 류원장과 고성을 지르며 다툰 직후였다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "윤사모", tier: 1, iconKey: "item", title: "백화점 VIP 카드", text: "회원번호 끝 4자리 8810." } },
        "rm_pillow": { clue: { ownerGroup: "윤사모", tier: 1, iconKey: "item", title: "진단서 사본", text: "시술 부작용 소견." } },
        "rm_underbed": { clue: { ownerGroup: "윤사모", tier: 2, iconKey: "receipt", type: "receipt", title: "시술 영수증", text: "11/25 3,500만 원 결제 내역." } },
        "rm_d1": { clue: { ownerGroup: "윤사모", tier: 1, iconKey: "item", title: "환불 청구서 초안", text: "김실장에게 전달한 사본." } },
        "rm_d2": { clue: { ownerGroup: "윤사모", tier: 1, iconKey: "item", title: "변호사 명함", text: "12/09 미팅 예정." } },
        "rm_trash": { clue: { ownerGroup: "윤사모", tier: 1, iconKey: "item", title: "찢어진 합의서", text: "서명 거절 흔적." } },
        "rm_coat": { clue: { ownerGroup: "윤사모", tier: 1, iconKey: "item", title: "명품 파우치", text: "특이사항 없음." } },
        "rm_c_btm": { clue: { ownerGroup: "윤사모", tier: 1, iconKey: "item", title: "카드 취소 접수증", text: "21:08 접수 확인." } },
        "rm_c_top": { clue: { ownerGroup: "윤사모", tier: 1, iconKey: "item", title: "의료사고 산정표", text: "합의금 기준 자료." } }
      },
      phoneData: {
        calls: [{ name: "변호사", type: "발신", duration: "01:55", time: "21:35" }],
        kakao: [
          { room: "김실장", roomType: "dm", msgs: [{ sender: "윤사모", time: "21:02", text: "환불 안 해주면 바로 기자 부를 거예요." }, { sender: "김실장", time: "21:03", text: "원장님과 조율 중입니다." }] },
          { room: "백화점 VIP 알림", roomType: "ad", msgs: [{ sender: "갤러리아", time: "13:20", text: "[광고] VIP 라운지 코드 8810." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "15:10", linkTitle: "의료사고 합의금 산정 기준", linkUrl: "https://archive.local/law/med-claim" }] }
        ],
        sms: [{ from: "카드사", time: "21:08", text: "취소 요청 접수됨." }],
        notes: [{ title: "청구 내역", body: "• 8810\n• 환불 요청 3,500만" }],
        searches: [{ query: "성형외과 환불 거절 신고", time: "19:50" }],
        gallery: [{ title: "시술 영수증", desc: "현금·카드 분할 결제." }],
        bank: [{ label: "병원 결제", date: "11/25", amt: "-35,000,000", type: "out" }],
        calendar: [{ date: "12/09", title: "변호사 미팅" }]
      }
    },

    "차브로": {
      age: 39, isCulprit: false, phonePin: "4910", phoneHint: "브로커 수수료 코드.",
      past: "VIP 고객 알선 브로커.",
      motive: "대리수술 수사가 시작되면 불법 알선 혐의로 구속될 처지다.",
      alibi: "• 21:00 ~ 21:55 : 병원 1F 카페테리아",
      weakness: "마부원의 21:29 메시지를 받고도 경찰에 신고하지 않았다.",
      roomObjects: {
        "rm_frame": { clue: { ownerGroup: "차브로", tier: 1, iconKey: "item", title: "거래 코드 메모", text: "수수료 정산 코드 4910." } },
        "rm_pillow": { clue: { ownerGroup: "차브로", tier: 1, iconKey: "item", title: "카페테리아 영수증", text: "21:10 음료 결제." } },
        "rm_underbed": { clue: { ownerGroup: "차브로", tier: 2, iconKey: "item", title: "알선 명단 수첩", text: "윤사모 등 VIP 고객 명단." } },
        "rm_d1": { clue: { ownerGroup: "차브로", tier: 1, iconKey: "item", title: "수수료 메모", text: "윤사모 건 20% 정산 보류." } },
        "rm_d2": { clue: { ownerGroup: "차브로", tier: 1, iconKey: "item", title: "마부원 통화 메모", text: "21:30 통화 — 직접 막겠다고 언급." } },
        "rm_trash": { clue: { ownerGroup: "차브로", tier: 1, iconKey: "item", title: "찢어진 명함", text: "인플루언서 에이전시 명함." } },
        "rm_coat": { clue: { ownerGroup: "차브로", tier: 1, iconKey: "item", title: "자동차 키", text: "1F 주차장 대기." } },
        "rm_c_btm": { clue: { ownerGroup: "차브로", tier: 1, iconKey: "item", title: "입금 내역서", text: "12/02 알선료 620만 원." } },
        "rm_c_top": { clue: { ownerGroup: "차브로", tier: 1, iconKey: "item", title: "의료법 발췌문", text: "알선 처벌 수위." } }
      },
      phoneData: {
        calls: [{ name: "마부원", type: "수신", duration: "00:52", time: "21:30" }],
        kakao: [
          { room: "마부원", roomType: "dm", msgs: [{ sender: "마부원", time: "21:29", text: "내일 아침에 끝장난다. 내가 직접 막을게." }, { sender: "차브로", time: "21:30", text: "무슨 짓을 하려는 거예요?" }] },
          { room: "광고대행 알림", roomType: "ad", msgs: [{ sender: "뷰티애드", time: "14:40", text: "[광고] 인플루언서 알선 리워드 (4910)." }] },
          { room: "나와의 채팅 (스크랩)", roomType: "scrap", msgs: [{ sender: "스크랩", time: "18:30", linkTitle: "의료법 알선 처벌 수위", linkUrl: "https://archive.local/law/broker-4910" }] }
        ],
        sms: [{ from: "김실장", time: "20:47", text: "오늘 정산 보류." }],
        notes: [{ title: "거래 코드", body: "• 4910\n• 윤사모 수수료 20%" }],
        searches: [{ query: "불법 의료 알선 자수 감경", time: "21:40" }],
        gallery: [{ title: "수수료 메모", desc: "현금 정산 내역." }],
        bank: [{ label: "알선료", date: "12/02", amt: "+6,200,000", type: "in" }],
        calendar: [{ date: "12/10", title: "고객 미팅" }]
      }
    }
  }
};