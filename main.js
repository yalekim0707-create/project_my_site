// 게임 데이터: 닌텐도 외 작품을 추가하고 설명 확장
const gameData = {
  mario: {
    title: "SUPER MARIO BROS.",
    year: "1985",
    dev: "Nintendo EAD",
    genre: "Platformer",
    desc: "슈퍼 마리오 브라더스는 단순히 '잘 만든 게임'이 아니라, 비디오 게임이라는 매체 자체를 재정의한 작품입니다. 1983년 아타리 쇼크로 무너진 북미 게임 시장을 되살린 NES의 런치 타이틀로서, 이 게임은 산업 전체의 부활을 상징합니다.\n\n미야모토 시게루와 테조카 타카시가 설계한 첫 번째 레벨 1-1은 게임 디자인 역사상 가장 정교하게 연구된 튜토리얼로 꼽힙니다. 첫 굼바가 등장하기 전, 플레이어는 자연스럽게 오른쪽으로 이동하고, 점프를 배우고, 코인 블록을 발견하게 됩니다. 단 한 줄의 텍스트 없이 모든 것이 공간 배치만으로 전달됩니다.\n\n관성 기반의 물리 엔진은 마리오의 움직임에 무게감과 리듬감을 부여하며, 달리기와 점프의 조합이 만들어내는 속도 변주는 단순 조작 이상의 감각적 쾌감을 제공합니다. 8개 월드, 32개 스테이지에 걸친 점진적 난이도 설계는 플레이어가 의식하지 못한 사이에 숙련자가 되도록 이끕니다.\n\n문화적 영향도 막대합니다. 마리오는 미키 마우스를 넘어 세계에서 가장 인지도 높은 가상 캐릭터가 되었고, 이 게임이 확립한 플랫폼 디자인의 문법은 지금도 수천 개의 게임에서 반복, 인용, 재해석되고 있습니다."
  },
  sonic: {
    title: "SONIC THE HEDGEHOG",
    year: "1991",
    dev: "Sega AM8 (Sonic Team)",
    genre: "Platformer",
    desc: "소닉 더 헤지호그는 세가가 닌텐도에 맞서기 위해 의도적으로 설계한 '문화적 대항마'입니다. 마리오의 절제되고 가족적인 이미지에 맞서, 소닉은 쿨하고 반항적이며 빠른 90년대의 아이콘으로 기획되었습니다. 'SEGA'를 외치는 광고 슬로건과 함께, 소닉은 세가 제네시스를 마리오의 NES와 구별짓는 핵심 무기가 되었습니다.\n\n게임플레이의 핵심은 '속도의 미학'입니다. 유즈나카 나카가 개발한 물리 엔진은 경사면에서의 가속, 루프에서의 원심력, 관성에 의한 미끄러짐을 실감나게 구현했습니다. 플레이어는 버튼을 누르는 것이 아니라 '흐름을 타는' 경험을 하게 됩니다. 레벨은 마치 롤러코스터처럼 설계되어, 올바른 경로를 찾은 플레이어에게는 끊김 없는 속도의 쾌감을 보상으로 줍니다.\n\n그린 힐 존의 상징적인 체커 패턴 지형, 마블 존의 대리석 미로, 스타 라이트 존의 황혼 도시까지, 각 스테이지는 뚜렷한 시각적 정체성을 갖습니다. 마사토 나카무라가 작곡한 사운드트랙은 16비트 시대 게임 음악의 정점으로 평가받으며, 소닉이라는 캐릭터의 에너지를 음악으로 완벽하게 번역해냈습니다.\n\n소닉은 이후 3D로의 전환 과정에서 많은 시행착오를 겪었지만, 1991년의 첫 작품이 확립한 스피드 플랫폼이라는 장르 정의는 여전히 유효합니다."
  },
  tetris: {
    title: "TETRIS",
    year: "1984",
    dev: "Alexey Pajitnov",
    genre: "Puzzle",
    desc: "테트리스는 소련의 컴퓨터 과학자 알렉세이 파지트노프가 모스크바의 소비에트 과학 아카데미 연구소에서 단순한 취미로 만든 게임입니다. 그러나 이 '취미'는 역사상 가장 많이 플레이된 게임 중 하나가 되었고, 냉전 시대 문화 교류의 상징이 되었습니다.\n\n테트리스의 천재성은 극도의 단순함 속에 있습니다. 7가지 형태의 테트로미노, 하나의 조작 목표, 끝없이 빨라지는 속도. 이 세 가지 요소만으로 테트리스는 인지 과학자들이 '플로우 상태'라 부르는 완전한 몰입의 경험을 만들어냅니다. 규칙을 이해하는 데는 30초, 완전히 숙달하는 데는 평생이 걸린다는 말이 이 게임에 가장 잘 어울립니다.\n\n게임의 배급권을 둘러싼 역사도 드라마틱합니다. 소련 정부, 닌텐도, 아타리, 맥스웰 커뮤니케이션이 뒤얽힌 법정 분쟁은 게임 산업 역사상 가장 복잡한 라이선스 전쟁으로 기록됩니다. 결국 닌텐도가 게임보이 번들 권리를 확보했고, 테트리스는 게임보이를 세계적 성공으로 이끈 결정적 킬러 앱이 되었습니다.\n\n뇌과학 연구에서는 '테트리스 효과'라는 용어를 만들었습니다. 테트리스를 장시간 플레이한 사람이 현실에서도 사물을 쌓고 맞추려는 충동을 느끼는 현상으로, 이 게임이 인간의 인지에 미치는 영향이 얼마나 깊은지를 보여줍니다."
  },
  pacman: {
    title: "PAC-MAN",
    year: "1980",
    dev: "Namco",
    genre: "Maze",
    desc: "팩맨은 1980년 일본의 이와타니 토루가 설계한 게임으로, '공격성 없는 게임'이라는 철학에서 출발했습니다. 당시 아케이드 시장은 스페이스 인베이더, 갤럭시안 등 슈팅 게임이 주도하고 있었습니다. 이와타니는 여성과 커플도 즐길 수 있는 게임을 만들기를 원했고, '먹는다'는 보편적 행위에서 아이디어를 얻었습니다.\n\n팩맨의 게임 디자인은 여러 층위에서 정교합니다. 네 유령—블링키, 핑키, 인키, 클라이드—은 각각 다른 AI 알고리즘으로 작동합니다. 블링키는 팩맨을 직접 추격하고, 핑키는 팩맨의 진행 방향 앞을 선점하며, 인키는 블링키의 위치를 참조한 복잡한 계산으로 움직이고, 클라이드는 가까워지면 오히려 도망갑니다. 이 네 가지 행동 패턴의 조합이 만들어내는 역동성은 단순해 보이는 미로에 놀라운 전략적 깊이를 부여합니다.\n\n파워 펠릿을 먹어 유령을 역습할 수 있는 순간은 공포와 쾌감의 극적인 역전으로, 게임 심리학에서 자주 인용되는 디자인 사례입니다.\n\n문화적 충격은 압도적이었습니다. 팩맨은 게임을 넘어 TV 애니메이션, 팝송, 의류, 음식 등 수백 개의 라이선스 상품으로 확장된 최초의 게임 캐릭터 브랜드가 되었습니다. 오늘날에도 팩맨의 실루엣은 전 세계 어디서나 즉각 인식되는 아이콘으로 남아 있습니다."
  },
  dk: {
    title: "DONKEY KONG",
    year: "1981",
    dev: "Nintendo",
    genre: "Platformer",
    desc: "동키콩은 미야모토 시게루의 첫 번째 게임 디자인 작품이며, 비디오 게임 역사상 최초로 서사 구조를 가진 아케이드 게임입니다. 오프닝에서 거대한 고릴라가 사다리를 타고 올라가 여성을 납치하는 장면은, 당시 게임에서는 상상하기 어려운 이야기의 시작이었습니다.\n\n미야모토는 이미 개발된 레이더스코프 아케이드 기판을 재활용해야 하는 하드웨어 제약 속에서 이 게임을 설계했습니다. 제한된 조건 속에서 그는 4개의 서로 다른 스테이지를 구성하고, 각 스테이지마다 다른 장애물 패턴과 타이밍 도전을 배치했습니다. 경사진 빔을 굴러 내려오는 배럴, 이동하는 파이어볼, 피트폴, 스프링 등은 모두 플레이어에게 다른 종류의 집중력을 요구합니다.\n\n이 게임에서 처음 등장한 '점프맨'은 훗날 마리오가 되었고, 동키콩이라는 악당 캐릭터도 수십 년에 걸쳐 자신만의 시리즈를 갖게 됩니다. 두 캐릭터 모두 닌텐도를 대표하는 거대 IP로 성장했다는 점에서, 동키콩은 닌텐도라는 회사의 창조적 DNA가 처음 발현된 작품이라 할 수 있습니다.\n\n북미에서 유니버설 스튜디오가 킹콩 저작권 침해를 주장하며 소송을 제기했지만, 닌텐도는 이를 완전히 승소로 이겨냈습니다. 이 법정 승리는 이후 닌텐도가 미국 시장에서 자신감 있게 사업을 확장하는 계기가 되었습니다."
  },
  spaceinvaders: {
    title: "SPACE INVADERS",
    year: "1978",
    dev: "Taito",
    genre: "Shooter",
    desc: "스페이스 인베이더는 현대 비디오 게임 산업의 탄생을 알린 작품입니다. 타이토의 니시카도 토모히로가 설계한 이 게임은, 출시 직후 일본 내 100엔 동전이 부족해질 정도의 사회적 현상을 일으켰습니다. 아타리가 게임을 가정용 콘솔로 이식하면서 아타리 2600의 판매량을 4배로 끌어올리는 킬러 앱이 되었고, 이것이 홈 비디오 게임 시장의 본격적인 시작을 의미했습니다.\n\n니시카도는 원래 적을 탱크나 인간으로 표현하려 했지만 그래픽 구현이 어려워 외계인으로 대체했습니다. 이 우연한 선택이 SF 슈팅이라는 장르를 만들어냈습니다. 55개의 외계인이 일렬로 전진하며 내려오는 구조는, 당시 하드웨어의 한계에서 비롯된 것이기도 합니다. 적이 줄어들수록 게임 속도가 빨라지는 것도 원래는 CPU 부하가 줄어들어 생긴 현상이었지만, 이것이 오히려 게임의 긴장감을 극적으로 고조시키는 완벽한 메커니즘이 되었습니다.\n\n방어막의 존재도 중요합니다. 플레이어의 레이저와 외계인의 폭탄 모두 방어막을 서서히 갉아먹으며, 게임이 진행될수록 안전지대가 사라져갑니다. 이 '소모 자원'의 개념은 이후 수많은 전략 게임에 영향을 주었습니다.\n\n스페이스 인베이더는 최초의 '하이 스코어' 시스템을 도입한 게임으로도 기록됩니다. 이전 게임들은 점수를 초기화했지만, 스페이스 인베이더는 최고 점수를 저장해 플레이어 간 경쟁을 유발했습니다. 이 단순한 기능이 게임의 리플레이 가치와 커뮤니티 문화를 근본적으로 바꾸었습니다."
  },
  streetfighter2: {
    title: "STREET FIGHTER II",
    year: "1991",
    dev: "Capcom",
    genre: "Fighting",
    desc: "스트리트 파이터 II는 대전격투 게임이라는 장르를 사실상 창조한 작품입니다. 1991년 아케이드 출시 이후 전 세계 오락실의 풍경을 바꿔놓았고, 대인 대전이라는 게임 형식의 사회적, 문화적 가능성을 처음으로 증명했습니다.\n\n8명의 플레이어블 캐릭터는 단순한 외형 차이가 아니라, 각자 완전히 다른 전투 철학을 갖고 있습니다. 류와 켄의 전통 격투기, 블랑카의 야성적 전기 공격, 달심의 탄력적 사지와 요가 불꽃, 춘리의 빠른 발차기—이 다양성이 게임에 무한한 상성 관계와 메타 전략을 만들어냈습니다.\n\n'콤보'의 발견은 대부분 플레이어들의 우연한 발견에서 비롯되었습니다. 개발팀은 원래 연속 공격 시스템을 의도하지 않았지만, 플레이어들이 타이밍을 맞춰 연속 히트를 발견하자 이를 다음 버전에서 정식 시스템으로 발전시켰습니다. 이 '플레이어가 먼저 발견한 메커니즘'의 역사는 격투 게임 장르 전체의 발전 방식을 상징합니다.\n\n아케이드에서 두 사람이 맞대결하는 문화는 스포츠에 가까운 진지한 경쟁의 공간을 만들었습니다. 이것이 오늘날 글로벌 이스포츠 문화의 직접적인 원형입니다. EVO(에볼루션 챔피언십 시리즈)를 비롯한 현대 격투 게임 대회의 문화적 뿌리는 모두 1991년 아케이드의 스트리트 파이터 II 앞에 줄 선 사람들에서 시작됩니다."
  },
  finalfantasy: {
    title: "FINAL FANTASY",
    year: "1987",
    dev: "Square",
    genre: "RPG",
    desc: "파이널 판타지는 이름 그대로 '마지막 판타지'가 될 뻔한 게임이었습니다. 1987년, 개발사 스퀘어는 심각한 재정난에 처해 있었고, 사카구치 히로노부는 회사의 마지막 도박으로 이 RPG를 기획했습니다. 게임이 성공하지 못하면 개발팀은 해산하고 회사는 문을 닫을 예정이었습니다. 그러나 게임은 대성공을 거두었고, '파이널'이라는 제목은 아이러니하게도 수십 편의 시리즈가 지속되는 브랜드 이름이 되었습니다.\n\n파이널 판타지는 당시 서양 RPG(특히 D&D에서 영향받은 위저드리, 울티마)의 복잡한 숫자 놀이와, 일본 만화적 서사 감각을 결합하는 새로운 방향을 제시했습니다. 파티의 네 '빛의 전사'가 세계를 구한다는 기본 서사는 단순하지만, 노부오 우에마츠의 음악과 요시타카 아마노의 아트워크가 결합해 강력한 서사적 분위기를 만들었습니다.\n\n잡 시스템, 턴제 전투, 마나 포인트 기반의 마법 자원 관리 등은 이후 JRPG 장르 전반의 표준이 된 시스템들입니다. 파이널 판타지가 없었다면 드래곤 퀘스트와 함께 형성된 JRPG 장르의 문법, 그리고 이후 그 장르에서 자란 수백만 명의 게이머 경험도 크게 달랐을 것입니다.\n\n시리즈는 이후 각 번호마다 시스템과 세계관을 완전히 새롭게 설계하는 전통을 가져가며, 매번 시대의 기술과 감성에 맞게 진화해 왔습니다."
  },
  doom: {
    title: "DOOM",
    year: "1993",
    dev: "id Software",
    genre: "FPS",
    desc: "둠은 1인칭 슈팅이라는 장르를 대중화했을 뿐 아니라, 게임 배급과 커뮤니티의 역사를 바꾼 작품입니다. id 소프트웨어의 존 카맥, 존 로메로, 아드리안 카맥, 샌디 피터슨이 만들어낸 이 게임은 1993년 12월 인터넷을 통한 셰어웨어 방식으로 배포되었고, 출시 후 2년 안에 당시 인터넷에 연결된 컴퓨터보다 더 많은 사람이 게임을 설치했다는 추정치가 나올 정도의 폭발적 확산을 보였습니다.\n\n기술적으로 둠은 진정한 3D가 아니었습니다. 존 카맥이 개발한 BSP 트리 렌더링 기반의 '2.5D' 엔진은 실제로는 평면적인 맵 위에 높낮이 착시를 만들어냈습니다. 그러나 이 엔진이 만들어낸 속도감과 공간감은 당시 플레이어들에게 완전히 새로운 경험이었습니다. 게임은 초당 35프레임으로 부드럽게 구동되었고, 이것은 당시 기준으로 경쟁 제품들과 비교할 수 없는 수준이었습니다.\n\n둠은 최초의 대규모 멀티플레이어 문화를 만들었습니다. 데스매치(Deathmatch)라는 단어를 게임 문화에 도입했고, 인터넷 초기 시대에 LAN을 통한 인원 대전 문화의 시초가 되었습니다. 또한 WAD 파일 포맷을 통해 사용자 제작 맵을 지원한 최초의 메이저 게임 중 하나로, 모드 커뮤니티와 커스텀 콘텐츠 문화의 선구자였습니다.\n\n지금도 운영 중인 둠 모딩 커뮤니티는 30년이 넘은 이 게임에 매년 수백 개의 새로운 맵과 모드를 추가하고 있습니다."
  },
  metroid: {
    title: "METROID",
    year: "1986",
    dev: "Nintendo R&D1",
    genre: "Action-Adventure",
    desc: "메트로이드는 1986년 패미컴 디스크 시스템으로 출시된 작품으로, 오늘날 '메트로베니아'라 불리는 장르의 절반을 정의한 게임입니다. 사카모토 요시오와 요코이 군페이가 함께 개발한 이 게임은, 같은 해 출시된 젤다의 전설과 함께 비선형 탐험 구조의 가능성을 열었습니다.\n\n메트로이드의 핵심 메커니즘은 '능력에 의한 공간의 재정의'입니다. 처음에는 지나갈 수 없던 길이, 새로운 능력—모프 볼, 하이 점프 부츠, 아이스 빔—을 획득하면 열립니다. 플레이어는 맵을 탐험하면서 동시에 자신의 능력치를 성장시키고, 그 성장이 다시 맵의 접근 가능한 영역을 확장시킵니다. 이 '능력과 공간의 순환 확장' 구조는 탐험에 목적과 보상을 동시에 부여하는 매우 정교한 설계입니다.\n\n제브 행성이라는 무대는 당시 닌텐도 게임에서는 드문 어둡고 고립된 분위기를 연출합니다. 배경음악 없이 진행되는 일부 구간, 스페이스 파이렛의 위협, 그리고 보스 '마더 브레인'에 이르는 여정은 공포와 모험을 결합한 독특한 감성적 톤을 만들어냅니다.\n\n가장 유명한 반전은 게임의 엔딩입니다. 빠른 시간 내 클리어 시 사무스 아란이 헬멧을 벗는 장면이 공개되는데, 플레이어들은 그가 여성임을 처음으로 알게 됩니다. 이는 게임 역사상 가장 강력한 서사적 반전 중 하나이며, 사무스는 이후 여성 주인공 캐릭터의 상징으로 자리잡았습니다."
  }
};

