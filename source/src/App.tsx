import React, { useEffect, useRef } from 'react';
import { FileCard } from '@instinct/files';
import interiorImg from './photos/interior.jpg';
import logoImg from './photos/logo.jpg';
import xrayImg from './photos/xray.jpg';
import smileImg from './photos/smile.jpg';
import markImg from './photos/mark.png';

const TEL = '+2035805034';
const TEL_DISPLAY = '03 580 5034';
const EMAIL = 'identclinicdr@gmail.com';
const ADDRESS = '٦٥٦ شارع جمال عبد الناصر (الحرية)، الإسكندرية';
const MAPS = 'https://maps.google.com/?q=' + encodeURIComponent('656 Gamal Abdelnasser St, Alexandria, Egypt');

const SERVICES = [
    {
        ar: 'فحص دوري',
        en: 'Routine exams',
        note: 'تقييم صحة الفم والأسنان، وتقييم خطر التسوس والتهاب اللثة، وأشعة لو احتاج الأمر.',
    },
    {
        ar: 'تنظيف الأسنان',
        en: 'Dental hygiene',
        note: 'جلسة تنظيف احترافية مع المتابعة الدورية، جنب العناية اليومية في البيت.',
    },
    {
        ar: 'حشو الأسنان',
        en: 'Fillings',
        note: 'ترميم الضرس المتآكل وحماية ما تبقّى منه من التسوس.',
    },
    {
        ar: 'زراعة الأسنان',
        en: 'Implants',
        note: 'تعويض الضرس المفقود بجذر صناعي بوظيفة قريبة من الطبيعي.',
    },
    {
        ar: 'التيجان والفينير',
        en: 'Crowns & veneers',
        note: 'قشور خزفية أو كومبوزيت بتتظبط على مقاس الأسنان للكسور والتصبغات وعدم الانتظام.',
    },
    {
        ar: 'تبييض الأسنان',
        en: 'Teeth whitening',
        note: 'تبييض بالليزر في العيادة أو تبييض في البيت، حسب اللي يناسب الحالة.',
    },
];

const TEAM = [
    { name: 'د. إسلام ف. قاسم', latin: 'Dr. Islam F. Kassem', role: 'BDS 2001' },
    { name: 'د. محمد عاصر', latin: 'Dr. Mohamed Asser', role: 'أخصائي تقويم أسنان' },
    { name: 'د. يمنى عبد المحسن', latin: 'Dr. Yomna AbdElmohsn', role: 'طبيبة أسنان عام' },
];

const HOURS = [
    { d: 'السبت والاتنين والأربع', h: 'من ٥:٠٠ م إلى ٩:٠٠ م' },
    { d: 'الأحد والثلاثاء', h: 'من ١:٠٠ م إلى ٥:٠٠ م' },
];

const FACES = [
    { img: interiorImg, alt: 'استقبال العيادة من الموقع الرسمي' },
    { img: logoImg, alt: 'شعار iDENTCLINIC' },
    { img: xrayImg, alt: 'صورة أشعة أسنان من الموقع الرسمي' },
    { img: smileImg, alt: 'صورة ابتسامة من الموقع الرسمي' },
    { img: markImg, alt: 'علامة العيادة' },
];

