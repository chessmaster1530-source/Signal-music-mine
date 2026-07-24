export default function HomeError({ message }: { message: string }) {
  return (
    <div className="px-5 md:px-8 py-16 max-w-xl">
      <p className="font-mono text-xs uppercase tracking-widest text-magenta mb-3">
        Нужна настройка
      </p>
      <h1 className="font-display text-2xl font-bold text-ink mb-4">
        Подключи бесплатный источник музыки
      </h1>
      <p className="text-sm text-muted leading-relaxed mb-4">{message}</p>
      <ol className="text-sm text-ink space-y-2 list-decimal list-inside leading-relaxed">
        <li>
          Зайди на{' '}
          <span className="text-lime font-mono">devportal.jamendo.com</span> и зарегистрируй
          бесплатное приложение.
        </li>
        <li>Скопируй свой Client ID.</li>
        <li>
          Создай файл <span className="font-mono text-lime">.env.local</span> в корне проекта и
          добавь строку:
        </li>
      </ol>
      <pre className="mt-3 bg-elevated border border-line p-3 text-xs font-mono text-lime overflow-x-auto">
        NEXT_PUBLIC_JAMENDO_CLIENT_ID=твой_client_id
      </pre>
      <p className="text-xs text-muted mt-4">
        После этого перезапусти <span className="font-mono">npm run dev</span> — и на главной
        появятся реальные бесплатные треки.
      </p>
    </div>
  );
}
