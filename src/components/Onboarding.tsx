import React, { useState } from 'react';
import { store } from '../lib/store';
import { notify } from '../lib/reminders/notify';
import { markOnboarded } from '../lib/onboarding';
import BrandMark from './BrandMark';
import { Button, Icon, Toggle, type IconName } from './ui';


const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'wave', title: 'Lower stress', text: 'Box and triangle breathing calm your body in minutes.' },
  { icon: 'leaf', title: 'Steady emotions', text: 'A daily pause makes it easier to respond, not react.' },
  { icon: 'focus', title: 'A focused mind', text: 'Short, quiet sessions with gentle bells and no distractions.' },
];

const TIMES = [
  { value: '07:00', label: 'Morning', hint: '7:00' },
  { value: '13:00', label: 'Midday', hint: '13:00' },
  { value: '21:00', label: 'Evening', hint: '21:00' },
];

/**
 * First-run welcome: what the app does, that no account is needed, and an
 * optional daily reminder (the notification permission is only asked here,
 * when the person chooses to turn reminders on).
 */
const Onboarding: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const existing = store.getState().settings.reminders;
  const [step, setStep] = useState<0 | 1>(0);
  const [time, setTime] = useState(existing.meditation.time || '07:00');
  const [breathing, setBreathing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [denied, setDenied] = useState(false);

  const finish = () => { markOnboarded(); onDone(); };

  const next = () => {
    // Someone who already set reminders up (e.g. on another device) skips that step
    if (existing.meditation.enabled || existing.breathing.enabled) finish();
    else setStep(1);
  };

  const enableReminders = async () => {
    setBusy(true);
    let perm = await notify.permission();
    if (perm === 'prompt') perm = await notify.request();
    setBusy(false);
    if (perm === 'denied') { setDenied(true); return; }
    store.updateSettings({
      reminders: {
        ...existing,
        meditation: { ...existing.meditation, enabled: true, time },
        breathing: { ...existing.breathing, enabled: breathing },
      },
    });
    finish();
  };

  return (
    <div
      className="fixed inset-0 z-[250] bg-bg overflow-y-auto animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Meditation"
    >
      <div
        className="mx-auto max-w-[440px] min-h-full px-7 flex flex-col"
        style={{
          paddingTop: 'calc(env(safe-area-inset-top, 0px) + 32px)',
          paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 28px)',
        }}
      >
        {/* Progress dots */}
        <div className="flex justify-center gap-1.5 mb-7" aria-hidden="true">
          {[0, 1].map(i => (
            <span key={i} className={`h-1 rounded-full transition-all ${i === step ? 'w-6 bg-ink2/70' : 'w-1.5 bg-line/25'}`} />
          ))}
        </div>

        {step === 0 ? (
          <div className="flex-1 flex flex-col animate-fade-in" key="welcome">
            <BrandMark variant="stacked" />
            <h1 className="mt-7 text-[26px] leading-snug font-light text-ink2 text-center">
              A calmer mind,<br />a few minutes a day.
            </h1>
            <ul className="mt-6 flex flex-col gap-2.5">
              {BENEFITS.map(b => (
                <li key={b.title} className="flex items-start gap-3.5 rounded-2xl bg-surface border border-line/10 px-4 py-3">
                  <span className="w-9 h-9 rounded-xl bg-bg border border-line/10 flex items-center justify-center text-muted flex-shrink-0">
                    <Icon name={b.icon} size={18} />
                  </span>
                  <span>
                    <span className="block text-[15px] text-ink2">{b.title}</span>
                    <span className="block mt-0.5 text-[13px] text-muted leading-relaxed">{b.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] text-muted text-center leading-relaxed">
              No account needed. Everything stays on this device unless you choose to sign in and sync.
            </p>
            <div className="flex-1 min-h-6" />
            <Button id="onboarding-continue" variant="primary" size="lg" block onClick={next}>CONTINUE</Button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col animate-fade-in" key="reminder">
            <span className="self-center w-16 h-16 rounded-full bg-surface border border-line/15 flex items-center justify-center text-muted">
              <Icon name="bell" size={28} />
            </span>
            <h1 className="mt-6 text-[26px] leading-snug font-light text-ink2 text-center">When would you like to meditate?</h1>
            <p className="mt-3 text-[13px] text-muted text-center leading-relaxed">
              One quiet reminder a day helps the habit stick. It’s skipped on days you’ve already practised.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Reminder time">
              {TIMES.map(t => {
                const on = t.value === time;
                return (
                  <button
                    key={t.value}
                    role="radio"
                    aria-checked={on}
                    onClick={() => setTime(t.value)}
                    className={`h-16 rounded-2xl border flex flex-col items-center justify-center transition-colors ${
                      on ? 'bg-ink2 border-ink2 text-bg' : 'bg-surface border-line/15 text-ink2'
                    }`}
                  >
                    <span className="text-sm font-medium">{t.label}</span>
                    <span className={`text-xs tabular-nums ${on ? 'text-bg/70' : 'text-muted'}`}>{t.hint}</span>
                  </button>
                );
              })}
            </div>
            <label className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-surface border border-line/10 px-4 h-14">
              <span className="text-sm text-ink2">Or pick a time</span>
              <input
                type="time"
                value={time}
                onChange={e => e.target.value && setTime(e.target.value)}
                className="h-10 px-3 rounded-xl bg-bg border border-line/15 text-sm text-ink2 outline-none tabular-nums"
                aria-label="Reminder time"
              />
            </label>
            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-surface border border-line/10 px-4 py-3.5">
              <span className="flex-1">
                <span className="block text-sm text-ink2">Breathing break</span>
                <span className="block mt-0.5 text-xs text-muted">A short reset at 15:00 on weekdays</span>
              </span>
              <Toggle label="Breathing break" checked={breathing} onChange={setBreathing} />
            </div>

            {denied && (
              <p className="mt-4 text-[13px] text-danger text-center leading-relaxed" role="alert">
                Notifications are blocked. You can allow them later in your device settings, then turn reminders on in Profile.
              </p>
            )}

            <div className="flex-1 min-h-8" />
            <Button id="onboarding-reminders" variant="primary" size="lg" block icon="bell" disabled={busy}
              onClick={denied ? finish : enableReminders}>
              {denied ? 'CONTINUE' : busy ? 'ONE MOMENT…' : 'REMIND ME DAILY'}
            </Button>
            {!denied && (
              <button onClick={finish} className="mt-3 h-11 text-sm text-muted hover:text-ink2">Not now</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