export function App() {
    const pageRef = useRef<HTMLDivElement>(null);
    const cubeRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        document.documentElement.classList.add('js');
        const page = pageRef.current;
        if (!page) return;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-in');
                        io.unobserve(e.target);
                    }
                });
            },
            { rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
        );
        page.querySelectorAll('.id-rv').forEach((el) => io.observe(el));

        const cube = cubeRef.current;
        let scrollRot = 0;
        const onScroll = () => {
            const h = document.documentElement;
            const max = h.scrollHeight - h.clientHeight;
            const p = max > 0 ? h.scrollTop / max : 0;
            if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
            if (cube) {
                scrollRot = h.scrollTop * 0.12;
                cube.style.setProperty('--spin', `${scrollRot}deg`);
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        return () => {
            io.disconnect();
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    return (
        <FileCard>
            <div className="id-page" ref={pageRef} dir="rtl" lang="ar">
                <span className="id-progress" aria-hidden="true">
                    <span className="id-progress__bar" ref={barRef} />
                </span>

                <header className="id-top">
                    <div className="id-top__inner">
                        <a className="id-brand" href="#top">
                            <img src={markImg} alt="" className="id-brand__mark" />
                            <span className="id-brand__txt">
                                <strong>iDENTCLINIC</strong>
                                <em>عيادة أسنان · الإسكندرية</em>
                            </span>
                        </a>
                        <nav className="id-nav">
                            <a href="#services">الخدمات</a>
                            <a href="#team">الأطباء</a>
                            <a href="#hours">المواعيد</a>
                            <a href="#contact">التواصل</a>
                        </nav>
                        <a className="id-call" href={`tel:${TEL}`}>
                            <span dir="ltr">{TEL_DISPLAY}</span>
                        </a>
                    </div>
                </header>

                <main id="top">
                    <section className="id-hero">
                        <div className="id-hero__text">
                            <p className="id-eyebrow">الإسكندرية · جمال عبد الناصر (الحرية)</p>
                            <h1 className="id-h1">
                                <span className="id-h1__latin">iDENTCLINIC</span>
                                <span className="id-h1__ar">عيادة أسنان في الإسكندرية</span>
                            </h1>
                            <p className="id-lede">
                                أسنان عامة وتجميل وزراعة وتقويم في مكان واحد. العنوان والأرقام والمواعيد
                                على الصفحة دي منقولة من صفحة العيادة الرسمية، والكشف بيبدأ من الفحص.
                            </p>
                            <div className="id-actions">
                                <a className="id-btn id-btn--solid" href={`tel:${TEL}`}>
                                    اتصل بالعيادة
                                </a>
                                <a className="id-btn id-btn--line" href={`mailto:${EMAIL}`}>
                                    ابعت إيميل
                                </a>
                            </div>
                            <p className="id-fine">
                                الصفحة دي تصميم تجريبي مش الصفحة الرسمية للعيادة، ومفيش بيانات بتتخزن هنا.
                            </p>
                        </div>

                        <div className="id-stage" aria-hidden="true">
                            <div className="id-stage__glow" />
                            <div className="id-cube" ref={cubeRef}>
                                {FACES.map((f, i) => (
                                    <figure className={`id-face id-face--${i + 1}`} key={i}>
                                        <img src={f.img} alt="" />
                                    </figure>
                                ))}
                                <figure className="id-face id-face--6">
                                    <span className="id-face__word">iDENT</span>
                                </figure>
                            </div>
                            <div className="id-stage__plate" />
                        </div>
                    </section>

                    <div className="id-strip" aria-hidden="true">
                        <div className="id-strip__track">
                            {[0, 1].map((k) => (
                                <span key={k}>
                                    فحص · تنظيف · حشو · زراعة · تيجان وفينير · تبييض ·
                                </span>
                            ))}
                        </div>
                    </div>

                    <section className="id-sec" id="services">
                        <div className="id-sec__head id-rv">
                            <h2>الخدمات</h2>
                            <p>
                                الست خدمات المنشورة على صفحة العيادة، بالوصف اللي بيقول إيه الخدمة، من غير
                                أسعار ولا وعود. التفاصيل في العيادة.
                            </p>
                        </div>
                        <ul className="id-svc">
                            {SERVICES.map((s, i) => (
                                <li className="id-svc__row id-rv" key={s.ar} style={{ transitionDelay: `${i * 45}ms` }}>
                                    <span className="id-svc__ar">{s.ar}</span>
                                    <span className="id-svc__en">{s.en}</span>
                                    <span className="id-svc__note">{s.note}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="id-sec id-sec--team" id="team">
                        <div className="id-sec__head id-rv">
                            <h2>الأطباء</h2>
                            <p>
                                الأسماء والمسميات زي ما هي مكتوبة على صفحة العيادة. أي تفاصيل عن الشهادات
                                أو الخبرة مش منشورة هناك، فمش مضاف هنا.
                            </p>
                        </div>
                        <ul className="id-team">
                            {TEAM.map((t, i) => (
                                <li className="id-team__card id-rv" key={t.name} style={{ transitionDelay: `${i * 70}ms` }}>
                                    <strong>{t.name}</strong>
                                    <span className="id-team__latin" dir="ltr">{t.latin}</span>
                                    <span className="id-team__role">{t.role}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="id-sec id-sec--hours" id="hours">
                        <div className="id-hours id-rv">
                            <h2>المواعيد</h2>
                            <dl>
                                {HOURS.map((h) => (
                                    <div className="id-hours__row" key={h.d}>
                                        <dt>{h.d}</dt>
                                        <dd>{h.h}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="id-hours__note">
                                الخميس والجمعة مش مذكورين على صفحة العيادة، فالأفضل تتأكد بالتليفون قبل ما
                                تروح.
                            </p>
                        </div>
                        <figure className="id-shot id-rv">
                            <img src={interiorImg} alt="استقبال عيادة iDENTCLINIC من صفحتها الرسمية" />
                            <figcaption>صورة استقبال العيادة من صفحة العيادة الرسمية.</figcaption>
                        </figure>
                    </section>

                    <section className="id-sec id-contact" id="contact">
                        <h2 className="id-rv">التواصل</h2>
                        <div className="id-contact__grid">
                            <a className="id-card id-rv" href={`tel:${TEL}`}>
                                <span className="id-card__k">تليفون</span>
                                <strong dir="ltr">{TEL_DISPLAY}</strong>
                                <span className="id-card__go">اتصل ↗</span>
                            </a>
                            <a className="id-card id-rv" href={`mailto:${EMAIL}`}>
                                <span className="id-card__k">إيميل</span>
                                <strong dir="ltr" className="id-card__mail">{EMAIL}</strong>
                                <span className="id-card__go">ابعت رسالة ↗</span>
                            </a>
                            <a className="id-card id-card--wide id-rv" href={MAPS} target="_blank" rel="noopener">
                                <span className="id-card__k">العنوان</span>
                                <strong>{ADDRESS}</strong>
                                <span className="id-card__go">افتح على الخريطة ↗</span>
                            </a>
                        </div>
                    </section>
                </main>

                <footer className="id-foot">
                    <p>تصميم تجريبي غير رسمي · الشعار والصور من صفحة العيادة الرسمية</p>
                </footer>
            </div>
        </FileCard>
    );
}
