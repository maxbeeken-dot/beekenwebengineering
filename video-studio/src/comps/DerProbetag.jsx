// „Der Probetag" — Säule 2 (Autonomous Recruiter).
//
// INHALTSANSPRUCH (CLAUDE.md Schritt 3a):
// · Achse KONTROVERS: Der unbezahlte Probetag ist im Handwerk, in der Gastro und in der
//   Pflege Normalität. Die These, dass er häufig ein bezahlpflichtiger Arbeitstag ist,
//   wird ein Teil der Zielgruppe ablehnen — genau darum geht es.
// · Achse WISSEN: Die drei Fragen sind die Abgrenzungs-Indizien zwischen Einfühlungs- und
//   Arbeitsverhältnis (Weisungsgebundenheit, produktive Mitarbeit, Dauer). Web-recherchiert
//   am 19.08.2026 (IHK/Haufe/Fachanwalt-Quellen), nicht aus dem Gedächtnis.
// · INTERAKTION IM HAUPTTEIL: Der Zuschauer beantwortet jede der drei Fragen für den
//   EIGENEN Betrieb, bevor aufgelöst wird, welche Antwort als Indiz zählt. Er zählt seine
//   Indizien mit und bekommt am Ende sein eigenes Ergebnis.
//
// SORGFALT BEI RECHTSTHEMEN: durchgehend als „Indiz" formuliert, nie als Rechtsfolge.
// Sichtbarer Hinweis im Bild, dass das keine Rechtsberatung ist, plus Verweis auf Kammer
// oder Fachanwalt. Keine Paragrafen, keine Urteilsaktenzeichen, keine Geldbeträge —
// nichts, was ich nicht belegen kann.
//
// FAIRNESS: Die Gegenseite behält recht, wo sie recht hat — kurzes Zuschauen bleibt
// zulässig und wird ausdrücklich so benannt. Ohne dieses Zugeständnis wäre die These
// ein Strohmann.
//
// NEUES FORMAT: Prüfschema mit Indizien-Anzeige zwischen zwei Polen. Bisher: Karten,
// Zeitleisten, Bänder, Spalten, Suchleiste, Streichliste, Waage, Preisschild, Rangliste,
// Schiene, Tagesleiste, Tageszähler — kein Prüfschema mit Skala.
//
// Psychologie: OpenLoop (PFLICHT) · StepProgress (3 Fragen) · LossTag · YouAre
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

// 30 fps → 685 Frames ≈ 22,8 s
const F_LEN = 105;
const HOOK = 100, FRAGEN_LEN = 3 * F_LEN, URTEIL = 110, RAT = 100, CTA = 60;
const OPEN_Q = 'Drei Fragen. Wie viele sagt ihr mit Ja?';

const FRAGEN = [
  {
    frage: 'Bekommt er Anweisungen, was er zu tun hat?',
    indiz: 'Ja ist ein Indiz',
    warum: 'Wer weisungsgebunden arbeitet, schnuppert nicht mehr – er arbeitet.',
  },
  {
    frage: 'Ersetzt seine Arbeit die eines Mitarbeiters?',
    indiz: 'Ja ist ein Indiz',
    warum: 'Produktive Mitarbeit zählt anders als danebenstehen und zusehen.',
  },
  {
    frage: 'Läuft es über die volle Schicht?',
    indiz: 'Ja ist ein Indiz',
    warum: 'Ein paar Stunden sind Kennenlernen. Ein ganzer Tag sieht aus wie ein Arbeitstag.',
  },
];

// ---------- Indizien-Skala ----------
const Skala = ({indizien}) => {
  const W = 900;
  return (
    <div style={{width: W}}>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}>
        <span style={{fontSize: 23, fontWeight: 900, color: C.teal}}>Kennenlernen</span>
        <span style={{fontSize: 23, fontWeight: 900, color: C.red}}>Arbeitstag</span>
      </div>
      <div style={{display: 'flex', gap: 10}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            flex: 1, height: 26, borderRadius: 999, boxSizing: 'border-box',
            background: i < indizien ? C.red : C.cardHi,
            border: `2px solid ${i < indizien ? C.red : C.border}`,
          }} />
        ))}
      </div>
      <div style={{fontSize: 24, fontWeight: 800, color: C.muted, marginTop: 10, textAlign: 'center'}}>
        {indizien} von 3 Indizien
      </div>
    </div>
  );
};

