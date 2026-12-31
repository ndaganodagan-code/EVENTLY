// Mobile money through Nylon Pay. Answers are asked for here, never taken from a webhook or the browser.
const {createNylonPay, parseError} = require("./vendor/nylonpay");
const val = k => (process.env[k] || "").trim();   // a pasted key can end in a line break
const ready = () => val("NYLONPAY_API_KEY").startsWith("npk_") && val("NYLONPAY_API_SECRET").startsWith("nps_");
const nylon = () => createNylonPay({apiKey:val("NYLONPAY_API_KEY"), apiSecret:val("NYLONPAY_API_SECRET"), timeoutMs:25000, maxRetries:1, maxPollAttempts:1});   // the page and the webhook follow the payment

// {state:"paid", amount, test, tid} | {state:"failed", why} | {state:"missing"} | {state:"pending"}
async function check(reference){
  const res = await nylon().getStatus({reference});
  if (res.isErr) return {state:parseError(res.error).reason === "NOT_FOUND" ? "missing" : "pending"};
  const s = res.value;
  if (s.status === "successful" && s.currency === "UGX") {
    // Only the full record says whether this was a sandbox payment. The key's prefix doesn't.
    const tx = await nylon().getTransaction({reference});
    return tx.isErr ? {state:"pending"} : {state:"paid", amount:Math.round(Number(s.amount)), tid:s.operatorTid || null, test:tx.value.mode !== "live"};
  }
  return s.status === "failed" || s.status === "cancelled" ? {state:"failed", why:s.failureReason || "The payment was not completed"} : {state:"pending"};
}
// Sends the prompt to the phone. Returns "" or why it was refused.
async function collect({amount, reference, name, phone, description}){
  let failure = null;
  try {
    const payment = await nylon().collectPayment({amount, currency:"UGX", reference, method:"mobileMoney", customer:{name, phoneNumber:"+" + phone}, description});
    failure = await new Promise(resolve => {
      const t = setTimeout(() => resolve(null), 400);   // a refused payment reports its error straight away
      payment.once("error", e => { clearTimeout(t); resolve({message:String(e.error || "Payment refused"), category:e.category || ""}); }); });
  } catch(e) { const p = parseError(e instanceof Error ? e.message : String(e)); failure = {message:p.message, category:p.category}; }
  if (!failure) return "";
  console.error("collectPayment", failure.category, failure.message);
  // After a timeout the prompt may still have gone out, so ask before giving the tickets back.
  if (["auth", "validation", "limit", "rate_limit", "account", "provider"].includes(failure.category) || (await check(reference)).state === "missing") return failure.message || "Payment refused";
  return "";
}
module.exports = {ready, check, collect};
