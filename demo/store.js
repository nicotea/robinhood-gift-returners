// Brains. loadAccount restores the wallet. tip returns mass gained; toggleSubscription returns the new state.
export function loadAccount(creators) {
  let account = { balance: 75, subs: [] };
  try {
    const data = JSON.parse(localStorage.getItem("onlyflakes.wallet"));
    if (
      data &&
      Number.isSafeInteger(data.balance) &&
      data.balance >= 0 &&
      Array.isArray(data.subs)
    )
      account = {
        balance: data.balance,
        subs: data.subs.filter((id) => creators.some((c) => c.id === id)),
      };
  } catch {}

  return account;
}
function save(account) {
  try {
    localStorage.setItem("onlyflakes.wallet", JSON.stringify(account));
  } catch {}
}

export function canTip(account, c) {
  return c.mass > 0 && c.mass < 100 && account.balance >= 1;
}
export function tip(account, c) {
  if (!canTip(account, c)) return 0;
  const gained = Math.min(9, 100 - c.mass);
  c.mass += gained;
  account.balance--;
  save(account);
  return gained;
}
export function toggleSubscription(account, id) {
  const sub = !account.subs.includes(id);
  account.subs = sub
    ? [...account.subs, id]
    : account.subs.filter((other) => other !== id);
  save(account);
  return sub;
}
