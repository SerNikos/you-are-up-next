import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes } from "react-icons/fa";
import "./Rules.css";
import Navbar from "../NavBar/Navbar";
import Footer from "../Footer/Footer";
import GameFlow from "../GameFlow/GameFlow";
import LoadingImage from "../LoadingImage/LoadingImage";
import SEO from "../SEO/SEO";
import DeckShowcase from "../DeckShowcase/DeckShowcase";
import { notifyExecutionerChatUsed } from "../../utils/executionerChatUsage.js";

// Asset Imports
import step0Image from "../../assets/rules-photos/setup-initial-layout.png";
import step1Image from "../../assets/rules-photos/setup-death-line.png";
import step2Image from "../../assets/rules-photos/setup-board-layout.png";
import step3Image from "../../assets/rules-photos/draw-phase.png";
import startingHandIllustration from "../../assets/useful-art/starting-hand-illustration.png";
import phase2DiscardPileImage from "../../assets/rules-photos/action-phase-discard-pile.png";
import blackMarketPurchaseImage from "../../assets/rules-photos/black-market-purchase-example.png";
import plotArmorPurchaseImage from "../../assets/rules-photos/plot-armor-purchase-examples.png";
import step45Image from "../../assets/rules-photos/executioner-phase-reveal.png";
import img1132Image from "../../assets/rules-photos/executioner-phase-dead-characters.png";

import plotArmorAllImg from "../../assets/rules-photos/plot-armor-all.png";
import actionCardBackImg from "../../assets/rules-photos/Components/AC/action-card-back.jpg";
import actionUnfairTradeImg from "../../assets/rules-photos/Components/AC/unfair-trade.jpg";
import actionSwitchImg from "../../assets/rules-photos/Components/AC/switch.jpg";
import actionImpostorImg from "../../assets/rules-photos/Components/AC/impostor.jpg";
import executionerBackImg from "../../assets/rules-photos/Components/ED/executioner-card-back.png";
import executionerLastMealImg from "../../assets/rules-photos/Components/ED/last-meal.jpg";
import executionerPaidGuardImg from "../../assets/rules-photos/Components/ED/paid-guard.jpg";
import executionerYouAreUpNextImg from "../../assets/rules-photos/Components/ED/you-are-up-next.jpg";
import blackMarketCardBackImg from "../../assets/rules-photos/Components/BM/black market cardback.jpg";
import blackMarketBreakPlotArmorImg from "../../assets/rules-photos/Components/BM/BREAK PLOT ARMOR.jpg";
import blackMarketGentlePushImg from "../../assets/rules-photos/Components/BM/GENTLE PUSH.jpg";
import blackMarketImpostorestImg from "../../assets/rules-photos/Components/BM/THE IMPOSTOREST.jpg";
import resourceCardBackImg from "../../assets/rules-photos/Components/Resources/resource-card-back.jpg";
import resourceDexterityImg from "../../assets/rules-photos/Components/Resources/resource-dexterity.jpg";
import resourceHolyDuckTapeImg from "../../assets/rules-photos/Components/Resources/resource-holy-duck-tape.jpg";
import resourceIntelligenceImg from "../../assets/rules-photos/Components/Resources/resource-intelligence.jpg";
import resourceStrengthImg from "../../assets/rules-photos/Components/Resources/resource-strength.jpg";
import resourceWisdomImg from "../../assets/rules-photos/Components/Resources/resource-wisdom.jpg";

const executionerBackCards = [
  {
    src: executionerBackImg,
    alt: "Executioner's Deck card back showing the Executioner and crows",
  },
];

const executionerExampleCards = [
  {
    src: executionerLastMealImg,
    label: "Last Meal",
    alt: "Executioner's Deck card example: Last Meal",
  },
  {
    src: executionerPaidGuardImg,
    label: "Paid Guard",
    alt: "Executioner's Deck card example: Paid Guard",
  },
  {
    src: executionerYouAreUpNextImg,
    label: "You Are Up Next",
    alt: "Executioner's Deck card example: You Are Up Next",
  },
];

