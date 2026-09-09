import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { smtpConfig, getRecipientsByInquiryType } from "@/config/smtp";

interface ContactRequestBody {
  inquiryType?: string;
  inquiryTypeLabel?: string;
  name?: string;
  email?: string;
  message?: string;
  privacyConsent?: boolean;
}

export async function POST(request: Request) {
  try {
    const body: ContactRequestBody = await request.json();
    const { inquiryType, inquiryTypeLabel, name, email, message, privacyConsent } = body;

    // 1. 유효성 검증
    if (!inquiryType?.trim() || !name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "필수 입력 항목이 누락되었습니다." }, { status: 400 });
    }

    if (!privacyConsent) {
      return NextResponse.json(
        { error: "개인정보 수집 및 이용에 동의해야 합니다." },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json({ error: "유효하지 않은 이메일 형식입니다." }, { status: 400 });
    }

    // 2. SMTP 설정 로딩 (src/config/smtp.ts)
    const { host, port, secure, user, pass, from } = smtpConfig;

    if (!host || !user || !pass) {
      console.error("[Contact API] SMTP 설정(host, user, pass)이 누락되었습니다.");
      return NextResponse.json(
        { error: "메일 서버 환경 설정이 완료되지 않았습니다. 관리자에게 문의해 주세요." },
        { status: 500 },
      );
    }

    // 3. 메일 발송기(Transporter) 생성
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });

    const sanitizedType = inquiryType.trim();
    const displayType = inquiryTypeLabel?.trim() || sanitizedType;
    const sanitizedName = name.trim();
    const sanitizedEmail = email.trim();
    const sanitizedMessage = message.trim();
    const receivedAt = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });

    const escapeHtml = (str: string) =>
      str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const escapedType = escapeHtml(displayType);
    const escapedName = escapeHtml(sanitizedName);
    const escapedEmail = escapeHtml(sanitizedEmail);
    const escapedMessage = escapeHtml(sanitizedMessage);

    const subject = `[홈페이지 문의] [${displayType}] ${sanitizedName}님의 문의가 접수되었습니다.`;

    const textContent = [
      `[오큐브 홈페이지 문의 접수]`,
      `========================================`,
      `문의 일시: ${receivedAt} (KST)`,
      `문의 유형: ${displayType}`,
      `성함 / 회사: ${sanitizedName}`,
      `회신 이메일: ${sanitizedEmail}`,
      `========================================`,
      `[문의 내용]`,
      sanitizedMessage,
      `========================================`,
      `※ 본 메일은 오큐브(OCUBE) 공식 홈페이지 문의 폼을 통해 자동 발송되었습니다.`,
    ].join("\n");

    const htmlContent = `
      <div style="background-color: #f1f5f9; padding: 40px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Pretendard', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased; line-height: 1.6;">
        <div style="max-width: 640px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -2px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">

          <!-- 상단 브랜드 헤더 -->
          <div style="background: #0f172a; padding: 28px 32px; border-bottom: 4px solid #2563eb;">
            <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #ffffff; letter-spacing: -0.02em;">
              오큐브 홈페이지 문의 접수
            </h1>
          </div>

          <!-- 본문 컨테이너 -->
          <div style="padding: 32px;">

            <!-- 접수 정보 테이블 -->
            <div style="margin-bottom: 28px;">
              <h2 style="font-size: 16px; font-weight: 700; color: #0f172a; margin: 0 0 12px; letter-spacing: -0.01em;">
                접수 상세 정보
              </h2>
              <table style="width: 100%; border-collapse: collapse; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
                <tbody>
                  <tr>
                    <th style="text-align: left; padding: 13px 18px; width: 115px; font-size: 15px; font-weight: 600; color: #475569; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">문의 유형</th>
                    <td style="padding: 13px 18px; font-size: 15.5px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                      <span style="display: inline-block; padding: 4px 12px; background-color: #eff6ff; color: #1d4ed8; font-weight: 700; font-size: 14.5px; border-radius: 6px; border: 1px solid #bfdbfe;">
                        ${escapedType}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th style="text-align: left; padding: 13px 18px; font-size: 15px; font-weight: 600; color: #475569; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">성함 / 회사</th>
                    <td style="padding: 13px 18px; font-size: 15.5px; font-weight: 600; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                      ${escapedName}
                    </td>
                  </tr>
                  <tr>
                    <th style="text-align: left; padding: 13px 18px; font-size: 15px; font-weight: 600; color: #475569; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">회신 이메일</th>
                    <td style="padding: 13px 18px; font-size: 15.5px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                      <a href="mailto:${escapedEmail}" style="color: #2563eb; font-weight: 600; text-decoration: underline;">
                        ${escapedEmail}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th style="text-align: left; padding: 13px 18px; font-size: 15px; font-weight: 600; color: #475569; background-color: #f8fafc;">접수 일시</th>
                    <td style="padding: 13px 18px; font-size: 14.5px; color: #64748b;">
                      ${receivedAt} (KST)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- 문의 내용 -->
            <div>
              <h2 style="font-size: 16px; font-weight: 700; color: #0f172a; margin: 0 0 12px; letter-spacing: -0.01em;">
                문의 내용
              </h2>
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #2563eb; border-radius: 4px 8px 8px 4px; padding: 22px 24px; font-size: 15.5px; line-height: 1.8; color: #1e293b; white-space: pre-wrap; word-break: break-word;">${escapedMessage}</div>
            </div>

          </div>

          <!-- 하단 푸터 -->
          <div style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 18px 36px; font-size: 13px; line-height: 1.6; color: #94a3b8; text-align: center;">
            <p style="margin: 0 0 4px; color: #64748b;">본 메일은 오큐브(OCUBE) 공식 홈페이지 문의 폼을 통해 자동 발송되었습니다.</p>
            <p style="margin: 0; color: #94a3b8;">담당 부서 및 담당 엔지니어 확인 후 회신을 진행해 주시기 바랍니다.</p>
          </div>

        </div>
      </div>
    `;

    const recipients = [...getRecipientsByInquiryType(sanitizedType)];

    // 4. 이메일 발송 실행
    console.log(
      `[Contact API] 발송 시도: From=${from}, To=${recipients.join(", ")}, ReplyTo="${sanitizedName}" <${sanitizedEmail}>`,
    );

    const info = await transporter.sendMail({
      from,
      to: recipients,
      replyTo: `"${sanitizedName}" <${sanitizedEmail}>`,
      subject,
      text: textContent,
      html: htmlContent,
    });

    console.log("[Contact API] 메일 발송 성공 결과:", {
      messageId: info.messageId,
      response: info.response,
      accepted: info.accepted,
      rejected: info.rejected,
    });

    return NextResponse.json({
      success: true,
      message: "문의가 성공적으로 전송되었습니다.",
    });
  } catch (error) {
    console.error("[Contact API] 메일 발송 중 오류 발생:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? `메일 전송에 실패했습니다: ${error.message}`
            : "메일 전송 처리 중 알 수 없는 오류가 발생했습니다.",
      },
      { status: 500 },
    );
  }
}
