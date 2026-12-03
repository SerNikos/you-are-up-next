import "./App.css";
import { useEffect, useRef, useState } from "react";
import Navbar from "./components/NavBar/Navbar.jsx";
import LoadingImage from "./components/LoadingImage/LoadingImage.jsx";
import YaunCard from "./components/YaunCard/YaunCard.jsx";
import { getOptimizedImageSources } from "./utils/optimizedImages.js";

import misero from "./assets/protagonists/misero.png";
import executioner from "./assets/protagonists/executioner.jpg";
import notferatu from "./assets/protagonists/notferatu.jpg";
import hamlet from "./assets/protagonists/hamlet.jpg";
import paprika from "./assets/protagonists/paprika.jpg";

import Footer from "./components/Footer/Footer.jsx";
import GameDescription from "./components/GameDescription/GameDescription.jsx";
import { Link, useLocation } from "react-router-dom";
import { Accordion } from "./components/Accordion/Accordion.jsx";
import { Analytics } from "@vercel/analytics/react";
import { useTranslation } from "react-i18next";
import SEO from "./components/SEO/SEO.jsx";
import { getLanguageFromPath } from "./utils/localePath.js";

const CARD_SPREAD_X = [-1.6, -0.8, 0, 0.8, 1.6];
const CARD_SPREAD_Y = [0, -18, -18, -18, 0];
const CARD_SPREAD_ROTATION = [-12, -6, 0, 6, 12];
const CARD_UNPACK_DISTANCE = 140;
const CHARACTER_CARD_SIZES =
  "(max-width: 700px) min(28vw, 14rem), min(17rem, 14vw)";
const CHARACTER_PREVIEW_SIZES = "100vw";
const CHARACTER_CARDS = [
  {
    id: "executioner",
    image: executioner,
    titleKey: "home.cards.executioner_title",
    descriptionKey: "home.cards.executioner_desc",
  },
  {
    id: "notferatu",
    image: notferatu,
    titleKey: "home.cards.notferatu_title",
    descriptionKey: "home.cards.notferatu_desc",
  },
  {
    id: "misero",
    image: misero,
    titleKey: "home.cards.misero_title",
    descriptionKey: "home.cards.misero_desc",
  },
  {
    id: "paprika",
    image: paprika,
    titleKey: "home.cards.paprika_title",
    descriptionKey: "home.cards.paprika_desc",
  },
  {
    id: "hamlet",
    image: hamlet,
    titleKey: "home.cards.hamlet_title",
    descriptionKey: "home.cards.hamlet_desc",
  },
];

function CharacterPreviewPreloads() {
  return CHARACTER_CARDS.map(({ id, image }) => {
    const sources = getOptimizedImageSources(image);
    const variants = sources?.avif;
    if (!variants?.length) return null;

    return (
      <link
        key={id}
        rel="preload"
        as="image"
        href={variants[0].src}
        imageSrcSet={variants
          .map(({ src, width }) => `${src} ${width}w`)
          .join(", ")}
        imageSizes={CHARACTER_PREVIEW_SIZES}
        type="image/avif"
        fetchPriority="high"
      />
    );
  });
}

