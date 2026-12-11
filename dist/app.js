const rosterSource = {
  '삼성': {
    '투수': ['원태인|18','최원태|20','김태훈|27','이승민|28','임기영|38','양창섭|42','배찬승|55','이승현|57','페덱|59','장찬희|60','김재윤|62','김백산|63','사토시|74','후라도|75'],
    '포수': ['김재성|2','강민호|47','박세혁|52'],
    '내야수': ['디아즈|0','류지혁|16','김영웅|30','이창용|50','양우현|53','김상준|56','전병우|61','이재현|7','박계범|9'],
    '외야수': ['김태훈|25','김헌곤|32','최형우|34','김성윤|39','김현준|44','구자욱|5','김지찬|58','박승규|66']
  },
  'KT': {
    '투수': ['고영표|1','스기모토|11','우규민|12','문용익|18','배제성|19','이정현|21','전용주|29','소형준|30','대니엘|36','주권|38','손동현|41','로건|43','오원석|47','박영현|60','김정운|61'],
    '포수': ['조대현|42','한승택|45','강현우|55'],
    '내야수': ['허경민|13','힐리어드|34','오윤석|4','권동진|52','장준원|56','손민석|57','김상수|7','류현인|9'],
    '외야수': ['김현수|10','안현민|23','배정대|27','최원준|3','이정훈|33','장진혁|51','김민혁|53','유준규|67']
  },
  'LG': {
    '투수': ['임찬규|1','고우석|19','우강훈|20','이우찬|21','배재준|25','손주영|29','톨허스트|30','이정용|31','조원태|38','이상영|39','김진수|45','김윤식|47','박시원|58','카라스코|59','김영우|67','케네디|68'],
    '포수': ['박동원|27','김민수|62','이주헌|63'],
    '내야수': ['강민균|00','오지환|10','손용준|15','문보경|2','오스틴|23','신민재|4','천성호|53','문정빈|56','구본혁|6','이영빈|7'],
    '외야수': ['박해민|17','최원영|3','홍창기|51','송찬의|55','김현종|66']
  },
  'KIA': {
    '투수': ['곽도규|0','김태형|10','조상우|11','올러|33','네일|40','황동하|41','이태양|44','이의리|48','김범수|49','전상현|51','홍건희|52','양현종|54','한재승|55','정해영|62','시라카와|63','성영탁|65'],
    '포수': ['주효상|22','한준수|25','김태군|42'],
    '내야수': ['정현창|12','박민|2','변우혁|29','김선빈|3','하주석|30','이호연|36','김도영|5','박상준|50'],
    '외야수': ['박정우|1','박재현|15','카스트로|26','김호령|27','김민규|37','나성범|47','고종욱|57']
  },
  '두산': {
    '투수': ['박치국|1','타카다|12','김정우|16','김영현|20','최승용|28','잭로그|39','서준오|41','이용찬|45','곽빈|47','박신지|49','이영하|50','김택연|63','윤태호|65','최민석|68','김한중|95'],
    '포수': ['김기연|22','양의지|25','윤준호|27'],
    '내야수': ['이유찬|13','강승호|23','임종성|3','세베리노|36','박지훈|37','박준순|52','양석환|53','오명진|6','안재석|62','박찬호|7'],
    '외야수': ['류승민|14','김민석|2','손아섭|24','정수빈|31','김대한|32','조수행|51']
  },
  'NC': {
    '투수': ['토다|11','김준원|15','라일리|3','이준혁|40','류진욱|41','신영우|43','송명기|45','손주환|46','이용준|48','이재학|51','김진호|54','전사민|57','구창모|59','김태경|60','배재환|61','김태훈|69'],
    '포수': ['안중열|22','김형준|25','이희성|32'],
    '내야수': ['홍종표|10','김한별|13','최정원|14','박민우|2','김휘집|44','서호철|5','블레인|50','김건|52','오태양|6','김주원|7'],
    '외야수': ['천재환|23','권희동|36','박건우|37','박시원|53','이우성|55']
  },
  '한화': {
    '투수': ['짐머맨|12','왕옌청|19','화이트|24','이민우|27','장유호|28','황준서|29','박재규|39','김서현|44','강재민|55','조동욱|57','박상원|58','권민규|64','주현상|66','강건우|69','박준영|96','류현진|99'],
    '포수': ['최재훈|13','장규현|32','허인서|59'],
    '내야수': ['이도윤|5','강백호|50','박정현|63','심우준|7','노시환|8','최유빈|93','황영묵|95','배승수|98'],
    '외야수': ['김태연|25','페라자|30','한지윤|36','최인호|41','문현빈|51','이도훈|60','유민|65']
  },
  '롯데': {
    '투수': ['김태균|14','김진욱|15','현도훈|17','박세웅|21','구승민|22','비슬리|23','로드리게스|31','김원중|34','박정민|36','이이무라|39','이영재|40','나균안|43','이진하|45','이준서|54','최준용|56'],
    '포수': ['박재엽|26','유강남|27','박건우|69'],
    '내야수': ['전민재|13','김민성|16','고승민|2','한동희|25','이호준|30','정대선|4','김세민|5','나승엽|51','노진혁|52','박승욱|53'],
    '외야수': ['황성빈|0','조세진|12','레이예스|29','김동혁|50','장두성|7','전준우|8']
  },
  'SSG': {
    '투수': ['김민|1','윤태현|12','이건욱|16','조병현|19','타케다|23','전영준|28','최민준|30','아빌라|33','한두솔|34','김민준|40','문승원|42','박시후|57','김도현|61','변건우|68','이로운|92'],
    '포수': ['조형우|20','신범수|25','이지영|56'],
    '내야수': ['안상현|10','박성한|2','정준재|3','김요셉|46','전의산|47','안재연|62','홍대인|97'],
    '외야수': ['채현우|15','에레디아|27','김재환|32','한유섬|35','김정민|48','최지훈|54','임근우|63','오시후|66']
  },
  '키움': {
    '투수': ['이강준|11','박준현|18','조영건|20','박지성|37','박진형|40','정다훈|45','원종현|46','유토|48','김선기|49','알칸타라|54','전준표|62','김연주|68','임진묵|69','윤석원|95'],
    '포수': ['김건희|12','김재현|32','김동헌|44'],
    '내야수': ['권혁빈|00','김웅빈|10','서건창|14','히우라|22','데이비슨|34','최재영|38','염승원|39','안치홍|9','여동욱|93','전태현|97'],
    '외야수': ['추재현|27','이형종|36','박찬혁|43','박주홍|57','박채울|72']
  }
};

const teamOrder = ['KT','LG','한화','삼성','SSG','NC','롯데','KIA','두산','키움'];
const positionOrder = ['투수','포수','내야수','외야수'];
const demoMode = new URLSearchParams(window.location.search).get('demo') === '1';
const demoRoster = teamOrder.flatMap(team => positionOrder.flatMap(position =>
  rosterSource[team][position].map(value => {
    const [name, number] = value.split('|');
    return { team, name, number, position };
  })
));
const seasonRoster = [...new Map(seasonPlayers2026.map(player => [player.id, player])).values()]
  .sort((left, right) => left.name.localeCompare(right.name, 'ko-KR'));
const roster = demoMode ? demoRoster : seasonRoster;

