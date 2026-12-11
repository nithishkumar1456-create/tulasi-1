import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  Cloud,
  Activity,
  RefreshCw,
  ShieldAlert,
  Sun,
  Brain,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';
import { GlowCard } from './spotlight-card';
import { CardDeal, type DealCard } from './card-deal';

interface CareItem {
  id: string;
  title: string;
  sub: string;
  img: string;
  fallback: string;
  alt: string;
  caption: string;
}

const CARE_ITEMS: CareItem[] = [
  {
    id: 'in-clinic',
    title: 'Private in-clinic care',
    sub: 'Monday to Saturday, 10:00 am to 5:00 pm at JP Nagar 4th Phase',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/consult%20room.jpeg',
    fallback: './assets/img/care-consultation.webp',
    alt: 'Consultation Room at Tulasi Healthcare JP Nagar',
    caption:
      'Private In-Clinic OPD — Detailed assessment, diagnosis, medication, review, and follow up with Dr. Anu Yadav at JP Nagar 4th Phase.',
  },
  {
    id: 'mood-anxiety',
    title: 'Assessment, therapy & medication',
    sub: 'Progress plan leading to therapy, medication, or a mixture of both',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/waiting.jpeg',
    fallback: './assets/img/care-calm-sleep.webp',
    alt: 'Waiting Area at Tulasi Healthcare JP Nagar',
    caption:
      'Personalised Care Plans — Every consultation starts with a detailed history in a private setting before building an agreeable plan.',
  },
  {
    id: 'online',
    title: 'Online consultations',
    sub: 'Clinic or online — choose what suits your schedule',
    img: './assets/img/care-online.webp',
    fallback: './assets/img/care-online.jpg',
    alt: 'Private home desk prepared for an online psychiatric consultation',
    caption:
      'Online Consultation Available — Choose the online consultation option in the appointment form and our team will connect with you.',
  },
  {
    id: 'families',
    title: 'All age groups & family concerns',
    sub: 'Support for adults, children, adolescents, and family members',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/entrance1.jpeg',
    fallback: './assets/img/care-family.webp',
    alt: 'Entrance of Tulasi Healthcare JP Nagar clinic',
    caption:
      'All Age Groups & Families — Dr. Anu Yadav supports individuals, children, adolescents, and family concerns with strict confidentiality.',
  },
];

const CONDITIONS = [
  {
    title: 'Anxiety and stress',
    desc: 'Consulting a psychiatric doctor for anxiety and stress can include concerns from symptoms like persistent worry, restless behaviour, stress from work and burnout from different life situations.',
    Icon: Activity,
  },
  {
    title: 'Depression',
    desc: 'Most people search for a psychiatrist near me to find a reason for their low mood and loss of interest in life. This can indicate depression and other related comorbid conditions. It can also cause changes in their sleep and appetite.',
    Icon: Cloud,
  },
  {
    title: 'OCD',
    desc: 'If you are experiencing repetitive behaviours and unwanted thoughts, consulting with a top psychiatrist in Bangalore can help. OCD can render your daily life very difficult to manage.',
    Icon: RefreshCw,
  },
  {
    title: 'Panic and phobias',
    desc: 'Due to sudden shifts in life, people can experience panic and fear which can turn into phobia as well. People avoid certain situations and spaces when they experience phobias.',
    Icon: ShieldAlert,
  },
  {
    title: 'Bipolar and mood disorder',
    desc: 'It can be described as a sudden and marked shift in mood. This affects their energy and activity levels to a point that it is very specific and markedly differentiable.',
    Icon: Sun,
  },
  {
    title: 'Psychosis and schizophrenia',
    desc: 'When a person experiences unusual thoughts and beliefs, experiences perceptions which don’t exist like hearing voices, and confused thinking- it can indicate psychosis and schizophrenia. Connecting with psychiatrist doctors can help you understand the situation correctly.',
    Icon: Brain,
  },
  {
    title: 'Child and adolescent',
    desc: 'Child and adolescent issues include ADHD, autism, behaviour, learning, and exam related problems. To resolve these, you can search for a child psychiatrist near me.',
    Icon: Sparkles,
  },
  {
    title: 'Pregnancy and after birth',
    desc: 'We deal with conditions like postpartum depression, anxiety and depression during pregnancy and other concerns related to it.',
    Icon: HeartHandshake,
  },
];

