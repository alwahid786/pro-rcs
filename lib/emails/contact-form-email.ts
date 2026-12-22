export type ContactRequestType = "consultation" | "quote";

export const REQUEST_TYPE_LABELS: Record<ContactRequestType, string> = {
  consultation: "consultation request",
  quote: "quote request",
};

export type ContactFormEmailData = {
  requestType: ContactRequestType;
  fullName: string;
  brand?: string;
  email: string;
  phone?: string;
  locations?: string;
  market?: string;
  message: string;
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const NOT_PROVIDED = "Not provided";

// label/value rows shared by the text and HTML versions
const getRows = (data: ContactFormEmailData): [string, string][] => [
  ["Name", data.fullName],
  ["Restaurant / brand", data.brand || NOT_PROVIDED],
  ["Email", data.email],
  ["Phone", data.phone || NOT_PROVIDED],
  ["Locations today", data.locations || NOT_PROVIDED],
  ["Wants to grow in", data.market || NOT_PROVIDED],
];

export const buildContactFormEmailSubject = ({ requestType, fullName, brand }: ContactFormEmailData) =>
  `New ${REQUEST_TYPE_LABELS[requestType]} from ${fullName}${brand ? ` (${brand})` : ""}`;

export const buildContactFormEmailText = (data: ContactFormEmailData) =>
  [
    `New ${REQUEST_TYPE_LABELS[data.requestType]} for PRO RCS`,
    "",
    ...getRows(data).map(([label, value]) => `${label}: ${value}`),
    "",
    "What they're trying to solve:",
    data.message,
    "",
    "Sent from the PRO RCS website.",
  ].join("\n");

export const buildContactFormEmailHtml = (data: ContactFormEmailData) => {
  const submittedAt = new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
  const rows = getRows(data)
    .map(
      ([label, value]) => `
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e6e3dc;font-size:13px;color:#55524c;width:42%;">${escapeHtml(label)}</td>
              <td style="padding:10px 0;border-bottom:1px solid #e6e3dc;font-size:14px;color:#111111;font-weight:600;">${escapeHtml(value)}</td>
            </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New ${REQUEST_TYPE_LABELS[data.requestType]}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f3f2ed;font-family:Arial,Helvetica,sans-serif;color:#111111;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f3f2ed;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="background-color:#111111;padding:28px 32px;">
                <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#f2b233;font-weight:700;">PRO RCS</p>
                <h1 style="margin:0;font-size:24px;line-height:1.25;font-weight:800;color:#ffffff;">New ${REQUEST_TYPE_LABELS[data.requestType]}</h1>
                <p style="margin:10px 0 0;font-size:13px;color:rgba(255,255,255,0.7);">Submitted ${escapeHtml(submittedAt)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px 8px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">${rows}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 32px;">
                <p style="margin:0 0 8px;font-size:13px;color:#55524c;">What they're trying to solve</p>
                <p style="margin:0;padding:16px;background-color:#f3f2ed;border-radius:12px;font-size:14px;line-height:1.6;color:#111111;">${escapeHtml(data.message).replace(/\n/g, "<br />")}</p>
                <p style="margin:24px 0 0;font-size:13px;color:#55524c;">Reply to this email to reach ${escapeHtml(data.fullName)} directly.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};