// ---------- 1) Hook ----------
const HookScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 4, fps: 30, config: {damping: 16}});
  const b = spring({frame: f - 36, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 66, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 74, gap: 24}}>
      <div style={{opacity: a, fontSize: 28, fontWeight: 900, color: C.red, letterSpacing: 5, textTransform: 'uppercase'}}>
        Streitfrage
      </div>
      <div style={{opacity: a, fontSize: 52, fontWeight: 900, color: C.ink, lineHeight: 1.2, maxWidth: 940}}>
        „Lass ihn mal einen Tag<br />mitlaufen."
      </div>
      <div style={{opacity: b, fontSize: 36, fontWeight: 900, color: C.gold, lineHeight: 1.28, maxWidth: 920}}>
        Drei Fragen entscheiden,<br />ob das noch Probearbeit ist.
      </div>
      <div style={{opacity: c, fontSize: 30, fontWeight: 800, color: C.muted, maxWidth: 890, marginTop: 4}}>
        Beantworte sie für deinen Betrieb.<br />Zähl deine Indizien mit. 👇
      </div>
      <PeakFlash at={66} color={C.gold} strength={0.14} />
    </AbsoluteFill>
  );
};

// ---------- 2) Die drei Fragen ----------
const FragenScene = () => {
  const f = useCurrentFrame();
  const idx = Math.min(FRAGEN.length - 1, Math.floor(f / F_LEN));
  const local = f - idx * F_LEN;
  const q = FRAGEN[idx];
  const frage = spring({frame: local - 2, fps: 30, config: {damping: 16}});
  const rest = interpolate(local, [24, 56], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const gefallen = local >= 56;
  const auf = spring({frame: local - 56, fps: 30, config: {damping: 14}});

  return (
    <AbsoluteFill style={{alignItems: 'center', padding: '244px 44px 56px'}}>
      <StepProgress current={idx + 1} total={FRAGEN.length} color={C.gold} />
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', width: 950,
        minHeight: 1440, justifyContent: 'space-between', marginTop: 22,
      }}>
        {/* Die Frage */}
        <div style={{
          opacity: frage, transform: `translateY(${(1 - frage) * -18}px)`, width: '100%',
          background: C.card, border: `3px solid ${C.border}`, borderRadius: 20,
          padding: '30px 28px', boxSizing: 'border-box', textAlign: 'left', minHeight: 250,
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <div style={{fontSize: 23, fontWeight: 900, color: C.muted, letterSpacing: 4, textTransform: 'uppercase'}}>
            Frage {idx + 1}
          </div>
          <div style={{fontSize: 46, fontWeight: 900, color: C.ink, lineHeight: 1.18, marginTop: 10}}>{q.frage}</div>
        </div>

        {/* Antwortfenster — der Zuschauer entscheidet zuerst */}
        <div style={{width: '100%'}}>
          <div style={{
            fontSize: 25, fontWeight: 900, color: gefallen ? C.red : C.muted, letterSpacing: 4,
            textTransform: 'uppercase', textAlign: 'center', marginBottom: 12,
          }}>
            {gefallen ? q.indiz : 'Für deinen Betrieb'}
          </div>
          <div style={{display: 'flex', gap: 16}}>
            <div style={{
              flex: 1, textAlign: 'center', borderRadius: 20, padding: '22px 12px', boxSizing: 'border-box',
              background: gefallen ? `${C.red}18` : C.card,
              border: `3px solid ${gefallen ? C.red : `${C.red}88`}`,
              fontSize: 34, fontWeight: 900, color: C.red,
            }}>
              Ja{gefallen && <div style={{fontSize: 24, fontWeight: 800, color: C.ink, marginTop: 4}}>zählt als Indiz</div>}
            </div>
            <div style={{
              flex: 1, textAlign: 'center', borderRadius: 20, padding: '22px 12px', boxSizing: 'border-box',
              background: C.card, border: `3px solid ${gefallen ? C.border : `${C.green}88`}`,
              opacity: gefallen ? 0.35 : 1,
              fontSize: 34, fontWeight: 900, color: gefallen ? C.dim : C.green,
            }}>
              Nein{gefallen && <div style={{fontSize: 24, fontWeight: 800, color: C.dim, marginTop: 4}}>unkritisch</div>}
            </div>
          </div>
          <div style={{height: 10, background: C.border, borderRadius: 999, marginTop: 14, overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${rest * 100}%`, background: C.gold, borderRadius: 999}} />
          </div>
        </div>

        {/* Warum das zählt */}
        <div style={{
          width: '100%', boxSizing: 'border-box', background: C.card,
          border: `2px solid ${gefallen ? `${C.red}55` : C.border}`, borderRadius: 20,
          padding: '26px 28px', minHeight: 250,
          display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'left',
        }}>
          {gefallen ? (
            <div style={{
              opacity: auf, transform: `translateY(${(1 - auf) * 14}px)`,
              fontSize: 34, fontWeight: 800, color: C.ink, lineHeight: 1.26,
            }}>{q.warum}</div>
          ) : (
            <div style={{fontSize: 40, fontWeight: 900, color: C.dim, letterSpacing: 10, textAlign: 'center'}}>
              • • •
            </div>
          )}
        </div>

        <Skala indizien={gefallen ? idx + 1 : idx} />
      </div>
      <PeakFlash at={2 * F_LEN + 56} color={C.red} strength={0.2} />
    </AbsoluteFill>
  );
};

// ---------- 3) Das Urteil (mit Zugeständnis) ----------
const UrteilScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 30, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 58, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '270px 66px 200px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <PeakFlash at={2} color={C.gold} strength={0.22} />
      <div style={{opacity: a, fontSize: 48, fontWeight: 900, color: C.ink, lineHeight: 1.22, maxWidth: 940}}>
        Dreimal Ja?<br />
        <span style={{color: C.gold}}>Dann ist das kein Probetag.<br />Dann ist das ein Arbeitstag.</span>
      </div>
      {/* Zugeständnis: die Gegenseite behält recht, wo sie recht hat */}
      <div style={{opacity: b, maxWidth: 930}}>
        <YouAre text="Fair bleibt: Ein paar Stunden zuschauen ist erlaubt und bleibt es auch. Es geht um den Unterschied zwischen zusehen und einspringen." color={C.teal} />
      </div>
      <div style={{opacity: c}}>
        <LossTag text="Und wer dreimal Ja sagt, riskiert die Nachzahlung – nicht der Bewerber." />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4) Was stattdessen geht ----------
const RatScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 24, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 62, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '250px 62px 190px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div style={{opacity: a, fontSize: 31, fontWeight: 900, color: C.teal, letterSpacing: 3, textTransform: 'uppercase'}}>
        Drei saubere Wege
      </div>
      <div style={{opacity: b, display: 'flex', flexDirection: 'column', gap: 14}}>
        {[
          'Kurz halten und Zuschauen auch so nennen',
          'Oder ehrlich bezahlen – ein halber Tagessatz ist billiger als eine Fehlbesetzung',
          'Vorher schriftlich festhalten, was es sein soll',
        ].map((t, i) => (
          <div key={i} style={{
            width: 920, boxSizing: 'border-box', background: C.card,
            border: `2px solid ${C.teal}55`, borderRadius: 16, padding: '20px 24px',
            fontSize: 30, fontWeight: 800, color: C.ink, textAlign: 'left', lineHeight: 1.24,
          }}>✓ {t}</div>
        ))}
      </div>
      <div style={{opacity: c, fontSize: 25, fontWeight: 800, color: C.dim, maxWidth: 900, lineHeight: 1.3}}>
        Keine Rechtsberatung – das sind die Indizien, auf die die Rechtsprechung schaut.
        Im Zweifel Kammer oder Fachanwalt fragen.
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5) CTA ----------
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
          👇 Bezahlt ihr den<br />Probetag?
        </div>
        <div style={{opacity: q, fontSize: 31, color: C.muted, fontWeight: 700, maxWidth: 900, lineHeight: 1.32, marginTop: 22}}>
          Schreib JA oder NEIN – und warum. Widerspruch ausdrücklich erwünscht.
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

export const DerProbetag = () => (
  <AbsoluteFill style={{background: C.bg, fontFamily: FONT}}>
    <MusicBed />
    <AbsoluteFill style={{background: 'radial-gradient(880px 880px at 540px 600px, rgba(255,84,104,0.07), transparent 70%)'}} />
    <LoopSeam frames={14}>
      <Sequence from={0} durationInFrames={HOOK}><HookScene /></Sequence>
      <Sequence from={HOOK} durationInFrames={FRAGEN_LEN}><FragenScene /></Sequence>
      <Sequence from={HOOK + FRAGEN_LEN} durationInFrames={URTEIL}><UrteilScene /></Sequence>
      <Sequence from={HOOK + FRAGEN_LEN + URTEIL} durationInFrames={RAT}><RatScene /></Sequence>
      <Sequence from={HOOK + FRAGEN_LEN + URTEIL + RAT} durationInFrames={CTA}><CtaScene /></Sequence>
      {/* Offene Schleife bis zum Urteil (Zeigarnik) */}
      <Sequence from={0} durationInFrames={HOOK + FRAGEN_LEN}>
        <OpenLoop text={OPEN_Q} hint="Zähl mit · Auflösung am Ende" color={C.gold} />
      </Sequence>
    </LoopSeam>
  </AbsoluteFill>
);