const blackMarketBackCards = [
  {
    src: blackMarketCardBackImg,
    alt: "Black Market card back",
  },
];

const blackMarketExampleCards = [
  {
    src: blackMarketGentlePushImg,
    label: "A Gentle Push",
    alt: "Black Market card example: A Gentle Push",
  },
  {
    src: blackMarketImpostorestImg,
    label: "The Impostor-est",
    alt: "Black Market card example: The Impostor-est",
  },
  {
    src: blackMarketBreakPlotArmorImg,
    label: "Break Plot Armor",
    alt: "Black Market card example: Break Plot Armor",
  },
];

const resourceBackCards = [
  {
    src: resourceCardBackImg,
    flip: true,
    alt: "Resource card back with a red axe",
  },
];

const resourceExampleCards = [
  {
    src: resourceStrengthImg,
    label: "Strength",
    alt: "Strength resource card example",
  },
  {
    src: resourceDexterityImg,
    label: "Dexterity",
    alt: "Dexterity resource card example",
  },
  {
    src: resourceWisdomImg,
    label: "Wisdom",
    alt: "Wisdom resource card example",
  },
  {
    src: resourceIntelligenceImg,
    label: "Intelligence",
    alt: "Intelligence resource card example",
  },
  {
    src: resourceHolyDuckTapeImg,
    label: "Holy Duck Tape",
    alt: "Holy Duck Tape resource card example",
  },
];

const actionBackCards = [
  {
    src: actionCardBackImg,
    flip: true,
    alt: "Action card back with a blue axe",
  },
];

const actionExampleCards = [
  {
    src: actionUnfairTradeImg,
    label: "Unfair Trade",
    alt: "Action card example: Unfair Trade",
  },
  {
    src: actionSwitchImg,
    label: "Switch",
    alt: "Action card example: Switch",
  },
  {
    src: actionImpostorImg,
    label: "Impostor",
    alt: "Action card example: Impostor",
  },
];

