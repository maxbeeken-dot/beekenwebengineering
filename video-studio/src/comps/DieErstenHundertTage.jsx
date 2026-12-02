// „Die ersten hundert Tage" — Säule 2 (Autonomous Recruiter).
//
// INHALTSANSPRUCH (CLAUDE.md Schritt 3a):
// · Achse SPANNEND: ein Verlauf mit offenem Ausgang. Ein neuer Mitarbeiter fängt an; der
//   Zuschauer tippt zu Beginn, ob er nach hundert Tagen noch da ist, und darf an jeder
//   Station umentscheiden. Die Auflösung kommt erst am Ende.
// · INTERAKTION IM HAUPTTEIL: an jeder der vier Stationen eine Ja/Nein-Frage mit
//   Countdown, dazu an Tag 7 die Rückfrage an den eigenen Betrieb.
//
// KEINE ERFUNDENEN ZAHLEN: Es wird keine Fluktuationsquote und keine Studie behauptet.
// Der Mechanismus wird qualitativ erzählt — Frühfluktuation entsteht aus vielen kleinen
// Momenten, nicht aus einem großen. Das ist eine Beobachtung, keine Statistik, und sie
// wird auch so formuliert.
//
// NEUES FORMAT: Hundert-Tage-Raster (10×10), das sich Feld für Feld füllt. Bisher: Karten,
// Zeitleisten, Bänder, Spalten, Suchleiste, Streichliste, Waage, Preisschild, Rangliste,
// Schiene, Tagesleiste, Tageszähler, Prüfschema, Quelltext — kein Raster.
// Bewusst anders als der Tageszähler in „Die Frist": dort eine große Zahl, hier eine
// Fläche, die sichtbar voller wird.
//
// Psychologie: OpenLoop (PFLICHT) · StepProgress (4 Stationen) · LossTag · YouAre
// · PeakFlash · LoopSeam.
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {MusicBed} from './MusicBed.jsx';
import {OpenLoop, StepProgress, LossTag, YouAre, PeakFlash, LoopSeam} from './Psych.jsx';

const C = {
  bg: '#08080b', ink: '#f6f5fa', muted: '#8b8a99', dim: '#56555f',
  violet: '#7c5cff', teal: '#34e3d0', red: '#ff5468', gold: '#f5b945', green: '#3ddc84',
  card: '#15141d', cardHi: '#1c1b26', border: '#26242f',
};
const FONT = "'Helvetica Neue','Arial',system-ui,sans-serif";

// 30 fps → 670 Frames ≈ 22,3 s
const S_LEN = 100;
const HOOK = 110, STATIONEN = 4 * S_LEN, TWIST = 100, CTA = 60;
const OPEN_Q = 'Ist er nach hundert Tagen noch da?';

const TAGE = [
  {
    tag: 1,
    titel: 'Kein Spind, kein Zugang',
    text: 'Er steht um sieben am Tor und wartet zwanzig Minuten. Sein Arbeitsplatz ist noch der von jemand anderem.',
    merkt: 'Man hat mich nicht erwartet.',
  },
  {
    tag: 7,
    titel: 'Niemand sagt ihm, was zählt',
    text: 'Er weiß nach einer Woche nicht, woran seine Arbeit gemessen wird. Er fragt zweimal. Dann nicht mehr.',
    merkt: 'Fragen kostet hier etwas.',
  },
  {
    tag: 30,
    titel: 'Das Gespräch, das ausfällt',
    text: 'Vier Wochen, kein Rückmeldegespräch. Er weiß bis heute nicht, ob er es gut macht.',
    merkt: 'Es interessiert niemanden.',
  },
  {
    tag: 100,
    titel: 'Der Anruf von woanders',
    text: 'Ein anderer Betrieb fragt an. Nicht mehr Geld – aber jemand, der ihm sagt, was ihn erwartet.',
    merkt: 'Dort weiß ich, woran ich bin.',
  },
];

// ---------- Hundert-Tage-Raster ----------
const Raster = ({bisTag}) => (
  <div style={{width: 640}}>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 8}}>
      {Array.from({length: 100}).map((_, i) => {
        const voll = i < bisTag;
        const jetzt = i === bisTag - 1;
        return (
          <div key={i} style={{
            aspectRatio: '1 / 1', borderRadius: 6, boxSizing: 'border-box',
            background: jetzt ? C.gold : voll ? `${C.teal}55` : C.cardHi,
            border: `2px solid ${jetzt ? C.gold : voll ? C.teal : C.border}`,
          }} />
        );
      })}
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 22, fontWeight: 800, color: C.dim}}>
      <span>Tag 1</span><span>Tag 100</span>
    </div>
  </div>
);

