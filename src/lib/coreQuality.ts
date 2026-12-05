export function finiteNumber(value: string, label: string, minimum = 0): number {
  const result = Number(value);
  if (!value.trim() || !Number.isFinite(result) || result < minimum) throw Error(label + " must be a finite number of at least " + minimum + ".");
  return result;
}
export function fitDimensions(width: number, height: number, target: string) {
  const size = finiteNumber(target, "Longest edge", 1);
  if (!Number.isInteger(size) || size > 4096 || !Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1) throw Error("Use a whole-number longest edge from 1 to 4096 pixels.");
  const ratio = size / Math.max(width, height);
  return { width: Math.max(1, Math.round(width * ratio)), height: Math.max(1, Math.round(height * ratio)) };
}
export function calculateCore(slug: string, amount: string, rate: string, years: string): string {
  const p = finiteNumber(amount, "Amount");
  const percent = finiteNumber(rate, "Rate");
  if (p > 1e15 || percent > 10000) throw Error("Input is outside the supported range.");
  const r = percent / 1200;
  const money = (v: number) => {
    if (!Number.isFinite(v) || Math.abs(v) > 1e18) throw Error("Result is outside the supported range.");
    return v.toFixed(2);
  };
  if (slug === "percentage-calculator") return money(p * percent / 100) + " is " + percent + "% of " + p + ".";
  if (slug === "gst-calculator") {
    const tax = p * percent / 100;
    return "GST: ₹" + money(tax) + "\nTotal including GST: ₹" + money(p + tax) + "\nTax-exclusive input; use the applicable GST rate.";
  }
  const y = finiteNumber(years, "Years");
  const m = Math.round(y * 12);
  if (y > 100 || m < 1 || Math.abs(y * 12 - m) > 0.000001) throw Error("Enter a term corresponding to 1–1200 whole months (years = months ÷ 12).");
  if (slug === "emi-loan-calculator") {
    const emi = r === 0 ? p / m : p * r / -Math.expm1(-m * Math.log1p(r));
    return "Monthly EMI: ₹" + money(emi) + "\nTotal repayment: ₹" + money(emi*m) + "\nTotal interest: ₹" + money(emi*m-p) + "\nFixed nominal annual rate, monthly payments; excludes fees.";
  }
  if (slug === "sip-mutual-fund-calculator") {
    const invested = p * m;
    const value = r === 0 ? invested : p * Math.expm1(m * Math.log1p(r)) / r * (1+r);
    return "Estimated value: ₹" + money(value) + "\nInvested: ₹" + money(invested) + "\nEstimated gain: ₹" + money(value-invested) + "\nBeginning-of-month contributions; returns are not guaranteed.";
  }
  if (slug === "compound-interest-fd-calculator") {
    const value = p * Math.exp(m * Math.log1p(r));
    return "Estimated maturity: ₹" + money(value) + "\nPrincipal: ₹" + money(p) + "\nInterest: ₹" + money(value-p) + "\nMonthly compounding at the entered nominal annual rate; excludes tax and fees.";
  }
  throw Error("Unsupported calculation.");
}
export function engagementRate(followers: string, likes: string, comments: string): number {
  const f = finiteNumber(followers, "Followers", 1), l = finiteNumber(likes, "Likes"), c = finiteNumber(comments, "Comments");
  if (![f,l,c].every(Number.isSafeInteger)) throw Error("Enter whole-number counts.");
  return (l+c)/f*100;
}
export function captionDraft(topic: string, tone: string, platform: string): string {
  const subject = topic.trim();
  if (!subject) throw Error("Enter a topic or campaign keyword.");
  if (subject.length > 180) throw Error("Use a topic of 180 characters or fewer.");
  if (tone === "Professional tone") return "A closer look at " + subject + ".\nWhat questions would help you evaluate it? Share your priorities below.";
  if (tone === "Playful tone") return "Let's talk " + subject + "!\nWhat would you try first? Tell us in the comments.";
  return platform === "facebook-post-ad-copy-generator" ? "Exploring " + subject + "?\nLearn more and decide whether it fits your needs." : "Today's topic: " + subject + ".\nWhat has worked for you? Share your experience below.";
}
export function uniqueOutputName(name: string, used: Set<string>): string {
  const safe = name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_");
  const dot = safe.lastIndexOf(".");
  const stem = dot > 0 ? safe.slice(0,dot) : safe, ext = dot > 0 ? safe.slice(dot) : "";
  let candidate = safe, i = 2;
  while (used.has(candidate.toLowerCase())) candidate = stem + "-" + i++ + ext;
  used.add(candidate.toLowerCase());
  return candidate;
}
