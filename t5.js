// =========================================================================
// 테마 05: 1920년대 경성 모던 호텔 밀실 사건 (t5.js)
// - 무힌트 -> 1회 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t5"] = {
  id: 5,
  code: "t5",
  culpritAlias: "서지배",
  trueWeapon: "청동 촛대",
  causeDesc: "후두부 원형 함몰 골절 및 급성 뇌부종",
  culpritMotive: "호텔 이중 장부와 독립자금 송금 기록이 총독부 감찰관에게 넘어가기 직전이었다.",
  safeCode: "1926",
  safeHint: "호텔이 문을 연 연도.",
  guardLog: `[경성 그랜드호텔 야간 숙직 일지]
작성일: 1926.12.07 / 당직: 김숙직

21:00  정문 철문 시건 및 3층 스위트룸 복도 순찰 완료.
21:08  304호 조명 점등 확인 (조대표 서류 검토 중).
21:19  지하 보일러실 배관 점검구 개방 기록 (3분 후 복귀).
21:25  박보이, 304호에 차 쟁반 전달 후 퇴실.
21:33  304호 복도에서 조대표와 이기자 언쟁 청취.
21:41  3층 계단참 발소리 감지 (민가수 주장: 바람 소리).
21:43  304호 마스터키 해제 기록 (서지배 소지 키).
21:50  304호 출입문 잠금 확인.
21:52  정화백, 1층 로비에서 서지배와 조우 (서지배 소매 검게 착색).
22:10  이기자, 304호 문이 열린 것을 보고 비명 -> 신고.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '야간 숙직 일지', photoUrl: './clues/펼쳐진노트.png', text: `[경성 그랜드호텔 야간 숙직 일지]
작성일: 1926.12.07 / 당직: 김숙직