export default function Rules() {
  const { t } = useTranslation();
  const [activePhase, setActivePhase] = useState(null);
  const [isChatPromptVisible, setIsChatPromptVisible] = useState(false);

  useEffect(() => {
    let hasUsedChatOnThisVisit = false;

    const handleChatUsed = () => {
      hasUsedChatOnThisVisit = true;
      setIsChatPromptVisible(false);
    };
    window.addEventListener("executioner-chat:used", handleChatUsed);
    const timeoutId = window.setTimeout(() => {
      if (!hasUsedChatOnThisVisit) setIsChatPromptVisible(true);
    }, 2000);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("executioner-chat:used", handleChatUsed);
    };
  }, []);

  const togglePhase = (phase) => {
    setActivePhase((currentPhase) => (currentPhase === phase ? null : phase));
  };

  const openExecutionerChat = () => {
    notifyExecutionerChatUsed();
    setIsChatPromptVisible(false);
    window.dispatchEvent(new Event("executioner-chat:open"));
  };

  return (
    <div className="the-container">
      <SEO />
      <Navbar />
      {isChatPromptVisible && (
        <aside className="rules-chat-prompt" aria-live="polite">
          <button
            type="button"
            className="rules-chat-prompt-close"
            onClick={() => setIsChatPromptVisible(false)}
            aria-label={t("chat.closePrompt")}
            title={t("chat.closePrompt")}
          >
            <FaTimes aria-hidden="true" />
          </button>
          <p>{t("chat.rulesPrompt")}</p>
          <button
            type="button"
            className="rules-chat-prompt-action"
            onClick={openExecutionerChat}
          >
            {t("chat.rulesPromptAction")}
          </button>
        </aside>
      )}
      <div className="rules-container">
        <header className="rules-header">
          <h1 className="rules-main-title">{t("rules.header_title")}</h1>
          <p className="rules-subtitle">{t("rules.header_subtitle")}</p>
        </header>

        {/* --- GAME COMPONENTS SECTION --- */}
        <section className="rules-section">
          <h2 className="rules-title">{t("rules.components.title")}</h2>
          <p className="rules-text">{t("rules.components.subtitle")}</p>

          {/* 1. Plot Armor Cards */}
          <h3 className="rules-subtitle2">
            {t("rules.components.plot_armor_card_title")}
          </h3>
          <p className="rules-text">
            {t("rules.components.plot_armor_card_desc")}
          </p>
          <div className="image-progress-wrapper">
            <LoadingImage
              src={plotArmorAllImg}
              alt="Plot Armor Cards"
              className="rules-img"
            />
          </div>

          <DeckShowcase
            title={t("rules.components.executioner_card_title")}
            description={t("rules.components.executioner_card_desc")}
            backCards={executionerBackCards}
            sampleCards={executionerExampleCards}
            backLabel={t("rules.components.card_back_label")}
            sampleLabel={t("rules.components.example_cards_label")}
          />

          <DeckShowcase
            title={t("rules.components.black_market_card_title")}
            description={t("rules.components.black_market_card_desc")}
            className="black-market-showcase"
            backCards={blackMarketBackCards}
            sampleCards={blackMarketExampleCards}
            backLabel={t("rules.components.card_back_label")}
            sampleLabel={t("rules.components.example_cards_label")}
          />

          <DeckShowcase
            title={t("rules.components.res_card_title")}
            description={t("rules.components.res_card_desc")}
            backCards={resourceBackCards}
            sampleCards={resourceExampleCards}
            backLabel={t("rules.components.card_back_label")}
            sampleLabel={t("rules.components.example_cards_label")}
          />

          <DeckShowcase
            title={t("rules.components.action_card_title")}
            description={t("rules.components.action_card_desc")}
            backCards={actionBackCards}
            sampleCards={actionExampleCards}
            backLabel={t("rules.components.card_back_label")}
            sampleLabel={t("rules.components.example_cards_label")}
          />

          {/* 6. Deck Mixing Callout */}
          <div className="rules-callout rules-mt-30">
            <p
              className="rules-text"
              style={{ margin: 0 }}
              dangerouslySetInnerHTML={{
                __html: t("rules.components.deck_mixing_desc"),
              }}
            />
          </div>
        </section>

        {/* Initial Layout & Setup */}
        <section className="rules-section rules-setup-section">
          <h2 className="rules-title">{t("rules.setup_title")}</h2>

          <div className="setup-step">
            <h3 className="rules-subtitle2">{t("rules.step1_title")}</h3>
            <p
              className="rules-text"
              dangerouslySetInnerHTML={{ __html: t("rules.step1_desc") }}
            />
            <div className="image-progress-wrapper">
              <LoadingImage
                src={step0Image}
                alt="Setup layout showing Black Market, Plot Armor, and Executioner deck"
                className="rules-img"
              />
            </div>
          </div>

          <div className="setup-step">
            <h3 className="rules-subtitle2">{t("rules.step2_title")}</h3>
            <p
              className="rules-text"
              dangerouslySetInnerHTML={{ __html: t("rules.step2_desc") }}
            />
            <div className="image-progress-wrapper">
              <LoadingImage
                src={step1Image}
                alt="Death Line layout showing Executioner, 3 Peasants, player queue, and Main Deck"
                className="rules-img"
              />
            </div>
            <ul className="rules-bullets death-line-bullets">
              <li
                dangerouslySetInnerHTML={{ __html: t("rules.step2_list1") }}
              />
              <li
                dangerouslySetInnerHTML={{ __html: t("rules.step2_list2") }}
              />
              <li
                dangerouslySetInnerHTML={{ __html: t("rules.step2_list3") }}
              />
              <li
                dangerouslySetInnerHTML={{ __html: t("rules.step2_list4") }}
              />
              {t("rules.step2_list5") && (
                <li
                  dangerouslySetInnerHTML={{ __html: t("rules.step2_list5") }}
                />
              )}
            </ul>
          </div>

          {/* Player Count Deck Adjustments Section */}

          <div className="rules-callout">
            <h4 className="rules-callout-title">
              {t("rules.adjustments_2p_title")}
            </h4>
            <p
              className="rules-text"
              dangerouslySetInnerHTML={{
                __html: t("rules.adjustments_2p_intro"),
              }}
            />
            <ul className="rules-bullets">
              <li
                dangerouslySetInnerHTML={{
                  __html: t("rules.adjustments_2p_item1"),
                }}
              />
              <li
                dangerouslySetInnerHTML={{
                  __html: t("rules.adjustments_2p_item2"),
                }}
              />
              <li
                dangerouslySetInnerHTML={{
                  __html: t("rules.adjustments_2p_item3"),
                }}
              />
              <li
                dangerouslySetInnerHTML={{
                  __html: t("rules.adjustments_2p_item4"),
                }}
              />
            </ul>
          </div>

          <div className="setup-step">
            <h3 className="rules-subtitle2">{t("rules.step3_title")}</h3>
            <p
              className="rules-text"
              dangerouslySetInnerHTML={{ __html: t("rules.step3_desc") }}
            />
            <div className="image-progress-wrapper">
              <LoadingImage
                src={step2Image}
                alt="The Board layout positioned below the Death Line"
                className="rules-img"
              />
            </div>
            <ul className="rules-bullets">
              <li
                dangerouslySetInnerHTML={{ __html: t("rules.step3_list1") }}
              />
              <li
                dangerouslySetInnerHTML={{ __html: t("rules.step3_list2") }}
              />
              {t("rules.step4_list3_title") && (
                <li className="starting-hand-item">
                  <div className="starting-hand-copy">
                    <strong>{t("rules.step4_list3_title")}</strong>{" "}
                    <span
                      dangerouslySetInnerHTML={{
                        __html: t("rules.step4_list3_desc"),
                      }}
                    />
                  </div>
                  <div className="starting-hand-artwork">
                    <LoadingImage
                      src={startingHandIllustration}
                      alt=""
                      aria-hidden="true"
                      className="starting-hand-art-image starting-hand-art-image-flipped"
                      wrapperClassName="starting-hand-art"
                    />
                    <LoadingImage
                      src={startingHandIllustration}
                      alt="Illustration of a player drawing a card for their starting hand"
                      className="starting-hand-art-image"
                      wrapperClassName="starting-hand-art"
                    />
                  </div>
                  <hr className="starting-hand-art-divider" aria-hidden="true" />
                </li>
              )}
            </ul>
          </div>
        </section>
        {/* Game Flow Component */}
        <GameFlow activePhase={activePhase} onPhaseToggle={togglePhase}>
          {/* Phase 1: Draw Phase with id */}
          <div
            className={`rules-phase-panel ${
              activePhase === "phase1" ? "is-open" : ""
            }`}
          >
            <section
              className="rules-section rules-phase-section"
              id="phase1-section"
              role="region"
              aria-labelledby="phase1-title"
              aria-hidden={activePhase !== "phase1"}
            >
              <h2 className="rules-title" id="phase1-title">
                {t("rules.phase1_title")}
              </h2>
              <div className="setup-step">
                <p
                  className="rules-text"
                  dangerouslySetInnerHTML={{ __html: t("rules.phase1_desc") }}
                />
                <ul className="rules-bullets">
                  <li
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase1_list1"),
                    }}
                  />
                  <li
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase1_list3"),
                    }}
                  />
                </ul>
                <div className="image-progress-wrapper">
                  <LoadingImage
                    src={step3Image}
                    alt="Full board layout showing the Black Market, Plot Armor, Executioner, Death Line, and player board"
                    className="rules-img"
                    loading="eager"
                  />
                </div>
              </div>

              <div className="setup-step">
                <h3 className="rules-subtitle2">
                  {t("rules.phase1_complete_title")}
                </h3>
                <p
                  className="rules-text"
                  dangerouslySetInnerHTML={{
                    __html: t("rules.phase1_complete_desc"),
                  }}
                />
              </div>
            </section>
          </div>
          {/* Phase 2: Action Phase with id */}
          <div
            className={`rules-phase-panel ${
              activePhase === "phase2" ? "is-open" : ""
            }`}
          >
            <section
              className="rules-section rules-phase-section"
              id="phase2-section"
              role="region"
              aria-labelledby="phase2-title"
              aria-hidden={activePhase !== "phase2"}
            >
              <h2 className="rules-title" id="phase2-title">
                {t("rules.phase2_title")}
              </h2>
              <div className="setup-step">
                <p
                  className="rules-text"
                  dangerouslySetInnerHTML={{ __html: t("rules.phase2_desc1") }}
                />
                <ul className="rules-bullets">
                  <li>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: t("rules.phase2_opt1"),
                      }}
                    />
                    <div className="image-progress-wrapper">
                      <LoadingImage
                        src={phase2DiscardPileImage}
                        alt="Death Line and Main Deck with an Unfair Trade card in the Discard Pile"
                        className="rules-img"
                        loading="lazy"
                      />
                    </div>
                  </li>
                  <li>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: t("rules.phase2_opt2"),
                      }}
                    />
                    <div className="image-progress-wrapper">
                      <LoadingImage
                        src={plotArmorPurchaseImage}
                        alt="Plot Armor purchase examples for the four Resource types"
                        className="rules-img"
                        loading="lazy"
                      />
                    </div>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: t("rules.phase2_opt2_details"),
                      }}
                    />
                  </li>
                  <li>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: t("rules.phase2_opt3"),
                      }}
                    />
                    <div className="image-progress-wrapper">
                      <LoadingImage
                        src={blackMarketPurchaseImage}
                        alt="Three cards exchanged for the top card of the Black Market deck"
                        className="rules-img"
                        loading="lazy"
                      />
                    </div>
                  </li>
                  <li
                    dangerouslySetInnerHTML={{ __html: t("rules.phase2_opt4") }}
                  />
                </ul>

                <div className="rules-callout" role="note">
                  <h4 className="rules-callout-title">
                    {t("rules.phase2_free_actions_title")}
                  </h4>
                  <ul className="rules-bullets">
                    <li
                      dangerouslySetInnerHTML={{
                        __html: t("rules.phase2_free_actions_item1"),
                      }}
                    />
                    <li
                      dangerouslySetInnerHTML={{
                        __html: t("rules.phase2_free_actions_item2"),
                      }}
                    />
                  </ul>
                  <p
                    className="rules-text"
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase2_free_actions_note"),
                    }}
                  />
                </div>

                <div className="rules-callout">
                  <h4 className="rules-callout-title">
                    {t("rules.phase2_priority_title")}
                  </h4>
                  <p
                    className="rules-text"
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase2_priority_text1"),
                    }}
                  />
                  <p
                    className="rules-text"
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase2_priority_text2"),
                    }}
                  />
                </div>

              </div>
            </section>
          </div>
          {/* Phase 3: Executioner Phase with id */}
          <div
            className={`rules-phase-panel ${
              activePhase === "phase3" ? "is-open" : ""
            }`}
          >
            <section
              className="rules-section rules-phase-section"
              id="phase3-section"
              role="region"
              aria-labelledby="phase3-title"
              aria-hidden={activePhase !== "phase3"}
            >
              <h2 className="rules-title" id="phase3-title">
                {t("rules.phase3_title")}
              </h2>
              <div className="setup-step">
                <p
                  className="rules-text"
                  dangerouslySetInnerHTML={{ __html: t("rules.phase3_desc") }}
                />
                <div className="image-progress-wrapper">
                  <LoadingImage
                    src={step45Image}
                    alt="Plot Armor cards beside the Executioner's deck and discard pile"
                    className="rules-img"
                    loading="lazy"
                  />
                </div>
                <p
                  className="rules-text"
                  dangerouslySetInnerHTML={{
                    __html: t("rules.phase3_desc_after"),
                  }}
                />

                <ul className="rules-bullets">
                  <li
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase3_list1"),
                    }}
                  />
                  <li
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase3_list2"),
                    }}
                  />
                  <li
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase3_list3"),
                    }}
                  />
                  <li>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: t("rules.phase3_list4"),
                      }}
                    />
                    <div className="image-progress-wrapper">
                      <LoadingImage
                        src={img1132Image}
                        alt="Death Line showing eliminated cards and character cards"
                        className="rules-img"
                        loading="lazy"
                      />
                    </div>
                  </li>
                  <li
                    dangerouslySetInnerHTML={{
                      __html: t("rules.phase3_list5"),
                    }}
                  />
                </ul>

              </div>
            </section>
          </div>
          {/* Purpose of the Game / Win State with id */}
          <div
            className={`rules-phase-panel ${
              activePhase === "win" ? "is-open" : ""
            }`}
          >
            <section
              className="rules-section rules-phase-section"
              id="purpose-section"
              role="region"
              aria-labelledby="purpose-title"
              aria-hidden={activePhase !== "win"}
            >
              <h2 className="rules-title" id="purpose-title">
                {t("rules.purpose_title")}
              </h2>
              <p className="rules-text">{t("rules.purpose_intro")}</p>
              <ul className="rules-bullets">
                <li
                  dangerouslySetInnerHTML={{
                    __html: t("rules.purpose_text1"),
                  }}
                />
                <li
                  dangerouslySetInnerHTML={{
                    __html: t("rules.purpose_text2"),
                  }}
                />
              </ul>
            </section>
          </div>
        </GameFlow>
        {/* Glossary of Terms / Λεξικό Όρων */}
        <section className="rules-section glossary-section">
          <h2 className="rules-title">{t("glossary.title")}</h2>
          <div className="glossary-grid">
            <div className="glossary-item">
              <span className="glossary-badge">MD</span>
              <div className="glossary-content">
                <strong>Main Deck</strong>
                <span>{t("glossary.md_desc")}</span>
              </div>
            </div>
            <div className="glossary-item">
              <span className="glossary-badge">BM</span>
              <div className="glossary-content">
                <strong>Black Market</strong>
                <span>{t("glossary.bm_desc")}</span>
              </div>
            </div>
            <div className="glossary-item">
              <span className="glossary-badge">PA</span>
              <div className="glossary-content">
                <strong>Plot Armor</strong>
                <span>{t("glossary.pa_desc")}</span>
              </div>
            </div>
            <div className="glossary-item">
              <span className="glossary-badge">DP</span>
              <div className="glossary-content">
                <strong>Discard Pile</strong>
                <span>{t("glossary.dp_desc")}</span>
              </div>
            </div>
            <div className="glossary-item">
              <span className="glossary-badge">RM</span>
              <div className="glossary-content">
                <strong>Remove</strong>
                <span>{t("glossary.remove_desc")}</span>
              </div>
            </div>
            <div className="glossary-item">
              <span className="glossary-badge">ST</span>
              <div className="glossary-content">
                <strong>Steal</strong>
                <span>{t("glossary.steal_desc")}</span>
              </div>
            </div>
            <div className="glossary-item">
              <span className="glossary-badge">YU</span>
              <div className="glossary-content">
                <strong>YOU ARE UP NEXT</strong>
                <span
                  dangerouslySetInnerHTML={{
                    __html: t("glossary.yuan_desc"),
                  }}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
