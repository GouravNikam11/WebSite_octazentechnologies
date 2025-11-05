import React from 'react';

const TermsAndConditions: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-white">
      <div className="container-custom">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Terms & Conditions</h1>
        <p className="text-gray-600 mb-8">Effective date: {new Date().getFullYear()}</p>

        <div className="prose prose-gray max-w-none">
          <h2>Use of Site</h2>
          <p>
            By accessing or using this website, you agree to these terms. Do not misuse the services
            or attempt to interfere with their operation.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            All content, branding, and assets are owned by Octazen Technologies unless otherwise stated.
            You may not reproduce or distribute without permission.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            The site is provided “as is.” We are not liable for any indirect or consequential damages
            arising from use of the site.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these terms from time to time. Continued use of the site constitutes acceptance
            of the updated terms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;


