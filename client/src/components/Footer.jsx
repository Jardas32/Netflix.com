import { useAuthContext } from "../context/AuthContext";
import "../css/footer.css";

const footerInfo = [
  {
    id: 1,
    textinfo: "Часто задаваемые вопросы",
  },
  {
    id: 2,
    textinfo: "Центр поддержки клиентов",
  },
  {
    id: 3,
    textinfo: "Аккаунт",
  },
  {
    id: 4,
    textinfo: "Для СМИ",
  },
  {
    id: 5,
    textinfo: "Взаимоотношения с инвесторами",
  },
  {
    id: 6,
    textinfo: "Карьера",
  },
  {
    id: 7,
    textinfo: "Использовать подарочные сертификаты",
  },
  {
    id: 8,
    textinfo: "Купить подарочные сертификаты",
  },
  {
    id: 9,
    textinfo: "Как смотреть",
  },
  {
    id: 10,
    textinfo: "Условия использования",
  },
  {
    id: 11,
    textinfo: "Конфиденциальность",
  },
  {
    id: 12,
    textinfo: "Настройки файлов cookie",
  },
  {
    id: 13,
    textinfo: "Информация о компании",
  },
  {
    id: 14,
    textinfo: "Свяжитесь с нами",
  },
  {
    id: 15,
    textinfo: "Тест скорости",
  },
  {
    id: 16,
    textinfo: "Юридическая гарантия",
  },
  {
    id: 17,
    textinfo: "Юридические уведомления",
  },
  {
    id: 18,
    textinfo: "Эксклюзивно Netflix",
  },
  {
    id: 19,
    textinfo: "Реклама",
  },
];

const footerLinks = [
  {
    title: "Company",
    links: ["About Us", "Careers", "Press", "Contact Us"],
  },
  {
    title: "Support",
    links: ["Help Center", "FAQ", "Account", "Privacy", "Terms of Use"],
  },
  {
    title: "Explore",
    links: ["Movies", "TV Shows", "Popular", "New Releases", "Genres"],
  },
  {
    title: "Legal",
    links: [
      "Privacy Policy",
      "Cookie Preferences",
      "Terms of Service",
      "Accessibility",
      "Legal Notices",
    ],
  },
];

function Footer() {
  // const { footerInfo } = useAuthContext();

  return (
    <div className="wrapper-footer">
      <div className="wrapper-info-footer">
        <ul className="footerInfo">
          {footerInfo.slice(0, 5).map((info) => (
            <li key={info.id}>{info.textinfo}</li>
          ))}
        </ul>
        <ul className="footerInfo">
          {footerInfo.slice(5, 10).map((info) => (
            <li key={info.id}>{info.textinfo}</li>
          ))}
        </ul>
        <ul className="footerInfo">
          {footerInfo.slice(10, 15).map((info) => (
            <li key={info.id}>{info.textinfo}</li>
          ))}
        </ul>
        <ul className="footerInfo">
          {footerInfo.slice(15, 19).map((info) => (
            <li key={info.id}>{info.textinfo}</li>
          ))}
        </ul>
      </div>
      <div className="wrapper-gmail">
        <p className="gmail">Netflix.com</p>
      </div>
    </div>
  );
}

export default Footer;