const CONDITION_DEAL_CARDS: DealCard[] = CONDITIONS.map(({ title, desc, Icon }) => ({
  label: `${title}: ${desc}`,
  content: (
    <div className="h-full w-full bg-[var(--deal-bg,#FFFFFF)] text-[var(--deal-ink,#142D6B)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[7cqw]">
        <span
          className="inline-flex h-[13.5cqw] w-[13.5cqw] shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--deal-ink, #1C3C8C) 11%, transparent)',
            color: 'var(--deal-ink, #1C3C8C)',
          }}
        >
          <Icon style={{ width: '6.8cqw', height: '6.8cqw' }} strokeWidth={1.75} aria-hidden="true" />
        </span>

        <div className="flex flex-col gap-[2.4cqw]">
          <span
            className="block text-[6.4cqw] leading-[1.15] font-medium tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-heading, 'Fraunces', Georgia, serif)" }}
          >
            {title}
          </span>
          <span
            className="text-[4.15cqw] leading-[1.38]"
            style={{ color: 'var(--deal-mute, #52607A)' }}
          >
            {desc}
          </span>
        </div>
      </div>
    </div>
  ),
}));

const ROYAL_CARD_STYLE = {
  '--backdrop': '#FFFFFF',
  '--backup-border': '#D8E1EE',
  '--radius': '18',
  '--border': '2',
  '--size': '260',
  '--saturation': '82',
  '--lightness': '48',
  '--bg-spot-opacity': '0.13',
  '--border-spot-opacity': '0.95',
  '--border-light-opacity': '0.65',
  '--border-brightness': '1.25',
  '--outer': '0.45',
} as React.CSSProperties;

