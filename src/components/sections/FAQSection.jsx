import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import faqs from '../../constants/faqs.js';
import SectionHeading from '../common/SectionHeading.jsx';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section>
      <div className="section-shell faq-layout">
        <SectionHeading title="Questions before you begin?" description="Everything you need to know before booking your first session." />
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                <button type="button" onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                  {faq.question}
                  <ChevronDown size={20} aria-hidden="true" />
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
