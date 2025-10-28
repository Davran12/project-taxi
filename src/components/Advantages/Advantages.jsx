import styles from "./Advantages.module.scss"
import rocketIcon from "../../assets/rocket.svg"
import clockIcon from "../../assets/clock.svg"
import giftIcon from "../../assets/gift.svg"
import supportIcon from "../../assets/support.svg"
import percentIcon from "../../assets/percent.svg"
import imageTaxi from "../../assets/imageTaxi.png"
import {useTranslation} from "react-i18next"
import oneHow from "../../assets/oneHow.svg"
import twoHow from "../../assets/twoHow.svg"
import threeHow from "../../assets/threeHow.svg"
import fourHow from "../../assets/fourHow.svg"

const Advantages = ({heroRef, advant}) => {
  const scrollToHeader = () => {
    if (heroRef.current) {
      heroRef.current.scrollIntoView({behavior: "smooth"})
    }
  }

  const {t, i18n} = useTranslation()
  const advantages = [
    // Первый ряд
    {
      icon: rocketIcon,
      title: "Быстрый старт",
      description: "От заявки до первого клиента — несколько часов",
      width: 310,
      height: 84,
    },
    {
      icon: clockIcon,
      title: "Удобный график",
      description: "Работайте несколько часов в день или полную смену",
      width: 422,
      height: 84,
    },
    {
      icon: percentIcon,
      title: "3%",
      description: "Минимальная комиссия",
      width: 310,
      height: 62,
    },
    // Второй ряд
    {
      icon: giftIcon,
      title: "Акции",
      description: "Бонусные подарки каждую неделю",
      width: 422,
      height: 62,
    },
    {
      icon: supportIcon,
      title: "24/7",
      description: "Техническая поддержка",
      width: 310,
      height: 62,
    },
  ]

  return (
    <>
      <section className={styles.advantages} ref={advant}>
        <h1 className={styles.mainTitle}>{t("advantages.title")}</h1>

        <div className={styles.advantagesGrid}>
          {/* Первый ряд */}
          <div
            className={styles.advantageItem}
            style={{width: "310px", height: "84px"}}
          >
            <img src={rocketIcon} alt="" className={styles.icon} />
            <div className={styles.textContainer}>
              <h2 className={styles.advantageTitle}>{t("advantages.fast")}</h2>
              <p className={styles.advantageDescription}>
                {t("advantages.fastDesc")}
              </p>
            </div>
          </div>

          <div
            className={styles.advantageItem}
            style={{width: "422px", height: "84px"}}
          >
            <img src={clockIcon} alt="" className={styles.icon} />
            <div className={styles.textContainer}>
              <h2 className={styles.advantageTitle}>
                {t("advantages.schedule")}
              </h2>
              <p className={styles.advantageDescription}>
                {t("advantages.scheduleDesc")}
              </p>
            </div>
          </div>

          <div
            className={styles.advantageItem}
            style={{width: "310px", height: "62px"}}
          >
            <img src={percentIcon} alt="" className={styles.icon} />
            <div className={styles.textContainer}>
              <h2 className={styles.advantageTitle}>
                {t("advantages.commission")}
              </h2>
              <p className={styles.advantageDescription}>
                {t("advantages.commissionDesc")}
              </p>
            </div>
          </div>

          {/* Второй ряд */}
          <div
            className={styles.advantageItem}
            style={{width: "422px", height: "62px"}}
          >
            <img src={giftIcon} alt="" className={styles.icon} />
            <div className={styles.textContainer}>
              <h2 className={styles.advantageTitle}>
                {t("advantages.promotion")}
              </h2>
              <p className={styles.advantageDescription}>
                {t("advantages.promo")}
              </p>
            </div>
          </div>

          <div
            className={styles.advantageItem}
            style={{width: "310px", height: "62px"}}
          >
            <img src={supportIcon} alt="" className={styles.icon} />
            <div className={styles.textContainer}>
              <h2 className={styles.advantageTitle}>
                {t("advantages.support")}
              </h2>
              <p className={styles.advantageDescription}>
                {t("advantages.supportDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.taxiForm}>
        <div className={styles.imageTaxi}>
          <img src={imageTaxi} alt="imageTaxi" />
          <h3>{t("linkOnline.title")}</h3>
          <p>{t("linkOnline.direction")}</p>
          <button onClick={scrollToHeader}>{t("linkOnline.btn")}</button>
        </div>
        <div className={styles.how}>
          <span>{t("how.title")}</span>
          <div className={styles.blackHowBlock}>
            <div className={styles.blockHow}>
              <img src={oneHow} alt="" />
              <p>{t("how.stepsBlockOne")}</p>
            </div>
            <div className={styles.blockHow}>
              <img src={twoHow} alt="" />
              <p>{t("how.stepsBlockTwo")}</p>
            </div>
            <div className={styles.blockHow}>
              <img src={threeHow} alt="" />
              <p>{t("how.stepsBlockThree")}</p>
            </div>
            <div className={styles.blockHow}>
              <img src={fourHow} alt="" />
              <p>{t("how.stepsBlockFour")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Advantages
