import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-white">
      <div className="container-custom">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: {new Date().getFullYear()}</p>

        <div className="prose prose-gray max-w-none">
          <p>
            We value your privacy. This page explains what information we collect, how we use it,
            and your choices. For any questions, contact us at
            <a className="text-octazen-800 underline ml-1" href="mailto:contact@octazentechnologies.com">contact@octazentechnologies.com</a>.
          </p>

          <h2>Information We Collect</h2>
          <p>
            We may collect contact details you provide (like name, email, and phone) and basic usage
            information to improve our services.
          </p>

          <h2>How We Use Information</h2>
          <ul>
            <li>Respond to inquiries and provide services</li>
            <li>Improve website performance and user experience</li>
            <li>Maintain security and prevent abuse</li>
          </ul>

          <h2>Data Sharing</h2>
          <p>
            We do not sell your personal information. We may share data with trusted providers solely
            to operate and improve our services, bound by confidentiality obligations.
          </p>

          <h2>Your Rights</h2>
          <p>
            You can request access, correction, or deletion of your personal information by contacting us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;