// ---------- 1) Hook ----------
const HookScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 4, fps: 30, config: {damping: 16}});
  const b = spring({frame: f - 38, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 70, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 74, gap: 24}}>
      <div style={{opacity: a, fontSize: 28, fontWeight: 900, color: C.violet, letterSpacing: 5, textTransform: 'uppercase'}}>
        Montag, 7 Uhr
      </div>
      <div style={{opacity: a, fontSize: 50, fontWeight: 900, color: C.ink, lineHeight: 1.2, maxWidth: 940}}>
        Ihr habt monatelang<br />gesucht. Heute fängt<br />er an.
      </div>
      <div style={{opacity: b, fontSize: 37, fontWeight: 900, color: C.gold, lineHeight: 1.28, maxWidth: 920}}>
        Tippe jetzt: 👇<br />Ist er in hundert Tagen noch da?
      </div>
      <div style={{opacity: b, display: 'flex', gap: 18, marginTop: 2}}>
        <div style={{
          background: C.card, border: `3px solid ${C.green}`, borderRadius: 20,
          padding: '18px 32px', fontSize: 32, fontWeight: 900, color: C.green,
        }}>Ja</div>
        <div style={{
          background: C.card, border: `3px solid ${C.red}`, borderRadius: 20,
          padding: '18px 32px', fontSize: 32, fontWeight: 900, color: C.red,
        }}>Nein</div>
      </div>
      <div style={{opacity: c, fontSize: 29, fontWeight: 800, color: C.muted, maxWidth: 880, marginTop: 4}}>
        Vier Stationen. Du darfst<br />unterwegs umentscheiden.
      </div>
      <PeakFlash at={70} color={C.gold} strength={0.13} />
    </AbsoluteFill>
  );
};

