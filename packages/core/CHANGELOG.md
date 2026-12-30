# CHANGELOG (foundation)

## 2.0.2

### Patch Changes

- [e5ecc7865e42b40667ed598e7835af537d52b8b9](https://github.com/blue45f/orbit-ui/commit/e5ecc7865e42b40667ed598e7835af537d52b8b9): 런타임 의존성 최소 버전 범위를 업데이트했습니다 (`tailwind-merge ^3.7.3`).

## 2.0.1

### Patch Changes

- Radix UI 의존성을 업데이트하고 Eclipse 테마의 Babel 런타임과 Tiptap 편집기 의존성을 최신 패치 버전으로 맞춥니다. 공개 컴포넌트 API는 유지합니다.

## 2.0.0

### Patch Changes

- [e95269398f5cb086088c7d126e22c1959f270393](https://github.com/blue45f/orbit-ui/commit/e95269398f5cb086088c7d126e22c1959f270393): Remove the unused `framer-motion` dependency (no import sites). The standard animation library is `motion`; reintroduce it only when actually used.
