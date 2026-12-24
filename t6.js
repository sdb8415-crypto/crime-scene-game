// =========================================================================
// 테마 06: 재벌가 한옥 별장 종갓집 제사 살인사건 (t6.js)
// - 무힌트 -> 1회 오답 시 간접 힌트
// =========================================================================
window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t6"] = {
  id: 6,
  code: "t6",
  culpritAlias: "오관리",
  trueWeapon: "황금 트로피",
  causeDesc: "측두부 함몰 골절 및 급성 뇌출혈",
  culpritMotive: "종갓집 별장 매각 대금 횡령과 문화재 반출 장부가 발각되기 직전이었다.",
  safeCode: "0714",
  safeHint: "선대 종손 기일.",
  guardLog: `[한옥 별장 야간 순찰 일지]
작성일: 2026.12.07 / 당직: 최경비

21:00  대문 잠금 및 안채 대청마루 조명 점검.
21:08  대청마루 상차림 확인 (박종손 서류 열람 중).
21:19  별채 후면 쪽문 센서 감지 (3분 후 복귀).
21:25  이종부, 대청마루에 제사주·다과 전달 후 퇴실.
21:33  대청마루 앞마당에서 박종손과 박차남 언쟁 청취.
21:41  사랑채 복도 발소리 감지 (배지관 주장: 향로 점검).
21:43  대청마루 후면 미닫이문 잠금 해제 (마스터 열쇠 #03).
21:50  대청마루 후면 미닫이문 잠금 확인.
21:52  정친척, 마당에서 오관리와 조우 (오관리 소매 젖음).
22:10  김며느, 대청마루 문이 열린 것을 보고 호출 -> 신고.`,

  sceneObjects: {
    'sc_b1': {
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '야간 순찰 일지', photoUrl: './clues/펼쳐진노트.png', text: `[한옥 별장 야간 순찰 일지]
작성일: 2026.12.07 / 당직: 최경비

21:00  대문 잠금 및 안채 대청마루 조명 점검.
21:08  대청마루 상차림 확인 (박종손 서류 열람 중).
21:19  별채 후면 쪽문 센서 감지 (3분 후 복귀).
21:25  이종부, 대청마루에 제사주·다과 전달 후 퇴실.
21:33  대청마루 앞마당에서 박종손과 박차남 언쟁 청취.
21:41  사랑채 복도 발소리 감지 (배지관 주장: 향로 점검).
21:43  대청마루 후면 미닫이문 잠금 해제 (마스터 열쇠 #03).
21:50  대청마루 후면 미닫이문 잠금 확인.
21:52  정친척, 마당에서 오관리와 조우 (오관리 소매 젖음).
22:10  김며느, 대청마루 문이 열린 것을 보고 호출 -> 신고.` }
    },
    'sc_ink': {
      clue: {
        ownerGroup: "현장", tier: 3, iconKey: 'phone', type: 'phone', title: '박종손의 폰',
        owner: '박종손', pinCode: "2145", pinHint: "대청마루 괘종시계가 멈춘 시각.",
        phoneData: {
          calls: [
            { name: "오관리", type: "수신", time: "21:05:10", duration: "1분 33초" },
            { name: "박차남", type: "발신", time: "21:28:40", duration: "0분 52초" },
            { name: "문화재청 감사관", type: "발신", time: "20:14:00", duration: "4분 18초" }
          ],
          kakao: [
            { room: "오관리", msgs: [{ sender: "박종손", time: "20:36", text: "내일 오전 별장 매각 횡령 장부와 반출 목록 넘긴다." }] },
            { room: "김며느", msgs: [{ sender: "박종손", time: "21:01", text: "기일 금고에 종중 위임장 넣어뒀어." }] }
          ],
          sms: [
            { from: "[별장보안]", time: "21:43:12", text: "대청마루 열쇠 #03 해제" },
            { from: "[별장보안]", time: "21:50:04", text: "대청마루 열쇠 #03 잠금" }
          ],
          notes: [{ title: "금고", body: "선대 기일 4자리.\n장부 사본은 내 방에도 있음." }],
          searches: [{ query: "종중 재산 횡령 고발", time: "19:25" }],
          gallery: [{ title: "ART_LOG.jpg", desc: "반출 목록 촬영본." }],
          bank: [{ date: "12.07 13:40", label: "별장 계약금", amt: "-350,000,000원", type: "out" }],
          calendar: [{ date: "12.08 09:00", title: "감사관 자료 제출" }, { date: "12.08 14:00", title: "종중 회의" }]
        }
      }
    },
    'sc_blood': {
      isActionSpot: true, actionTitle: "시신 및 대청마루 정밀 감식", actionDesc: "어느 부위를 확인하시겠습니까?",
      choices: [
        { label: "측두부 함몰 형태 확인", clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '현장 검시 메모', text: `우측 측두부에 직각 모서리 함몰 골절.\n금속 도금 미세 잔여물 검출.\n제사주 잔은 엎어져 있고 바닥에 물기 자국.` } },
        { label: "도포 주머니 확인", emptyMsg: "제사 축문과 열쇠 1개." },
        { label: "손톱 밑 확인", emptyMsg: "특이 흔적 없음." }
      ]
    },
    'sc_b4': {
      isLocked: true, unlockCode: "0714", lockHint: "선대 종손 기일.",
      clue: { ownerGroup: "현장", tier: 3, iconKey: 'letter', type: 'a4', title: '금고 속 기밀 서류 (횡령 장부/위임장)', photoUrl: './clues/보석함 속 종이.png', text: `[별장 매각 자금 장부]\n누락 금액: 3.5억 원 (오관리 계좌)\n제출 예정: 2026.12.08 09:00\n\n[별첨: 종중 대표권 회수 공문]` }
    },
    'sc_fireplace': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'audio', type: 'item', title: '마루 녹음기', photoUrl: './clues/녹음기.png', text: `[21:43:20] 문고리 해제.\n[21:45:05] 둔탁한 금속 타격음.\n[21:49:42] 우물가 두레박 소리.` } },
    'sc_rug': { clue: { ownerGroup: "현장", tier: 3, iconKey: 'item', type: 'item', title: '우물가 젖은 걸레', photoUrl: './clues/금간 시계.png', text: `희석된 혈흔 및 도금 입자 검출.` } },
    'sc_chair': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'item', type: 'item', title: '찢어진 매각 가계약서', photoUrl: './clues/검은 단추.png', text: `21:33 언쟁 중 구겨진 서류.` } },
    'sc_curtain_l': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'letter', type: 'a4', title: '제사주 잔 메모', photoUrl: './clues/접힌 흔적이 있는 종이.png', text: `21:25 이종부 전달 기록과 일치.` } },
    'sc_clock': { clue: { ownerGroup: "현장", tier: 2, iconKey: 'receipt', type: 'receipt', title: '마스터 열쇠 대장', photoUrl: './clues/알약 봉투.png', text: `21:11 #03 반출 서명란 번짐.` } }
  },

  roles: {
    "김며느": {
      age: 38, phonePin: "3807", phoneHint: "나이·기일월.",
      past: "종손의 며느리. 제사 준비와 가계부를 맡았다.",
      motive: "상속 분쟁이 있었으나 22:10 최초 호출자다.",
      alibi: "• 21:00 ~ 22:08 : 안채 부엌 정리\n• 22:10 : 대청마루 확인 후 신고",
      weakness: "별도 비자금 장부 사본 보관.",
      phoneData: {
        calls: [{ name: "박종손", type: "수신", time: "21:01:00", duration: "0분 42초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "김며느", time: "21:26", text: "제사주 전달 완료." }] }],
        sms: [{ from: "[종중]", time: "15:00:00", text: "제사 상차림 점검." }],
        notes: [{ title: "메모", body: "기일 금고 0714." }],
        searches: [{ query: "종중 재산 분할 판례", time: "19:40" }],
        gallery: [{ title: "ALTAR.jpg", desc: "상차림 사진." }],
        bank: [{ date: "12.07 11:00", label: "생활비", amt: "+5,000,000원", type: "in" }],
        calendar: [{ date: "12.08 09:00", title: "자료 제출" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "김며느", tier: 2, iconKey: 'letter', type: 'a4', title: '김며느: 가계부 사본', text: `별장 유지비 기록.` } },
        'rm_window': { clue: { ownerGroup: "김며느", tier: 1, iconKey: 'item', type: 'item', title: '김며느: 주전자', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "김며느", tier: 1, iconKey: 'item', type: 'item', title: '김며느: 베개', text: `특이 흔적 없음.` } },
        'rm_underbed': { clue: { ownerGroup: "김며느", tier: 1, iconKey: 'receipt', type: 'receipt', title: '김며느: 장보기 영수증', text: `제물.` } },
        'rm_rug': { clue: { ownerGroup: "김며느", tier: 1, iconKey: 'letter', type: 'a4', title: '김며느: 축문 초안', text: `미사용.` } },
        'rm_d1': { clue: { ownerGroup: "김며느", tier: 1, iconKey: 'item', type: 'item', title: '김며느: 비녀', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "김며느", tier: 1, iconKey: 'item', type: 'item', title: '김며느: 저고리', text: `혈흔 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "김며느", tier: 1, iconKey: 'item', type: 'item', title: '김며느: 반상기 함', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "김며느", tier: 1, iconKey: 'receipt', type: 'receipt', title: '김며느: 택배 영수증', text: `정상.` } }
      }
    },

    "박차남": {
      age: 42, phonePin: "4208", phoneHint: "나이·사업월.",
      past: "종손의 동생. 별장 매각 대금 배분을 요구해 왔다.",
      motive: "언쟁은 있었으나 직접 살해하지 않았다.",
      alibi: "• 21:00 ~ 21:31 : 사랑채\n• 21:33 ~ 21:38 : 앞마당 언쟁\n• 21:40 ~ 22:05 : 사랑채 복귀",
      weakness: "채무 독촉 문자 기록.",
      phoneData: {
        calls: [{ name: "박종손", type: "발신", time: "21:28:40", duration: "0분 52초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "박차남", time: "21:39", text: "언쟁 후 복귀." }] }],
        sms: [{ from: "[은행]", time: "14:00:00", text: "대출 상환 안내." }],
        notes: [{ title: "메모", body: "21:38 퇴장." }],
        searches: [{ query: "부동산 매각 지분 청구", time: "19:20" }],
        gallery: [{ title: "LAND.jpg", desc: "별장 등기 사본." }],
        bank: [{ date: "12.07 10:00", label: "출금", amt: "-20,000,000원", type: "out" }],
        calendar: [{ date: "12.08 14:00", title: "종중 회의" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "박차남", tier: 2, iconKey: 'letter', type: 'a4', title: '박차남: 지분 요구서', text: `매각 대금 20% 요구.` } },
        'rm_window': { clue: { ownerGroup: "박차남", tier: 1, iconKey: 'item', type: 'item', title: '박차남: 찻잔', text: `정상.` } },
        'rm_pillow': { clue: { ownerGroup: "박차남", tier: 1, iconKey: 'item', type: 'item', title: '박차남: 이불', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "박차남", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박차남: 주유 영수증', text: `서울 출발.` } },
        'rm_rug': { clue: { ownerGroup: "박차남", tier: 1, iconKey: 'letter', type: 'a4', title: '박차남: 채무 메모', text: `상환 압박.` } },
        'rm_d1': { clue: { ownerGroup: "박차남", tier: 1, iconKey: 'item', type: 'item', title: '박차남: 만년필', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "박차남", tier: 1, iconKey: 'item', type: 'item', title: '박차남: 두루마기', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "박차남", tier: 1, iconKey: 'item', type: 'item', title: '박차남: 서류가방', text: `등기부.` } },
        'rm_c_top': { clue: { ownerGroup: "박차남", tier: 1, iconKey: 'receipt', type: 'receipt', title: '박차남: 통행료 영수증', text: `정상.` } }
      }
    },

    "배지관": {
      age: 59, phonePin: "5904", phoneHint: "나이·입관월.",
      past: "가문 전속 지관. 21:41 사랑채 복도에서 향로를 점검했다.",
      motive: "풍수 자문료 분쟁이 있었으나 살해 의도는 없음.",
      alibi: "• 21:00 ~ 21:39 : 별채\n• 21:40 ~ 21:46 : 사랑채 복도\n• 21:48 ~ 22:05 : 별채",
      weakness: "고서 반출 기록 누락.",
      phoneData: {
        calls: [{ name: "고미술상", type: "발신", time: "21:15:00", duration: "1분 18초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "배지관", time: "21:47", text: "복도에서 그림자 목격." }] }],
        sms: [{ from: "[종중]", time: "16:00:00", text: "제사 축문 확인." }],
        notes: [{ title: "메모", body: "열쇠 #03 관리 주의." }],
        searches: [{ query: "고서 감정가", time: "20:00" }],
        gallery: [{ title: "MAP_FENG.jpg", desc: "명당 도면." }],
        bank: [{ date: "12.07 12:00", label: "자문료", amt: "+6,000,000원", type: "in" }],
        calendar: [{ date: "12.08 10:00", title: "산소 점검" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "배지관", tier: 1, iconKey: 'letter', type: 'a4', title: '배지관: 명당 도면', text: `별장 터.` } },
        'rm_window': { clue: { ownerGroup: "배지관", tier: 2, iconKey: 'item', type: 'item', title: '배지관: 복도 메모', text: `21:43 마루 방향 이동 기록.` } },
        'rm_pillow': { clue: { ownerGroup: "배지관", tier: 1, iconKey: 'item', type: 'item', title: '배지관: 나침반', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "배지관", tier: 1, iconKey: 'receipt', type: 'receipt', title: '배지관: 향료 영수증', text: `침향.` } },
        'rm_rug': { clue: { ownerGroup: "배지관", tier: 1, iconKey: 'letter', type: 'a4', title: '배지관: 자문 계약서', text: `미지급분.` } },
        'rm_d1': { clue: { ownerGroup: "배지관", tier: 1, iconKey: 'item', type: 'item', title: '배지관: 붓', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "배지관", tier: 1, iconKey: 'item', type: 'item', title: '배지관: 도포', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "배지관", tier: 1, iconKey: 'item', type: 'item', title: '배지관: 목함', text: `고서.` } },
        'rm_c_top': { clue: { ownerGroup: "배지관", tier: 1, iconKey: 'receipt', type: 'receipt', title: '배지관: 숙박표', text: `별채.` } }
      }
    },

    "오관리": {
      age: 47, phonePin: "3514", phoneHint: "횡령 금액 앞자리와 기일.",
      past: "별장 및 종중 재산 관리인. 매각 자금 일부를 빼돌렸다.",
      motive: "내일 오전 감사관에게 장부가 넘어가기 전 인멸하려 했다.",
      alibi: "• 21:00 ~ 21:18 : 관리동\n• 21:19 ~ 21:42 : 쪽문 점검 주장\n• 21:43 ~ 21:50 : 대청마루 출입 기록\n• 21:52 : 마당 조우",
      weakness: "젖은 소매, 열쇠 #03 로그, 트로피 도금 흔적.",
      phoneData: {
        calls: [
          { name: "박종손", type: "발신", time: "21:05:10", duration: "1분 33초" },
          { name: "차명계좌책", type: "발신", time: "21:51:45", duration: "0분 24초" }
        ],
        kakao: [
          { room: "나와의 채팅", msgs: [
            { sender: "오관리", time: "21:42", text: "열쇠 #03 사용. 장부 회수." },
            { sender: "오관리", time: "21:54", text: "소매 젖음. 트로피 닦아 숨김." }
          ]}
        ],
        sms: [{ from: "[별장보안]", time: "21:43:12", text: "대청마루 열쇠 #03 해제" }],
        notes: [{ title: "기밀", body: "금고 0714." }],
        searches: [{ query: "금속 도금 혈흔 제거", time: "19:50" }, { query: "횡령 증거 은닉", time: "20:30" }],
        gallery: [{ title: "KEY_03.jpg", desc: "마스터 열쇠 사진." }],
        bank: [{ date: "12.07 13:50", label: "차명 입금", amt: "+350,000,000원", type: "in" }],
        calendar: [{ date: "12.08 09:00", title: "장부 회수" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "오관리", tier: 2, iconKey: 'letter', type: 'a4', title: '오관리: 매각 장부 사본', text: `3.5억 원 누락.` } },
        'rm_window': { clue: { ownerGroup: "오관리", tier: 3, iconKey: 'item', type: 'item', title: '오관리: 젖은 소매', text: `21:52 마당 조우 시 목격.` } },
        'rm_pillow': { clue: { ownerGroup: "오관리", tier: 2, iconKey: 'receipt', type: 'receipt', title: '오관리: 열쇠 수령증', text: `#03 서명.` } },
        'rm_underbed': { clue: { ownerGroup: "오관리", tier: 3, iconKey: 'letter', type: 'a4', title: '오관리: 반출 목록', text: `문화재 목록.` } },
        'rm_rug': { clue: { ownerGroup: "오관리", tier: 2, iconKey: 'item', type: 'item', title: '오관리: 물기 남은 수건', text: `현장 걸레와 유사.` } },
        'rm_d1': { clue: { ownerGroup: "오관리", tier: 2, iconKey: 'letter', type: 'a4', title: '오관리: 계좌 메모', text: `차명 번호.` } },
        'rm_coat': { clue: { ownerGroup: "오관리", tier: 2, iconKey: 'item', type: 'item', title: '오관리: 점퍼', text: `소매 습기.` } },
        'rm_c_btm': {
          isActionSpot: true, actionTitle: "관리동 하단 목함 감식", actionDesc: "묵직한 금속 물체가 천에 싸여 있습니다.",
          choices: [
            { label: "천을 풀고 확인", clue: { ownerGroup: "오관리", tier: 3, iconKey: 'weapon', type: 'weapon', title: '오관리: 황금 트로피', photoUrl: './weapons/트로피.png', text: `모서리에 미세 혈흔 및 도금 손상.\n박종손 측두부 골절과 일치.` } },
            { label: "외부만 확인", emptyMsg: "천 뭉치만 보임." }
          ]
        },
        'rm_c_top': { clue: { ownerGroup: "오관리", tier: 1, iconKey: 'receipt', type: 'receipt', title: '오관리: 쪽문 점검표', text: `21:19 기록.` } }
      }
    },

    "이종부": {
      age: 55, phonePin: "5507", phoneHint: "나이·제사월.",
      past: "종손의 숙모. 21:25 제사주를 전달했다.",
      motive: "제례 순서 갈등이 있었으나 살해 동기는 약하다.",
      alibi: "• 21:00 ~ 21:24 : 부엌\n• 21:25 : 전달 후 퇴실\n• 21:28 ~ 22:05 : 안채",
      weakness: "제물 예산 일부 누락.",
      phoneData: {
        calls: [{ name: "김며느", type: "수신", time: "21:20:00", duration: "0분 25초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "이종부", time: "21:27", text: "전달 완료." }] }],
        sms: [{ from: "[종중]", time: "14:00:00", text: "제사주 준비." }],
        notes: [{ title: "메모", body: "21:25 시점 생존." }],
        searches: [{ query: "제사주 보관법", time: "19:30" }],
        gallery: [{ title: "SOJU.jpg", desc: "제사주 사진." }],
        bank: [{ date: "12.07 10:00", label: "예산", amt: "+2,000,000원", type: "in" }],
        calendar: [{ date: "12.08 08:00", title: "뒷정리" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'letter', type: 'a4', title: '이종부: 제례 순서표', text: `정상.` } },
        'rm_window': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'item', type: 'item', title: '이종부: 주전자', text: `세척 완료.` } },
        'rm_pillow': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'item', type: 'item', title: '이종부: 방석', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'receipt', type: 'receipt', title: '이종부: 주류 영수증', text: `정상.` } },
        'rm_rug': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'letter', type: 'a4', title: '이종부: 예산 메모', text: `차액.` } },
        'rm_d1': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'item', type: 'item', title: '이종부: 숟가락', text: `정상.` } },
        'rm_coat': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'item', type: 'item', title: '이종부: 한복', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'item', type: 'item', title: '이종부: 함', text: `비어 있음.` } },
        'rm_c_top': { clue: { ownerGroup: "이종부", tier: 1, iconKey: 'receipt', type: 'receipt', title: '이종부: 장부', text: `정상.` } }
      }
    },

    "정친척": {
      age: 49, phonePin: "4912", phoneHint: "나이·방문월.",
      past: "원거리 친척. 21:52 마당에서 오관리와 마주쳤다.",
      motive: "상속 지분 문의차 방문했으나 살해 동기는 없다.",
      alibi: "• 21:00 ~ 21:50 : 사랑채 대기\n• 21:52 : 마당에서 오관리 목격",
      weakness: "숙박비 미정산.",
      phoneData: {
        calls: [{ name: "박차남", type: "수신", time: "21:10:00", duration: "0분 30초" }],
        kakao: [{ room: "나와의 채팅", msgs: [{ sender: "정친척", time: "21:55", text: "오관리 소매 젖음." }] }],
        sms: [{ from: "[철도]", time: "15:00:00", text: "귀가 열차 예매." }],
        notes: [{ title: "메모", body: "기일 0714." }],
        searches: [{ query: "종중 유류분", time: "20:00" }],
        gallery: [{ title: "YARD.jpg", desc: "마당 사진." }],
        bank: [{ date: "12.07 09:00", label: "출금", amt: "-500,000원", type: "out" }],
        calendar: [{ date: "12.08 11:00", title: "귀가" }]
      },
      roomObjects: {
        'rm_frame': { clue: { ownerGroup: "정친척", tier: 1, iconKey: 'letter', type: 'a4', title: '정친척: 족보 사본', text: `방계 기록.` } },
        'rm_window': { clue: { ownerGroup: "정친척", tier: 2, iconKey: 'item', type: 'item', title: '정친척: 마당 목격 메모', text: `21:52 오관리 소매 젖음.` } },
        'rm_pillow': { clue: { ownerGroup: "정친척", tier: 1, iconKey: 'item', type: 'item', title: '정친척: 여행 가방', text: `정상.` } },
        'rm_underbed': { clue: { ownerGroup: "정친척", tier: 1, iconKey: 'receipt', type: 'receipt', title: '정친척: 열차표', text: `예매 내역.` } },
        'rm_rug': { clue: { ownerGroup: "정친척", tier: 1, iconKey: 'letter', type: 'a4', title: '정친척: 메모', text: `지분 문의.` } },
        'rm_d1': { clue: { ownerGroup: "정친척", tier: 1, iconKey: 'item', type: 'item', title: '정친척: 우산', text: `건조.` } },
        'rm_coat': { clue: { ownerGroup: "정친척", tier: 1, iconKey: 'item', type: 'item', title: '정친척: 코트', text: `특이 흔적 없음.` } },
        'rm_c_btm': { clue: { ownerGroup: "정친척", tier: 1, iconKey: 'item', type: 'item', title: '정친척: 파우치', text: `정상.` } },
        'rm_c_top': { clue: { ownerGroup: "정친척", tier: 1, iconKey: 'receipt', type: 'receipt', title: '정친척: 편의점 영수증', text: `음료.` } }
      }
    }
  }
};