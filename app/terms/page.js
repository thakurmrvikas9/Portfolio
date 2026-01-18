import React from "react";
import Link from "next/link";

const Term = () => {
  return (
    <div id="root">
      <div>
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center ">
            Term and Services
          </h1>
          <p className="mb-6 text-gray-700">
            Welcome to <strong>Vikash Thakur</strong> ("we", "us", or "our"). By
            accessing <strong>vikashthakur.com.np</strong>, you agree to these
            Terms of Service. Please read them carefully.
          </p>
          <section className="space-y-8">
            <div>
              <h1 className="text-2xl font-semibold mb-2">
                1. Use of containts
              </h1>
              <p className="text-gray-700">
                All content on this site, including text, images, code, and
                multimedia, is for informational and educational purposes. You
                may view and share content for personal use only. Commercial
                use, reproduction, or modification requires explicit permission.
              </p>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">2. User Conduct</h1>
              <p className="text-gray-700">
                Users must not engage in activities that disrupt the site or
                infringe on others' rights. Prohibited actions include, but are
                not limited to:
              </p>
              <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                <li>Uploading harmful or illegal content</li>
                <li>Spamming or automated data scraping</li>
                <li>Attempting unauthorized access</li>
              </ul>
            </div>
            <div>
              <h1 className="mb-2 text-2xl font-semibold">
                3. Third-party Services
              </h1>
              <p className="text-gray-700">
                We may use third-party services such as Google AdSense. These
                services have their own terms and privacy policies. By using
                this site, you acknowledge that third-party services may collect
                and process data independently.
              </p>
            </div>

            <div>
              <h1 className="mb-2 text-2xl font-semibold">
                4. Intellectual Property
              </h1>
              <p className="text-gray-700">
                All intellectual property on this website, including content and
                design, is owned by Vikash Thakur unless otherwise noted.
                Unauthorized use is strictly prohibited.
              </p>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">5. Disclaimer</h1>
              <p className="text-gray-700">
                The website and its content are provided "as is". We make no
                warranties regarding accuracy, completeness, or reliability. Use
                the information at your own risk.
              </p>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">
                6. Limitation of Liability
              </h1>
              <p className="text-gray-700">
                Vikash Thakur is not liable for any direct, indirect,
                incidental, or consequential damages arising from use of the
                website, including technical issues, data loss, or reliance on
                content.
              </p>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">
                7. Change in Terms
              </h1>
              <p className="text-gray-700">
                We may update these Terms at any time. Changes will be posted
                here, and continued use of the site constitutes acceptance of
                the updated Terms.
              </p>
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2">8. Contact</h1>
              <p className="text-gray-700">
                For questions regarding these Terms, contact us at{" "}
                <a
                  href="mailto:thakurmr221@gmail.com"
                  className="text-blue-600 hover:underline"
                >
                  thakurmr221@gmail.com
                </a>
              </p>
            </div>
          </section>
          <div className="text-center mt-10">
            <Link
              className="text-blue-600 hover:text-blue-800 font-medium"
              href="/"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Term;