let swiper = null;

document.addEventListener('DOMContentLoaded', function () {
  // Swiper 초기화 (loop: true -> 연속 회전)
  swiper = new Swiper('.mySwiper', {
    effect: 'coverflow',
    loop: true,
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    slideToClickedSlide: true,
    preventClicks: false,
    preventClicksPropagation: false,
    coverflowEffect: {
      rotate: 35,
      stretch: 0,
      depth: 200,
      modifier: 1,
      slideShadows: true
    },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
  });

  const searchToggle = document.getElementById('search-toggle');
  const searchInline = document.getElementById('search-inline');
  const searchInput = document.getElementById('game-search');

  searchToggle.addEventListener('click', function () {
    const isActive = searchInline.classList.toggle('active');
    searchToggle.setAttribute('aria-expanded', String(isActive));
    searchInline.setAttribute('aria-hidden', String(!isActive));
    if (isActive) setTimeout(() => searchInput.focus(), 0);
    else searchInput.value = '';
  });

  // 검색: 루프 모드에서 정확히 원본 슬라이드 인덱스를 찾아 slideToLoop 사용
  searchInput.addEventListener('input', function (e) {
    const q = e.target.value.trim().toLowerCase();
    if (q.length < 2) return; // 최소 반응 길이 (원하면 1로 변경)
    // 원본 슬라이드 목록(duplicated 슬라이드는 제외)
    const originalSlides = Array.from(document.querySelectorAll('.mySwiper .swiper-wrapper .swiper-slide')).filter(s => !s.classList.contains('swiper-slide-duplicate'));
    let foundIndex = -1;
    for (let i = 0; i < originalSlides.length; i++) {
      const s = originalSlides[i];
      const key = (s.dataset.game || '').toLowerCase();
      const alt = (s.querySelector('img')?.alt || '').toLowerCase();
      const meta = (gameData[key]?.title || '').toLowerCase() + ' ' + (gameData[key]?.dev || '').toLowerCase();
      if (key.includes(q) || alt.includes(q) || meta.includes(q)) {
        foundIndex = i;
        break;
      }
    }
    if (foundIndex >= 0) {
      swiper.slideToLoop(foundIndex, 600);
    }
  });

  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') e.preventDefault();
  });

  // 슬라이드 클릭 -> 팝업 (loop 모드에서도 this.clickedSlide 사용)
  swiper.on('click', function () {
    const clicked = this.clickedSlide;
    if (!clicked) return;
    const key = clicked.dataset.game;
    openPopupByKey(key, clicked);
  });

  // 안전망: 직접 DOM 위임 처리
  document.querySelector('.mySwiper').addEventListener('click', function (e) {
    const slide = e.target.closest('.swiper-slide');
    if (!slide) return;
    const key = slide.dataset.game;
    openPopupByKey(key, slide);
  });

  // 팝업 닫기
  document.getElementById('popup-close').addEventListener('click', closePopup);
  document.getElementById('game-popup').addEventListener('click', function (e) {
    if (e.target === this) closePopup();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closePopup();
  });
});

function openPopupByKey(key, slideElement) {
  if (!key || !gameData[key]) return;
  const data = gameData[key];
  document.getElementById('popup-title').innerText = data.title;
  document.getElementById('popup-year').innerText = data.year;
  document.getElementById('popup-dev').innerText = data.dev;
  document.getElementById('popup-genre').innerText = data.genre;
  document.getElementById('popup-desc').innerText = data.desc;
  const imgSrc = slideElement.querySelector('img')?.src || '';
  document.getElementById('popup-img').src = imgSrc;

  const overlay = document.getElementById('game-popup');
  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePopup() {
  const overlay = document.getElementById('game-popup');
  overlay.classList.remove('show');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = 'auto';
}