const verifiedGame = {
  date: '2026-09-09', away: 'KT', home: '삼성', awayScore: 2, homeScore: 0,
  stadium: '대구', statusLabel: '경기 종료',
  innings: { away: [0,0,0,0,0,2,0,0,0], home: [0,0,0,0,0,0,0,0,0] },
  leaders: sampleRecords,
  quality: {events:478, batting_rows:sampleBatters.length, pitching_rows:samplePitchers.length, identified_players:sampleRecords.length}
};

let displayGame = {...verifiedGame};
const seasonFinal = {
  ...season2026.final,
  statusLabel: '한국시리즈 5차전 · 경기 종료',
  title: '2026 한국시리즈 최종전',
  scoreMessage: '<span>✓</span> 삼성 우승 · 시리즈 4승 1패',
  leaders: [
    ...season2026.final.batting.map(([name,team,atBats,hits,homeRuns,rbi]) => ({
      name,team,kind:'타자',atBats,hits,homeRuns,rbi,
      line:`${atBats}타수 ${hits}안타`, result:`${homeRuns}홈런 · ${rbi}타점`
    })),
    ...season2026.final.pitching.map(([name,team,innings,pitches,strikeouts,runs,decision]) => ({
      name,team,kind:'투수',innings,pitches,strikeouts,
      line:`${innings}이닝 · ${pitches}구`, result:`${strikeouts}K · ${runs}실점${decision ? ` · ${decision}` : ''}`
    }))
  ]
};

const sql = {
  pitching: `SELECT game_date, innings_outs, strikeouts, earned_runs, pitches\nFROM kbo.v_player_game_pitching\nWHERE game_date = DATE '2026-09-09' AND player_name = $1 AND team_name = $2\nLIMIT 100`,
  batting: `SELECT game_date, at_bats, hits, home_runs, rbi\nFROM kbo.v_player_game_batting\nWHERE game_date = DATE '2026-09-09' AND player_name = $1 AND team_name = $2\nLIMIT 100`
};
const officialSearch = 'https://www.koreabaseball.com/Player/Search.aspx';
const limOfficial = 'https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61101';
const seasonBatting = 'https://eng.koreabaseball.com/stats/BattingLeaders.aspx';
const seasonPitching = 'https://eng.koreabaseball.com/stats/PitchingLeaders.aspx';
const finalSource = `https://m.sports.naver.com/game/${season2026.final.id}/record`;

const answer = document.querySelector('#answer');
const questionInput = document.querySelector('#question');
const rosterGrid = document.querySelector('#roster-grid');
const rosterSearch = document.querySelector('#roster-search');
let activeTeam = 'KT';
let activePosition = '전체';
let selectedRosterKey = '';
let rosterPage = 0;
const pageNav = document.querySelector('.page-nav');
const pageLinks = [...pageNav.querySelectorAll('a')];
const pageSections = document.querySelectorAll('[data-page]');

