import React from "react";
import Link from "next/link";
export default function PrivacyPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center ">
        Privacy Policy
      </h1>

      <p className="mb-6 text-gray-700">
        Welcome to <strong>Vikash Thakur</strong> ("we", "us", or "our"). By
        accessing <strong>vikashthakur.com.np</strong>, you agree to these Terms
        of Service. Please read them carefully.
      </p>

      <section className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold mb-2">
            1. Information We Collect
          </h1>
          <p className="text-gray-700">
            We may collect the following information:
          </p>
          <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
            <li>
              Information you voluntarily provide (e.g., contact forms,
              newsletter sign-ups)
            </li>
            <li>
              Technical information such as browser type, device, IP address,
              and usage data
            </li>
            <li>Cookies and similar tracking technologies</li>
          </ul>
        </div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">
            2. How We Use Information
          </h1>
          <p className="text-gray-700">Information may be used to:</p>
          <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
            <li>Improve and maintain the website</li>
            <li>Respond to inquiries and provide support</li>

            <li>Analyze traffic and user behavior</li>

            <li>
              Display relevant advertisements through third-party services
              (e.g., Google AdSense)
            </li>
          </ul>
        </div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">
            3. Third-Party Services
          </h1>
          <p className="text-gray-700">
            We may use third-party services for analytics, advertising, and
            hosting. These services may collect data independently and have
            their own privacy policies. By using this site, you consent to their
            data collection practices.
          </p>
        </div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">4. Cookies</h1>
          <p className="text-gray-700">
            Cookies are used to enhance your experience, track site usage, and
            display personalized ads. You may disable cookies in your browser
            settings, but some features may not function properly.
          </p>
        </div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">5. Data security</h1>
          <p className="text-gray-700">
            We take reasonable measures to protect your information from
            unauthorized access or disclosure. However, no method of
            transmission or storage is 100% secure, and we cannot guarantee
            absolute security
          </p>
        </div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">6. Children's Privacy</h1>
          <p className="text-gray-700">
            This website is not intended for children under 13. We do not
            knowingly collect personal information from children.
          </p>
        </div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">7. Change in Policy</h1>
          <p className="text-gray-700">
            We may update this Privacy Policy at any time. Updates will be
            posted on this page, and your continued use of the website
            constitutes acceptance of the revised policy.
          </p>
        </div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">8. Contact Us</h1>
          <p className="text-gray-700">
            {" "}
            If you have any questions about this Privacy Policy, please contact
            us at
            <a href="mailto::thakurmr221@gmail.com" className="text-blue-700">
              {" "}
              thakurmr221@gmail.com
            </a>
          </p>
        </div>
        <div className="text-center mt-10">
          <Link
            className="text-blue-600 hover:text-blue-800 font-medium"
            href="/"
          >
            ← Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