21:00  정문 철문 시건 및 3층 스위트룸 복도 순찰 완료.
21:08  304호 조명 점등 확인 (조대표 서류 검토 중).
21:19  지하 보일러실 배관 점검구 개방 기록 (3분 후 복귀).
21:25  박보이, 304호에 차 쟁반 전달 후 퇴실.
21:33  304호 복도에서 조대표와 이기자 언쟁 청취.
21:41  3층 계단참 발소리 감지 (민가수 주장: 바람 소리).
21:43  304호 마스터키 해제 기록 (서지배 소지 키).
21:50  304호 출입문 잠금 확인.
21:52  정화백, 1층 로비에서 서지배와 조우 (서지배 소매 검게 착색).
22:10  이기자, 304호 문이 열린 것을 보고 비명 -> 신고.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '조대표의 수첩폰(전보단말)',
        owner: '조대표', pinCode: "2145", pinHint: "객실 탁상시계가 멈춘 시각.",
        phoneData: {
          calls: [
            { name: "서지배", type: "수신", time: "21:04:12", duration: "1분 30초" },
            { name: "이기자", type: "발신", time: "21:29:00", duration: "0분 48초" },
            { name: "상해 연락책", type: "발신", time: "20:15:00", duration: "3분 20초" }
          ],
          kakao: [
            { room: "서지배", msgs: [{ sender: "조대표", time: "20:35", text: "내일 아침 이중 장부와 송금 원장을 넘긴다." }] },
            { room: "정화백", msgs: [{ sender: "조대표", time: "21:02", text: "개원 연도 금고에 위임장 보관해 뒀어." }] }
          ],
          sms: [
            { from: "[호텔전보]", time: "21:43:12", text: "304호 마스터키 #01 해제" },
            { from: "[호텔전보]", time: "21:50:04", text: "304호 출입문 잠금" }
          ],
          notes: [{ title: "금고", body: "개원 연도 4자리.\n장부 사본은 내 방에도 있음." }],
          searches: [{ query: "이중장부 은닉처", time: "19:30" }],
          gallery: [{ title: "LEDGER_1926.jpg", desc: "호텔 이중장부 촬영본." }],
          bank: [{ date: "12.07 14:00", label: "상해 환전", amt: "-120,000,000원", type: "out" }],
          calendar: [{ date: "12.08 09:00", title: "장부 인계" }, { date: "12.08 13:00", title: "화랑 계약 파기" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 카펫 주변 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "후두부 함몰 형태 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '현장 검시 메모', text: `후두부에 원형 받침이 찍힌 함몰 골절.\n청동 녹청 미세 입자 검출.\n차 잔은 엎어져 있고 바닥에 촛농 자국.` } },
        { label: "양복 안주머니 확인", emptyMsg: "열쇠 꾸러미와 전보 용지." },
        { label: "손톱 밑 확인", emptyMsg: "특이 흔적 없음." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "1926", lockHint: "호텔이 문을 연 연도.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 속 기밀 서류 (이중장부/위임장)', photoUrl: './clues/보석함 속 종이.png', text: `[호텔 이중장부 사본]\n자금 유출 경로: 서지배 관리 계좌\n제출 예정: 1926.12.08 09:00\n\n[별첨: 정화백 독점 전시 계약 파기서]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '축음기 실린더 녹음', photoUrl: './clues/녹음기.png', text: `[21:43:22] 자물쇠 해제.\n[21:45:10] 금속 타격음.\n[21:49:30] 벽난로 재 뒤적이는 소리.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '검은 그을음 묻은 수건', photoUrl: './clues/금간 시계.png', text: `보일러실·벽난로 재 성분과 일치. 미세 혈흔 반응.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '찢어진 기사 초고', photoUrl: './clues/검은 단추.png', text: `21:33 언쟁 중 구겨진 원고.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '차 쟁반 메모', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `21:25 박보이 전달 기록과 일치.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '마스터키 대장', photoUrl: './clues/알약 봉투.png', text: `21:11 #01 반출 기록.` } }
  },

  roles: {
    "이기자": {
      age: 34, phonePin: "3412", phoneHint: "나이·취재월.",
      past: "경성일보 사회부 기자. 조대표의 비자금 기사를 취재 중이었다.",
      motive: "단독 보도를 막으려는 압박을 받았으나 22:10 최초 신고자다.",
      alibi: "• 21:00 ~ 21:31 : 로비 집필\n• 21:33 ~ 21:38 : 304호 복도 언쟁\n• 21:40 ~ 22:08 : 라운지 대기",
      weakness: "미공개 취재 수첩 일부를 숨김.",
      phoneData: {
        calls: [{ name: "편집국", type: "발신", time: "21:15:00", duration: "2분 05초" }],
        kakao: [{ room: "편집국", msgs: [{ sender: "이기자", time: "21:18", text: "조대표가 내일 장부 낸대." }] }],
        sms: [{ from: "[신문사]", time: "15:00:00", text: "윤전기 대기 지시." }],
        notes: [{ title: "취재", body: "서지배가 21:19 보일러실 쪽으로 감." }],
        searches: [{ query: "명예훼손 입증 자료", time: "20:00" }],
        gallery: [{ title: "HOTEL_3F.jpg", desc: "복도 스케치." }],
        bank: [{ date: "12.07 10:00", label: "취재비", amt: "+1,500,000원", type: "in" }],
        calendar: [{ date: "12.08 11:00", title: "지면 편집" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "이기자", tier: 2, iconKey: 'letter', type: 'a4', title: '이기자: 취재 수첩', text: `장부 관련 메모.` } },
        'rm_window': { clue: { ownerGroup: "이기자", tier: 1, iconKey: 'item', type: 'item', title: '이기자: 만년필', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "이기자", tier: 1, iconKey: 'item', type: 'item', title: '이기자: 카메라', text: `필름 소진.` } },
        'rm_underbed': { clue: { ownerGroup: "이기자", tier: 1, iconKey: 'receipt', type: 'receipt', title: '이기자: 다방 영수증', text: `홍차.` } },
        'rm_rug': { clue: { ownerGroup: "이기자", tier: 1, iconKey: 'letter', type: 'a4', title: '이기자: 출입증', text: `기자증.` } },
        'rm_d1': { clue: { ownerGroup: "이기자", tier: 1, iconKey: 'item', type: 'item', title: '이기자: 노란 원고지', text: `미완성.` } },
        'rm_coat': { clue: { ownerGroup: "이기자", tier: 1, iconKey: 'item', type: 'item', title: '이기자: 트렌치코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "이기자", tier: 1, iconKey: 'item', type: 'item', title: '이기자: 서류가방', text: `신문 스크랩.` } },
        'rm_c_top': { clue: { ownerGroup: "이기자", tier: 1, iconKey: 'receipt', type: 'receipt', title: '이기자: 전차표', text: `경성역.` } }
      }
    },

    "박보이": {
      age: 22, phonePin: "2205", phoneHint: "나이·입사월.",
      past: "3층 전담 벨보이. 21:25 차 쟁반을 전달했다.",
      motive: "임금 체불 불만이 있었으나 살해 동기는 약하다.",
      alibi: "• 21:00 ~ 21:24 : 탕비실\n• 21:25 : 304호 전달\n• 21:28 ~ 22:05 : 1층 대기",
      weakness: "마스터키 분실 보고 지연.",
      phoneData: {
        calls: [{ name: "조대표", type: "수신", time: "21:24:00", duration: "0분 20초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "박보이", time: "21:26", text: "차 전달 완료." }] }],
        sms: [{ from: "[호텔]", time: "14:00:00", text: "급여 지급 연기." }],
        notes: [{ title: "메모", body: "21:25 시점 생존." }],
        searches: [{ query: "호텔 벨보이 임금", time: "19:40" }],
        gallery: [{ title: "TRAY_304.jpg", desc: "쟁반 사진." }],
        bank: [{ date: "12.07 09:00", label: "가불", amt: "+200,000원", type: "in" }],
        calendar: [{ date: "12.08 08:00", title: "교대" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'letter', type: 'a4', title: '박보이: 근로계약서', text: `정상.` } },
        'rm_window': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'item', type: 'item', title: '박보이: 쟁반', text: `세척 완료.` } },
        'rm_pillow': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'item', type: 'item', title: '박보이: 제복 모자', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박보이: 팁 장부', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'letter', type: 'a4', title: '박보이: 체불 메모', text: `미지급.` } },
        'rm_d1': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'item', type: 'item', title: '박보이: 구두약', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'item', type: 'item', title: '박보이: 외투', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'item', type: 'item', title: '박보이: 장갑', text: `면장갑.` } },
        'rm_c_top': { clue: { ownerGroup: "박보이", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박보이: 비품표', text: `정상.` } }
      }
    },

    "민가수": {
      age: 29, phonePin: "2911", phoneHint: "나이·공연월.",
      past: "호텔 살롱 전속 가수. 조대표와 후원 계약 분쟁 중이었다.",
      motive: "계약 해지 통보에 불만이 있었으나 직접 범행하지 않았다.",
      alibi: "• 21:00 ~ 21:39 : 분장실\n• 21:40 ~ 21:45 : 계단참\n• 21:48 ~ 22:05 : 분장실",
      weakness: "후원금 영수증 누락.",
      phoneData: {
        calls: [{ name: "악단장", type: "발신", time: "21:19:00", duration: "1분 10초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "민가수", time: "21:46", text: "계단참에서 그림자 목격." }] }],
        sms: [{ from: "[살롱]", time: "16:00:00", text: "공연 의상 반납." }],
        notes: [{ title: "메모", body: "개원 연도 1926." }],
        searches: [{ query: "후원 계약 해지 위약금", time: "19:50" }],
        gallery: [{ title: "STAGE.jpg", desc: "무대 사진." }],
        bank: [{ date: "12.07 11:00", label: "출연료", amt: "+8,000,000원", type: "in" }],
        calendar: [{ date: "12.08 20:00", title: "살롱 공연" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "민가수", tier: 2, iconKey: 'letter', type: 'a4', title: '민가수: 후원 계약서', text: `해지 조항.` } },
        'rm_window': { clue: { ownerGroup: "민가수", tier: 1, iconKey: 'item', type: 'item', title: '민가수: 악보', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "민가수", tier: 1, iconKey: 'item', type: 'item', title: '민가수: 진주 목걸이', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "민가수", tier: 1, iconKey: 'receipt', type: 'receipt', title: '민가수: 의상 영수증', text: `벨벳 드레스.` } },
        'rm_rug': { clue: { ownerGroup: "민가수", tier: 1, iconKey: 'letter', type: 'a4', title: '민가수: 악단 메모', text: `리허설.` } },
        'rm_d1': { clue: { ownerGroup: "민가수", tier: 1, iconKey: 'item', type: 'item', title: '민가수: 립스틱', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "민가수", tier: 1, iconKey: 'item', type: 'item', title: '민가수: 숄', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "민가수", tier: 1, iconKey: 'item', type: 'item', title: '민가수: 악기함', text: `비어 있음.` } },
        'rm_c_top': { clue: { ownerGroup: "민가수", tier: 1, iconKey: 'receipt', type: 'receipt', title: '민가수: 호텔 숙박권', text: `302호.` } }
      }
    },

    "정화백": {
      age: 53, phonePin: "5304", phoneHint: "나이·전시월.",
      past: "원로 화가. 조대표와 독점 전시 계약을 맺고 있었다.",
      motive: "전시 파기 통보에 분노했으나 21:52 로비에서 서지배를 봤다.",
      alibi: "• 21:00 ~ 21:50 : 2층 응접실\n• 21:52 : 로비에서 서지배 목격",
      weakness: "작품 출처 분쟁 기록.",
      phoneData: {
        calls: [{ name: "조대표", type: "수신", time: "21:02:00", duration: "0분 45초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "정화백", time: "21:55", text: "서지배 소매가 검게 물들어 있었음." }] }],
        sms: [{ from: "[화랑]", time: "13:00:00", text: "전시 일정 보류." }],
        notes: [{ title: "메모", body: "1926 금고." }],
        searches: [{ query: "미술품 압류 방지", time: "20:10" }],
        gallery: [{ title: "PAINT_01.jpg", desc: "유화 사진." }],
        bank: [{ date: "12.07 12:00", label: "선금", amt: "+30,000,000원", type: "in" }],
        calendar: [{ date: "12.08 13:00", title: "계약 회의" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "정화백", tier: 2, iconKey: 'letter', type: 'a4', title: '정화백: 전시 계약서', text: `독점 조항.` } },
        'rm_window': { clue: { ownerGroup: "정화백", tier: 2, iconKey: 'item', type: 'item', title: '정화백: 로비 목격 메모', text: `21:52 서지배 소매 착색 기록.` } },
        'rm_pillow': { clue: { ownerGroup: "정화백", tier: 1, iconKey: 'item', type: 'item', title: '정화백: 붓 통', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "정화백", tier: 1, iconKey: 'receipt', type: 'receipt', title: '정화백: 물감 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "정화백", tier: 1, iconKey: 'letter', type: 'a4', title: '정화백: 감정서', text: `사본.` } },
        'rm_d1': { clue: { ownerGroup: "정화백", tier: 1, iconKey: 'item', type: 'item', title: '정화백: 안경', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "정화백", tier: 1, iconKey: 'item', type: 'item', title: '정화백: 양복', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "정화백", tier: 1, iconKey: 'item', type: 'item', title: '정화백: 화구함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "정화백", tier: 1, iconKey: 'receipt', type: 'receipt', title: '정화백: 운송장', text: `경성.` } }
      }
    },

    "서지배": {
      age: 46, phonePin: "8819", phoneHint: "비자금 계좌 끝 4자리.",
      past: "그랜드호텔 총지배인. 이중장부와 송금 라인을 관리해 왔다.",
      motive: "내일 아침 장부가 감찰관에게 넘어가기 전 인멸하려 했다.",
      alibi: "• 21:00 ~ 21:18 : 지배인실\n• 21:19 ~ 21:42 : 보일러실 점검 주장\n• 21:43 ~ 21:50 : 304호 출입 기록\n• 21:52 : 로비 조우",
      weakness: "검게 착색된 소매, 마스터키 로그, 촛대 녹청 흔적.",
      phoneData: {
        calls: [
          { name: "조대표", type: "발신", time: "21:04:12", duration: "1분 30초" },
          { name: "송금책", type: "발신", time: "21:51:40", duration: "0분 22초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "서지배", time: "21:42", text: "마스터키 #01 사용. 장부 회수." },
            { sender: "서지배", time: "21:54", text: "소매 그을음 닦기. 촛대 은닉." }
          ]}
        ],
        sms: [{ from: "[호텔전보]", time: "21:43:12", text: "304호 마스터키 #01 해제" }],
        notes: [{ title: "기밀", body: "금고 1926." }],
        searches: [{ query: "청동 녹청 세척", time: "19:45" }, { query: "이중장부 소각", time: "20:30" }],
        gallery: [{ title: "KEY_01.jpg", desc: "마스터키 사진." }],
        bank: [{ date: "12.07 14:05", label: "상해 송금", amt: "+120,000,000원", type: "in" }],
        calendar: [{ date: "12.08 09:00", title: "장부 회수" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "서지배", tier: 2, iconKey: 'letter', type: 'a4', title: '서지배: 송금 원장', text: `1.2억 원.` } },
        'rm_window': { clue: { ownerGroup: "서지배", tier: 3, iconKey: 'item', type: 'item', title: '서지배: 그을음 묻은 소매', text: `21:52 로비 착색 흔적.` } },
        'rm_pillow': { clue: { ownerGroup: "서지배", tier: 2, iconKey: 'receipt', type: 'receipt', title: '서지배: 마스터키 수령증', text: `#01 서명.` } },
        'rm_underbed': { clue: { ownerGroup: "서지배", tier: 3, iconKey: 'letter', type: 'a4', title: '서지배: 이중장부 메모', text: `계좌 8819.` } },
        'rm_rug': { clue: { ownerGroup: "서지배", tier: 2, iconKey: 'item', type: 'item', title: '서지배: 재떨이', text: `탄 종이 조각.` } },
        'rm_d1': { clue: { ownerGroup: "서지배", tier: 2, iconKey: 'letter', type: 'a4', title: '서지배: 감찰 회피 계획서', text: `초안.` } },
        'rm_coat': { clue: { ownerGroup: "서지배", tier: 2, iconKey: 'item', type: 'item', title: '서지배: 연미복', text: `소매 오염.` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "지배인실 하단 목함 감식", actionDesc: "묵직한 금속 물체가 천에 싸여 있습니다.",
          choices: [
            { label: "천을 풀고 확인", clue: { ownerGroup: "서지배", tier: 3, iconKey: 'weapon', type: 'weapon', title: '서지배: 청동 촛대', photoUrl: './weapons/촛대.png', text: `받침 테두리에 미세 혈흔 및 두피 흔적.\n조대표 후두부 골절과 일치.` } },
            { label: "외부만 확인", emptyMsg: "천 뭉치만 보임." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "서지배", tier: 1, iconKey: 'receipt', type: 'receipt', title: '서지배: 보일러 점검표', text: `21:19 기록.` } }
      }
    },

    "최비서": {
      age: 31, phonePin: "3107", phoneHint: "나이·입사월.",
      past: "조대표의 전속 비서. 서류 전달과 일정 관리를 맡았다.",
      motive: "승진 누락 불만이 있었으나 살해 동기는 약하다.",
      alibi: "• 21:00 ~ 22:00 : 1층 대기실",
      weakness: "사본 1부 보관 사실.",
      phoneData: {
        calls: [{ name: "조대표", type: "수신", time: "21:01:00", duration: "0분 30초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "최비서", time: "21:10", text: "일정표 정리 완료." }] }],
        sms: [{ from: "[일정]", time: "12:00:00", text: "09:00 인계 예정." }],
        notes: [{ title: "메모", body: "개원 연도 1926." }],
        searches: [{ query: "경성 호텔 치안", time: "19:00" }],
        gallery: [{ title: "SCHED.jpg", desc: "일정표." }],
        bank: [{ date: "12.07 10:00", label: "급여", amt: "+2,200,000원", type: "in" }],
        calendar: [{ date: "12.08 09:00", title: "인계 입회" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'letter', type: 'a4', title: '최비서: 일정표', text: `12/08 기록.` } },
        'rm_window': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'item', type: 'item', title: '최비서: 서류철', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'item', type: 'item', title: '최비서: 노트', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'receipt', type: 'receipt', title: '최비서: 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'letter', type: 'a4', title: '최비서: 사본 메모', text: `보관 중.` } },
        'rm_d1': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'item', type: 'item', title: '최비서: 도장', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'item', type: 'item', title: '최비서: 외투', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'item', type: 'item', title: '최비서: 가방', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "최비서", tier: 1, iconKey: 'receipt', type: 'receipt', title: '최비서: 전보 영수증', text: `정상.` } }
      }
    }
  }
};