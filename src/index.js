// Polish PESEL validation and decoding.
const WEIGHTS = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3];
const CENTURY = { 0: 1900, 1: 2000, 2: 2100, 3: 2200, 4: 1800 };

export function validatePesel(value) {
  const s = value.replace(/ /g, "");
  if (!/^[0-9]{11}$/.test(s)) return { valid: false, reason: "must be 11 digits" };
  const nums = s.split("").map(Number);
  const sum = nums.slice(0, 10).reduce((a, n, i) => a + n * WEIGHTS[i], 0);
  const check = (10 - (sum % 10)) % 10;
  if (check !== nums[10]) return { valid: false, reason: "check digit does not match", expected_check: check };
  const monthRaw = nums[2] * 10 + nums[3];
  const century = CENTURY[Math.floor(monthRaw / 20)];
  const month = monthRaw % 20;
  const day = nums[4] * 10 + nums[5];
  const year = century + nums[0] * 10 + nums[1];
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) {
    return { valid: false, reason: "not a real calendar date" };
  }
  const iso = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { valid: true, reason: null, birth_date: iso, sex: nums[9] % 2 ? "M" : "F" };
}
