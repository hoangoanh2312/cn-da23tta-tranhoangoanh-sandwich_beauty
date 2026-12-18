/**
 * Lấy GMAIL_REFRESH_TOKEN để backend gửi email qua Gmail API (không cần cổng SMTP).
 * Chạy trên máy: node scripts/gmailAuthorize.js  -> mở trình duyệt, đăng nhập Gmail gửi thư, bấm Cho phép.
 * Yêu cầu: đã bật Gmail API và thêm http://localhost:5055/oauth2callback vào Authorized redirect URIs
 * của OAuth client (GOOGLE_CLIENT_ID trong backend/.env). Quyền xin là gmail.send: chỉ gửi, không đọc hộp thư.
 */
require("dotenv").config({ quiet: true, path: require("path").join(__dirname, "..", ".env") });
const http = require("http");
const { exec } = require("child_process");
const { OAuth2Client } = require("google-auth-library");

const PORT = 5055;
const REDIRECT = `http://localhost:${PORT}/oauth2callback`;
const clientId = (process.env.GMAIL_CLIENT_ID || process.env.GOOGLE_CLIENT_ID || "").trim();
const clientSecret = (process.env.GMAIL_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET || "").trim();
if (!clientId || !clientSecret) { console.error("Thiếu GOOGLE_CLIENT_ID hoặc GOOGLE_CLIENT_SECRET trong backend/.env"); process.exit(1); }

const client = new OAuth2Client(clientId, clientSecret, REDIRECT);
const url = client.generateAuthUrl({
  access_type: "offline", prompt: "consent",
  scope: ["https://www.googleapis.com/auth/gmail.send"],
  login_hint: (process.env.SMTP_USER || "").trim() || undefined,
});

const server = http.createServer(async (req, res) => {
  const query = new URL(req.url, REDIRECT).searchParams;
  if (!req.url.startsWith("/oauth2callback")) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  if (query.get("error")) {
    res.end(`<h2>Không được cấp quyền: ${query.get("error")}</h2>`);
    console.error(`Google trả về lỗi: ${query.get("error")}`);
    return server.close();
  }
  try {
    const { tokens } = await client.getToken(query.get("code"));
    if (!tokens.refresh_token) throw new Error("Google không trả refresh_token. Gỡ quyền ứng dụng tại https://myaccount.google.com/permissions rồi chạy lại.");
    res.end("<h2>Đã lấy được mã. Quay lại cửa sổ dòng lệnh để chép GMAIL_REFRESH_TOKEN.</h2>");
    console.log("\nThành công. Thêm dòng sau vào biến môi trường trên Render (và backend/.env nếu muốn dùng trên máy):\n");
    console.log(`GMAIL_REFRESH_TOKEN=${tokens.refresh_token}\n`);
  } catch (error) {
    res.end(`<h2>Lỗi: ${error.message}</h2>`);
    console.error(`Lỗi đổi mã: ${error.response?.data?.error_description || error.message}`);
  }
  server.close();
});

server.listen(PORT, () => {
  console.log("Mở liên kết sau trong trình duyệt (đang tự mở), đăng nhập Gmail gửi thư và bấm Cho phép:\n");
  console.log(url + "\n");
  const opener = process.platform === "win32" ? `start "" "${url}"` : process.platform === "darwin" ? `open "${url}"` : `xdg-open "${url}"`;
  exec(opener, () => {});
});
