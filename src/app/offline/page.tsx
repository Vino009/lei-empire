export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold text-neutral-900">Vous êtes hors connexion</h1>
      <p className="mt-2 max-w-sm text-neutral-500">
        Cette page n&apos;a pas encore été visitée et nécessite une connexion internet. Les pages
        du catalogue déjà consultées restent disponibles hors-ligne.
      </p>
    </div>
  );
}
