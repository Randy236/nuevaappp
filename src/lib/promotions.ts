/** Promociones visibles para un usuario registrado (y cumpleaños próximos). */
export function isBirthdaySoon(birthday: Date, withinDays = 30) {
  const now = new Date();
  const thisYear = new Date(now.getFullYear(), birthday.getMonth(), birthday.getDate());
  if (thisYear < now) {
    thisYear.setFullYear(now.getFullYear() + 1);
  }
  const diffMs = thisYear.getTime() - now.getTime();
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return days >= 0 && days <= withinDays;
}

export function formatShortDate(date: Date) {
  return date.toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
