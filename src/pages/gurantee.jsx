import React, { useEffect, useRef } from 'react';
import { ShieldCheck, ArrowRight, BookOpen,Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
// Define the custom color palette for styling consistency
const COLORS = {
  green: '#166534', // heritage-green (Primary)
  sage: '#A7F3D0',  // heritage-sage (Secondary/Light accent)
  gold: '#FBBF24',  // heritage-gold (Accent)
  dark: '#064E3B',  // heritage-dark (Dark contrast)
};

// Custom styles for scroll-reveal animation
const customStyles = `
  @keyframes slideIn {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .scroll-reveal {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    will-change: opacity, transform;
  }
  .scroll-reveal.is-visible {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Helper component for animated list items (used for the bullet points)
const AnimatedListItem = ({ children, delay }) => {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        ref.current.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <li ref={ref} className="flex items-start mb-5 scroll-reveal" style={{ transitionDelay: `${delay}ms` }}>
      {/* Primary green checkmark icon */}
      <ShieldCheck className="w-5 h-5 text-[#166534] mr-3 mt-1 flex-shrink-0 opacity-80" />
      <p className="text-gray-700 font-medium leading-relaxed">{children}</p>
    </li>
  );
};

const App = () => {
  const pageRef = useRef(null);

  // Scroll Reveal Hook for major sections
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.05, // Trigger when 5% of the element is visible
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Optionally stop observing once visible
          // observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    if (pageRef.current) {
      pageRef.current.querySelectorAll('.content-section, .callout-box, .section-title-element').forEach(el => {
        observer.observe(el);
      });
    }

    return () => observer.disconnect();
  }, []);

  // Reusable Section Title component
  const SectionTitle = ({ title, delay }) => (
    <div 
      className="scroll-reveal section-title-element" 
      style={{ transitionDelay: `${delay}ms` }}
    >
      <h2 className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] mt-12 mb-6 pb-2 inline-block relative">
        {title}
        {/* Gold underline for emphasis */}
        <span className="absolute left-0 bottom-0 h-1 w-full bg-[#FBBF24] rounded-full opacity-70"></span>
      </h2>
    </div>
  );

  // Reusable Sub-Section Title component
  const SubSectionTitle = ({ title }) => (
    <h3 className="text-xl font-bold text-[#166534] mt-8 mb-4 border-l-4 border-[#A7F3D0] pl-3">
      {title}
    </h3>
  );

  return (
    <>
      {/* Custom Styles Injection */}
      <style>{customStyles}</style>
      
      {/* Header Banner - Dark Contrast and Gold Accent */}
      <div className="bg-[#064E3B] text-white py-8 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center">
            <Link to="/LandingPage" className="inline-flex">

          <Crown className="w-12 h-12 text-[#FBBF24] mr-4 mb-4 md:mb-0 flex-shrink-0" aria-hidden="true"/>
          </Link>
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Ancestry Roots
            </h1>
            <p className="text-[#A7F3D0] text-xl mt-1">Legal and Policy Guarantees</p>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div ref={pageRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white">

        {/* Updated Notice Box (Callout Box Style) */}
        <div className="callout-box p-6 mb-12 rounded-xl bg-[#A7F3D0]/70 border border-[#FBBF24] shadow-md scroll-reveal" style={{ transitionDelay: '50ms' }}>
          <p className="text-lg text-[#064E3B] font-semibold">
            Last Updated: <span className="font-extrabold text-[#166534]">December 16, 2025</span>
          </p>
          <p className="text-sm mt-2 text-gray-700">
            These policies apply to the Ancestry Roots website and the Ancestry Tree Builder application.
          </p>
        </div>
        
        {/* Introduction Paragraphs */}
        <p className="text-gray-700 mb-6 leading-relaxed scroll-reveal" style={{ transitionDelay: '100ms' }}>
          Please read these Legal and Policy Guarantees ("Guarantees", "Service Policies") carefully before using the Ancestry Roots website and the Ancestry Tree Builder application (the "Service") operated by NaNatec Ltd. ("us", "we", or "our").
        </p>
        <p className="text-gray-700 mb-12 leading-relaxed scroll-reveal" style={{ transitionDelay: '150ms' }}>
          Your access to and use of the Service is conditioned on your acceptance of and compliance with these Guarantees. These Guarantees apply to all visitors, users, and others who access or use the Service. By accessing or using the Service, you agree to be bound by these Guarantees. If you disagree with any part of the Guarantees, you may not access the Service.
        </p>

        {/* 1. User Accounts */}
        <section className="content-section">
          <SectionTitle title="1. User Accounts" delay={200} />
          <p className="text-gray-700 leading-relaxed mb-4">
            When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, whether your password is with our Service or a third-party service.
          </p>
          <p className="text-gray-700 leading-relaxed">
            You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
          </p>
        </section>

        {/* 2. Content and User-Generated Data */}
        <section className="content-section">
          <SectionTitle title="2. Content and User-Generated Data" delay={300} />
          
          <SubSectionTitle title="2.1. Content" />
          <p className="text-gray-700 leading-relaxed mb-4">
            Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material ("Content"). You are responsible for the Content that you post to the Service, including its legality, reliability, and appropriateness.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            By posting Content to the Service, you grant us the right and license to use, modify, publicly perform, publicly display, reproduce, and distribute such Content on and through the Service.
          </p>

          <SubSectionTitle title="2.2. Genealogy Data" />
          <p className="text-gray-700 leading-relaxed mb-4">
            The core function of the Service is the creation and storage of family trees ("Genealogy Data"). This data, while stored on our platform, remains the property of the user who contributed it.
          </p>
          <ul className="list-none pl-0 mt-6 space-y-2 rounded-lg p-4 border border-[#A7F3D0]">
            <AnimatedListItem delay={400}>
              Confidentiality: We treat all Genealogy Data as private and confidential. We will not share your private family data with third parties without your explicit consent, except as required by law.
            </AnimatedListItem>
            <AnimatedListItem delay={500}>
              Accuracy: You are solely responsible for the accuracy of all Genealogy Data you enter. We do not verify the information provided.
            </AnimatedListItem>
            <AnimatedListItem delay={600}>
              Collaboration: By inviting other users to collaborate on your family tree, you agree to share your Genealogy Data with them.
            </AnimatedListItem>
          </ul>
        </section>

        {/* 3. Intellectual Property */}
        <section className="content-section">
          <SectionTitle title="3. Intellectual Property" delay={700} />
          <p className="text-gray-700 leading-relaxed">
            The Service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive property of NaNatec Ltd. and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of NaNatec Ltd.
          </p>
        </section>

        {/* 4. Links To Other Web Sites */}
        <section className="content-section">
          <SectionTitle title="4. Links To Other Web Sites" delay={800} />
          <p className="text-gray-700 leading-relaxed mb-4">
            Our Service may contain links to third-party web sites or services that are not owned or controlled by NaNatec Ltd. NaNatec Ltd. has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party web sites or services.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            You further acknowledge and agree that NaNatec Ltd. shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods, or services available on or through any such web sites or services.
          </p>
          {/* Highlight Box */}
          <div className="callout-box p-4 rounded-xl bg-[#A7F3D0] text-[#064E3B] border border-gray-300 shadow-sm font-semibold scroll-reveal" style={{ transitionDelay: '850ms' }}>
            We strongly advise you to read the terms and conditions and privacy policies of any third-party web sites or services that you visit.
          </div>
        </section>

        {/* 5. Termination */}
        <section className="content-section">
          <SectionTitle title="5. Termination" delay={900} />
          <p className="text-gray-700 leading-relaxed mb-4">
            We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Upon termination, your right to use the Service will immediately cease. If you wish to terminate your account, you may simply discontinue using the Service or contact support.
          </p>
        </section>

        {/* 6. Indemnification */}
        <section className="content-section">
          <SectionTitle title="6. Indemnification" delay={1000} />
          <p className="text-gray-700 leading-relaxed mb-4">
            You agree to defend, indemnify and hold harmless NaNatec Ltd. and its licensee and licensors, and their employees, contractors, agents, officers, and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses (including but not limited to attorney's fees), resulting from or arising out of:
          </p>
          <ol className="list-decimal pl-5 text-gray-700 leading-relaxed space-y-2 marker:text-[#166534] marker:font-bold">
            <li>your use and access of the Service, by you or any person using your account and password;</li>
            <li>a breach of these Terms; or</li>
            <li>Content posted on the Service.</li>
          </ol>
        </section>

        {/* 7. Limitation Of Liability */}
        <section className="content-section">
          <SectionTitle title="7. Limitation Of Liability" delay={1100} />
          <p className="text-gray-700 leading-relaxed">
            In no event shall NaNatec Ltd., nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory, whether or not we have been informed of the possibility of such damage, and even if a remedy set forth herein is found to have failed of its essential purpose.
          </p>
        </section>

        {/* 8. Disclaimer */}
        <section className="content-section">
          <SectionTitle title="8. Disclaimer" delay={1200} />
          <p className="text-gray-700 leading-relaxed mb-4">
            Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. The Service is provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of performance.
          </p>
          <p className="text-gray-700 leading-relaxed">
            NaNatec Ltd. does not warrant that a) the Service will function uninterrupted, secure, or available at any particular time or location; b) any errors or defects will be corrected; c) the Service is free of viruses or other harmful components; or d) the results of using the Service will meet your requirements.
          </p>
        </section>

        {/* 9. Legal and Policy Guarantees */}
        <section className="content-section">
          <SectionTitle title="9. Legal and Policy Guarantees" delay={1300} />
          <SubSectionTitle title="9.1. Data Protection Commitment" />
          <p className="text-gray-700 leading-relaxed mb-4">
            We commit to protecting the integrity and confidentiality of your Genealogy Data and personal information. We implement industry-standard technical and organizational security measures to prevent unauthorized access, disclosure, modification, or destruction of data.
          </p>
          <SubSectionTitle title="9.2. Privacy and Compliance" />
          <p className="text-gray-700 leading-relaxed mb-4">
            We adhere to strict privacy standards. We guarantee that your personal data is processed in accordance with our Privacy Policy and all applicable data protection laws, including GDPR principles, regardless of your location. We will never sell your personal data or Genealogy Data to third-party marketers.
          </p>
          <SubSectionTitle title="9.3. Transparency in Processing" />
          {/* Highlight Box */}
          <div className="callout-box p-4 rounded-xl bg-[#A7F3D0] text-[#064E3B] border border-gray-300 shadow-sm font-semibold scroll-reveal" style={{ transitionDelay: '1350ms' }}>
            You have the right to request access to, correction of, or deletion of your personal data at any time. All data processing is documented and transparent, as further detailed in our Privacy Policy.
          </div>
        </section>

        {/* 10. Governing Law */}
        <section className="content-section">
          <SectionTitle title="10. Governing Law" delay={1400} />
          <p className="text-gray-700 leading-relaxed">
            These Guarantees shall be governed and construed in accordance with the laws of the jurisdiction where NaNatec Ltd. is registered, without regard to its conflict of law provisions.
          </p>
        </section>

        {/* 11. Changes */}
        <section className="content-section">
          <SectionTitle title="11. Changes" delay={1500} />
          <p className="text-gray-700 leading-relaxed mb-4">
            We reserve the right, at our sole discretion, to modify or replace these Guarantees at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
          </p>
          {/* Highlight Box */}
          <div className="callout-box p-4 rounded-xl bg-[#A7F3D0] text-[#064E3B] border border-gray-300 shadow-sm font-semibold scroll-reveal" style={{ transitionDelay: '1550ms' }}>
            By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised Guarantees. If you do not agree to the new Guarantees, please stop using the Service.
          </div>
        </section>

        {/* Contact Us */}
        <div className="mt-20 pt-8 border-t-4 border-[#166534] rounded-t-lg">
          <h2 className="text-3xl font-bold text-[#064E3B] mb-4 flex items-center">
            Get In Touch <ArrowRight className="w-6 h-6 ml-3 text-[#FBBF24]" />
          </h2>
          <p className="text-gray-700 leading-relaxed">
            If you have any questions about these Guarantees, please contact us at <a href="mailto:legal@nanatec.com" className="text-[#166534] font-bold hover:underline">legal@nanatec.com</a>.
          </p>
        </div>

      </div>
      {/* Footer - Primary Green Color */}
<footer className="text-white py-10" style={{ backgroundColor: COLORS.dark }}>
  <div className="flex justify-center mb-4">
    {/* Short, centered top border */}
<div className="border-t border-gray-800 mx-auto w-[800px]"></div>
  </div>

  <div className="mt-4 text-center text-sm text-gray-500">
    &copy; 2025 NaNatec Ltd. All rights reserved.
  </div>
</footer>

    </>
  );
};

export default App;