export function ConditionsSpotlightSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const [stageItem, setStageItem] = useState<CareItem>(CARE_ITEMS[0]);
  const [imgSrc, setImgSrc] = useState(CARE_ITEMS[0].img);
  const timerRef = useRef<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectCare = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    const next = CARE_ITEMS[idx];
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setFading(true);
    timerRef.current = window.setTimeout(() => {
      setStageItem(next);
      setImgSrc(next.img);
      setFading(false);
    }, 110);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const canHover =
    typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

  return (
    <div className="container">
      {/* Untouched Outpatient Care split list + sticky stage */}
      <div className="go-services__layout">
        <div className="go-services__copy">
          <h2 id="services-heading" className="go-display-title">
            healing is personal,
            <br />
            so is our care.
          </h2>

          <p className="go-eyebrow go-services__eyebrow">outpatient care</p>

          <div
            className="go-service-cards"
            id="care-service-list"
            role="tablist"
            aria-label="Outpatient care approaches"
          >
            {CARE_ITEMS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <GlowCard
                  key={item.id}
                  customSize
                  glowColor="blue"
                  style={
                    active
                      ? ({
                          ...ROYAL_CARD_STYLE,
                          '--backdrop': '#EDF3FC',
                          '--backup-border': '#1C3C8C',
                        } as React.CSSProperties)
                      : ROYAL_CARD_STYLE
                  }
                  className={`go-glow-box go-service-glow ${active ? 'is-active' : ''}`}
                >
                  <button
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`go-service-row go-service-row--card ${active ? 'is-active' : ''}`}
                    onClick={() => selectCare(idx)}
                    onFocus={() => selectCare(idx)}
                    onMouseEnter={() => {
                      if (canHover) selectCare(idx);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        const nextIdx =
                          (idx + (e.key === 'ArrowDown' ? 1 : CARE_ITEMS.length - 1)) %
                          CARE_ITEMS.length;
                        tabRefs.current[nextIdx]?.focus();
                        selectCare(nextIdx);
                      }
                    }}
                  >
                    <img
                      className="go-service-row__thumb"
                      src={item.img}
                      onError={(e) => {
                        const t = e.currentTarget;
                        if (t.src !== item.fallback) t.src = item.fallback;
                      }}
                      alt=""
                      width={132}
                      height={88}
                      loading="lazy"
                      aria-hidden="true"
                    />
                    <span className="go-service-row__text">
                      <span className="go-service-row__title">{item.title}</span>
                      <span className="go-service-row__sub">{item.sub}</span>
                    </span>
                    <ArrowRight
                      size={20}
                      strokeWidth={1.75}
                      className="go-service-row__arrow"
                      aria-hidden="true"
                    />
                  </button>
                </GlowCard>
              );
            })}
          </div>
        </div>

        <div className="go-services__visual">
          <GlowCard
            customSize
            glowColor="blue"
            style={{
              ...ROYAL_CARD_STYLE,
              '--radius': '22',
              '--size': '300',
            } as React.CSSProperties}
            className="go-glow-box go-services__frame-card"
          >
            <figure className="go-services__frame">
              <img
                id="care-stage-img"
                className={fading ? 'is-fading' : ''}
                src={imgSrc}
                onError={() => {
                  if (imgSrc !== stageItem.fallback) setImgSrc(stageItem.fallback);
                }}
                alt={stageItem.alt}
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <figcaption id="care-stage-caption">{stageItem.caption}</figcaption>
            </figure>
          </GlowCard>
        </div>
      </div>

      {/* Selected div:nth-of-type(2) — Full-bleed royal-blue CardDeal 3D scroll deal for the 8 Concern boxes */}
      <div className="go-conditions">
        <div className="go-conditions__head">
          <div>
            <p className="go-eyebrow go-eyebrow--light">concerns we treat</p>
            <h2 className="go-display-title go-display-title--light go-conditions__title">
              Concerns we treat at our best psychiatrist Hospital in Bangalore
            </h2>
          </div>
          <p className="go-conditions__note">
            Each care plan that we look into starts with a basic progress plan – assessment leading
            to therapy, medication, or mixture of both.
          </p>
        </div>

        <CardDeal
          cards={CONDITION_DEAL_CARDS}
          columns={4}
          aspect={0.92}
          radius={20}
          length={3.2}
          tint="#1C3C8C"
          tintInk="#ffffff"
          curl={100}
          headroom={0.14}
          footroom={0.12}
          className="go-conditions__deal"
        >
          {/* Full-bleed royal-blue (#16337A) stage with subtle royal-blue depth & seamless fade into #16337A */}
          <div className="absolute inset-0 bg-[#16337A]" />
          <div
            className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
            style={{
              opacity: 'calc(0.15 + var(--form) * 0.85)',
              translate: '0 calc((1 - var(--form)) * 18svh)',
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#4A74D1_0%,#264EA8_28%,#1C3C8C_54%,#16337A_82%,transparent_98%)]" />
          </div>
          <div
            className="absolute inset-x-0 bottom-0 h-[20svh] bg-[linear-gradient(180deg,rgba(22,51,122,0)_0%,rgba(22,51,122,0.55)_58%,#16337A_100%)]"
            style={{ opacity: 'clamp(0, (var(--form) - 0.55) * 2.2, 1)' }}
          />

          {/* Opening title inside the CardDeal stage — lifts, blurs, and fades as the 8 concern cards rise */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 pb-[6svh] text-center">
            <div
              style={{
                opacity: 'clamp(0, 1 - (var(--p) - 0.01) * 11, 1)',
                translate: '0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)',
                filter: 'blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))',
              }}
            >
              <p className="go-eyebrow go-eyebrow--light mb-3">concerns we treat</p>
              <h3
                className="text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.06] font-normal tracking-[-0.03em] text-white"
                style={{ fontFamily: "var(--font-heading, 'Fraunces', Georgia, serif)" }}
              >
                <span className="block">assessment, therapy &amp; medication.</span>
                <span className="block text-[#C7DCFF]/80 italic">scroll to explore.</span>
              </h3>
            </div>
          </div>
        </CardDeal>
      </div>
    </div>
  );
}
