// „Die Frist" — Säule 1 (Websites).
//
// INHALTSANSPRUCH (CLAUDE.md Schritt 3a):
// · Achse SPANNEND: ein Fall mit hartem Stichtag. Eine Firmendomain läuft ab; der Zuschauer
//   tippt zu Beginn EINE ZAHL – an welchem Tag sie endgültig weg ist – und sieht dann den
//   Tageszähler auf seine Zahl zulaufen. Zeigarnik mit eigener Festlegung.
// · Achse WISSEN: die Stationen sind der echte DENIC-Ablauf für .de-Domains
//   (Anbieter kündigt → TRANSIT → vierwöchige Schutzfrist → Löschung → frei für jeden),
//   web-recherchiert am 19.08.2026, nicht aus dem Gedächtnis.
// · INTERAKTION IM HAUPTTEIL: an jeder Station eine Ampel „Noch zu retten?" – der Zuschauer
//   entscheidet mit, bevor sie umspringt.
//
// TRENDBEZUG (Recherche 19.08.2026): Formate mit KONKRETEM MEILENSTEIN (fester Tag, festes
// Budget) laufen derzeit besser als allgemeine Ratgeber. Deshalb Tageszahlen statt „irgendwann".
//
// NEUES FORMAT: Tageszähler mit Rettungs-Ampel und Fristbalken. Bisher: Karten, Zeitleisten,
// Bänder, Spalten, Suchleiste, Streichliste, Waage, Preisschild, Rangliste, Schiene,
// Tagesleiste — kein Countdown auf einen Stichtag.
//
// Keine erfundenen Zahlen: Tagesangaben bilden den Ablauf ab (4 Wochen Transit-Schutzfrist);
// es wird keine Häufigkeit und kein Geldbetrag behauptet.
//
// Psychologie: OpenLoop (PFLICHT) · StepProgress (5 Stationen) · LossTag · YouAre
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

// 30 fps → 690 Frames = 23 s
const S_LEN = 86;
const HOOK = 105, TAGE_LEN = 5 * S_LEN, TWIST = 95, CTA = 60;
const OPEN_Q = 'An welchem Tag ist sie endgültig weg?';

const MAX_TAG = 35;

const TAGE = [
  {
    tag: 0,
    titel: 'Die Verlängerung scheitert',
    text: 'Die hinterlegte Karte ist abgelaufen. Die Mahnung geht an eine Adresse, die seit sechs Jahren niemand liest.',
    rettbar: true,
    kosten: 'Ein Klick. Kostet nichts.',
  },
  {
    tag: 3,
    titel: 'Der Anbieter kündigt',
    text: 'Die Domain geht in den DENIC-Transit. Meistens ist die Seite ab hier offline – und Mails an @firma.de kommen nicht mehr an.',
    rettbar: true,
    kosten: 'Ein Anruf beim Anbieter.',
  },
  {
    tag: 10,
    titel: 'Die DENIC schreibt',
    text: 'Per Brief. An die Anschrift, die im Register hinterlegt ist. Stimmt die noch?',
    rettbar: true,
    kosten: 'Wenn der Brief ankommt.',
  },
  {
    tag: 31,
    titel: 'Die Schutzfrist ist um',
    text: 'Vier Wochen Transit, keine Reaktion. Die Domain wird gelöscht.',
    rettbar: false,
    kosten: 'Ab hier nicht mehr eure.',
  },
  {
    tag: 32,
    titel: 'Frei für jeden',
    text: 'Wer sie sich nimmt, bekommt eure Adresse, eure Rückläufer und jeden Link, der je auf euch gezeigt hat.',
    rettbar: false,
    kosten: 'Auch für Geld nicht zurück.',
  },
];

