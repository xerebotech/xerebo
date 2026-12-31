import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import CopyButtons from './CopyButtons';
import './bot.css';

// Public crawler information page. Its address (https://xerebo.com/bot) is
// referenced in Xerebot's user agent, so it must never move. Keep it static:
// it has to render fully without JavaScript. The page text and design are
// approved (Xerebot.html); do not reword it.

export const dynamic = 'force-static';

const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono-xb' });

export const metadata: Metadata = {
    title: 'Xerebot',
    description:
        'If Xerebot shows up in your server logs, it was checking whether a page on your site links to one of our clients. Here is exactly what it does, and how to control it.',
    alternates: {
        canonical: 'https://www.xerebo.com/bot',
    },
    robots: { index: true, follow: true },
};

// Xerebo logo on a small white disc so its dark arms stay visible on black.
function Mark() {
    return (
        <span className="logo-disc" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" width={24} height={24} />
        </span>
    );
}

function Art() {
    return (
        <svg className="art" viewBox="0 0 480 360" role="img" aria-label="Abstract graph of linked pages leading to the Xerebot mark">
            <g stroke="#2b2b2b" strokeWidth="1.5" fill="none">
                <path d="M70 60 L300 180" />
                <path d="M60 175 L300 180" />
                <path d="M95 300 L300 180" />
                <path d="M405 50 L300 180" />
                <path d="M420 310 L300 180" />
                <path d="M200 330 L300 180" />
            </g>
            <g stroke="#FE7700" strokeWidth="2.5" fill="none">
                <path d="M60 175 L300 180" />
                <path d="M405 50 L300 180" />
            </g>
            <g fill="#161616" stroke="#2f2f2f" strokeWidth="1.5">
                <rect x="34" y="42" width="72" height="38" rx="4" />
                <rect x="59" y="282" width="72" height="38" rx="4" />
                <rect x="384" y="292" width="72" height="38" rx="4" />
                <rect x="164" y="312" width="72" height="38" rx="4" />
            </g>
            <g fill="#161616" stroke="#FE7700" strokeWidth="2">
                <rect x="24" y="156" width="72" height="38" rx="4" />
                <rect x="369" y="31" width="72" height="38" rx="4" />
            </g>
            <g fill="#3a3a3a">
                <rect x="44" y="54" width="36" height="4" rx="2" />
                <rect x="44" y="64" width="24" height="4" rx="2" />
                <rect x="69" y="294" width="36" height="4" rx="2" />
                <rect x="69" y="304" width="24" height="4" rx="2" />
                <rect x="394" y="304" width="36" height="4" rx="2" />
                <rect x="394" y="314" width="24" height="4" rx="2" />
                <rect x="174" y="324" width="36" height="4" rx="2" />
                <rect x="174" y="334" width="24" height="4" rx="2" />
            </g>
            <g fill="#FE7700">
                <rect x="34" y="168" width="36" height="4" rx="2" />
                <rect x="34" y="178" width="24" height="4" rx="2" opacity=".5" />
                <rect x="379" y="43" width="36" height="4" rx="2" />
                <rect x="379" y="53" width="24" height="4" rx="2" opacity=".5" />
            </g>
            {/* Xerebo logo at the hub. White disc so the dark arms of the mark stay visible on black. */}
            <circle cx="300" cy="180" r="58" fill="#ffffff" stroke="#2f2f2f" strokeWidth="1.5" />
            <image href="/logo.png" x="245" y="125" width="110" height="110" preserveAspectRatio="xMidYMid meet" />
        </svg>
    );
}

