import styles from "./Header.module.scss"
import logo from "../../assets/logoVostok.svg"
import logoYandex from "../../assets/logoYandex.svg"
import phoneCall from "../../assets/PhoneCall.svg"
import mapTaxi from "../../assets/map.png"
import {useTranslation} from "react-i18next"
import {useState, useEffect} from "react"

export function Header({heroRef, advant}) {
  const TOKEN = "8379819026:AAG3i71OW_onwRJCG54Y9HvtjglHc74RC0c"
  const CHAT_ID = "-4953932353"
  const URL_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`
  const scrollToAdvantages = () => {
    if (advant?.current) {
      advant.current.scrollIntoView({behavior: "smooth"})
    }
  }
  const {t, i18n} = useTranslation()

  const [lang, setLang] = useState(i18n.language || "ru")
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    countryCode: "+996",
    direction: "",
    agree: false,
  })
  const [errors, setErrors] = useState({})
  const [isSending, setIsSending] = useState(false)
  const [currentId, setCurrentId] = useState(1)

  useEffect(() => {
    const savedId = localStorage.getItem("lastId")
    if (savedId) setCurrentId(Number(savedId))
  }, [])

  const countryCodes = [
    {code: "+996"},
    {code: "+7"},
    {code: "+998"},
    {code: "+993"},
    {code: "+994"},
  ]

  const handleChange = (e) => {
    const {name, value, type, checked} = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!formData.name) newErrors.name = "Обязательно заполните"
    if (!formData.phone) newErrors.phone = "Обязательно заполните"
    if (!formData.direction) newErrors.direction = "Обязательно выберите"
    if (!formData.agree) newErrors.agree = "Необходимо согласие"

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setIsSending(true)

      const fullPhone = `${formData.countryCode}${formData.phone}`
      const service = formData.direction === "Taxi" ? "Такси" : "Доставка"

      const message = `
🚕 <b>Новая заявка!</b>
👤 ФИО: ${formData.name}
📞 Телефон: ${fullPhone}
📦 Услуга: ${service}
✅ Согласие: ${formData.agree ? "Да" : "Нет"}
ID: ${currentId}
      `

      try {
        const response = await fetch(URL_API, {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: "HTML",
          }),
        })

        if (response.ok) {
          alert("✅ Заявка успешно отправлена!")
          setFormData({
            name: "",
            phone: "",
            countryCode: "+996",
            direction: "",
            agree: false,
          })

          const nextId = currentId + 1
          setCurrentId(nextId)
          localStorage.setItem("lastId", nextId)
        } else {
          alert("❌ Ошибка при отправке. Попробуйте позже.")
        }
      } catch (error) {
        console.error("Ошибка:", error)
        alert("⚠️ Ошибка соединения с Telegram.")
      } finally {
        setIsSending(false)
      }
    }
  }

  const changeLang = (selectedLang) => {
    i18n.changeLanguage(selectedLang)
    setLang(selectedLang)
  }

  return (
    <>
      {/* NAVBAR */}
      <nav className={styles.navbar}>
        <div className={styles.container}>
          <div className={styles.leftNav}>
            <img className={styles.logotype} src={logo} alt="logo" />
            <img
              className={styles.logoYandex}
              src={logoYandex}
              alt="logoYandex"
            />
            <div className={styles.navLinks}>
              <p onClick={scrollToAdvantages} style={{cursor: "pointer"}}>
                {t("nav.home")}
              </p>
              <p>{t("nav.tariffs")}</p>
              <p>{t("nav.payment")}</p>
              <p>{t("nav.contacts")}</p>
            </div>
          </div>

          <div className={styles.rightNavbar}>
            <img src={phoneCall} alt="phoneCall" />
            <span>+996(223)810-104</span>
            <button
              onClick={() => changeLang("ru")}
              className={lang === "ru" ? styles.active : ""}
            >
              RU
            </button>
            <button
              onClick={() => changeLang("kg")}
              className={lang === "kg" ? styles.active : ""}
            >
              KG
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className={styles.sectionHero} ref={heroRef}>
        <div className={styles.formTaxi}>
          <h1>{t("hero.title")}</h1>
          <p className={styles.formText}>{t("form.pole")}</p>

          {/* ФИО */}
          <div className={styles.formGroup}>
            <label>
              *{t("form.title")}
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t("form.name")}
              />
            </label>
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>

          {/* Телефон + выбор страны */}
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>
                *{t("form.phone")}
                <div className={styles.phoneInput}>
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className={styles.countryCode}
                  >
                    {countryCodes.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="500500500"
                  />
                </div>
              </label>
              {errors.phone && (
                <span className={styles.error}>{errors.phone}</span>
              )}
            </div>

            {/* Направление */}
            <div className={styles.formGroup}>
              <label>
                *{t("form.direction")}
                <select
                  name="direction"
                  value={formData.direction}
                  onChange={handleChange}
                  className={
                    formData.direction === "" ? styles.placeholderSelect : ""
                  }
                >
                  <option value="" disabled>
                    {t("form.titleForm")}
                  </option>
                  <option value="Taxi">{t("nav.tariffs")}</option>
                  <option value="Delivery">{t("nav.payment")}</option>
                </select>
              </label>
              {errors.direction && (
                <span className={styles.error}>{errors.direction}</span>
              )}
            </div>
          </div>

          {/* Чекбокс */}
          <div className={styles.formGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
              />
              *{t("form.agree")}
            </label>
            {errors.agree && (
              <span className={styles.error}>{errors.agree}</span>
            )}
          </div>

          <button onClick={handleSubmit} disabled={isSending}>
            {isSending ? "Отправка..." : t("hero.button")}
          </button>
        </div>

        <div className={styles.mapTaxi}>
          <img src={mapTaxi} alt="map" />
        </div>
      </section>
    </>
  )
}
