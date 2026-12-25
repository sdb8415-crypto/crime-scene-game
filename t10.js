window.CASE_DATA = window.CASE_DATA || {};

window.CASE_DATA["t10"] = {
  id: 10,
  code: "t10",
  title: "폐쇄된 정신병원 404호 원장 살인",
  victim: "원장 (조태식, 58세)",
  culpritAlias: "안약사",
  trueWeapon: "삼베 밧줄",
  causeDesc: "경부 압박에 의한 기계적 질식사 (404호 환기구 근처에서 삼베 밧줄 압흔 및 수면제 성분 검출)",
  culpritMotive: "조원장이 불법 임상 약물 폐기 및 사망 환자 차트 조작 책임을 안약사에게 전부 뒤집어씌워 내일 오전 보건복지부 감사팀에 고발하려 하자, 약물 창고 마스터키와 밧줄을 이용해 범행.",
  safeCode: "0404",
  safeHint: "원장이 마지막으로 집착했던 병실 번호 4자리.",

  sceneObjects: {
    "sc_b1": {
      clue: {
        ownerGroup: "현장",
        tier: 3,
        iconKey: "letter",
        type: "a4",
        title: "4층 간호 스테이션 야간 일지",
        photoUrl: "./clues/펼쳐진노트.png",
        text: "[세인트힐 정신병원 4층 야간 일지 - 12월 7일]\n\n• 21:00 : 전 병동 소등 및 보안 셔터 폐쇄.\n• 21:20 : 박과장, 404호 원장 진료실 방문 후 21:30 퇴실 (고성 들림).\n• 21:35 : 서환자, 복도 정수기 앞 배회 확인 후 병실 복귀 조치.\n• 21:40 : 404호 인터폰 먹통. 21:42 약물실 쪽에서 404호 방향 비상문 개폐 기록(마스터키 #04).\n• 21:48 : 이보호, 야간 순찰 중 404호 앞 정전 확인.\n• 21:55 : 김수간, 404호 문 개방 후 원장 시신 최초 발견."
      }
    },
    "sc_chair": {
      clue: {
        ownerGroup: "현장",
        tier: 2,
        iconKey: "item",
        type: "item",
        title: "부러진 안경 조각과 가운 실밥",
        text: "진료실 좌측 의자 밑에서 원장의 부러진 안경테와 흰색 약제 가운에서 뜯겨 나온 것으로 보이는 올이 풀린 실밥이 발견되었다."
      }
    },
    "sc_curtain_l": {
      clue: {
        ownerGroup: "현장",
        tier: 2,
        iconKey: "receipt",
        type: "receipt",
        title: "약물 반출 전표 사본",
        text: "=== [마약류/향정신성 약품 반출증] ===\n일시: 12월 7일 20:45\n품목: 졸피뎀 고용량 앰플 2개\n반출자: 마스터키 #04 (약제실)\n비고: 원장 지시 누락 / 서명 없음"
      }
    },
    "sc_fireplace": {
      clue: {
        ownerGroup: "현장",
        tier: 3,
        iconKey: "weapon",
        type: "weapon",
        title: "삼베 밧줄 (환기구 은닉)",
        photoUrl: "./weapons/밧줄.png",
        text: "404호 환기구 그릴 안쪽에 말려 있던 거친 삼베 밧줄. 미세한 피부 각질과 함께 약제실 특유의 소독약(알코올·페놀) 냄새가 강하게 배어 있다."
      }
    },
    "sc_shelf": {
      clue: {
        ownerGroup: "현장",
        tier: 2,
        iconKey: "letter",
        type: "a4",
        title: "임상시험 사망자 은폐 초안",
        text: "[극비 보고서 초안 - 조태식 원장 작성]\n\n'지난 9월 발생한 302호 환자 쇼크사는 원장의 지시가 아닌, 안약사의 독단적인 약물 오투여로 결론짓는다. 내일 10:00 최감사 및 보건복지부 조사관에게 해당 원본 차트를 제출한다.'"
      }
    },
    "sc_clock": {
      clue: {
        ownerGroup: "현장",
        tier: 1,
        iconKey: "item",
        type: "item",
        title: "멈춰 있는 벽시계",
        text: "진료실 벽시계가 21:44에 멈춰 있다. 배터리 접촉부가 충격으로 이탈한 흔적이 있다."
      }
    },
    "sc_rug": {
      clue: {
        ownerGroup: "현장",
        tier: 2,
        iconKey: "item",
        type: "item",
        title: "바닥에 떨어진 앰플 파편",
        text: "카펫 가장자리에 투명한 유리 앰플 조각이 흩어져 있다. 무색무취의 강력 수면 진정제 잔여물이 확인된다."
      }
    },
    "sc_blood": {
      isActionSpot: true,
      actionTitle: "원장 시신 정밀 감식",
      actionDesc: "어느 부위를 우선 감식하시겠습니까?",
      choices: [
        {
          label: "목 부위 압흔 확인",
          clue: {
            ownerGroup: "현장",
            tier: 3,
            iconKey: "letter",
            type: "a4",
            title: "법의학 경부 감식 소견",
            text: "피해자의 목에 폭 1.5cm가량의 거친 직물(삼베 밧줄)에 의한 수평 삭흔이 선명하다. 저항흔이 거의 없는 것으로 보아 수면제 등으로 의식을 잃은 상태에서 뒤에서 결박·교살된 것으로 추정된다."
          }
        },
        {
          label: "오른손 주먹 내부 확인",
          clue: {
            ownerGroup: "현장",
            tier: 2,
            iconKey: "item",
            type: "item",
            title: "손톱 밑 미세 잔여물",
            text: "피해자 오른손 손톱 사이에서 미세한 삼베 섬유와 소독약 성분이 검출되었다."
          }
        }
      ]
    },
    "sc_ink": {
      clue: {
        ownerGroup: "현장",
        tier: 2,
        iconKey: "item",
        type: "item",
        title: "피해자 찻잔",
        text: "책상 위 반쯤 남은 둥굴레차 잔. 바닥에서 쓰디쓴 약물 침전물이 확인되었다."
      }
    },
    "sc_b4": {
      isLocked: true,
      unlockCode: "0404",
      lockHint: "사건이 벌어진 원장 진료실 병실 번호 4자리.",
      clue: {
        ownerGroup: "현장",
        tier: 3,
        iconKey: "letter",
        type: "a4",
        title: "금고 내부 마스터키 배분표",
        text: "[세인트힐 정신병원 마스터키 관리 대장]\n• #01 : 원장 (조태식)\n• #02 : 김수간 (간호 총괄)\n• #03 : 박과장 (진료과장)\n• #04 : 안약사 (약제실장)\n• #05 : 이보호 (보안팀장)\n• #06 : 최감사 (외부 감사관 임시 지급)"
      }
    }
  },

  roles: {
    "김수간": {
      age: 46,
      isCulprit: false,
      phonePin: "1207",
      phoneHint: "사건 당일 날짜(월일 4자리).",
      past: "12년간 세인트힐 정신병원 수간호사로 근무하며 병원 내부의 모든 인력을 관리해 왔다.",
      motive: "원장이 병원 폐쇄를 빌미로 간호사들의 밀린 급여를 떼먹으려 해 극심한 갈등을 빚었다.",
      alibi: "• 21:00 ~ 21:35 : 4층 간호 스테이션 일지 정리\n• 21:36 ~ 21:50 : 3층 병동 회진 및 투약 점검\n• 21:55 : 404호 문 개방 후 원장 시신 최초 발견",
      weakness: "병원 불법 운영 사실을 알면서도 생계 때문에 묵인해 왔다.",
      phoneData: {
        calls: [
          { name: "박과장", type: "수신", duration: "01:42", time: "21:31" },
          { name: "이보호", type: "발신", duration: "00:25", time: "21:56" }
        ],
        kakao: [
          {
            room: "4층 간호팀 단톡",
            roomType: "group",
            msgs: [
              { sender: "김수간", time: "20:50", text: "오늘 야간 앰플 재고 다시 맞춰두세요." },
              { sender: "김수간", time: "21:56", text: "다들 움직이지 말고 대기하세요. 원장님 큰일 났습니다." }
            ]
          }
        ],
        sms: [
          { from: "병원장", time: "18:10", text: "내일 감사 끝나고 급여 문제 다시 얘기합시다." }
        ],
        notes: [
          { title: "재고 메모", body: "졸피뎀 고용량 1병 부족. 안약사에게 물어봤는데 폐기했다고 함." }
        ],
        searches: [
          { query: "임금체불 노동청 신고", time: "15:20" }
        ],
        gallery: [
          { title: "4층 복도 사진", desc: "21:30경 박과장이 404호에서 화난 표정으로 나오는 뒷모습." }
        ],
        bank: [
          { label: "세인트힐 급여", date: "11/25", type: "in", amt: "+1,200,000원" }
        ],
        calendar: [
          { date: "12/08", title: "보건복지부 감사팀 방문" }
        ]
      },
      roomObjects: {
        "rm_d1": {
          clue: {
            ownerGroup: "김수간",
            tier: 2,
            iconKey: "letter",
            type: "item",
            title: "급여 체불 탄원서",
            text: "간호사 8명의 서명이 담긴 급여 체불 진정서 초안."
          }
        }
      }
    },

    "박과장": {
      age: 44,
      isCulprit: false,
      phonePin: "0915",
      phoneHint: "임상 사망 사건이 벌어진 월/일.",
      past: "신경정신과 과장. 원장의 불법 임상시험을 실무에서 도왔던 인물.",
      motive: "원장이 자신에게도 해고 통보를 내리려 하자 21:20에 진료실에서 크게 다퉜다.",
      alibi: "• 21:20 ~ 21:30 : 404호 원장 진료실 언쟁\n• 21:31 ~ 21:55 : 본인 진료실(좌측 2번 방)에서 차트 파기 준비",
      weakness: "21:20 언쟁 중 원장 책상 위 유서를 몰래 찍어갔다.",
      phoneData: {
        calls: [
          { name: "김수간", type: "발신", duration: "01:42", time: "21:31" }
        ],
        kakao: [
          {
            room: "안약사",
            roomType: "dm",
            msgs: [
              { sender: "박과장", time: "20:15", text: "안 실장, 원장이 우리 둘 다 넘기려 해." },
              { sender: "안약사", time: "20:18", text: "알고 있습니다. 제가 알아서 정리할게요." }
            ]
          }
        ],
        sms: [
          { from: "안약사", time: "21:41", text: "과장님은 방에서 나오지 마세요." }
        ],
        notes: [
          { title: "9월 사건", body: "302호 환자 투약 지시는 원장 구두 명령이었음." }
        ],
        searches: [
          { query: "의료법 위반 형량", time: "19:40" }
        ],
        gallery: [
          { title: "원장 책상 서류", desc: "21:28 촬영. 안약사 고발장 초안이 찍혀 있다." }
        ],
        bank: [
          { label: "변호사 상담료", date: "12/06", type: "out", amt: "-550,000원" }
        ],
        calendar: [
          { date: "12/08", title: "감사 대응 변호사 미팅" }
        ]
      },
      roomObjects: {
        "rm_trash": {
          clue: {
            ownerGroup: "박과장",
            tier: 2,
            iconKey: "item",
            type: "item",
            title: "찢어진 사직서",
            text: "박과장이 홧김에 찢어 버린 사직서 조각."
          }
        }
      }
    },

    "서환자": {
      age: 29,
      isCulprit: false,
      phonePin: "0302",
      phoneHint: "사망한 친구가 있던 병실 번호.",
      past: "과거 302호에서 사망한 환자의 지인으로, 진실을 밝히기 위해 위장 입원한 환자.",
      motive: "원장이 친구의 죽음을 은폐하고 자신을 강제 격리시키려 했다.",
      alibi: "• 21:35 : 4층 복도 정수기 앞 배회\n• 21:38 ~ 21:55 : 본인 병실(우측 1번 방)에서 몰래 녹음기 청취",
      weakness: "병원 내부에서 불법으로 몰래카메라를 설치하려 했다.",
      phoneData: {
        calls: [
          { name: "익명 제보자", type: "발신", duration: "03:10", time: "19:00" }
        ],
        kakao: [
          {
            room: "나와의 채팅",
            roomType: "scrap",
            msgs: [
              { sender: "서환자", time: "21:43", linkTitle: "4층 복도 목격 메모", text: "21:42쯤 흰 가운 입은 사람이 약제실에서 404호로 들어갔다." }
            ]
          }
        ],
        sms: [],
        notes: [
          { title: "목격 기록", body: "약제실 소독약 냄새가 복도까지 진동했음." }
        ],
        searches: [
          { query: "정신병원 강제입원 탈출", time: "14:00" }
        ],
        gallery: [],
        bank: [],
        calendar: []
      },
      roomObjects: {
        "rm_pillow": {
          clue: {
            ownerGroup: "서환자",
            tier: 2,
            iconKey: "audio",
            type: "item",
            title: "소형 녹음기",
            text: "21:40경 404호 방향에서 들린 '둔탁하게 무언가 쓰러지는 소리'와 비상문 닫히는 소리가 녹음되어 있다."
          }
        }
      }
    },

    "안약사": {
      age: 35,
      isCulprit: true,
      phonePin: "0404",
      phoneHint: "사건 현장 병실 번호이자 본인의 마스터키 번호.",
      past: "세인트힐 정신병원 약제실장. 향정신성 약품과 마스터키 #04를 관리한다.",
      motive: "원장이 불법 임상 약물 투여 및 사망 사고 책임을 자신에게 전부 떠넘기고 내일 오전 보건복지부에 고발하려 하자, 이를 막기 위해 수면제와 삼베 밧줄로 살해.",
      alibi: "• 21:00 ~ 21:35 : 약제실 정리 (주장)\n• 21:42 : 마스터키 #04로 404호 진입 (일지 기록에 발각)\n• 21:44 : 찻잔에 수면제를 탄 뒤 의식을 잃은 원장을 삼베 밧줄로 교살",
      weakness: "진범. 마스터키 #04 개폐 기록과 환기구에 숨긴 밧줄의 소독약 냄새를 숨기지 못했다.",
      phoneData: {
        calls: [
          { name: "박과장", type: "수신", duration: "00:30", time: "20:16" }
        ],
        kakao: [
          {
            room: "박과장",
            roomType: "dm",
            msgs: [
              { sender: "박과장", time: "20:15", text: "안 실장, 원장이 우리 둘 다 넘기려 해." },
              { sender: "안약사", time: "20:18", text: "알고 있습니다. 제가 알아서 정리할게요." }
            ]
          }
        ],
        sms: [
          { from: "해외송금알림", time: "17:30", text: "출국용 편도 항공권 결제 완료." }
        ],
        notes: [
          { title: "처리 순서", body: "1. 20:45 앰플 반출\n2. 찻잔에 투여\n3. 환기구에 밧줄 은닉" }
        ],
        searches: [
          { query: "졸피뎀 치사량 수면시간", time: "18:55" },
          { query: "삼베 밧줄 매듭법", time: "19:12" }
        ],
        gallery: [
          { title: "약제실 창고 사진", desc: "삼베 밧줄 묶음이 찍힌 사진. 한 가닥이 잘려 있다." }
        ],
        bank: [
          { label: "편도 항공권", date: "12/07", type: "out", amt: "-1,450,000원" }
        ],
        calendar: [
          { date: "12/08", title: "06:00 인천공항 출국" }
        ]
      },
      roomObjects: {
        "rm_coat": {
          clue: {
            ownerGroup: "안약사",
            tier: 3,
            iconKey: "item",
            type: "item",
            title: "올이 풀린 흰 가운",
            text: "안약사의 약제 가운 소매 끝이 뜯겨 있으며, 404호 의자 밑에서 발견된 실밥과 정확히 일치한다."
          }
        },
        "rm_d2": {
          clue: {
            ownerGroup: "안약사",
            tier: 3,
            iconKey: "item",
            type: "item",
            title: "마스터키 #04",
            text: "야간 일지에 21:42 404호 개폐 기록이 남은 바로 그 마스터키."
          }
        }
      }
    },

    "이보호": {
      age: 39,
      isCulprit: false,
      phonePin: "2148",
      phoneHint: "404호 앞 정전을 확인한 시각.",
      past: "병원 야간 보안팀장. 정전 시 복도와 병실 문을 순찰한다.",
      motive: "불법 감금 사건과 관련해 원장에게 협박을 받아왔다.",
      alibi: "• 21:00 ~ 21:45 : 1~3층 야간 순찰\n• 21:48 : 4층 404호 앞 정전 확인",
      weakness: "사건 직전 4층 CCTV를 잠시 꺼두었다.",
      phoneData: {
        calls: [
          { name: "김수간", type: "수신", duration: "00:25", time: "21:56" }
        ],
        kakao: [],
        sms: [],
        notes: [
          { title: "순찰 메모", body: "21:42쯤 4층 약제실 문 열림 알림 떴음." }
        ],
        searches: [],
        gallery: [],
        bank: [],
        calendar: []
      },
      roomObjects: {
        "rm_c_btm": {
          clue: {
            ownerGroup: "이보호",
            tier: 1,
            iconKey: "item",
            type: "item",
            title: "손전등과 마스터키 #05",
            text: "보안팀장용 마스터키 #05. 21:42에는 사용 기록이 없다."
          }
        }
      }
    },

    "최감사": {
      age: 51,
      isCulprit: false,
      phonePin: "1000",
      phoneHint: "내일 오전 감사 시작 시각.",
      past: "보건복지부 파견 외부 감사관. 오늘 저녁 사전 점검을 위해 병원에 머물고 있다.",
      motive: "원장이 감사 무마를 위해 뇌물을 건네려 하자 거절하며 언쟁했다.",
      alibi: "• 21:00 ~ 21:55 : 게스트룸(우측 3번 방)에서 감사 보고서 작성",
      weakness: "원장이 준 뇌물 봉투를 잠시 책상에 올려두었다.",
      phoneData: {
        calls: [],
        kakao: [],
        sms: [
          { from: "보건복지부 감사팀", time: "20:00", text: "내일 오전 10시 정각 현장 진입합니다." }
        ],
        notes: [
          { title: "감사 핵심", body: "302호 사망 차트 및 마약류 반출 대장 대조 필수." }
        ],
        searches: [],
        gallery: [],
        bank: [],
        calendar: [
          { date: "12/08", title: "10:00 세인트힐 정밀 감사" }
        ]
      },
      roomObjects: {
        "rm_frame": {
          clue: {
            ownerGroup: "최감사",
            tier: 2,
            iconKey: "letter",
            type: "a4",
            title: "감사 사전 통보서",
            text: "세인트힐 정신병원 404호 및 약제실의 마약류 관리 실태를 내일 오전 10:00에 전수 조사한다는 공식 통보서."
          }
        }
      }
    }
  }
};