// ---------- Fristbalken ----------
const Fristbalken = ({tag}) => {
  const W = 900;
  const px = (t) => (t / MAX_TAG) * W;
  return (
    <div style={{width: W}}>
      <div style={{position: 'relative', height: 26, background: C.cardHi, borderRadius: 999, border: `2px solid ${C.border}`, boxSizing: 'border-box'}}>
        {/* Schutzfrist bis Tag 31 */}
        <div style={{
          position: 'absolute', top: 2, left: 0, width: px(31), height: 18,
          background: `${C.teal}55`, borderRadius: 999,
        }} />
        {/* Was nach der Frist kommt, ist keine Frist mehr */}
        <div style={{
          position: 'absolute', top: 2, left: px(31), right: 2, height: 18,
          background: `${C.red}55`, borderRadius: 999,
        }} />
        {/* Der Punkt ohne Rückweg */}
        <div style={{position: 'absolute', top: -8, left: px(31) - 2, width: 4, height: 38, background: C.red, borderRadius: 2}} />
        {/* Stand */}
        <div style={{
          position: 'absolute', top: -7, left: px(tag) - 12, width: 24, height: 36,
          background: C.gold, borderRadius: 6, boxShadow: `0 0 20px ${C.gold}88`,
        }} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 22, fontWeight: 800, color: C.dim}}>
        <span>Tag 0</span>
        <span style={{color: C.red}}>Tag 31 · kein Zurück</span>
      </div>
    </div>
  );
};

// ---------- 1) Hook: der Tipp ----------
const HookScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 4, fps: 30, config: {damping: 16}});
  const b = spring({frame: f - 38, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 70, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 74, gap: 24}}>
      <div style={{opacity: a, fontSize: 28, fontWeight: 900, color: C.violet, letterSpacing: 5, textTransform: 'uppercase'}}>
        Ein Dienstagmorgen
      </div>
      <div style={{opacity: a, fontSize: 50, fontWeight: 900, color: C.ink, lineHeight: 1.2, maxWidth: 940}}>
        Die Domain einer Firma<br />wird nicht verlängert.<br />Niemand merkt es.
      </div>
      <div style={{opacity: b, fontSize: 37, fontWeight: 900, color: C.gold, lineHeight: 1.28, maxWidth: 920}}>
        Tippe eine Zahl: 👇<br />An welchem Tag ist sie weg?
      </div>
      <div style={{opacity: c, fontSize: 30, fontWeight: 800, color: C.muted, maxWidth: 890, marginTop: 4}}>
        Merk sie dir. Der Zähler<br />läuft jetzt los.
      </div>
      <PeakFlash at={70} color={C.gold} strength={0.14} />
    </AbsoluteFill>
  );
};

