import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Cookie Policy",
  "Learn which types of cookies the Ingveri Cat website uses and how to manage your browser preferences.",
  "/cookie-policy/",
);

import React from 'react';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Cookie Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            <strong>Last Updated:</strong> January 22, 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. What Are Cookies</h2>
            <p className="text-gray-700 mb-4">
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. 
              They are widely used to make websites work more efficiently and provide information to the owners of the site.
            </p>
            <p className="text-gray-700 mb-4">
              Cookies set by the website owner (in this case, Ingvericat) are called &quot;first party cookies&quot;. 
              Cookies set by parties other than the website owner are called &quot;third party cookies&quot;.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Why We Use Cookies</h2>
            <p className="text-gray-700 mb-4">
              We use cookies for several reasons:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Essential Cookies:</strong> Some cookies are essential for the operation of our website. They enable you to navigate the site and use its features.</li>
              <li><strong>Performance Cookies:</strong> These cookies collect information about how visitors use our website, such as which pages are visited most often. This helps us improve how our website works.</li>
              <li><strong>Functionality Cookies:</strong> These cookies allow our website to remember choices you make (such as your language preference) and provide enhanced, more personal features.</li>
              <li><strong>Analytics Cookies:</strong> We use these cookies to understand how visitors interact with our website by collecting and reporting information anonymously.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Types of Cookies We Use</h2>
            
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">3.1 Strictly Necessary Cookies</h3>
              <p className="text-gray-700 mb-2">
                These cookies are essential for you to browse the website and use its features. Without these cookies, 
                services you have asked for cannot be provided.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mt-3">
                <p className="text-sm text-gray-600">
                  <strong>Examples:</strong> Session cookies, security cookies
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">3.2 Performance Cookies</h3>
              <p className="text-gray-700 mb-2">
                These cookies collect information about how you use our website, such as which pages you visit most often. 
                This data helps us optimize our website and make it easier for you to navigate.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mt-3">
                <p className="text-sm text-gray-600">
                  <strong>Examples:</strong> Google Analytics
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">3.3 Functionality Cookies</h3>
              <p className="text-gray-700 mb-2">
                These cookies allow our website to remember the choices you make and provide enhanced features. 
                For example, they may remember your login details or language preference.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mt-3">
                <p className="text-sm text-gray-600">
                  <strong>Examples:</strong> Language preference cookies, user session cookies
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Third-Party Cookies</h2>
            <p className="text-gray-700 mb-4">
              In addition to our own cookies, we may also use various third-party cookies to report usage statistics 
              of the website and deliver advertisements on and through the website.
            </p>
            <p className="text-gray-700 mb-4">
              Third-party services we use may include:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Google Analytics:</strong> To analyze website traffic and usage patterns</li>
              <li><strong>Social Media Platforms:</strong> To enable social media sharing features</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. How to Control Cookies</h2>
            <p className="text-gray-700 mb-4">
              You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Browser Settings:</strong> Most web browsers allow you to control cookies through their settings. 
              You can set your browser to refuse cookies or delete certain cookies. Please note that if you choose to block 
              cookies, some features of our website may not function properly.</li>
              <li><strong>Cookie Consent Tool:</strong> When you first visit our website, we will display a cookie consent banner 
              allowing you to accept or reject non-essential cookies.</li>
            </ul>
            <p className="text-gray-700 mt-4">
              To learn more about how to manage cookies in different browsers, please visit:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Microsoft Edge</a></li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">6. Updates to This Policy</h2>
            <p className="text-gray-700 mb-4">
              We may update this Cookie Policy from time to time to reflect changes in our practices or for other 
              operational, legal, or regulatory reasons. Please revisit this page regularly to stay informed about 
              our use of cookies.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">7. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about our use of cookies, please contact us at:
            </p>
            <p className="text-gray-700">
              Email: <a href="mailto:privacy@ingvericat.com" className="text-blue-600 hover:underline">privacy@ingvericat.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
