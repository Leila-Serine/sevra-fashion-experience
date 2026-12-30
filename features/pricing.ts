// Fictional units per euro. Convert once per piece before multiplying quantities.
export const currencies = [
  { value: "DZD", label: "Algerian Dinar", country: "Algeria", rate: 150 },
  { value: "EUR", label: "Euro", rate: 1 },
  { value: "USD", label: "US Dollar", rate: 1.1 },
  { value: "GBP", label: "Pound Sterling", rate: 0.86 },
];
export function pricing(code: string) {
  const currency = currencies.find((c) => c.value === code) ?? currencies[0];
  const format = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currency.value,
  });
  const display = (minor: number) =>
    currency.value === "DZD"
      ? (minor / 100).toLocaleString("en-GB").replaceAll(",", " ") + " DA"
      : format.format(minor / 100);
  const unit = (dzd: number) =>
    Math.round((dzd * currency.rate * 100) / currencies[0].rate);
  return {
    display,
    unit,
    money: (dzd: number, qty = 1) => display(unit(dzd) * qty),
  };
}