function renderPage() {
  const activeLink = pageLinks.find(link => link.hash === window.location.hash) || pageLinks[0];
  pageSections.forEach(section => { section.hidden = `#${section.dataset.page}` !== activeLink.hash; });
  pageLinks.forEach(link => {
    if (link === activeLink) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function openPage(page) {
  if (demoMode) {
    if (page === 'ask') document.querySelector('.ask-card').scrollIntoView({behavior:'smooth', block:'start'});
    return;
  }
  window.location.hash = page;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));
}

function metric(value, label) {
  return `<div><strong>${escapeHTML(value)}</strong><span>${escapeHTML(label)}</span></div>`;
}

function renderAnswer(title, description, metrics, query, badge='검증 데이터', link, sourceLabel='KBO 공식 기록 확인') {
  answer.hidden = false;
  answer.className = 'answer';
  const details = query ? `<details><summary>생성 SQL 보기</summary><pre>${escapeHTML(query)}</pre></details>` : '';
  const source = link ? `<a class="answer-source-button" href="${escapeHTML(link)}" target="_blank" rel="noopener">${escapeHTML(sourceLabel)}</a>` : '';
  answer.innerHTML = `<div class="answer-top"><div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(description)}</p></div><span class="answer-badge">${escapeHTML(badge)}</span></div><div class="answer-metrics">${metrics.join('')}</div>${source}${details}`;
}

function refuse(message = '선수 이름을 입력하거나 예시 질문을 선택해 보세요.') {
  answer.hidden = false;
  answer.className = 'answer refused';
  answer.innerHTML = `<div class="answer-top"><div><h3>조회할 기록을 찾지 못했습니다</h3><p>${escapeHTML(message)}</p></div></div>`;
  return { accepted:false, type:'refusal' };
}

function playersMentioned(question) {
  const normalized = question.toLocaleLowerCase('ko-KR');
  const candidates = [...roster, ...[...seasonPlayers2026, ...seasonFinal.leaders].filter(record =>
    !roster.some(player => player.name === record.name && player.team === record.team)).map(record => ({
      ...record, position:record.kind
    }))].filter(player => normalized.includes(player.name.toLocaleLowerCase('ko-KR')));
  return candidates.filter(player => !candidates.some(other => other.name !== player.name && other.name.includes(player.name)));
}

function findMentionedPlayer(question, candidates) {
  const scoped = candidates.filter(player => question.toUpperCase().includes(player.team.toUpperCase()));
  const inTeam = scoped.length ? scoped : candidates;
  if (question.includes('투구')) return inTeam.find(player => player.position === '투수') || inTeam[0];
  if (question.includes('타격')) return inTeam.find(player => player.position !== '투수') || inTeam[0];
  return inTeam.find(player => player.team === activeTeam) || inTeam[0];
}

function sampleRecord(player) {
  return sampleRecords.find(record => record.name === player?.name && record.team === player.team &&
    (player.position === '투수' ? record.kind === '투수' : record.kind === '타자'));
}

function seasonAnswer(q, players, names) {
  const knownPlayer = name => {
    const selected = findMentionedPlayer(q, players.filter(player => player.name === name));
    if (!selected) return null;
    const kind = /타격|타율|안타|홈런|OPS/i.test(q) ? '타자' : /투구|평균자책|탈삼진|ERA/i.test(q) ? '투수' : selected.kind;
    return seasonPlayers2026.find(record => record.kind === kind &&
      (selected.id ? record.id === selected.id : record.name === name && record.team === selected.team));
  };
  const seasonLabel = '2026 정규시즌';
  if (/팀\s*순위|구단\s*순위/.test(q)) {
    const cards = season2026.standings.slice(0,4).map(([rank, team, , wins, losses, draws]) =>
      metric(team,`${rank}위 · ${wins}승 ${losses}패 ${draws}무`));
    renderAnswer('2026 정규시즌 최종 순위','팀 순위 메뉴에서 10개 구단의 성적을 볼 수 있습니다.',cards,null,seasonLabel,
      'https://www.koreabaseball.com/Record/TeamRank/TeamRank.aspx');
    return {accepted:true,type:'ranking'};
  }
  if (/순위|랭킹|1위/.test(q)) {
    const label = Object.keys(season2026.leaders).find(label => q.includes(label)) || (/평균자책|ERA/i.test(q) ? '평균자책점' : '');
    if (!label) return refuse('지원하는 정규시즌 순위는 타율, 안타, 홈런, 타점, 평균자책점, 탈삼진, 승리입니다.');
    const source = ['평균자책점','탈삼진','승리'].includes(label) ? seasonPitching : seasonBatting;
    const cards = season2026.leaders[label].map(([rank,name,team,value]) => metric(name,`${rank}위 · ${team} · ${value}`));
    renderAnswer(`2026 정규시즌 ${label} 순위`,'KBO 공식 기록실의 해당 지표 순위입니다.',cards,null,seasonLabel,source);
    return {accepted:true,type:'ranking'};
  }
  if (/경기별|추이|변화/.test(q)) return refuse('경기별 선수 추이는 KBO 공식 선수 페이지에서 확인할 수 있습니다. 경기 결과 메뉴에서 정규시즌과 포스트시즌 점수를 조회할 수 있습니다.');
  if (/비교|대결/.test(q)) {
    const records = names.map(knownPlayer);
    if (records.length !== 2 || records.some(record => !record) || records[0].kind !== records[1].kind) {
      return refuse('시즌 자료에 포함된 같은 유형의 선수 두 명을 입력해 주세요. 예: 김현수와 안현민 비교.');
    }
    const batting = records[0].kind === '타자';
    const cards = records.flatMap(record => batting
      ? [metric(record.average,`${record.name} 타율`),metric(record.homeRuns,`${record.name} 홈런`)]
      : [metric(record.era,`${record.name} 평균자책점`),metric(record.wins,`${record.name} 승리`)]);
    renderAnswer(`${names.join(' · ')} 시즌 비교`,'2026 정규시즌 누계입니다.',cards,null,seasonLabel,batting ? seasonBatting : seasonPitching);
    return {accepted:true,type:'comparison'};
  }
  if (/한국시리즈|5차전|최종전|최근\s*경기/.test(q)) {
    if (!names.length) {
      renderAnswer('한국시리즈 5차전', '11월 8일 대구에서 삼성이 우승을 확정했습니다.',
        [metric('1 : 12','KT : 삼성'),metric('4승 1패','삼성 시리즈 전적')], null,'포스트시즌',finalSource,'네이버 스포츠 경기 기록');
      return {accepted:true,type:'performance'};
    }
    const name = names[0];
    return finalPlayerAnswer(name, findMentionedPlayer(q, players)?.team, q.includes('타격') ? '타자' : q.includes('투구') ? '투수' : null);
  }
  const player = knownPlayer(names[0]);
  if (!player) return null;
  return seasonPlayerAnswer(player);
}

function seasonPlayerAnswer(player) {
  const batting = player.kind === '타자';
  const cards = batting ? [metric(player.average,'타율'),metric(player.hits,'안타'),metric(player.homeRuns,'홈런'),metric(player.rbi,'타점')]
    : [metric(player.era,'평균자책점'),metric(player.games,'경기'),metric(player.innings,'이닝'),
      player.strikeouts === undefined ? metric(player.wins,'승리') : metric(player.strikeouts,'탈삼진')];
  const source = player.id ? `https://www.koreabaseball.com/Record/Player/${batting ? 'Hitter' : 'Pitcher'}Detail/Basic.aspx?playerId=${player.id}` : batting ? seasonBatting : seasonPitching;
  renderAnswer(`${player.team} · ${player.name}`, '네이버 스포츠의 2026 정규시즌 누계입니다.',cards,null,'2026 정규시즌',source);
  return {accepted:true,type:'performance'};
}

function finalPlayerAnswer(name, team, kind) {
  const matches = seasonFinal.leaders.filter(player => player.name === name && (!kind || player.kind === kind));
  const record = matches.find(player => player.team === team) || matches[0];
  if (!record) return refuse('한국시리즈 5차전 박스스코어에서 이 선수의 기록을 찾지 못했습니다.');
  renderAnswer(`${record.name} · 한국시리즈 5차전`,`${record.team} ${record.kind} 기록입니다.`,
    [metric(record.line,'경기 기록'),metric(record.result,'주요 결과'),metric(seasonFinal.date,'경기일')],null,'포스트시즌',finalSource,'네이버 스포츠 경기 기록');
  return {accepted:true,type:'performance'};
}

const gameRounds = ['정규시즌', '와일드카드', '준플레이오프', '플레이오프', '한국시리즈'];
const postseasonRoundNames = [/와일드\s*카드/, /준\s*플레이\s*오프/, /플레이\s*오프/, /한국\s*시리즈/];
const teamGameIntent = /경기\s*(?:결과|스코어|점수)|(?:와일드\s*카드|(?:준\s*)?플레이\s*오프|한국\s*시리즈)(?:\s*\d+\s*차전)?\s*(?:결과|스코어|점수)/;
const teamNames = {
  KT: /\bKT\b|케이티/i,
  LG: /\bLG\b|엘지|트윈스/i,
  한화: /한화|이글스/,
  삼성: /삼성|라이온즈/,
  SSG: /\bSSG\b|에스에스지|랜더스/i,
  NC: /\bNC\b|엔씨|다이노스/i,
  롯데: /롯데|자이언츠/,
  KIA: /\bKIA\b|기아|타이거즈/i,
  두산: /두산|베어스/,
  키움: /키움|히어로즈/
};

function seoulDate(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Seoul'}).format(now);
}

function matchingGames({team, phase, date}) {
  return seasonGames2026.filter(([, day, round, away, home]) =>
    (!team || team === away || team === home) &&
    (!date || date === day) &&
    (phase === 'all' || (phase === 'post' ? round > 0 : phase === String(round))));
}

function gameQuestionFilters(clause, now = new Date()) {
  const teams = Object.entries(teamNames).filter(([, pattern]) => pattern.test(clause)).map(([team]) => team);
  const round = postseasonRoundNames.findIndex(pattern => pattern.test(clause)) + 1;
  const phase = round ? String(round) : /포스트\s*시즌|가을\s*야구/.test(clause) ? 'post' : /정규\s*시즌/.test(clause) ? '0' : 'all';
  if (teams.length > 1 || (!teams.length && !round)) return {error:'경기 결과를 볼 구단 한 곳을 입력해 주세요. 예를 들어 LG 트윈스 경기 결과를 검색할 수 있습니다.'};
  if ([...clause.matchAll(/\b20\d\d\b/g)].some(([year]) => year !== '2026')) return {error:'경기 결과는 2026년 기록을 조회할 수 있습니다.'};

  const dates = [...clause.matchAll(/(?:\b(20\d\d)\s*[-./년]\s*)?(\d{1,2})\s*[-./월]\s*(\d{1,2})(?:\s*일)?(?!\d)/g)]
    .map(([, year, month, day]) => `${year ?? 2026}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`);
  const relativeDays = clause.match(/어제|오늘/g) || [];
  for (const day of relativeDays) {
    dates.push(seoulDate(day === '어제' ? new Date(now.getTime() - 86_400_000) : now));
  }
  const gameNumber = clause.match(/(\d+)\s*차전/);
  if (gameNumber) {
    if (!round) return {error:'몇 차전인지 찾으려면 한국시리즈처럼 시리즈 이름도 입력해 주세요.'};
    const game = matchingGames({phase})[Number(gameNumber[1]) - 1];
    if (!game) return {error:`2026 ${gameRounds[round]} ${gameNumber[1]}차전의 완료 경기 기록이 없습니다.`};
    dates.push(game[1]);
  }
  const uniqueDates = [...new Set(dates)];
  if (uniqueDates.length > 1) return {error:'경기 결과는 날짜를 한 번에 하나씩 지정해 주세요. 차전을 같이 지정했다면 날짜가 일치해야 합니다.'};
  const [date = ''] = uniqueDates;
  if (date && (!Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date)) {
    return {error:'경기일을 올바르게 입력해 주세요. 예를 들어 2026년 10월 14일입니다.'};
  }
  const recentText = clause.match(/최근\s*(\d+)\s*경기/);
  const recent = recentText ? Number(recentText[1]) : null;
  if (recentText && (!Number.isSafeInteger(recent) || recent < 1)) return {error:'최근 경기 수는 1 이상의 정수로 입력해 주세요.'};
  return {team:teams[0] ?? '', phase, date, recent, gameNumber:gameNumber?.[1], relativeDay:relativeDays[0]};
}

function teamGameAnswer(question) {
  const clauses = question.split(/\s*[,;]\s*|\s+(?:그리고|또한|및)\s+|(?:과|와|하고|랑|이랑)\s+(?=[^,;]*(?:결과|스코어|점수|성적|기록))/);
  const playerClause = clauses.find(clause => !teamGameIntent.test(clause) && /성적|기록/.test(clause) && playersMentioned(clause).length);
  const gameClause = playerClause ? clauses.find(clause => teamGameIntent.test(clause)) : question;
  const playerResult = playerClause ? localAnswer(playerClause) : null;
  if (!playerResult) {
    answer.hidden = false;
    answer.className = 'answer';
    answer.replaceChildren();
  }
  const filters = gameQuestionFilters(gameClause);
  if (filters.error) {
    if (!playerResult) return refuse(filters.error);
    answer.insertAdjacentHTML('beforeend', `<p>${escapeHTML(filters.error)}</p>`);
    return playerResult;
  }

  const {team, phase, date, recent, gameNumber, relativeDay} = filters;
  const matches = matchingGames(filters);
  const games = recent === null ? matches : matches.slice(-recent);
  const shown = games.slice(-(recent ?? 5)).reverse();
  const teamIsAway = ([,,,away]) => away === team;
  const wins = team ? games.filter(game => teamIsAway(game) ? game[5] > game[6] : game[6] > game[5]).length : 0;
  const draws = team ? games.filter(game => game[5] === game[6]).length : 0;
  const record = team ? ` · ${wins}승 ${games.length - wins - draws}패 ${draws}무` : '';
  const scope = gameRounds[phase] ?? (phase === 'post' ? '포스트시즌' : '정규시즌·포스트시즌');
  const title = [team, gameNumber ? `${scope} ${gameNumber}차전` : gameRounds[phase], '경기 결과'].filter(Boolean).join(' ');
  const dateLabel = relativeDay ? `${relativeDay}(${date}, 한국시간)` : date;
  const context = [scope, dateLabel, recent === null ? '' : `최근 ${recent}경기`].filter(Boolean).join(' · ');
  const summary = games.length
    ? `${context} · ${games.length}경기${record}${games.length > shown.length ? ' · 최근 5경기 표시' : ''}`
    : `${context}에 해당하는 완료 경기가 없습니다.`;
  const columns = team ? ['경기일', '상대', '점수', '결과'] : ['경기일', '원정', '점수', '홈'];
  const table = shown.length ? `<div class="table-wrap"><table>
    <thead><tr>${columns.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
    <tbody>${shown.map(game => {
      const [, day, , away, home, awayScore, homeScore] = game;
      const [opponent, scored, allowed] = teamIsAway(game) ? [home, awayScore, homeScore] : [away, homeScore, awayScore];
      const cells = team ? [day, opponent, `${scored} : ${allowed}`, scored === allowed ? '무' : scored > allowed ? '승' : '패']
        : [day, away, `${awayScore} : ${homeScore}`, home];
      return `<tr>${cells.map(cell => `<td>${escapeHTML(cell)}</td>`).join('')}</tr>`;
    }).join('')}</tbody></table></div>` : '';
  const source = gameNumber && shown.length
    ? `<a class="answer-source-button" href="https://m.sports.naver.com/game/${encodeURIComponent(shown[0][0])}/record" target="_blank" rel="noopener">네이버 스포츠 경기 기록</a>`
    : '';
  answer.insertAdjacentHTML('beforeend', `<section class="answer-game-results${playerResult ? ' appended' : ''}">
    <div class="answer-top"><div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(summary)}</p></div></div>
    ${table}${source}<button type="button" class="answer-source-button">경기 목록 보기</button></section>`);
  answer.querySelector('.answer-game-results button').addEventListener('click', () => {
    document.querySelector('#game-team').value = team;
    document.querySelector('#game-phase').value = phase;
    document.querySelector('#game-filter-date').value = date;
    document.querySelector('#game-recent').value = recent ?? '';
    document.querySelector('#game-team').dispatchEvent(new Event('change'));
    openPage('games');
  });
  return {accepted:true,type:playerResult ? 'combined' : 'team_games'};
}

function localAnswer(question) {
  const q = question.replace(/\s+/g, ' ').trim();
  if (!q || /(예측|삭제|DROP|개인정보|날씨|잘생긴|우승팀)/i.test(q)) return refuse();
  if (!demoMode && teamGameIntent.test(q)) return teamGameAnswer(q);
  const players = playersMentioned(q);
  const names = [...new Set(players.map(player => player.name))].sort((a,b) => q.indexOf(a) - q.indexOf(b));
  if (/\b20\d\d\b/.test(q) && !q.includes('2026')) {
    return refuse('이 데이터룸의 시연 자료는 2026년 기록입니다.');
  }
  if (!demoMode) {
    const result = seasonAnswer(q, players, names);
    if (result) return result;
    const player = findMentionedPlayer(q, players);
    if (!player) return refuse();
    renderAnswer(`${player.team} · ${player.name}`, '시즌 요약에 포함되지 않은 선수입니다. 공식 기록실에서 시즌 성적을 검색할 수 있습니다.',
      [metric(`#${player.number}`,'등번호'),metric(player.position,'포지션'),metric(player.team,'등록 구단')],null,'등록 명단',officialSearch);
    return {accepted:true,type:'roster'};
  }
  if (/비교|대결/.test(q)) {
    const records = names.map(name => sampleRecord(findMentionedPlayer(q, players.filter(player => player.name === name))));
    if (records.length !== 2 || records.some(record => !record) || records[0].kind !== records[1].kind) {
      return refuse('9월 9일 KT–삼성전에서 기록이 있는 타자 두 명 또는 투수 두 명을 입력해 주세요.');
    }
    const [first, second] = records;
    const batters = first.kind === '타자';
    const cards = records.flatMap(record => batters
      ? [metric(`${record.hits} / ${record.atBats}`, `${record.name} 안타 / 타수`),metric(record.homeRuns, `${record.name} 홈런`)]
      : [metric(record.innings, `${record.name} 이닝`),metric(record.strikeouts, `${record.name} 탈삼진`)]);
    renderAnswer(`${first.name} · ${second.name} ${batters ? '타격' : '투구'} 비교`, '2026년 9월 9일 KT–삼성 검증 경기 기준입니다.', cards, batters ? sql.batting : sql.pitching);
    return { accepted:true, type:'comparison' };
  }
  if (/순위|랭킹|1위/.test(q)) {
    const ranking = [
      ['탈삼진','strikeouts',samplePitchers], ['홈런','homeRuns',sampleBatters],
      ['타점','rbi',sampleBatters], ['안타','hits',sampleBatters]
    ].find(([label]) => q.includes(label));
    if (!ranking) return refuse('검증 경기의 안타, 홈런, 타점, 탈삼진 순위를 조회할 수 있습니다.');
    const [label, field, records] = ranking;
    const values = [...new Set(records.map(record => record[field]))].filter(value => value > 0).sort((a,b) => b-a).slice(0,4);
    const cards = values.map(value => {
      const tied = records.filter(record => record[field] === value);
      const rank = 1 + records.filter(record => record[field] > value).length;
      return metric(tied.length === 1 ? tied[0].name : `${tied.length}명`, `${tied.length > 1 ? '공동 ' : ''}${rank}위 · ${value}${label}`);
    });
    renderAnswer(`경기 ${label} 순위`,'2026년 9월 9일 KT–삼성 검증 경기 기준입니다.',cards);
    return { accepted:true, type:'ranking' };
  }
  const mentioned = findMentionedPlayer(q, players);
  if (mentioned) {
    const verified = sampleRecord(mentioned);
    if (verified && !/정규시즌|시즌\s*(성적|기록)/.test(q)) {
      const trend = /추이|경기별|변화/.test(q);
      const description = trend ? '이 선수의 검증 데이터는 1경기이며, 해당 경기의 기록을 표시합니다.' : `${verified.team} ${verified.kind} 기록입니다.`;
      renderAnswer(`${verified.name} · 최근 경기`, description, [metric(verified.line,'경기 기록'),metric(verified.result,'주요 결과'),metric(verifiedGame.date,'경기일'),metric(`${verifiedGame.awayScore}:${verifiedGame.homeScore}`,'KT : 삼성')], verified.kind === '투수' ? sql.pitching : sql.batting);
      return { accepted:true, type:trend ? 'trend' : 'performance' };
    }
    if (mentioned.name === '임찬규' && mentioned.team === 'LG') {
      renderAnswer('LG · 임찬규', 'KBO 공식 기록실에서 확인한 2026 정규시즌 투구 성적입니다.', [metric('31','경기'),metric('4.46','평균자책점'),metric('169 2/3','이닝'),metric('102','탈삼진')], null, 'KBO 2026 정규시즌', limOfficial);
      return { accepted:true, type:'performance' };
    }
    renderAnswer(`${mentioned.team} · ${mentioned.name}`, '현재 보관된 검증 경기에는 이 선수의 성적이 없습니다. 시즌 성적은 KBO 선수 조회에서 확인할 수 있습니다.', [metric(`#${mentioned.number}`,'등번호'),metric(mentioned.position,'포지션'),metric(mentioned.team,'소속 구단'),metric('09.09','명단 기준일')], null, 'KBO 명단', officialSearch);
    return { accepted:true, type:'roster' };
  }
  return refuse();
}

async function submitQuestion(question) {
  answer.hidden = false;
  answer.className = 'answer';
  answer.innerHTML = '<p>질문을 분석하고 있습니다…</p>';
  const apiBase = demoMode ? '' : window.KBO_API_URL || '';
  if (apiBase && !teamGameIntent.test(question)) {
    try {
      const response = await fetch(`${apiBase}/query`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({question}) });
      if (!response.ok) throw new Error('API error');
      const result = await response.json();
      if (!result.plan.accepted) return refuse();
    } catch (_) {
      answer.innerHTML = '<p>분석 API에 연결할 수 없어 검증 데이터로 답합니다.</p>';
    }
  }
  return localAnswer(question);
}

