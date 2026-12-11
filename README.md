# KBO 데이터룸

네이버 스포츠 문자중계를 원천 데이터로 수집하고, KBO 공식 기록실을 마스터 대조에 사용하며, 스탯티즈는 수동 검증에만 사용하는 KBO 분석 프로젝트입니다.

- 웹 대시보드: <https://baseball-data-room.leeminseo2249.chatgpt.site/>
- GitHub 저장소: <https://github.com/Leeminseo0718/KBO_baseball>

## 데이터 원칙

- 네이버 JSON 원본은 `source_snapshot`과 파일에 수정 없이 보존합니다.
- 네이버 `pcode`는 KBO 공식 `playerId` 페이지에서 선수명과 표본 대조합니다.
- KBO 선수 등록 현황을 기준으로 10개 구단의 등록 명단, 등번호, 포지션을 제공합니다.
- 스탯티즈 콘텐츠는 자동 수집하거나 재배포하지 않습니다.
- 수집기는 종료 경기를 기본 대상으로 하며, 요청 간격과 재시도를 적용합니다.
- Text-to-SQL은 성적 조회, 선수 비교, 시계열 추이, 순위 조회만 허용합니다.
- SQL은 읽기 전용 단일 문장, 허용 뷰, 행 수 제한을 통과해야 실행됩니다.

## VS Code에서 프로젝트 열기

### VS Code 화면에서 Clone하기

1. VS Code를 실행합니다.
2. `Cmd + Shift + P`(Windows는 `Ctrl + Shift + P`)를 눌러 명령 팔레트를 엽니다.
3. `Git: Clone`을 선택합니다.
4. 아래 저장소 주소를 입력합니다.

   ```text
   https://github.com/Leeminseo0718/KBO_baseball.git
   ```

5. 프로젝트를 저장할 폴더를 고른 뒤 `Open`을 선택합니다.
6. VS Code 상단 메뉴에서 `Terminal > New Terminal`을 선택해 실행 명령을 입력합니다.

### 터미널에서 Clone한 뒤 열기

```bash
git clone https://github.com/Leeminseo0718/KBO_baseball.git
cd KBO_baseball
code .
```

macOS에서 `code` 명령을 찾을 수 없다면 VS Code 명령 팔레트에서 `Shell Command: Install 'code' command in PATH`를 실행하거나, `File > Open Folder`에서 `KBO_baseball` 폴더를 선택합니다.

## 대시보드 빠르게 확인하기

별도 패키지 설치 없이 정적 대시보드만 확인하려면 다음 명령을 실행합니다.

```bash
python3 -m http.server 4173 --directory dist
```

브라우저에서 <http://127.0.0.1:4173>을 열면 됩니다.

기본 화면에서 2026 정규시즌 개막일(3월 28일)부터 한국시리즈 최종전(11월 8일)까지 조회할 수 있습니다.
상단 메뉴에서 질문, 팀 순위, 경기 결과, 선수 기록, 시각화를 선택합니다. 시각화는 정규시즌 구단별 승률과 득점·실점, 홈런·탈삼진 상위 선수 차트를 제공합니다. 경기 하단의 득점 차트에서는 이닝별 득점과 누적 득점을 전환할 수 있습니다.
질문 화면에서 “LG 임찬규 2026 시즌 성적과 엘지트윈스 경기 결과를 보여줘”라고 입력하면 선수 시즌 성적과 구단 전적, 최근 5경기를 함께 확인할 수 있습니다. **경기 목록 보기**를 선택하면 해당 구단으로 필터링한 목록이 열립니다.
“삼성 플레이오프 경기 결과”, “LG 최근 3경기 결과”, “어제 LG 경기 결과”처럼 범위를 지정할 수 있습니다. 어제와 오늘은 한국시간을 기준으로 해석하며, 해당 날짜에 저장된 완료 경기가 없으면 그 날짜를 안내합니다. “임찬규 시즌 성적이랑 한국시리즈 5차전 결과”는 두 결과를 함께 표시합니다.

| 데이터 | 범위 | 조회 방법 |
| --- | --- | --- |
| 정규시즌 경기 결과 | 종료 720경기 · 구단당 144경기 | 시즌, 구단, 경기일을 선택 |
| 포스트시즌 경기 결과 | 종료 14경기 · 와일드카드 1, 준플레이오프 3, 플레이오프 5, 한국시리즈 5 | 시즌에서 포스트시즌 선택 |
| 정규시즌 선수 누계 | 10개 구단, 591명 · 타자 364행과 투수 296행(두 부문 중복 69명) | 구단을 선택하고 선수 이름으로 검색 |
| 사이트에 포함된 경기별 상세 기록 | 포스트시즌 14경기와 9월 9일 KT–삼성전 | 포스트시즌 **상세 보기** 또는 정규시즌 수집 검증 시연 |

