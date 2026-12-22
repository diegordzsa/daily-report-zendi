// Pasa a EUR los importes de las cuentas en USD. Los conteos (impresiones,
// clicks, compras) no llevan moneda y no se tocan.
const MONEY_FIELDS = ['spend', 'cpc', 'cpm'];

export function convertMetaRowsToEur(rows, accounts, accountInfos, eurToUsd) {
  const usdLabels = new Set(
    accounts.filter((a, i) => accountInfos[i]?.currency === 'USD').map(a => a.label)
  );
  if (usdLabels.size === 0) return rows;
  console.log(`[Currency] USD→EUR a ${eurToUsd} para: ${[...usdLabels].join(', ')}`);

  return rows.map(row => {
    if (!usdLabels.has(row.account)) return row;
    const out = { ...row };
    for (const key of Object.keys(out)) {
      if (MONEY_FIELDS.includes(key) || key.startsWith('action_values_')) {
        out[key] = out[key] / eurToUsd;
      }
    }
    return out;
  });
}