function App() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const language = getLanguageFromPath(pathname) || "en";
  const charactersPath = `/${language}/characters`;
  const characterCardsRef = useRef(null);
  const expandDesktopDeckRef = useRef(null);
  const previewDialogRef = useRef(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [isMobileDeckExpanded, setIsMobileDeckExpanded] = useState(false);
  const characters = CHARACTER_CARDS.map((character) => ({
    ...character,
    name: t(character.titleKey),
    description: t(character.descriptionKey),
  }));

  useEffect(() => {
    let animationFrame = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let mobileDeckExpanded = false;
    let desktopDeckManuallyExpanded = false;
    let previousScrollY = window.scrollY;

    const renderCardSpread = (progress) => {
      const cards = characterCardsRef.current?.querySelectorAll(":scope > a");

      cards?.forEach((card, index) => {
        const spreadRatio = CARD_SPREAD_X[index];
        const maxOffset = Math.max(
          0,
          (window.innerWidth - card.offsetWidth * 1.4) / 2 - 8,
        );
        const spreadOffset =
          Math.sign(spreadRatio) *
          Math.min(Math.abs(card.offsetWidth * spreadRatio), maxOffset);

        const stackedY =
          Number.parseFloat(
            window.getComputedStyle(card).getPropertyValue("--stack-y"),
          ) || 0;
        const stackedRotation =
          Number.parseFloat(
            window.getComputedStyle(card).getPropertyValue("--stack-rotation"),
          ) || 0;
        const rotation =
          (stackedRotation + CARD_SPREAD_ROTATION[index] * progress) *
          (Math.PI / 180);
        const rotatedHeight =
          card.offsetHeight * Math.cos(rotation) +
          card.offsetWidth * Math.abs(Math.sin(rotation));
        const topAlignmentOffset = (rotatedHeight - card.offsetHeight) / 2;

        card.style.setProperty("--scroll-x", `${spreadOffset * progress}px`);
        card.style.setProperty(
          "--scroll-y",
          `${(topAlignmentOffset - stackedY + CARD_SPREAD_Y[index]) * progress}px`,
        );
        card.style.setProperty(
          "--scroll-rotation",
          `${CARD_SPREAD_ROTATION[index] * progress}deg`,
        );
      });
    };

    const animateCardSpread = () => {
      const difference = targetProgress - currentProgress;
      if (Math.abs(difference) < 0.001) {
        currentProgress = targetProgress;
        renderCardSpread(currentProgress);
        animationFrame = 0;
        return;
      }

      currentProgress += difference * 0.2;
      renderCardSpread(currentProgress);
      animationFrame = window.requestAnimationFrame(animateCardSpread);
    };

    expandDesktopDeckRef.current = () => {
      if (targetProgress >= 1) return false;

      desktopDeckManuallyExpanded = true;
      targetProgress = 1;
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(animateCardSpread);
      }
      return true;
    };

    const updateCardSpread = (isScroll = false) => {
      if (window.matchMedia("(max-width: 700px)").matches) return;

      const scrollY = window.scrollY;
      if (
        isScroll &&
        desktopDeckManuallyExpanded &&
        (scrollY < previousScrollY || scrollY >= CARD_UNPACK_DISTANCE)
      ) {
        desktopDeckManuallyExpanded = false;
      }
      previousScrollY = scrollY;

      targetProgress = desktopDeckManuallyExpanded
        ? 1
        : Math.min(scrollY / CARD_UNPACK_DISTANCE, 1);
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(animateCardSpread);
      }
    };

    const handleCardSpreadScroll = () => updateCardSpread(true);
    const handleCardSpreadResize = () => updateCardSpread();

    const expandMobileDeck = () => {
      if (
        mobileDeckExpanded ||
        !window.matchMedia("(max-width: 700px)").matches
      ) {
        return;
      }

      mobileDeckExpanded = true;
      setIsMobileDeckExpanded(true);
      window.removeEventListener("scroll", expandMobileDeck);
      window.removeEventListener("wheel", expandMobileDeck);
      window.removeEventListener("touchmove", expandMobileDeck);
    };

    updateCardSpread();
    window.addEventListener("scroll", handleCardSpreadScroll, {
      passive: true,
    });
    window.addEventListener("resize", handleCardSpreadResize);
    window.addEventListener("scroll", expandMobileDeck, { passive: true });
    window.addEventListener("wheel", expandMobileDeck, { passive: true });
    window.addEventListener("touchmove", expandMobileDeck, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleCardSpreadScroll);
      window.removeEventListener("resize", handleCardSpreadResize);
      window.removeEventListener("scroll", expandMobileDeck);
      window.removeEventListener("wheel", expandMobileDeck);
      window.removeEventListener("touchmove", expandMobileDeck);
      expandDesktopDeckRef.current = null;
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const dialog = previewDialogRef.current;
    if (selectedCharacter && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedCharacter]);

  useEffect(() => {
    if (!selectedCharacter) return undefined;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [selectedCharacter]);

  const handleCharacterCardClick = (event, character) => {
    if (!window.matchMedia("(max-width: 700px)").matches) {
      if (expandDesktopDeckRef.current?.()) {
        event.preventDefault();
      }
      return;
    }

    event.preventDefault();
    if (!isMobileDeckExpanded) {
      setIsMobileDeckExpanded(true);
      return;
    }

    setSelectedCharacter(character);
  };

  return (
    <>
      <CharacterPreviewPreloads />
      <SEO />
      <section className="header">
        <Navbar />
      </section>

      <main>
        <section className="GameDescription">
          <GameDescription>
            <section
              ref={characterCardsRef}
              className={`characterCards exploded-character-cards${isMobileDeckExpanded ? " is-mobile-expanded" : ""}`}
              aria-label={t("home.character_cards_label")}
            >
              {characters.map((character) => (
                <Link
                  key={character.id}
                  to={`${charactersPath}#${character.id}`}
                  onClick={(event) =>
                    handleCharacterCardClick(event, character)
                  }
                >
                  <YaunCard
                    img={character.image}
                    name={character.name}
                    description={character.description}
                    loading="eager"
                    sizes={CHARACTER_CARD_SIZES}
                  />
                </Link>
              ))}
            </section>
          </GameDescription>
        </section>

        <Accordion />
      </main>

      {selectedCharacter && (
        <dialog
          ref={previewDialogRef}
          className="mobile-character-preview"
          aria-label={t("home.card_preview_label")}
          onClose={() => setSelectedCharacter(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              previewDialogRef.current?.close();
            }
          }}
        >
          <button
            type="button"
            className="mobile-character-preview__close"
            aria-label={t("home.close_card_preview")}
            autoFocus
            onClick={() => previewDialogRef.current?.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
          <div className="mobile-character-preview__content">
            <LoadingImage
              src={selectedCharacter.image}
              alt={selectedCharacter.name}
              className="mobile-character-preview__image"
              wrapperClassName="mobile-character-preview__image-wrap"
              loading="eager"
              fetchPriority="high"
              sizes={CHARACTER_PREVIEW_SIZES}
            />
            <div className="mobile-character-preview__label">
              <h2
                dangerouslySetInnerHTML={{ __html: selectedCharacter.name }}
              />
              <p
                dangerouslySetInnerHTML={{
                  __html: selectedCharacter.description,
                }}
              />
            </div>
            <Link
              className="mobile-character-preview__view-character"
              to={`${charactersPath}#${selectedCharacter.id}`}
              onClick={() => previewDialogRef.current?.close()}
            >
              <span>{t("home.view_character")}</span>
              <span
                className="mobile-character-preview__arrow"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </dialog>
      )}

      <Footer />

      <Analytics />
    </>
  );
}

export default App;
