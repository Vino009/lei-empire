export function formatPrice(amount: number | null | undefined): string {
  if (amount == null) return "Prix sur demande";
  return `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;
}

export function formatBeninPhone(number: string | undefined): string {
  if (!number) return "";
  const digits = number.replace(/^229/, "");
  const groups = digits.match(/.{1,2}/g) ?? [digits];
  return `+229 ${groups.join(" ")}`;
}

export function formatRelativeTime(isoDate: string | null | undefined): string {
  if (!isoDate) return "";
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "à l'instant";
  if (minutes < 60) return `il y a ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `il y a ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `il y a ${days} j`;
  return formatDate(isoDate);
}

export function formatDate(isoDate: string | null | undefined): string {
  if (!isoDate) return "";
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(isoDate)
  );
}
