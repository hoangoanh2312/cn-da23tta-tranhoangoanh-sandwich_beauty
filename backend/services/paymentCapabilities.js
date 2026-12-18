const { isConfigured: isZalopayConfigured } = require('./zalopayService');
/** Read-only payment readiness: never send bank account data or gateway keys to the browser. */
const isHttps = value => { try { return new URL(value).protocol === 'https:'; } catch { return false; } };
const bankReady = (env = process.env) => /^[A-Z0-9]{2,20}$/i.test((env.BANK_CODE || '').trim())
  && /^\d{6,20}$/.test((env.BANK_ACCOUNT_NO || '').trim())
  && Boolean((env.BANK_ACCOUNT_NAME || '').trim())
  && (env.BANK_ACCOUNT_NAME || '').trim().length <= 100
  && !/[\x00-\x1f\x7f]/.test(env.BANK_ACCOUNT_NAME || '');
const zalopayMode = (env = process.env) => {
  if (!isZalopayConfigured(env)) return 'unavailable';
  const sandbox = /sb-openapi\.zalopay\.vn/i.test(env.ZALOPAY_ENDPOINT || 'https://sb-openapi.zalopay.vn/v2');
  // Production mặc định khóa sandbox (tiền thử). Bản demo trên host có thể bật bằng ALLOW_ZALOPAY_SANDBOX=true.
  if (env.NODE_ENV === 'production' && sandbox && env.ALLOW_ZALOPAY_SANDBOX !== 'true') return 'unavailable';
  return sandbox ? 'sandbox' : 'live';
};
const paymentCapabilities = (env = process.env) => ({
  COD: { available: true, mode: 'manual' },
  BANK_TRANSFER: { available: bankReady(env), mode: 'manual_verification' },
  ZALOPAY: { available: zalopayMode(env) !== 'unavailable', mode: zalopayMode(env) },
});
module.exports = { paymentCapabilities, bankReady, zalopayMode };
