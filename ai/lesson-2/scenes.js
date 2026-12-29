const scenes = [
  {
    "title": "비슷한 답에서 시작하기",
    "audio": "yul-1-pause.mp3",
    "cues": [
      {
        "text": "저녁 메뉴를 물었더니 차돌된장찌개와 계란말이를 추천했지요.",
        "at": 0,
        "image": "first"
      },
      {
        "text": "그런데 오늘은 찌개보다 두부 반찬이 먹고 싶다고 해볼게요.",
        "at": 5.87,
        "image": "first"
      }
    ]
  },
  {
    "title": "같은 대화에서 한 번 더 묻기",
    "audio": "yul-2-pause.mp3",
    "cues": [
      {
        "text": "답변 아래에 있는 글 쓰는 칸을 눌러요.",
        "at": 0,
        "image": "input"
      },
      {
        "text": "‘찌개 말고, 두부로 만들 수 있는 반찬 하나만 알려 줘’라고 적어요.",
        "at": 3.34,
        "image": "question",
        "focus": "question-focus"
      },
      {
        "text": "다 적었으면 오른쪽 아래 파란 화살표를 눌러요.",
        "at": 8.51,
        "image": "question",
        "focus": "send-focus"
      }
    ]
  },
  {
    "title": "달라진 답 보기",
    "audio": "yul-3-pause.mp3",
    "cues": [
      {
        "text": "한 번 더 물었더니, 이번에는 두부부침을 추천했네요.",
        "at": 0,
        "image": "answer",
        "focus": "final-focus"
      },
      {
        "text": "집에 있는 재료가 떠오르면, 같은 대화에서 그 재료로 만들 수 있는지 물어보세요.",
        "at": 5.18,
        "image": "answer",
        "focus": "final-focus"
      }
    ]
  }
];
