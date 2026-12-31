# 시작하기

로컬에서 E1I4-FE를 실행하고 개발하는 방법입니다.

## 준비물

- Node.js 24: 버전은 `.nvmrc`에 적혀 있습니다. nvm을 쓰면 `nvm use`로 맞출 수 있습니다.
- pnpm 10: 버전은 `package.json`의 `packageManager`에 고정되어 있습니다.

## 설치

```bash
pnpm install
```

## 환경 변수

`.env.example`을 복사해 `.env`를 만들고 값을 채웁니다.

```bash
cp .env.example .env
```

| 변수                | 설명                                         |
| ------------------- | -------------------------------------------- |
| `VITE_API_BASE_URL` | API 서버 주소. `http://<호스트>:<포트>` 형식 |

- `.env`는 커밋하지 않습니다. 새 환경 변수를 추가하면 `.env.example`에도 이름을 추가합니다. 값은 비워 둡니다.
- 브라우저 코드에서 쓰는 변수는 이름이 `VITE_`로 시작해야 합니다.
- `VITE_` 변수는 빌드 결과에 그대로 들어가 누구나 볼 수 있습니다. 비밀값을 넣지 않습니다.

## 실행

```bash
pnpm dev
```

## 자주 쓰는 명령

| 명령                | 설명                                     |
| ------------------- | ---------------------------------------- |
| `pnpm dev`          | 개발 서버 실행                           |
| `pnpm build`        | 타입 검사 후 배포용 파일을 `dist`에 생성 |
| `pnpm preview`      | 빌드한 결과를 로컬에서 실행              |
| `pnpm test`         | 테스트 실행                              |
| `pnpm test:watch`   | 파일이 바뀔 때마다 테스트 다시 실행      |
| `pnpm lint`         | oxlint로 코드 검사                       |
| `pnpm typecheck`    | TypeScript 타입 검사                     |
| `pnpm format`       | Prettier로 코드 형식 자동 정리           |
| `pnpm format:check` | 형식이 맞는지 검사만 하고 고치지는 않음  |

## 코드 형식과 lint

- 형식은 Prettier가 맞춥니다. Tailwind 클래스 순서도 함께 정렬합니다.
- 형식이 어긋나면 CI가 실패합니다. 커밋하기 전에 `pnpm format`을 실행하세요.
- 에디터에 Prettier 확장을 설치하고 저장할 때 정리되게 해 두면 편합니다.

## 테스트

Vitest와 Testing Library를 씁니다.

- 테스트 파일은 대상 파일 옆에 `<이름>.test.tsx`로 둡니다. (예: `src/app/App.test.tsx`)
- `describe`, `test`, `expect`는 `vitest`에서 직접 import합니다.

## CI

PR을 올리면 아래 순서로 검사합니다. 로컬에서 같은 명령으로 미리 확인할 수 있습니다.

1. `pnpm format:check`
2. `pnpm lint`
3. `pnpm typecheck`
4. `pnpm test`
5. `pnpm build`