정규시즌 경기 목록의 **기록 ↗**은 해당 경기의 네이버 스포츠 박스스코어를 엽니다. 포스트시즌 **상세 보기**에서는 이닝별 득점과 타격·투구 기록을 비교할 수 있습니다. 전체 경기의 문자중계·타석·투구 원문은 포함하지 않습니다. 경기 당일 데이터가 있으면 해당 경기 요약을 표시합니다.

경기 결과는 네이버 스포츠 일정에서 완료 경기를 추려 정규시즌 10개 구단의 경기·승·패·무를 KBO 공식 최종 순위와 대조했습니다. 선수 누계는 네이버 스포츠의 리그 전체 목록과 구단별 목록을 선수 ID로 대조했습니다. 순위 질문의 타율·평균자책점은 규정 타석·이닝이 반영된 공식 순위를 사용합니다.

- [KBO 공식 연도별 팀 순위](https://www.koreabaseball.com/Record/TeamRank/TeamRank.aspx)
- [KBO 공식 타격 기록](https://eng.koreabaseball.com/stats/BattingLeaders.aspx), [KBO 공식 투구 기록](https://eng.koreabaseball.com/stats/PitchingLeaders.aspx)
- [네이버 스포츠 한국시리즈 5차전 박스스코어](https://m.sports.naver.com/game/77771108KTSS02026/record)
- [네이버 스포츠 2026 KBO 일정](https://m.sports.naver.com/kbaseball/schedule/index?date=2026-03-28), [네이버 스포츠 2026 KBO 선수 기록](https://m.sports.naver.com/kbaseball/record/kbo?seasonCode=2026)

### 최종 발표 시연

소스코드 압축을 푼 폴더에서 위 명령을 실행한 뒤 <http://127.0.0.1:4173/?demo=1>을 여세요. Windows에서는 `python3` 대신 `py`를 사용할 수 있습니다. 9월 9일 KT–삼성전은 수집기를 검증한 발표 자료입니다. 시연 모드는 외부 API와 DB 연결 없이 이 경기와 당시 등록 명단을 표시합니다.

1. **삼성** 탭을 선택한 뒤 **투수** 필터에서 **원태인**을 선택합니다.
2. 경기 기록 카드에서 6이닝, 108구, 탈삼진 3개를 확인하고 **생성 SQL 보기**를 펼칩니다.
3. **김현수 · 안현민 비교**를 누르면 같은 경기의 타격 기록을 비교할 수 있습니다.
4. 화면 하단의 이닝별 득점과 수집 결과에서 KT 2:0 삼성과 문자중계 이벤트 478건을 확인합니다.
5. 질문창에 **임찬규**를 입력하면 KBO 공식 기록실에서 확인한 2026 정규시즌 기록을 볼 수 있습니다. 검증 경기나 별도 표본에 성적이 없는 선수는 명단과 KBO 공식 선수 조회 링크를 제공합니다.

배포된 [검증 경기 시연](https://baseball-data-room.leeminseo2249.chatgpt.site/?demo=1)에서도 같은 절차로 확인할 수 있습니다. 박스스코어는 해당 경기 타격 26행과 투구 8행을 포함합니다.

질문 판별 평가를 재실행하려면 아래 명령을 사용합니다. 이 평가는 질문 유형과 처리 가능 여부를 검사합니다.

```bash
pip install -e '.[dev]'
python -m pytest -q
python -m kbo_data.eval_runner
```

## 데이터 파이프라인과 API 실행하기

Python 3.11 이상과 Docker Desktop이 필요합니다.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e '.[dev]'
cp .env.example .env
docker compose up -d postgres
python -m kbo_data.pipeline --date 2026-09-09 --game-id 20260909KTSS02026 --verify-player 69446:원태인
uvicorn kbo_data.api:app --reload
```

Windows PowerShell에서는 가상환경 활성화 명령으로 아래 명령을 사용합니다.

```powershell
.venv\Scripts\Activate.ps1
```

API가 실행되면 <http://127.0.0.1:8000/health>에서 상태를 확인할 수 있습니다. PostgreSQL 연결 정보나 OpenAI API 키가 필요하면 `.env`에 값을 설정하세요. 비밀 키가 들어간 `.env` 파일은 Git에 올리지 않습니다.

PostgreSQL과 API를 한 번에 실행하려면 Docker Desktop을 켠 뒤 아래 명령을 사용합니다.

```bash
docker compose up --build
```

## 자동 갱신

자동화는 비용 없이 시작할 수 있는 공개 점수 경로와, 타석·투구 상세를 적재하는 데이터베이스 경로로 나뉩니다.

1. `.github/workflows/live-pipeline.yml`이 3월부터 11월까지 경기 시간대에 5분 간격으로 실행됩니다.
2. 네이버 스포츠의 당일 일정·상태·점수·이닝별 득점을 `dist/data/live.json`에 저장합니다.
3. 값이 달라졌을 때만 GitHub Actions 봇이 저장소에 커밋합니다.
4. 웹 화면은 이 파일을 1분마다 확인하므로 별도 서버 없이도 일정과 점수가 자동으로 바뀝니다.
5. `DATABASE_URL` 저장소 비밀 변수가 있으면 같은 실행에서 경기 중 문자중계 상세도 PostgreSQL에 적재합니다.
6. 매일 종료 경기 재검증은 `.github/workflows/daily-pipeline.yml`이 담당합니다.

GitHub의 `Settings > Secrets and variables > Actions > New repository secret`에서 `DATABASE_URL`을 등록하면 상세 적재가 활성화됩니다. 예시는 다음과 같으며 실제 비밀번호를 README나 소스에 넣으면 안 됩니다.

```text
postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
```

배포한 API 주소가 생기면 `dist/config.js`의 `window.KBO_API_URL`에 주소를 지정합니다. API를 설정하지 않은 경우에도 공개 점수 자동 갱신은 그대로 동작합니다.

```javascript
window.KBO_API_URL = 'https://your-api.example.com';
```

수동으로 오늘 데이터를 갱신하거나 수집기를 점검할 때는 다음 명령을 사용할 수 있습니다.

```bash
python -m kbo_data.public_snapshot --date 2026-10-26
python -m kbo_data.pipeline --date 2026-10-26 --mode live --load-db
python -m kbo_data.pipeline --date 2026-10-26 --mode completed --load-db
```

GitHub Actions의 5분 주기는 초 단위 스트리밍이 아닌 준실시간 방식이며, 서비스 부하에 따라 실행이 조금 늦어질 수 있습니다. 더 짧은 지연이 필요하면 동일한 수집기를 상시 실행 서버에 배포하고 네이버 호출 간격과 이용 조건을 함께 관리해야 합니다.

PostgreSQL은 브라우저에 직접 노출하지 않고, 대시보드는 읽기 전용 API만 호출합니다.

`OPENAI_API_KEY`가 없을 때는 검증 가능한 템플릿 플래너가 네 가지 질문 유형을 처리합니다. 키가 준비되면 Responses API Structured Outputs 어댑터를 활성화할 수 있도록 경계를 분리했습니다.

## 검증 기준

`python -m kbo_data.eval_runner`는 `evals/text_to_sql_cases.jsonl`의 50개 질문을 검사합니다. 목표는 지원 질문 정확도 89% 이상, 위험하거나 범위를 벗어난 질문 거절률 100%입니다.

이 기본 평가는 **수락 여부와 질문 유형**만 확인합니다. SQL이 질문한 지표를 실제로 계산하는지는 `--strict`로 검사합니다.

```bash
python -m kbo_data.eval_runner --cases evals/strict_cases.jsonl --strict --planner template
python -m kbo_data.eval_runner --cases evals/strict_cases.jsonl --strict --planner rag
python -m kbo_data.eval_runner --cases evals/strict_cases.jsonl --strict --planner rag-llm   # OPENAI_API_KEY 필요
```

`evals/strict_cases.jsonl`은 기존 50개에 기대 지표를 붙이고 지표별 질문 21개를 더한 71개입니다. 계산할 수 없는 OPS 비교(18번)와 지표가 없는 순위 질문(38번)은 거절이 정답이 되도록 기대값을 고쳤습니다.

## 지표 사전 검색(RAG)

- `knowledge/metrics.jsonl`에 지표 정의, 계산식, 필요한 컬럼, 정렬 방향을 둡니다.
- `MetricRetriever`가 질문과 관련된 정의를 검색합니다(문자 bigram TF-IDF + 별칭 일치, 오프라인 재현 가능).
- `RagPlanner`는 검색된 정의를 근거로 SQL을 만듭니다. `OPENAI_API_KEY`가 있으면 정의를 LLM 프롬프트에 넣어 생성하고, 생성된 SQL이 정의의 컬럼·정렬과 맞지 않으면 정의의 계산식으로 만든 SQL로 대체합니다.
- 정의에 "계산 불가"로 적힌 지표(OPS, 출루율, 장타율, WAR, wRC+)와 사전에 없는 지표의 순위 질문은 거절합니다.
- 알려진 한계: 구단 조건("삼성 타자 중"), 타자의 삼진, 승·세이브 같은 사전에 없는 개인 성적, "~이랑" 같은 조사는 아직 처리하지 못합니다.