function teamPlayers(team) {
  return roster.filter(player => player.team === team);
}

function renderTeamTabs() {
  document.querySelector('#team-tabs').innerHTML = teamOrder.map(team => {
    const count = teamPlayers(team).length;
    return `<button type="button" role="tab" aria-selected="${team === activeTeam}" class="${team === activeTeam ? 'active' : ''}" data-team="${escapeHTML(team)}"><span>${escapeHTML(team)}</span><small>${count}</small></button>`;
  }).join('');
  document.querySelectorAll('#team-tabs button').forEach(button => button.addEventListener('click', () => selectTeam(button.dataset.team)));
}

function selectTeam(team) {
  if (!rosterSource[team]) return false;
  activeTeam = team;
  selectedRosterKey = '';
  rosterSearch.value = '';
  rosterPage = 0;
  renderTeamTabs();
  renderRoster();
  return true;
}

function renderRoster() {
  const query = rosterSearch.value.trim().toLocaleLowerCase('ko-KR');
  const all = teamPlayers(activeTeam);
  const filtered = all.filter(player => (activePosition === '전체' || player.position === activePosition) && (!query || player.name.toLocaleLowerCase('ko-KR').includes(query)));
  document.querySelector('#selected-team-name').textContent = activeTeam;
  document.querySelector('#team-initial').textContent = activeTeam.slice(0, 2);
  document.querySelector('#selected-team-count').textContent = `${demoMode ? '등록' : '기록 보유'} 선수 ${all.length}명`;
  const positions = demoMode ? positionOrder : [...positionOrder,'타자'];
  document.querySelector('#roster-summary').innerHTML = positions.map(position => `<span><b>${position}</b> ${all.filter(player => player.position === position).length}</span>`).join('') + `<em>${filtered.length}명 표시</em>`;
  const pageSize = 24;
  const pageCount = Math.ceil(filtered.length / pageSize);
  const visible = demoMode ? filtered : filtered.slice(rosterPage * pageSize, (rosterPage + 1) * pageSize);
  document.querySelector('#roster-pages').hidden = demoMode || pageCount <= 1;
  document.querySelector('#roster-page').textContent = `${rosterPage + 1} / ${pageCount}`;
  document.querySelector('#roster-prev').disabled = rosterPage === 0;
  document.querySelector('#roster-next').disabled = rosterPage + 1 >= pageCount;
  rosterGrid.innerHTML = visible.map(player => {
    const key = player.id ?? `${player.team}-${player.position}-${player.number}-${player.name}`;
    const hasRecord = demoMode ? sampleRecord(player) || (player.name === '임찬규' && player.team === 'LG')
      : true;
    return `<button type="button" class="player-card ${key === selectedRosterKey ? 'selected' : ''}" data-key="${escapeHTML(key)}" data-team="${escapeHTML(player.team)}" data-name="${escapeHTML(player.name)}" data-position="${escapeHTML(player.position)}"><span class="uniform">${escapeHTML(player.number)}</span><span class="player-copy"><strong>${escapeHTML(player.name)}</strong><small>${escapeHTML(player.position)}</small></span>${hasRecord ? '<i>기록</i>' : '<span class="card-arrow">↗</span>'}</button>`;
  }).join('');
  document.querySelector('#roster-empty').hidden = filtered.length > 0;
  rosterGrid.querySelectorAll('.player-card').forEach(card => card.addEventListener('click', () => selectPlayerCard(card)));
}

