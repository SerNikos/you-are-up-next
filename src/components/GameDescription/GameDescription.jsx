import "./GameDescription.css";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { Trans, useTranslation } from "react-i18next";
import scrollCloseSound from "../../assets/audio/sound effects/scroll close.mp3";
import scrollOpenSound from "../../assets/audio/sound effects/scroll open.mp3";
import dialogCard from "../../assets/useful-art/dialog-card.png";
import LoadingImage from "../LoadingImage/LoadingImage";

let hasDialogCardLoaded = false;

function playModalSound(soundSource) {
  const sound = new Audio(soundSource);
  sound.volume = 0.7;
  sound.play().catch(() => {});
}

export default function GameDescription({ children }) {
  const { t } = useTranslation();
  const [buy, setBuy] = useState(false);
  const [isArtworkReady, setIsArtworkReady] = useState(hasDialogCardLoaded);
  const modalRoot = document.getElementById("buy-modal");
  const handleArtworkReady = useCallback(() => {
    hasDialogCardLoaded = true;
    setIsArtworkReady(true);
  }, []);

  const openModal = () => {
    if (!isArtworkReady) return;
    playModalSound(scrollOpenSound);
    setBuy(true);
  };

  const closeModal = () => {
    playModalSound(scrollCloseSound);
    setBuy(false);
  };

  return (
    <div className="game-description">
      <h1 className="titleOfDiscription">{t("home.title")}</h1>

      <p>
        {t("home.seo_description")} {t("home.description_part1")}
        <strong>{t("home.description_highlight")}</strong>{" "}
        {t("home.description_part2")}
      </p>

      <button
        className="buy-button"
        onClick={openModal}
        disabled={!isArtworkReady}
        aria-busy={!isArtworkReady}
      >
        {t(isArtworkReady ? "home.buy_button" : "home.buy_button_loading")}
      </button>

      {children}

      {createPortal(
        <div className="modal-overlay" onClick={closeModal} hidden={!buy}>
          <div className="buy-box" onClick={(e) => e.stopPropagation()}>
            <LoadingImage
              className="buy-box-art"
              src={dialogCard}
              alt=""
              aria-hidden="true"
              loading="eager"
              fetchPriority="high"
              sizes="min(90vw, 550px)"
              onLoadingComplete={handleArtworkReady}
              wrapperClassName="buy-box-art-wrapper"
            />
            <p className="buy-box-message">
              <Trans
                i18nKey="home.modal_kickstarter"
                components={[
                  <a
                    className="instagram-link"
                    href="https://www.instagram.com/youareupnext_game/"
                    target="_blank"
                    rel="noreferrer"
                  />,
                ]}
              />
            </p>
            <button className="x-btn" onClick={closeModal}>
              X
            </button>
          </div>
        </div>,
        modalRoot,
      )}
    </div>
  );
}
