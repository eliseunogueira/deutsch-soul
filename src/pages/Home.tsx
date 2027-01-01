export function Home() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-4">
          Deutsch Soul
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
          Aprenda alemão com frases práticas e pronúncia natural
        </p>
      </header>

      {/* Main Menu - Simplified */}
      <nav className="space-y-4">
        {/* Lições Card */}
        <div className="rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 hover:shadow-md transition-shadow duration-200">
          <button
            className="w-full inline-flex items-center justify-center rounded-xl bg-[var(--color-brand)] px-5 py-3 text-sm font-medium text-white hover:bg-[var(--color-brand-dark)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
            onClick={() => {
              window.location.hash = '/lessons';
              window.dispatchEvent(new Event('hashchange'));
            }}
          >
            📚 Lições
          </button>
          <p className="text-sm text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] mt-2">
            Comece com cumprimentos, números e expressões básicas
          </p>
        </div>

        {/* Progresso Card */}
        <div className="rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 hover:shadow-md transition-shadow duration-200">
          <button
            className="w-full inline-flex items-center justify-center rounded-xl bg-[var(--color-brand)] px-5 py-3 text-sm font-medium text-white hover:bg-[var(--color-brand-dark)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
            onClick={() => {
              window.location.hash = '/progress';
              window.dispatchEvent(new Event('hashchange'));
            }}
          >
            📊 Progresso
          </button>
          <p className="text-sm text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] mt-2">
            Veja seu progresso e próximas revisões
          </p>
        </div>

        {/* Laboratório de Pronúncia Card */}
        <div className="rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 hover:shadow-md transition-shadow duration-200">
          <button
            className="w-full inline-flex items-center justify-center rounded-xl bg-[var(--color-brand)] px-5 py-3 text-sm font-medium text-white hover:bg-[var(--color-brand-dark)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
            onClick={() => {
              window.location.hash = '/pronunciation/home';
              window.dispatchEvent(new Event('hashchange'));
            }}
          >
            🔊 Laboratório de Pronúncia
          </button>
          <p className="text-sm text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] mt-2">
            Pratique fonemas e escute exemplos nativos
          </p>
        </div>
      </nav>

      {/* Footer */}
      <footer className="text-center text-xs text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] pt-8 mt-12 border-t border-neutral-200/60 dark:border-neutral-800">
        <p>Deutsch Soul - Learn German through practical sentences</p>
      </footer>
    </main>
  );
}