function selectPlayerCard(card) {
  selectedRosterKey = card.dataset.key;
  const isPitcher = card.dataset.position === '투수';
  questionInput.value = `${card.dataset.team} ${card.dataset.name}의 ${demoMode ? '최근 경기' : '정규시즌'} ${isPitcher ? '투구' : '타격'} 기록을 보여줘`;
  renderRoster();
  if (demoMode) submitQuestion(questionInput.value);
  else seasonPlayerAnswer(seasonRoster.find(player => player.id === selectedRosterKey));
  openPage('ask');
}

document.querySelector('#ask-form').addEventListener('submit', event => {
  event.preventDefault();
  submitQuestion(questionInput.value);
});

document.querySelector('.suggestions').addEventListener('click', event => {
  const button = event.target.closest('[data-question]');
  if (!button) return;
  questionInput.value = button.dataset.question;
  submitQuestion(button.dataset.question);
});

document.querySelector('#position-filter').addEventListener('click', event => {
  const button = event.target.closest('button[data-position]');
  if (!button) return;
  activePosition = button.dataset.position;
  rosterPage = 0;
  document.querySelectorAll('#position-filter button').forEach(item => item.classList.toggle('active', item === button));
  renderRoster();
});

rosterSearch.addEventListener('input', () => { rosterPage = 0; renderRoster(); });
document.querySelector('#roster-prev').addEventListener('click', () => { rosterPage--; renderRoster(); });
document.querySelector('#roster-next').addEventListener('click', () => { rosterPage++; renderRoster(); });