// ---------- 2) Die vier Stationen ----------
const StationenScene = () => {
  const f = useCurrentFrame();
  const idx = Math.min(TAGE.length - 1, Math.floor(f / S_LEN));
  const local = f - idx * S_LEN;
  const t = TAGE[idx];
  const vorher = idx > 0 ? TAGE[idx - 1].tag : 0;
  const bisTag = Math.round(interpolate(local, [0, 26], [vorher, t.tag], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }));
  const karte = spring({frame: local - 22, fps: 30, config: {damping: 16}});
  const merkt = spring({frame: local - 52, fps: 30, config: {damping: 15}});
  const rest = interpolate(local, [56, 92], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{alignItems: 'center', padding: '244px 46px 56px'}}>
      <StepProgress current={idx + 1} total={TAGE.length} color={C.gold} />
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', width: 950,
        minHeight: 1420, justifyContent: 'space-between', marginTop: 22,
      }}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
          <div style={{fontSize: 34, fontWeight: 900, color: C.gold, letterSpacing: 4}}>
            TAG {t.tag}
          </div>
          <Raster bisTag={bisTag} />
        </div>

        {/* Was passiert */}
        <div style={{
          width: '100%', boxSizing: 'border-box', background: C.card,
          border: `2px solid ${karte > 0.05 ? `${C.red}55` : C.border}`, borderRadius: 20,
          padding: '28px 28px', minHeight: 380,
          display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'left',
        }}>
          {karte > 0.05 ? (
            <>
              <div style={{opacity: karte, fontSize: 40, fontWeight: 900, color: C.ink, lineHeight: 1.18}}>
                {t.titel}
              </div>
              <div style={{
                opacity: karte * 0.92, transform: `translateY(${(1 - karte) * 14}px)`,
                fontSize: 32, fontWeight: 800, color: C.ink, lineHeight: 1.26, marginTop: 12,
              }}>{t.text}</div>
              {/* Was bei IHM ankommt — nicht, was gemeint war */}
              <div style={{
                opacity: merkt, marginTop: 18, paddingTop: 18, borderTop: `2px solid ${C.border}`,
                fontSize: 31, fontWeight: 900, color: C.gold, lineHeight: 1.24, fontStyle: 'italic',
              }}>„{t.merkt}"</div>
            </>
          ) : (
            <div style={{fontSize: 40, fontWeight: 900, color: C.dim, letterSpacing: 10, textAlign: 'center'}}>
              • • •
            </div>
          )}
        </div>

        {/* Der Zuschauer entscheidet neu */}
        <div style={{width: '100%'}}>
          <div style={{
            fontSize: 30, fontWeight: 900, color: C.ink, textAlign: 'center', marginBottom: 12,
          }}>
            {idx === 1 ? 'Und bei euch? Wie war Tag 1 für den Letzten?' : 'Bleibst du bei deinem Tipp?'}
          </div>
          <div style={{height: 10, background: C.border, borderRadius: 999, overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${rest * 100}%`, background: C.gold, borderRadius: 999}} />
          </div>
        </div>
      </div>
      <PeakFlash at={3 * S_LEN + 52} color={C.red} strength={0.2} />
    </AbsoluteFill>
  );
};

// ---------- 3) Die Auflösung ----------
const TwistScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 30, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 58, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '280px 66px 220px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <PeakFlash at={2} color={C.gold} strength={0.22} />
      <div style={{opacity: a, fontSize: 50, fontWeight: 900, color: C.ink, lineHeight: 1.22, maxWidth: 940}}>
        Er geht.<br />
        <span style={{color: C.gold}}>Und ihr sucht wieder –<br />dieselbe Stelle, dasselbe Verfahren.</span>
      </div>
      <div style={{opacity: b}}>
        <LossTag text="Niemand kündigt wegen eines großen Moments. Es sind die vielen kleinen, die keiner notiert." />
      </div>
      <div style={{opacity: c, maxWidth: 930}}>
        <YouAre text="Die teuerste Stelle ist die, die man zweimal besetzt." color={C.teal} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4) CTA ----------
const CtaScene = () => {
  const f = useCurrentFrame();
  const q = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const line = spring({frame: f - 16, fps: 30, config: {damping: 15}});
  const pulse = 1 + Math.sin(f / 7) * 0.02;
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '310px 68px 300px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div>
        <div style={{opacity: q, fontSize: 52, fontWeight: 900, color: C.gold, lineHeight: 1.2, maxWidth: 920}}>
          👇 Hattest du<br />Ja oder Nein getippt?
        </div>
        <div style={{opacity: q, fontSize: 31, color: C.muted, fontWeight: 700, maxWidth: 900, lineHeight: 1.32, marginTop: 22}}>
          Und: An welcher Station wäre es bei euch schiefgegangen?
        </div>
      </div>
      <div style={{opacity: line}}>
        <div style={{fontSize: 25, color: C.teal, fontWeight: 800, letterSpacing: 4}}>BEEKEN WEB ENGINEERING</div>
        <div style={{fontSize: 50, color: C.ink, fontWeight: 900, lineHeight: 1.14, marginTop: 10}}>
          Der <span style={{color: C.teal}}>Autonomous Recruiter</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}>
          <div style={{transform: `scale(${pulse})`, padding: '19px 34px', background: C.violet, borderRadius: 18, color: '#fff', fontSize: 30, fontWeight: 900}}>
            beekenwebengineering.com/recruiter
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DieErstenHundertTage = () => (
  <AbsoluteFill style={{background: C.bg, fontFamily: FONT}}>
    <MusicBed />
    <AbsoluteFill style={{background: 'radial-gradient(880px 880px at 540px 600px, rgba(124,92,255,0.09), transparent 70%)'}} />
    <LoopSeam frames={14}>
      <Sequence from={0} durationInFrames={HOOK}><HookScene /></Sequence>
      <Sequence from={HOOK} durationInFrames={STATIONEN}><StationenScene /></Sequence>
      <Sequence from={HOOK + STATIONEN} durationInFrames={TWIST}><TwistScene /></Sequence>
      <Sequence from={HOOK + STATIONEN + TWIST} durationInFrames={CTA}><CtaScene /></Sequence>
      {/* Offene Schleife bis zur Auflösung (Zeigarnik) */}
      <Sequence from={0} durationInFrames={HOOK + STATIONEN}>
        <OpenLoop text={OPEN_Q} hint="Tippe · du darfst umentscheiden" color={C.gold} />
      </Sequence>
    </LoopSeam>
  </AbsoluteFill>
);
