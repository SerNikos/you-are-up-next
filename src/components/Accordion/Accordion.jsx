import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Accordion.css";
import { useTranslation } from "react-i18next";
import scrollCloseSound from "../../assets/audio/sound effects/scroll close.mp3";
import scrollOpenSound from "../../assets/audio/sound effects/scroll open.mp3";
import { getLocalizedPath } from "../../utils/localePath.js";

function playAccordionSound(isOpening) {
  const sound = new Audio(isOpening ? scrollOpenSound : scrollCloseSound);
  sound.volume = 0.7;
  sound.play().catch(() => {});
}

export const Accordion = () => {
  const { t, i18n } = useTranslation();
  const [selected, setSelected] = useState(null);

  const toggle = (index) => {
    const isOpening = selected !== index;
    playAccordionSound(isOpening);
    setSelected(isOpening ? index : null);
  };

  const data = [
    {
      question: t("faq.questions.q1"),
      answer: t("faq.questions.a1"),
    },
    {
      question: t("faq.questions.q2"),
      answer: t("faq.questions.a2"),
    },
    {
      question: t("faq.questions.q3"),
      answer: (
        <>
          {t("faq.questions.a3_part1")}
          <Link
            to={getLocalizedPath("/ContactUs", i18n.language.slice(0, 2))}
            className="accordion-span"
          >
            {t("faq.questions.a3_link")}
          </Link>
          {t("faq.questions.a3_part2")}
        </>
      ),
    },
    {
      question: t("faq.questions.q4"),
      answer: (
        <>
          {t("faq.questions.a4_part1")}
          <a
            href="https://www.instagram.com/youareupnext_game/"
            target="_blank"
            rel="noopener noreferrer"
            className="accordion-span"
          >
            {t("faq.questions.a4_link")}
          </a>
          {t("faq.questions.a4_part2")}
        </>
      ),
    },
  ];

  return (
    <div className="accordion-container">
      <div className="accordion">
        <h2 className="accordion-title">{t("faq.title")}</h2>
        <p className="accordion-description">{t("faq.description")}</p>
        <ul>
          {data.map((faq, index) => (
            <li key={index} className="accordion-item">
              <button
                type="button"
                className="accordion-question"
                onClick={() => toggle(index)}
                aria-expanded={selected === index}
                aria-controls={`faq-answer-${index}`}
              >
                {faq.question}
                <span
                  className={`expand-symbol ${selected === index ? "open" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <div
                id={`faq-answer-${index}`}
                className={`accordion-answer ${
                  selected === index ? "open" : ""
                }`}
                role="region"
                inert={selected !== index}
              >
                <div className="accordion-answer-content">{faq.answer}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
