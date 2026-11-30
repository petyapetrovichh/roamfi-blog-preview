import type { Article } from "../types";

/** Base for files in /public (covers). "./" in the GitHub Pages build, "/" in dev. */
const B = import.meta.env.BASE_URL;
const SITE = "https://www.roamfi.net";

/** Name and avatar are edited in the admin (author.avatarUrl). One line on the page: avatar + name. */
const team = { slug: "roamfi-team", name: "RoamFi Team", role: "RoamFi", bio: "The RoamFi team writes practical guides about eSIMs, roaming costs and staying connected abroad. Prices and facts in our articles come from the RoamFi price list and are dated, so you can check them before you buy." };

/** Articles 1 and 2 show every content type (photo-style figure, tables, links to roamfi.net). Prices are from the public RoamFi API, 2026-11-30.
 *  Articles 3 and 4 are placeholders. */
export const ARTICLES: Article[] = [
  {
    slug: "call-and-text-abroad-without-roaming-charges",
    title: "How to Call and Text Abroad Without Roaming Charges",
    description: "Why calls and texts cost more abroad, which options avoid the bill, and how a RoamFi eSIM keeps you online for WhatsApp, FaceTime and everything else.",
    category: "Guides",
    coverUrl: `${B}covers/calls-abroad.svg`,
    coverAlt: "A phone with chat bubbles, a plane and a globe",
    author: team,
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    readingMinutes: 5,
    showToc: false, // demo: this article has no "In this article" block
    tldr: [
      "Roaming bills grow per minute, per text and per day. Calls and texts over mobile data do not.",
      "A RoamFi eSIM gives you mobile data in 200+ destinations, so WhatsApp, FaceTime and Messenger work like at home.",
      "Keep your home SIM for incoming codes, but switch its data roaming off.",
    ],
    sources: "**Prices checked on 30 November 2026** in the RoamFi price list for the USA (USD, taxes not included). Plans and prices change, see the live list on the [USA plan page](https://www.roamfi.net/plan/US).",
    faq: [
      { q: "Can I get a phone number with a RoamFi eSIM?", a: "RoamFi eSIMs are built for mobile data. Some Fix plans in certain regions, including some US plans, come with a number. Check the plan details on the plan page before you buy." },
      { q: "Will WhatsApp calls work on an eSIM?", a: "Yes. Any app that calls or texts over the internet works on eSIM data, including WhatsApp, FaceTime, Messenger, Telegram and Signal." },
      { q: "Do I lose my home number when I use an eSIM?", a: "No. Your home SIM stays in the phone. You choose which line is used for mobile data." },
      { q: "How do I avoid roaming charges on my home SIM?", a: "Turn off Data Roaming for your home line in the phone settings and set the eSIM as the line for mobile data." },
    ],
    faqIds: ["backup-connection"],
    relatedSlugs: ["roaming-vs-esim-for-uk-travellers", "how-to-install-an-esim"],
    bodyMd: `Most people know the feeling: the trip was great, and then the phone bill arrives. Roaming charges start the moment you leave your home network, and they add up quietly, per minute for calls, per message for texts and per day for data.

The good news: you rarely need your phone number to talk to people. You need an internet connection. This guide shows what it costs to stay reachable abroad, and how to do it for a few dollars.

## Why calls and texts cost extra abroad

When you use your home SIM in another country, your operator pays a local network to carry your traffic and passes the cost on to you. Depending on your plan that means a daily fee, a price per minute or a price per message. Some plans include a limited roaming allowance, others do not, so the rules are different for everyone. Read the roaming page of your operator before you leave.

## Ways to stay in touch abroad

| Option | What you pay | What you need | Good for |
|---|---|---|---|
| Home SIM with roaming | Your operator's daily, per-minute or per-message fees | Nothing extra | Short trips with a roaming bundle |
| Messaging and calling apps on eSIM data | The price of the data plan | An eSIM and apps like WhatsApp or FaceTime | Friends, family, bookings, work calls |
| Wi-Fi calling | Usually your normal plan rate | A stable Wi-Fi network and a supporting operator | Hotel and cafe calls |
| A local or foreign number | A separate plan | A SIM or an eSIM that includes a number | Banks and services that insist on a phone call |

For most travellers the second row is the best deal. One data plan covers maps, rides, translation and every call you make through an app.

![A phone with chat bubbles](${B}covers/figure-wifi-calls.svg)

\`\`\`promo
code: BLOGCALL5
\`\`\`

## What it costs: a week in the USA

The USA is a typical example, because roaming there is expensive for many travellers. These are the current RoamFi Fix plans for the country, all with hotspot and 5G support:

| Plan | Data | Validity | Price (USD) |
|---|---|---|---|
| Short stay | 5 GB | 3 days | $8.14 |
| Weekend | 5 GB | 5 days | $8.83 |
| One week | 5 GB | 7 days | $10.21 |
| Two weeks | 10 GB | 15 days | $16.42 |
| Heavy use | Unlimited, 5 Mbps after 1 GB high speed per day | 7 days | $21.53 |

Five gigabytes is plenty for messaging and voice calls: an hour of WhatsApp calling uses far less than one gigabyte. See every plan on the [USA eSIM page](https://www.roamfi.net/plan/US), or browse all [200+ destinations](https://www.roamfi.net/destinations).

## When a phone number still matters

Some situations need a real number:

- **Banks and government offices** that confirm by phone call or text code.
- **Airlines and hotels** that only reach you by SMS.
- **Local businesses** without WhatsApp or email.

For these, keep your home SIM in the phone. Receiving a text code is usually cheap or free depending on your plan, but check first, and turn Data Roaming off for that line so the eSIM does the heavy lifting. If you need an outgoing number abroad, look at plans that include one before you travel.

## Set it up in five minutes

1. Check that your phone supports eSIM (Settings, Cellular or Connections).
2. Choose your destination on [roamfi.net](https://www.roamfi.net/destinations) or in the [RoamFi app](https://www.roamfi.net/download).
3. Pay and scan the QR code. The [setup guide](https://www.roamfi.net/setup) shows each step for iPhone and Android.
4. When you land, switch on the eSIM line and set it for mobile data.
5. Turn off Data Roaming on your home line.

Questions? The [FAQ](https://www.roamfi.net/faq) covers coverage, installation and payments.
`,
  },
  {
    slug: "roaming-vs-esim-for-uk-travellers",
    title: "Roaming vs eSIM for UK Travellers: What to Compare Before You Fly",
    description: "UK networks charge for roaming in different ways. Here is how to compare a roaming pass with a travel eSIM, with real RoamFi prices for the UK and the USA.",
    category: "Comparisons",
    coverUrl: `${B}covers/roaming-vs-esim-uk.svg`,
    coverAlt: "A phone next to two price cards",
    author: team,
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    readingMinutes: 7,
    tldr: [
      "Roaming prices depend on your network, your plan and the country. Check the daily fee and the data cap before you fly.",
      "A travel eSIM is a fixed price for a set amount of data, so you know the total before the trip.",
      "RoamFi UK plans start at $5.07 for 1 GB (7 days). Prices checked on 30 November 2026.",
    ],
    sources: "**Method.** RoamFi prices come from the public RoamFi price list on 30 November 2026 (USD, taxes not included). We do not quote network roaming prices here because they change often and differ by plan: use the roaming page of your own provider for the current numbers.",
    faq: [
      { q: "Is roaming or an eSIM cheaper?", a: "Do the sum for your trip: daily roaming fee multiplied by the days you travel, compared with the price of one eSIM plan. Short trips with an included roaming allowance can be fine; longer trips and data-heavy use usually favour an eSIM." },
      { q: "Can I keep my UK number with an eSIM?", a: "Yes. Your UK SIM stays in the phone and keeps your number. The eSIM is used for mobile data only." },
      { q: "Does the eSIM work as a hotspot?", a: "Yes, RoamFi plans listed here support hotspot sharing." },
      { q: "What happens when the data runs out?", a: "On the Fix plans in this article the connection stops at the limit. You can buy another plan or use Flex, a balance that is charged per GB and does not expire." },
    ],
    faqIds: ["europe-one-esim", "family-trip"],
    relatedSlugs: ["call-and-text-abroad-without-roaming-charges", "esim-price-per-gb-index"],
    bodyMd: `Roaming rules for UK mobile customers have changed a lot in recent years. Many networks moved from free roaming in Europe to zone-based prices, where each destination can trigger a different daily fee or a different cap. That makes it hard to know what a trip will really cost.

This guide gives you a simple way to compare: what to look for in a roaming plan, how a travel eSIM works, and what RoamFi plans cost in two popular destinations.

## What to look for in a roaming plan

Before you fly, find these four things on your network's roaming page:

- **Daily or monthly fee:** how much you pay per day or per pass, and whether it renews on its own.
- **Which countries are included:** zones differ, and a neighbouring country can sit in a different zone.
- **Data cap:** the amount of data included, and what happens after it, such as slower speeds or extra charges.
- **Time limits:** some plans limit how many days you can roam in a row.

## Roaming pass or travel eSIM?

| | Roaming pass | Travel eSIM (RoamFi) |
|---|---|---|
| Price structure | Daily or monthly fee set by your network | One price per plan, shown before you buy |
| Number | Your UK number works as usual | Data only, your UK number stays on your SIM |
| Calls and texts | Included or charged, depends on plan | Via apps over data, such as WhatsApp or FaceTime |
| Setup | Often switched on automatically | Install a QR code once, 1 to 2 minutes |
| Hotspot | Depends on the plan | Supported on the plans below |
| Best for | Short trips with an allowance | Known trip length and data needs |

\`\`\`promo
code: BLOGUK5
\`\`\`

## Example: a week in the USA

The USA is a popular long-haul destination for UK travellers. Current RoamFi Fix plans for the country:

| Plan | Data | Validity | Price (USD) |
|---|---|---|---|
| Short stay | 5 GB | 3 days | $8.14 |
| One week | 5 GB | 7 days | $10.21 |
| Two weeks | 10 GB | 15 days | $16.42 |
| Heavy use | Unlimited, 5 Mbps after 1 GB high speed per day | 7 days | $21.53 |

To compare, take your network's daily roaming fee, multiply it by 7, and put it next to $10.21. Browse the full list on the [USA page](https://www.roamfi.net/plan/US).

## Example: visiting the UK

If you are coming to the UK from abroad, these RoamFi plans work on the UK networks (the carriers listed for the country are Three, O2 and Vodafone):

| Data | Validity | Price (USD) |
|---|---|---|
| 1 GB | 7 days | $5.07 |
| 3 GB | 30 days | $8.32 |
| 5 GB | 30 days | $11.57 |
| 10 GB | 30 days | $17.42 |
| 20 GB | 30 days | $25.22 |

All plans support 5G where the network offers it and can share data as a hotspot. Details are on the [UK page](https://www.roamfi.net/plan/GB).

## One eSIM for many countries: Flex

If you travel often or visit several countries in one trip, a Fix plan for each country can get tedious. [Flex](https://www.roamfi.net/destinations) is a balance you top up and spend per gigabyte in 200+ destinations. At the time of writing the Flex price for the UK and the USA is $2.33 per GB, and the balance does not expire.

## Switching from roaming to an eSIM: a short checklist

1. Check that your phone is eSIM compatible and not locked to one network.
2. Choose a plan for your destination and install it on Wi-Fi before you leave.
3. On arrival, switch the eSIM line on and select it for mobile data.
4. Switch off Data Roaming for your home SIM.
5. Keep the home SIM in the phone to receive calls and texts if you need them.

Need help? See the [setup guide](https://www.roamfi.net/setup) or the [FAQ](https://www.roamfi.net/faq).
`,
  },
  {
    slug: "esim-price-per-gb-index",
    title: "eSIM price per GB index 2026: how prices differ by country",
    description: "A dated table of eSIM price per GB by country and provider, with the method and the date of every price.",
    category: "Data",
    coverUrl: `${B}covers/us-esim-plans.svg`,
    coverAlt: "A phone and price lines",
    author: team,
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readingMinutes: 5,
    tldr: ["DEMO: one table, dated prices.", "DEMO: the method is published.", "DEMO: updated monthly."],
    faq: [{ q: "How often is the index updated? (demo)", a: "Monthly. The update date is shown at the top of the page." }],
    bodyMd: `## Index (demo)

| Country | Provider A | Provider B | RoamFi |
|---|---|---|---|
| USA | $x.xx | $x.xx | $x.xx |
| Japan | $x.xx | $x.xx | $x.xx |

## Method (demo)

Describe exactly how prices were collected.`,
  },
  {
    slug: "how-to-install-an-esim",
    title: "How to install an eSIM on iPhone and Android in 5 minutes",
    description: "Step by step eSIM installation by QR code or manual entry on iPhone and Android, with common problems and fixes.",
    category: "How it works",
    coverUrl: `${B}covers/install-esim.svg`,
    coverAlt: "A phone with a QR code",
    author: team,
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-20",
    readingMinutes: 4,
    tldr: ["DEMO: use stable Wi-Fi.", "DEMO: scan the QR code or enter the details.", "DEMO: turn on data roaming for the eSIM line."],
    faq: [{ q: "Can I install the eSIM twice? (demo)", a: "Usually no. Install it on the device you will use." }],
    bodyMd: `## iPhone (demo)

1. Settings, Cellular, Add eSIM.
2. Scan the QR code.

## Android (demo)

1. Settings, Connections, SIM manager, Add eSIM.
2. Scan the QR code or enter the activation code.`,
  },

  // Filler entries: only to test the grid and the pager. Delete in production.
  ...Array.from({ length: 68 }, (_, i): Article => {
    const d = new Date(Date.UTC(2026, 9, 31 - i)).toISOString().slice(0, 10);
    return {
      slug: `placeholder-article-${i + 1}`,
      title: i === 2 ? "Placeholder article 3: a very long title that keeps going to show that nothing is cut off and the cards in the same row grow in height together with it" : `Placeholder article ${i + 1}: layout test only`,
      description: "Filler entry for testing the grid and the pager.",
      category: "Guides",
      coverUrl: `${B}covers/${["calls-abroad", "roaming-vs-esim-uk", "us-esim-plans", "install-esim"][i % 4]}.svg`,
      coverAlt: "Illustration",
      author: team,
      publishedAt: d,
      updatedAt: d,
      readingMinutes: 3 + (i % 6),
      tldr: [],
      faq: [],
      bodyMd: "## Placeholder\n\nFiller text.",
    };
  }),
];
