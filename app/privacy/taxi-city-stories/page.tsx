import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Taxi City Stories Privacy Policy",
  "Learn how Taxi City Stories handles player data and how to contact Ingveri Cat with privacy questions.",
  "/privacy/taxi-city-stories/",
);

const link = 'text-blue-600 hover:underline';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">{title}</h2>
      <div className="text-gray-700 space-y-4">{children}</div>
    </section>
  );
}

export default function TaxiCityStoriesPrivacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Taxi City Stories — Privacy Policy</h1>
        <p className="text-gray-600 mb-6">
          <strong>Effective Date:</strong> November 29, 2026
        </p>
        <p className="text-gray-700 mb-8">
          This policy covers the Taxi City Stories game for Android, iPhone and iPad, published by Insp games OÜ
          (&quot;we&quot;).
        </p>

        <Section title="1. What the game stores">
          <p>
            The game keeps your progress (best score, settings, tutorial state) only on your device. We have no accounts
            and no game servers, and we do not receive this data. If your device backs up app data, the saves may be part
            of that backup.
          </p>
        </Section>

        <Section title="2. Advertising">
          <p>
            The game shows ads through Appodeal and the advertising networks it works with. To show, measure and protect
            ads, these companies may collect data such as the advertising identifier, device and operating system
            information, IP address and the approximate location derived from it, how you interact with ads, and
            diagnostic data.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Appodeal privacy policy and list of partners:{' '}
              <a href="https://appodeal.com/privacy-policy/" className={link}>appodeal.com/privacy-policy</a>
            </li>
            <li>
              Where the law requires it (for example in the European Economic Area and the United Kingdom) you are asked
              for consent before personalised ads are shown.
            </li>
            <li>
              On iPhone and iPad the advertising identifier is used only if you allow tracking when asked. You can change
              this in Settings &gt; Privacy &amp; Security &gt; Tracking.
            </li>
            <li>On Android you can reset or delete the advertising ID in Settings &gt; Google &gt; Ads.</li>
          </ul>
        </Section>

        <Section title="3. Children">
          <p>The game is not directed at children under 13 (or the higher age set by local law).</p>
        </Section>

        <Section title="4. Your rights">
          <p>
            You may ask for access to, or deletion of, your personal data. Data collected by advertising companies is held
            by them, and their policies explain how to make a request. You can also write to us at the address below.
          </p>
        </Section>

        <Section title="5. Changes">
          <p>We will publish changes on this page and update the effective date.</p>
        </Section>

        <Section title="6. Contact">
          <p>
            Email: <a href="mailto:ingvericat@gmail.com" className={link}>ingvericat@gmail.com</a>
          </p>
        </Section>
      </div>
    </div>
  );
}