// ---------- 2) Der Zähler ----------
const TageScene = () => {
  const f = useCurrentFrame();
  const idx = Math.min(TAGE.length - 1, Math.floor(f / S_LEN));
  const local = f - idx * S_LEN;
  const t = TAGE[idx];
  const vorher = idx > 0 ? TAGE[idx - 1].tag : 0;
  // Der Zähler zählt sichtbar hoch — der Sprung IST die Spannung
  const zaehler = Math.round(interpolate(local, [0, 24], [vorher, t.tag], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }));
  const ampel = spring({frame: local - 30, fps: 30, config: {damping: 15}});
  const karte = spring({frame: local - 44, fps: 30, config: {damping: 15}});
  const farbe = t.rettbar ? C.green : C.red;

  return (
    <AbsoluteFill style={{alignItems: 'center', padding: '244px 44px 56px'}}>
      <StepProgress current={idx + 1} total={TAGE.length} color={C.gold} />
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', width: 950,
        minHeight: 1450, justifyContent: 'space-between', marginTop: 22,
      }}>
        {/* Der Tageszähler */}
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 30, fontWeight: 900, color: C.muted, letterSpacing: 8, textTransform: 'uppercase'}}>
            Tag
          </div>
          <div style={{
            fontSize: 190, fontWeight: 900, color: t.rettbar ? C.ink : C.red,
            lineHeight: 1, marginTop: 2, fontVariantNumeric: 'tabular-nums',
          }}>{zaehler}</div>
        </div>

        {/* Die Ampel — der Zuschauer entscheidet mit, bevor sie umspringt */}
        <div style={{
          width: '100%', boxSizing: 'border-box', borderRadius: 20, padding: '22px 26px',
          background: ampel > 0.05 ? `${farbe}14` : C.card,
          border: `3px solid ${ampel > 0.05 ? farbe : C.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, minHeight: 130,
        }}>
          {ampel > 0.05 ? (
            <>
              <div style={{
                width: 30, height: 30, borderRadius: '50%', background: farbe,
                boxShadow: `0 0 22px ${farbe}`, flexShrink: 0,
              }} />
              <div style={{fontSize: 42, fontWeight: 900, color: farbe, letterSpacing: 1}}>
                {t.rettbar ? 'Noch zu retten' : 'Vorbei'}
              </div>
            </>
          ) : (
            <div style={{fontSize: 34, fontWeight: 900, color: C.muted, letterSpacing: 3}}>
              Noch zu retten?
            </div>
          )}
        </div>

        {/* Was passiert ist */}
        <div style={{
          width: '100%', boxSizing: 'border-box', background: C.card,
          border: `2px solid ${karte > 0.05 ? `${farbe}55` : C.border}`, borderRadius: 20,
          padding: '28px 28px', minHeight: 400,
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
              <div style={{opacity: karte, marginTop: 16}}>
                <div style={{
                  display: 'inline-block', fontSize: 27, fontWeight: 900, color: farbe,
                  background: `${farbe}1a`, border: `2px solid ${farbe}66`, borderRadius: 12, padding: '10px 18px',
                }}>{t.kosten}</div>
              </div>
            </>
          ) : (
            <div style={{fontSize: 40, fontWeight: 900, color: C.dim, letterSpacing: 10, textAlign: 'center'}}>
              • • •
            </div>
          )}
        </div>

        <Fristbalken tag={zaehler} />
      </div>
      <PeakFlash at={3 * S_LEN + 30} color={C.red} strength={0.24} />
    </AbsoluteFill>
  );
};

// ---------- 3) Die Auflösung ----------
const TwistScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 28, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 54, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '280px 66px 220px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <PeakFlash at={2} color={C.gold} strength={0.22} />
      <div style={{opacity: a, fontSize: 50, fontWeight: 900, color: C.ink, lineHeight: 1.22, maxWidth: 940}}>
        Tag 31.<br />
        <span style={{color: C.gold}}>Nicht wegen eines Angriffs.<br />Wegen einer alten Karte und<br />einer Adresse, die keiner liest.</span>
      </div>
      <div style={{opacity: b}}>
        <LossTag text="Die Website war längst bezahlt. Der Name war nur gemietet – jedes Jahr neu." />
      </div>
      <div style={{opacity: c, maxWidth: 930}}>
        <YouAre text="Deine Domain ist das Einzige an deiner Seite, das dir niemand zurückgeben kann." color={C.teal} />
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
          👇 Welchen Tag<br />hattest du getippt?
        </div>
        <div style={{opacity: q, fontSize: 31, color: C.muted, fontWeight: 700, maxWidth: 900, lineHeight: 1.32, marginTop: 22}}>
          Und die zwei Minuten heute: Auf welche E-Mail läuft deine Domain-Rechnung?
        </div>
      </div>
      <div style={{opacity: line}}>
        <div style={{fontSize: 25, color: C.teal, fontWeight: 800, letterSpacing: 4}}>BEEKEN WEB ENGINEERING</div>
        <div style={{fontSize: 50, color: C.ink, fontWeight: 900, lineHeight: 1.14, marginTop: 10}}>
          Websites, die <span style={{color: C.teal}}>dir gehören</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}>
          <div style={{transform: `scale(${pulse})`, padding: '19px 34px', background: C.violet, borderRadius: 18, color: '#fff', fontSize: 30, fontWeight: 900}}>
            beekenwebengineering.com
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DieFrist = () => (
  <AbsoluteFill style={{background: C.bg, fontFamily: FONT}}>
    <MusicBed />
    <AbsoluteFill style={{background: 'radial-gradient(880px 880px at 540px 560px, rgba(245,185,69,0.08), transparent 70%)'}} />
    <LoopSeam frames={14}>
      <Sequence from={0} durationInFrames={HOOK}><HookScene /></Sequence>
      <Sequence from={HOOK} durationInFrames={TAGE_LEN}><TageScene /></Sequence>
      <Sequence from={HOOK + TAGE_LEN} durationInFrames={TWIST}><TwistScene /></Sequence>
      <Sequence from={HOOK + TAGE_LEN + TWIST} durationInFrames={CTA}><CtaScene /></Sequence>
      {/* Offene Schleife bis zur Auflösung (Zeigarnik) */}
      <Sequence from={0} durationInFrames={HOOK + TAGE_LEN}>
        <OpenLoop text={OPEN_Q} hint="Tippe eine Zahl · Auflösung am Ende" color={C.gold} />
      </Sequence>
    </LoopSeam>
  </AbsoluteFill>
);