function inningValues(value) {
  const values = Array.isArray(value)
    ? value
    : Object.entries(value || {}).sort(([left], [right]) => Number(left) - Number(right)).map(([, score]) => score);
  return values.map(score => Number.isFinite(Number(score)) ? Number(score) : 0);
}

function formatGameDate(value) {
  return String(value || '').replaceAll('-', '.');
}

function initSeasonCharts() {
  const metricSelect = document.querySelector('#chart-metric');
  const chart = document.querySelector('#season-chart');
  const teamRuns = new Map(teamOrder.map(team => [team, [0, 0]]));
  for (const [, , round, away, home, awayScore, homeScore] of seasonGames2026) {
    if (round !== 0) continue;
    teamRuns.get(away)[0] += awayScore;
    teamRuns.get(away)[1] += homeScore;
    teamRuns.get(home)[0] += homeScore;
    teamRuns.get(home)[1] += awayScore;
  }
  const leaders = (stat, kind) => seasonPlayers2026.filter(player => player.kind === kind)
    .sort((left, right) => right[stat] - left[stat] || left.name.localeCompare(right.name, 'ko-KR'))
    .slice(0, 10).map(player => [`${player.name} · ${player.team}`, [player[stat]]]);
  const charts = {
    'win-rate': {labels:['승률'], unit:'%', max:100, rows:season2026.standings.map(([,team,,,,,rate]) =>
      [team, [Math.round(Number(rate) * 1000) / 10]])},
    runs: {labels:['득점', '실점'], unit:'점', rows:[...teamRuns].sort((left, right) => right[1][0] - left[1][0])},
    'home-runs': {labels:['홈런'], unit:'개', rows:leaders('homeRuns','타자')},
    strikeouts: {labels:['탈삼진'], unit:'개', rows:leaders('strikeouts','투수')}
  };

  function render() {
    const {labels, unit, max, rows} = charts[metricSelect.value];
    const scale = max ?? Math.max(1, ...rows.flatMap(([, values]) => values));
    chart.innerHTML = `<div class="chart-legend">${labels.map((label, index) =>
      `<span class="chart-series-${index}">${label}</span>`).join('')}</div>
      <ul class="chart-bars" aria-label="${escapeHTML(metricSelect.selectedOptions[0].textContent)}">${rows.map(([label, values]) =>
        `<li><strong>${escapeHTML(label)}</strong><div class="chart-measures">${values.map((value, index) =>
          `<div class="chart-measure chart-series-${index}"><span class="sr-only">${labels[index]} </span><i aria-hidden="true"><b style="width:${value / scale * 100}%"></b></i><span>${value}${unit}</span></div>`
        ).join('')}</div></li>`).join('')}</ul>`;
  }
  metricSelect.addEventListener('change', render);
  render();
}

