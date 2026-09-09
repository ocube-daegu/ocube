---
name: contact-static-hosting
description: Choose and implement a contact-form delivery method for a statically hosted website without implying that frontend code can securely send email by itself.
---

# 정적 사이트 문의 폼

## 방식 선택

- frontend 코드만으로 메일 서버 인증 정보를 안전하게 보관하거나 신뢰성 있게 메일을 발송할 수 있다고 설명하지 않는다.
- 정적 사이트의 최소 구현은 validation 후 `mailto:`로 사용자의 메일 앱을 여는 방식이다.
- 브라우저에서 직접 전송해야 하면 카페24 PHP endpoint, serverless function 또는 검증된 form service가 필요하다.
- 기존 운영 사이트가 있다면 Network 요청, form action과 응답을 확인해 현재 방식을 먼저 파악한다.

## 구현

- `mailto:` 방식은 수신자, 제목과 본문을 URL encode하고 사용자의 메일 앱 설정이 필요하다는 한계를 명시한다.
- 서버 전송 방식은 수신 주소를 client 입력에서 받지 말고 server에서 고정한다.
- 입력 validation, spam 방지, rate limit, 개인정보 안내와 성공·실패 상태를 포함한다.
- API key와 SMTP password를 client bundle 또는 public 환경 변수에 넣지 않는다.
- submit button의 중복 실행, keyboard 사용과 `aria-live` 상태 안내를 확인한다.

## 검증

- 빈 값, 잘못된 이메일, 긴 본문과 한글·영문 문자를 테스트한다.
- 정적 production build에서 선택한 방식이 실제 호스팅 제약과 호환되는지 확인한다.
- `mailto:`는 메일 앱 실행까지, server 방식은 실제 수신까지를 완료 기준으로 구분한다.