export default function BotPage() {
    return (
        <>
            <SiteHeader />

            <div className={`xb ${mono.variable}`}>
                <section className="hero">
                    <div className="wrap">
                        <div className="top">
                            <div className="mark">
                                <Mark />
                                XEREBOT
                            </div>
                            <a href="https://xerebo.com">xerebo.com</a>
                        </div>
                        <div className="hgrid">
                            <div>
                                <p className="eyebrow">The link checker from Xerebo</p>
                                <h1>Xerebot checks links. That’s all it does.</h1>
                                <p className="lede">
                                    If Xerebot shows up in your server logs, it was checking whether a page on your site links to one of our clients. Here is exactly what it does, and how to control it.
                                </p>
                            </div>
                            <Art />
                        </div>
                    </div>
                </section>

                <section className="facts" aria-label="Key facts">
                    <div className="wrap fgrid">
                        <div className="fact">
                            <b>
                                1 request<i>/</i>sec
                            </b>
                            <span>At most, per website. Usually far less.</span>
                        </div>
                        <div className="fact">
                            <b>
                                Public pages<i>.</i>
                            </b>
                            <span>No logins. No forms. Ever.</span>
                        </div>
                        <div className="fact">
                            <b>
                                robots.txt <i>first</i>
                            </b>
                            <span>Your rules decide where it goes.</span>
                        </div>
                    </div>
                </section>

                <main className="wrap body">
                    <div className="row" id="what">
                        <h2>One job: check the link</h2>
                        <div>
                            <p>
                                Xerebot visits websites that are reported to link to a website we work for. It reads a small
                                number of pages on each site to find that link. It does not crawl the whole web.
                            </p>
                            <ul className="checks">
                                <li>Is the link still on the page?</li>
                                <li>
                                    <span>
                                        Is it marked <code>nofollow</code>, <code>sponsored</code> or <code>ugc</code>?
                                    </span>
                                </li>
                                <li>Can the page be indexed?</li>
                            </ul>
                            <p>It reads public pages only. It never logs in and never fills in a form.</p>
                        </div>
                    </div>

                    <div className="row" id="store">
                        <h2>What it stores</h2>
                        <div>
                            <p>For each page it checks, Xerebot stores the page address, the final address if the page redirects, its title, the page status and the date of the check. It also stores any links on the page to websites we work for: the address, the link&apos;s own text, whether it is marked nofollow, sponsored or ugc, and where on the page it is. If a link on the page leads to another website whose name contains the name of a website we work for, it stores the address of that link too, without following it. For each link it finds to a website we work for, it may also store up to 300 characters of the text around it, as proof of where the link was. If it does not find the link it is looking for, it stores the reason, in its own words, and no text from around the link.</p>
                        </div>
                    </div>

                    <div className="row" id="recognise">
                        <h2>How to recognise it</h2>
                        <div>
                            <p>Every request carries this user agent:</p>
                            <div className="code">
                                <code>
                                    Mozilla/5.0 (compatible; <span className="k">Xerebot</span>/0.1; +https://xerebo.com/bot)
                                </code>
                            </div>
                            <p className="note">The version number may change. The name Xerebot and this page’s address will not.</p>
                        </div>
                    </div>

                    <div className="row" id="speed">
                        <h2>How fast it crawls</h2>
                        <div>
                            <p>At most about one request per second to any single website, and usually far less.</p>
                            <p>If an address fails to load, Xerebot tries it again on a later day. It does not retry straight away.</p>
                        </div>
                    </div>

                    <div className="row" id="robots">
                        <h2>Your robots.txt is the rule</h2>
                        <div>
                            <p>
                                Xerebot follows your <code>robots.txt</code> file. It reads the rules written for{' '}
                                <code>Xerebot</code> first. If there are none, it follows the rules for all bots (
                                <code>User-agent: *</code>).
                            </p>
                        </div>
                    </div>

                    <div className="row" id="block">
                        <h2>Block it in two lines</h2>
                        <div>
                            <p>
                                To keep Xerebot off your whole site, add this to your <code>robots.txt</code>:
                            </p>
                            <div className="code">
                                <code>
                                    <span className="k">User-agent: Xerebot</span>
                                    {'\nDisallow: /'}
                                </code>
                            </div>
                            <p>
                                To keep it out of one folder only, for example <code>/private/</code>:
                            </p>
                            <div className="code">
                                <code>
                                    <span className="k">User-agent: Xerebot</span>
                                    {'\nDisallow: /private/'}
                                </code>
                            </div>
                            <p className="note">Xerebot picks up the change on its next visit.</p>
                        </div>
                    </div>

                    <div className="row" id="xeo-bots">
                        <h2>Our other bots</h2>
                        <div>
                            <p>
                                Xeo, an SEO tool made by Xerebo, also reads web pages automatically, under its own names.
                                One of them is XeoSearchKnowledgeBot. It reads Google’s public Search documentation on
                                developers.google.com and visits no other site.
                            </p>
                            <div className="code long">
                                <code>
                                    Mozilla/5.0 (compatible; <span className="k">XeoSearchKnowledgeBot</span>/1.0; +https://xeo.xerebo.com/bot)
                                </code>
                            </div>
                            <p>
                                The rest of this page is about Xerebot only. For every name Xeo uses and what each one
                                does, see <a href="https://xeo.xerebo.com/bot">About the Xeo bots</a>.
                            </p>
                        </div>
                    </div>

                    <div className="row" id="contact">
                        <h2>Questions or requests</h2>
                        <div>
                            <a className="mail" href="mailto:support@xerebo.com">
                                support@xerebo.com
                            </a>
                            <p>Include your website address and, if you can, the date and time of the visits you saw in your logs.</p>
                        </div>
                    </div>
                </main>

                <div className="op">
                    <div className="wrap fwrap">
                        <span>
                            Xerebot is operated by <b>Xerebo</b>, a marketing and technology company in Dubai.
                        </span>
                        <span>
                            Growth, Engineered. · <a href="https://xerebo.com">xerebo.com</a>
                        </span>
                    </div>
                </div>

                <CopyButtons />
            </div>

            <SiteFooter />
        </>
    );
}