function openPostseasonGame([id, day, , away, home, awayScore, homeScore]) {
  const {innings, batting, pitching} = postseasonBoxes2026[id];
  const dialog = document.querySelector('#game-details');
  const table = (caption, columns, rows) => `<div class="table-wrap"><table><caption>${caption}</caption>
    <thead><tr>${columns.map(title => `<th scope="col">${escapeHTML(title)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map(value => `<td>${escapeHTML(value || (value === 0 ? 0 : '—'))}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
  const count = Math.max(innings.away.length, innings.home.length);
  document.querySelector('#game-details-title').textContent = `${day} · ${away} ${awayScore} : ${homeScore} ${home}`;
  document.querySelector('#game-details-body').innerHTML =
    table('이닝별 득점', ['구단', ...Array.from({length: count}, (_, index) => index + 1)],
      [[away, ...Array.from({length: count}, (_, index) => innings.away[index] ?? '—')],
        [home, ...Array.from({length: count}, (_, index) => innings.home[index] ?? '—')]]) +
    table('타격 기록', ['선수', '구단', '타수', '안타', '홈런', '타점'], batting) +
    table('투구 기록', ['선수', '구단', '이닝', '투구 수', '탈삼진', '실점', '결과'], pitching) +
    `<p><a class="answer-link" href="https://m.sports.naver.com/game/${encodeURIComponent(id)}/record" target="_blank" rel="noopener">네이버 스포츠 경기 기록 ↗</a></p>`;
  dialog.scrollTop = 0;
  dialog.showModal();
}

function initSeasonGames() {
  const games = [...seasonGames2026].reverse();
  const gamesById = new Map(games.map(game => [game[0], game]));
  const perPage = 12;
  const phase = document.querySelector('#game-phase');
  const team = document.querySelector('#game-team');
  const date = document.querySelector('#game-filter-date');
  const recent = document.querySelector('#game-recent');
  const rows = document.querySelector('#season-game-rows');
  const prev = document.querySelector('#game-prev');
  const next = document.querySelector('#game-next');
  let page = 0;

  team.append(...teamOrder.map(name => new Option(name, name)));

  function render() {
    const filtered = matchingGames({team:team.value, phase:phase.value, date:date.value}).reverse();
    const limit = Number(recent.value);
    if (Number.isSafeInteger(limit) && limit > 0) filtered.splice(limit);
    const pages = Math.ceil(filtered.length / perPage);
    const pageGames = filtered.slice(page * perPage, (page + 1) * perPage);
    document.querySelector('#game-count').textContent = `${filtered.length}경기 · 원정 : 홈`;
    document.querySelector('#game-page').textContent = pages ? `${page + 1} / ${pages}` : '0 / 0';
    prev.disabled = page === 0;
    next.disabled = page + 1 >= pages;
    rows.innerHTML = pageGames.map(([id, day, round, away, home, awayScore, homeScore, stadium]) =>
      `<tr><td>${escapeHTML(formatGameDate(day))}</td><td>${gameRounds[round]}</td><td>${escapeHTML(away)}</td>
      <td class="season-score">${awayScore} : ${homeScore}</td><td>${escapeHTML(home)}</td>
      <td>${postseasonBoxes2026[id]
        ? `<button class="game-details-button" type="button" data-game-id="${escapeHTML(id)}">상세 보기</button>`
        : `<a class="answer-link" href="https://m.sports.naver.com/game/${encodeURIComponent(id)}/record" target="_blank" rel="noopener"
          aria-label="${escapeHTML(`${day} ${away} 대 ${home} 네이버 경기 기록 · ${stadium}`)}">기록 ↗</a>`}</td></tr>`
    ).join('') || '<tr><td colspan="6">조건에 맞는 경기가 없습니다.</td></tr>';
  }

  function resetPage() {
    page = 0;
    render();
  }

  [phase, team, date, recent].forEach(control => control.addEventListener('change', resetPage));
  rows.addEventListener('click', event => {
    const button = event.target.closest('[data-game-id]');
    if (button) openPostseasonGame(gamesById.get(button.dataset.gameId));
  });
  document.querySelector('#game-reset').addEventListener('click', () => {
    phase.value = 'all';
    team.value = '';
    date.value = '';
    recent.value = '';
    resetPage();
  });
  prev.addEventListener('click', () => { page--; render(); });
  next.addEventListener('click', () => { page++; render(); });
  render();
}

function formatSyncTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '갱신 시각 확인 불가';
  return `${new Intl.DateTimeFormat('ko-KR', {timeZone:'Asia/Seoul', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hour12:false}).format(date)} 갱신`;
}

function setQuality(quality = {}) {
  document.querySelector('#quality-events').textContent = quality.events ?? quality.pitch_events ?? '—';
  document.querySelector('#quality-batting').textContent = quality.batting_rows ?? '—';
  document.querySelector('#quality-pitching').textContent = quality.pitching_rows ?? '—';
  document.querySelector('#quality-players').textContent = quality.identified_players ?? '—';
}

function renderInnings() {
  const awayInnings = inningValues(displayGame.innings?.away);
  const homeInnings = inningValues(displayGame.innings?.home);
  const cumulative = document.querySelector('#inning-metric').value === 'cumulative';
  const title = cumulative ? '누적 득점' : '이닝별 득점';
  document.querySelector('#inning-chart-title').textContent = title;
  document.querySelector('#inning-legend').innerHTML = `<span class="chart-series-0">${escapeHTML(displayGame.away)}</span><span class="chart-series-1">${escapeHTML(displayGame.home)}</span>`;
  const container = document.querySelector('#innings');
  const inningCount = Math.max(awayInnings.length, homeInnings.length);
  if (!inningCount) {
    container.innerHTML = '<p>이닝별 점수가 아직 없습니다.</p>';
    return;
  }
  let away = 0;
  let home = 0;
  const innings = Array.from({length: inningCount}, (_, index) => {
    away = (cumulative ? away : 0) + (awayInnings[index] ?? 0);
    home = (cumulative ? home : 0) + (homeInnings[index] ?? 0);
    return {away, home};
  });
  const maxRuns = Math.max(1, ...innings.flatMap(inning => [inning.away, inning.home]));
  const barHeight = runs => Math.max(runs / maxRuns * 90, 2);
  container.innerHTML = innings.map((inning,index) => {
    const label = `${index + 1}회 ${title} · ${displayGame.away} ${inning.away}점 · ${displayGame.home} ${inning.home}점`;
    return `<div class="inning" role="img" aria-label="${escapeHTML(label)}" title="${escapeHTML(label)}"><i class="away" style="height:${barHeight(inning.away)}%"></i><i class="home" style="height:${barHeight(inning.home)}%"></i><small>${index+1}</small></div>`;
  }).join('');
}

document.querySelector('#inning-metric').addEventListener('change', renderInnings);

function renderGame() {
  document.querySelector('#game-date').textContent = formatGameDate(displayGame.date);
  document.querySelector('#game-status').textContent = [displayGame.stadium, displayGame.statusLabel].filter(Boolean).join(' · ');
  document.querySelector('#away-team').textContent = displayGame.away;
  document.querySelector('#home-team').textContent = displayGame.home;
  document.querySelector('#away-score').textContent = displayGame.awayScore;
  document.querySelector('#home-score').textContent = displayGame.homeScore;
  document.querySelector('#inning-summary').textContent = displayGame.currentInning || `${displayGame.away} ${displayGame.awayScore} : ${displayGame.homeScore} ${displayGame.home}`;
  document.querySelector('#score-check').innerHTML = displayGame.scoreMessage || '<span>✓</span> 문자중계와 박스스코어 득점 일치';
  renderInnings();
  renderLeaders();
}

function renderLeaders() {
  const leaders = displayGame.leaders || [];
  document.querySelector('#leaders').innerHTML = leaders.length
    ? leaders.map(player => `<tr data-name="${escapeHTML(player.name)}" data-team="${escapeHTML(player.team)}" data-kind="${escapeHTML(player.kind)}"><td>${escapeHTML(player.name)}</td><td>${escapeHTML(player.team)}</td><td>${escapeHTML(player.kind)}</td><td>${escapeHTML(player.line)}</td><td>${escapeHTML(player.result)}</td></tr>`).join('')
    : '<tr class="empty-row"><td colspan="5">선수별 상세 기록은 경기 중 수집 후 표시됩니다.</td></tr>';
  document.querySelectorAll('#leaders tr[data-name]').forEach(row => row.addEventListener('click', () => {
    if (displayGame === seasonFinal) {
      questionInput.value = `${row.dataset.team} ${row.dataset.name} 한국시리즈 5차전 ${row.dataset.kind === '투수' ? '투구' : '타격'} 기록`;
      finalPlayerAnswer(row.dataset.name,row.dataset.team,row.dataset.kind);
      openPage('ask');
      return;
    }
    const suffix = row.dataset.kind === '투수' ? '의 최근 경기 투구 내용을 보여줘' : '의 최근 경기 타격 성적을 보여줘';
    questionInput.value = `${row.dataset.team} ${row.dataset.name}${suffix}`;
    submitQuestion(questionInput.value);
    openPage('ask');
  }));
}

function pickSnapshotGame(games) {
  const liveStatuses = new Set(['STARTED','LIVE','PLAYING','SUSPENDED']);
  return games.find(game => liveStatuses.has(game.status)) || games.find(game => game.status === 'BEFORE') || [...games].reverse().find(game => game.status === 'RESULT') || games[0];
}

function applyPublicSnapshot(snapshot) {
  const today = seoulDate();
  if (snapshot.date !== today) return false;
  const game = pickSnapshotGame(snapshot.games || []);
  if (!game) return false;
  const isLive = ['STARTED','LIVE','PLAYING','SUSPENDED'].includes(game.status);
  const isFinal = game.status === 'RESULT';
  displayGame = {
    date: game.date || snapshot.date,
    away: game.away?.name || game.away?.code || '원정',
    home: game.home?.name || game.home?.code || '홈',
    awayScore: game.away?.score ?? 0,
    homeScore: game.home?.score ?? 0,
    stadium: game.stadium || '',
    statusLabel: game.statusLabel || game.status || '상태 확인 중',
    currentInning: game.currentInning || '',
    innings: {away: game.away?.scoreByInning || [], home: game.home?.scoreByInning || []},
    leaders: [],
    scoreMessage: isLive ? '<span>●</span> 네이버 문자중계 점수 자동 갱신 중' : isFinal ? '<span>✓</span> 경기 종료 점수 수집 완료' : '<span>↻</span> 경기 시작 후 점수가 자동 갱신됩니다'
  };
  document.querySelector('#sync-label').textContent = isLive ? '경기 중 자동 갱신' : '일정 자동 갱신';
  document.querySelector('#sync-time').textContent = formatSyncTime(snapshot.generatedAt);
  document.querySelector('#source-tag').textContent = isLive ? 'NAVER LIVE' : 'NAVER SCHEDULE';
  document.querySelector('#game-title').textContent = '오늘 경기';
  document.querySelector('.game-grid').classList.remove('single-panel');
  document.querySelector('.quality-panel').hidden = false;
  document.querySelector('#live-dot').classList.toggle('is-live', isLive);
  setQuality({});
  renderGame();
  return true;
}

function apiLeader(player) {
  if (player.kind === '투수') {
    const outs = Number(player.innings_outs || 0);
    const innings = `${Math.floor(outs / 3)}.${outs % 3}`;
    return {...player, line:`${innings}이닝 · ${player.pitches ?? 0}구`, result:`${player.strikeouts ?? 0}K · ${player.earned_runs ?? 0}자책${player.decision ? ` · ${player.decision}` : ''}`};
  }
  return {...player, line:`${player.at_bats ?? 0}타수 ${player.hits ?? 0}안타`, result:`${player.home_runs ?? 0}홈런 · ${player.rbi ?? 0}타점`};
}

function applyApiDashboard(payload) {
  const game = payload.latestGame;
  if (!game || game.game_date <= seasonFinal.date) return false;
  displayGame = {
    date: game.game_date,
    away: game.away_team,
    home: game.home_team,
    awayScore: game.away_score ?? 0,
    homeScore: game.home_score ?? 0,
    stadium: game.stadium || '',
    statusLabel: ['RESULT','FINAL'].includes(game.status) ? '경기 종료' : '경기 중',
    currentInning: '',
    innings: {away: [], home: []},
    leaders: (payload.leaders || []).map(apiLeader),
    scoreMessage: '<span>✓</span> PostgreSQL 분석 마트 최신 적재 데이터'
  };
  document.querySelector('#sync-label').textContent = '상세 기록 자동 갱신';
  document.querySelector('#sync-time').textContent = formatSyncTime(payload.generatedAt);
  document.querySelector('#source-tag').textContent = 'NAVER × POSTGRESQL';
  document.querySelector('#game-title').textContent = '최근 적재 경기';
  document.querySelector('.game-grid').classList.remove('single-panel');
  document.querySelector('.quality-panel').hidden = false;
  document.querySelector('#live-dot').classList.add('is-live');
  setQuality(payload.quality || {});
  renderGame();
  return true;
}

async function syncDashboard() {
  const apiBase = String(window.KBO_API_URL || '').replace(/\/$/, '');
  if (apiBase) {
    try {
      const response = await fetch(`${apiBase}/dashboard`, {cache:'no-store'});
      if (response.ok && applyApiDashboard(await response.json())) return;
    } catch (_) {}
  }
  try {
    const snapshotUrl = window.KBO_PUBLIC_SNAPSHOT_URL || './data/live.json';
    const response = await fetch(snapshotUrl, {cache:'no-store'});
    if (!response.ok) throw new Error('snapshot unavailable');
    if (applyPublicSnapshot(await response.json())) return;
  } catch (_) {}
  showSeasonFinal();
}

function showSeasonFinal() {
  if (displayGame === seasonFinal) return;
  displayGame = seasonFinal;
  document.querySelector('#sync-label').textContent = '2026 시즌 종료';
  document.querySelector('#sync-time').textContent = '한국시리즈 11.08 종료';
  document.querySelector('#live-dot').classList.remove('is-live');
  document.querySelector('#game-title').textContent = seasonFinal.title;
  document.querySelector('#source-tag').textContent = 'NAVER SPORTS';
  document.querySelector('.quality-panel').hidden = true;
  document.querySelector('.game-grid').classList.add('single-panel');
  renderGame();
}

function showVerifiedGame(label) {
  displayGame = verifiedGame;
  document.querySelector('#sync-label').textContent = label;
  document.querySelector('#sync-time').textContent = '2026.09.09 검증 경기';
  document.querySelector('#live-dot').classList.remove('is-live');
  document.querySelector('#game-title').textContent = '검증 경기';
  document.querySelector('#source-tag').textContent = 'NAVER × KBO';
  setQuality(verifiedGame.quality);
  renderGame();
}

function registerWebMcp() {
  const context = document.modelContext;
  if (!context?.registerTool) return;
  const registrations = [
    context.registerTool({
      name:'ask_kbo_record_question', title:'KBO 기록 질문',
      description:'지원 범위 안의 KBO 기록 질문을 분석하고 대시보드에 답과 SQL 계획을 표시합니다.',
      inputSchema:{type:'object',properties:{question:{type:'string',minLength:1,maxLength:200}},required:['question'],additionalProperties:false},
      annotations:{readOnlyHint:false,untrustedContentHint:false},
      async execute(input){
        if (!input || typeof input.question !== 'string' || !input.question.trim()) throw new Error('질문을 입력해 주세요.');
        openPage('ask');
        questionInput.value=input.question.trim();
        const result=await submitQuestion(questionInput.value);
        return {question:questionInput.value,accepted:result.accepted,questionType:result.type};
      }
    }),
    context.registerTool({
      name:'select_kbo_team', title:'KBO 구단 선택',
      description:'구단별 선수 목록을 선택해 화면에 표시합니다.',
      inputSchema:{type:'object',properties:{team:{type:'string',enum:teamOrder}},required:['team'],additionalProperties:false},
      annotations:{readOnlyHint:false,untrustedContentHint:false},
      async execute(input){
        const selected = selectTeam(input.team);
        if (selected) openPage('players');
        return {selected,team:input.team,count:teamPlayers(input.team).length};
      }
    })
  ];
  registrations.forEach(registration => Promise.resolve(registration).catch(()=>{}));
}

renderTeamTabs();
renderRoster();
if (demoMode) {
  document.querySelector('#demo-coverage').hidden = false;
  document.querySelector('[data-page="players"]').hidden = false;
  document.querySelector('.game-section').hidden = false;
  showVerifiedGame('검증 경기 시연');
} else {
  document.querySelector('#roster-source-title').textContent = '2026 정규시즌 선수 기록';
  document.querySelector('#roster-source-summary').textContent = `네이버 스포츠 · 총 ${seasonRoster.length}명`;
  document.querySelector('#position-filter').insertAdjacentHTML('beforeend', '<button type="button" data-position="타자">기타 타자</button>');
  document.querySelector('#season-standings').innerHTML = season2026.standings.map(row =>
    `<tr>${row.map(value => `<td>${escapeHTML(value)}</td>`).join('')}</tr>`).join('');
  initSeasonGames();
  const examples = [
    ...[['KIA','김도영'],['LG','임찬규'],['한화','문현빈'],['두산','양의지'],['롯데','레이예스'],['삼성','원태인']]
      .map(([team, name]) => [`${team} ${name} 2026 시즌 성적`, `${team} ${name}`]),
    ['2026 홈런 순위','시즌 홈런 순위'],
    ['한국시리즈 5차전','한국시리즈 5차전']
  ];
  document.querySelector('.suggestions').innerHTML = examples.map(([question, label]) =>
    `<button type="button" data-question="${escapeHTML(question)}">${escapeHTML(label)}</button>`).join('');
  pageNav.hidden = false;
  renderPage();
  window.addEventListener('hashchange', () => {
    renderPage();
    window.scrollTo({top:0, behavior:'instant'});
  });
  initSeasonCharts();
  showSeasonFinal();
}
registerWebMcp();
if (!demoMode) {
  syncDashboard();
  window.setInterval(syncDashboard, 60_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncDashboard();
  });
}
