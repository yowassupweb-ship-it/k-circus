export type DocType = 'pdf' | 'xlsx' | 'docx' | 'doc' | 'rar' | 'zip' | 'image' | 'site' | 'file';
export type DocGroupId = 'main' | 'tickets' | 'finance' | 'anticorruption' | 'control' | 'hr';

export interface DocGroup {
  id: DocGroupId;
  title: string;
  note: string;
}

export interface DocItem {
  group: DocGroupId;
  title: string;
  href: string;
  type: DocType;
  external: boolean;
}

export const DOC_GROUPS: DocGroup[] = [
  { id: "main", title: "Основные сведения", note: "Устав, учредительные документы, лицензия и структура учреждения." },
  { id: "tickets", title: "Билеты, услуги и льготы", note: "Порядок продажи и возврата билетов, цены, платные услуги и льготы." },
  { id: "finance", title: "Финансово-хозяйственная деятельность", note: "Планы ФХД, отчёты, балансы и сведения о закупках." },
  { id: "anticorruption", title: "Противодействие коррупции", note: "Приказы, положения и отчёты о мероприятиях." },
  { id: "control", title: "Контроль и независимая оценка", note: "Сведения о контрольных мероприятиях и результатах независимой оценки." },
  { id: "hr", title: "Кадры, этика и охрана труда", note: "Кодекс этики, персональные данные и специальная оценка условий труда." }
];

export const DOCS: DocItem[] = [
  { group: "main", title: "Устав ГБУК г. Москвы «Театр кошек Куклачева»", href: "/uploads/download/ustav.pdf", type: "pdf", external: false },
  { group: "main", title: "Приказ о переименовании театра", href: "/uploads/files/pereimenovanie.jpg", type: "image", external: false },
  { group: "main", title: "Свидетельство о государственной регистрации", href: "/uploads/files/egrul%20old.jpg", type: "image", external: false },
  { group: "main", title: "Свидетельство о внесении изменений в ЕГРЮЛ", href: "/uploads/files/egrul%20new.jpg", type: "image", external: false },
  { group: "main", title: "Распоряжение Правительства Москвы о создании театра", href: "/uploads/files/rasporyazhenie%20msk.pdf", type: "pdf", external: false },
  { group: "main", title: "Приказ Комитета по культуре о создании театра", href: "/uploads/files/prikaz%20o%20sozdanii%20dep.pdf", type: "pdf", external: false },
  { group: "main", title: "Приказ о назначении художественного руководителя", href: "/uploads/files/prikaz2023.jpg", type: "image", external: false },
  { group: "main", title: "Свидетельство на товарный знак", href: "/uploads/files/tovarniy%20znak.pdf", type: "pdf", external: false },
  { group: "main", title: "Структура учреждения", href: "/uploads/files/struktura.pdf", type: "pdf", external: false },
  { group: "main", title: "Информация о материально-техническом обеспечении предоставления услуг организацией культуры", href: "/uploads/files/MTO.pdf", type: "pdf", external: false },
  { group: "main", title: "Лицензия на Деятельность по содержанию и использованию животных в зоопарках, зоосадах, цирках, зоотеатрах, дельфинариях, океанариумах", href: "/uploads/%D0%9B%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F%20%D0%A2%D0%9A%D0%9A.pdf", type: "pdf", external: false },
  { group: "tickets", title: "Приказ об утверждении цен на билеты", href: "/uploads/18%20%D0%A6%D0%B5%D0%BD%D0%BE%D0%B2%D1%8B%D0%B5%20%D0%BA%D0%B0%D1%82%D0%B5%D0%B3%D0%BE%D1%80%D0%B8%D0%B8%20%D0%B7%D0%B0%D0%BB%D0%B0%2011_10_2025.pdf", type: "pdf", external: false },
  { group: "tickets", title: "Перечень платных услуг, предоставляемых театром", href: "/uploads/files/%D0%BF%D0%B5%D1%80%D0%B5%D1%87%D0%B5%D0%BD%D1%8C%20%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%8B%D1%85%20%D1%83%D1%81%D0%BB%D1%83%D0%B3.pdf", type: "pdf", external: false },
  { group: "tickets", title: "Перечень льгот для отдельных категорий граждан", href: "/uploads/files/%D0%BF%D0%B5%D1%80%D0%B5%D1%87%D0%B5%D0%BD%D1%8C%20%D0%BB%D1%8C%D0%B3%D0%BE%D1%82.pdf", type: "pdf", external: false },
  { group: "tickets", title: "Положение о порядке реализации и возврата билетов", href: "/uploads/files/1312.pdf", type: "pdf", external: false },
  { group: "tickets", title: "Порядок возврата билетов", href: "/uploads/download/pvb.jpg", type: "image", external: false },
  { group: "tickets", title: "Заявление о возврате билета", href: "/uploads/TICKET_RETURN_APPLICATION.docx", type: "docx", external: false },
  { group: "tickets", title: "Электронная форма билета", href: "/uploads/fd8d6078849897af0c751f9de4189527.pdf", type: "pdf", external: false },
  { group: "finance", title: "Отчет о выполнении государственного задания на 4 квартал 2023 года", href: "/uploads/files/zd2024.xlsx", type: "xlsx", external: false },
  { group: "finance", title: "План финансово-хозяйственной деятельности на 2023 год и плановый период 2024 - 2025 годов", href: "/uploads/files/531892418753_2023.pdf", type: "pdf", external: false },
  { group: "finance", title: "План финансово-хозяйственной деятельности на 2024 год и плановый период 2025 - 2026 годов", href: "/uploads/files/531918614053_2024.pdf", type: "pdf", external: false },
  { group: "finance", title: "План финансово-хозяйственной деятельности на 2025 год и плановый период 2026 - 2027 годов", href: "/uploads/fhd2025.rar", type: "rar", external: false },
  { group: "finance", title: "Информация о плане финансово-хозяйственной деятельности", href: "/uploads/files/PFHD%20new.pdf", type: "pdf", external: false },
  { group: "finance", title: "Информация об операциях с целевыми средствами из бюджета", href: "https://bus.gov.ru/pub/agency/179603/operations/", type: "site", external: true },
  { group: "finance", title: "Отчет о финансовых результатах деятельности учреждения", href: "https://bus.gov.ru/pub/agency/179603/annual-balances-F0503721", type: "site", external: true },
  { group: "finance", title: "Отчет о финансовых результатах деятельности учреждения на 1 января 2025 г.", href: "/uploads/056_%D0%93%D0%91%D0%A3%D0%9A%20%D0%B3.%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D1%8B%20%D0%A2%D0%B5%D0%B0%D1%82%D1%80%20%D0%BA%D0%BE%D1%88%D0%B5%D0%BA%20%D0%9A%D1%83%D0%BA%D0%BB%D0%B0%D1%87%D0%B5%D0%B2%D0%B0_%D0%A4=0503721G_%D0%90%D1%82%D1%80=%D0%91%D1%8E%D0%B4%D0%B6%D0%B5%D1%82%D0%BD%D1%8B%D0%B9_%D0%9F%D0%B5%D1%80%D0%B8%D0%BE%D0%B4=2024%20%D0%B3%D0%BE%D0%B4.pdf", type: "pdf", external: false },
  { group: "finance", title: "Баланс государственного (муниципального) учреждения на 1 января 2023 года", href: "/uploads/%D0%91%D0%B0%D0%BB%D0%B0%D0%BD%D1%81%20%D0%B3%D0%BE%D1%81%D1%83%D0%B4%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BC%D1%83%D0%BD%D0%B8%D1%86%D0%B8%D0%BF%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE%20%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%BD%D0%B0%201%20%D1%8F%D0%BD%D0%B2%D0%B0%D1%80%D1%8F%202023%20%D0%B3%D0%BE%D0%B4%D0%B0.pdf", type: "pdf", external: false },
  { group: "finance", title: "Баланс государственного (муниципального) учреждения на 1 января 2025 года", href: "/uploads/056_%D0%93%D0%91%D0%A3%D0%9A%20%D0%B3.%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D1%8B%20%D0%A2%D0%B5%D0%B0%D1%82%D1%80%20%D0%BA%D0%BE%D1%88%D0%B5%D0%BA%20%D0%9A%D1%83%D0%BA%D0%BB%D0%B0%D1%87%D0%B5%D0%B2%D0%B0_%D0%A4=0503730G_%D0%91%D0%B0%D0%BB%D0%B0%D0%BD%D1%81%20%D0%9F%D0%B5%D1%80%D0%B8%D0%BE%D0%B4=2024%20%D0%B3%D0%BE%D0%B4.pdf", type: "pdf", external: false },
  { group: "finance", title: "Справка к Балансу государственного (муниципального) учреждения (0503730) № 883 от 20.01.2022", href: "/uploads/%D0%A1%D0%BF%D1%80%D0%B0%D0%B2%D0%BA%D0%B0%20%D0%BA%20%D0%91%D0%B0%D0%BB%D0%B0%D0%BD%D1%81%D1%83%20%D0%B3%D0%BE%D1%81%D1%83%D0%B4%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE%20(%D0%BC%D1%83%D0%BD%D0%B8%D1%86%D0%B8%D0%BF%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE)%20%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F%20(0503730)%20%E2%84%96%20883%20%D0%BE%D1%82%2020.01.2022.pdf", type: "pdf", external: false },
  { group: "finance", title: "Отчет об исполнении учреждением плана его финансово-хозяйственной деятельности", href: "https://bus.gov.ru/pub/agency/179603/annual-balances-f0503737", type: "site", external: true },
  { group: "finance", title: "Отчет об исполнении учреждением плана его финансово-хозяйственной деятельности на 1 января 2025 года", href: "/uploads/rep_fhd.rar", type: "rar", external: false },
  { group: "finance", title: "Информация о результатах деятельности и об использовании имущества", href: "https://bus.gov.ru/pub/agency/179603/reports/2011381", type: "site", external: true },
  { group: "finance", title: "Информация о закупках и заказах", href: "https://zakupki.gov.ru/epz/order/extendedsearch/results.html?searchString=%D0%BA%D1%83%D0%BA%D0%BB%D0%B0%D1%87%D0%B5%D0%B2%D0%B0&strictEqual=on&pageNumber=1&sortDirection=false&recordsPerPage=_10&showLotsInfoHidden=false&fz44=on&fz223=on&customerInn=7730519779&customerCode=03732002300&customerFz223id=&customerFz94id=787912&customerTitle=%D0%93%D0%9E%D0%A1%D0%A3%D0%94%D0%90%D0%A0%D0%A1%D0%A2%D0%92%D0%95%D0%9D%D0%9D%D0%9E%D0%95+%D0%91%D0%AE%D0%94%D0%96%D0%95%D0%A2%D0%9D%D0%9E%D0%95+%D0%A3%D0%A7%D0%A0%D0%95%D0%96%D0%94%D0%95%D0%9D%D0%98%D0%95+%D0%9A%D0%A3%D0%9B%D0%AC%D0%A2%D0%A3%D0%A0%D0%AB+%D0%93%D0%9E%D0%A0%D0%9E%D0%94%D0%90+%D0%9C%D0%9E%D0%A1%D0%9A%D0%92%D0%AB+%22%D0%A2%D0%95%D0%90%D0%A2%D0%A0+%D0%9A%D0%9E%D0%A8%D0%95%D0%9A+%D0%9A%D0%A3%D0%9A%D0%9B%D0%90%D0%A7%D0%95%D0%92%D0%90%22&regions=&sortBy=UPDATE_DATE&openMode=USE_DEFAULT_PARAMS", type: "site", external: true },
  { group: "finance", title: "Информация о среднемесячной заработной плате руководителей за 2022 год", href: "/uploads/zp2022.pdf", type: "pdf", external: false },
  { group: "finance", title: "Извещение о вводе сведений, указанных в налоговой декларации (расчете) в электронной форме", href: "/uploads/%D0%A0%D0%B5%D0%B7%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%82%20%D0%BE%D0%B1%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%BA%D0%B8%20%D0%B4%D0%B5%D0%BA%D0%BB%D0%B0%D1%80%D0%B0%D1%86%D0%B8%D0%B8%20-%20%D0%A4.%200503730.pdf", type: "pdf", external: false },
  { group: "finance", title: "Сведения об особенностях ведения учреждением бухгалтерского учета в 2024 г.", href: "/uploads/%D0%94%D0%BB%D1%8F%20%D1%80%D0%B0%D0%B7%D0%BC%D0%B5%D1%89%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%BD%D0%B0%20%D1%81%D0%B0%D0%B9%D1%82%D0%B5%202024%20%D0%B3%D0%BE%D0%B4.docx", type: "docx", external: false },
  { group: "finance", title: "Сведения по дебиторской и кредиторской задолженности учреждения", href: "/uploads/debt_cred.rar", type: "rar", external: false },
  { group: "finance", title: "Сведения об остатках денежных средств учреждения", href: "/uploads/ods.rar", type: "rar", external: false },
  { group: "finance", title: "Пояснительная записка к балансу учреждения на 1 января 2025 года", href: "/uploads/%D0%9F%D0%BE%D1%8F%D1%81%D0%BD%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%BA%D0%B0_%D0%A4=0503760_mos_%D0%9F%D0%B5%D1%80%D0%B8%D0%BE%D0%B4=2024%20%D0%B3%D0%BE%D0%B4_N(6).pdf", type: "pdf", external: false },
  { group: "anticorruption", title: "Приказ о назначении ответственного лица за деятельность по противодействию коррупции в ГБУК г. Москвы «Театр кошек Куклачева»", href: "/uploads/%D0%9F%D1%80%D0%B8%D0%BA%D0%B0%D0%B7%20%D0%BE%20%D0%BD%D0%B0%D0%B7%D0%BD%D0%B0%D1%87%D0%B5%D0%BD%D0%B8%D0%B8%20%D0%BE%D1%82%D0%B2%D0%B5%D1%82%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BB%D0%B8%D1%86%D0%B0%20%D0%B7%D0%B0%20%D0%B4%D0%B5%D1%8F%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%BE%D1%81%D1%82%D1%8C%20%D0%BF%D0%BE%20%D0%BF%D1%80%D0%BE%D1%82.pdf", type: "pdf", external: false },
  { group: "anticorruption", title: "Отчет об исполнении мероприятий по противодействию коррупции и иных правонарушений в ГБУК г. Москвы «Театр кошек Куклачева» за 2018-2020 г.г.", href: "/uploads/%D0%9E%D1%82%D1%87%D0%B5%D1%82%20%D0%BE%D0%B1%20%D0%B8%D1%81%D0%BF%D0%BE%D0%BB%D0%BD%D0%B5%D0%BD%D0%B8%D0%B8%20%D0%BC%D0%B5%D1%80%D0%BE%D0%BF%D1%80%D0%B8%D1%8F%D1%82%D0%B8%D0%B9%20%D0%BF%D0%BE%20%D0%BF%D1%80%D0%BE%D1%82%D0%B8%D0%B2%D0%BE%D0%B4%D0%B5%D0%B9%D1%81%D1%82%D0%B2%D0%B8%D1%8E%20%D0%BA%D0%BE%D1%80%D1%80%D1%83%D0%BF%D1%86%D0%B8%D0%B8.pdf", type: "pdf", external: false },
  { group: "anticorruption", title: "Положение о конфликте интересов ГБУК г. Москвы «Театр кошек Куклачева»", href: "/uploads/%D0%9F%D0%BE%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%BE%20%D0%BA%D0%BE%D0%BD%D1%84%D0%BB%D0%B8%D0%BA%D1%82%D0%B5%20%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D0%BE%D0%B2.pdf", type: "pdf", external: false },
  { group: "anticorruption", title: "План мероприятий по противодействию коррупции в ГБУК г. Москвы «Театр кошек Куклачева» на 2021-2023 годы", href: "/uploads/%D0%9F%D0%BB%D0%B0%D0%BD%20%D0%BC%D0%B5%D1%80%D0%BE%D0%BF%D1%80%D0%B8%D1%8F%D1%82%D0%B8%D0%B9%20%D0%BF%D0%BE%20%D0%BF%D1%80%D0%BE%D1%84%D0%B8%D0%BB%D0%B0%D0%BA%D1%82%D0%B8%D0%BA%D0%B5%20%D0%BA%D0%BE%D1%80%D1%80%D1%83%D0%BF%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D1%8B%D1%85%20%D0%BF%D1%80%D0%B0%D0%B2%D0%BE%D0%BD%D0%B0%D1%80%D1%83%D1%88%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%BD%D0%B0%202021-2023%20%D0%B3%D0%BE%D0%B4%D1%8B.docx", type: "docx", external: false },
  { group: "control", title: "Сведения о контрольных мероприятиях и их результатах", href: "https://bus.gov.ru/pub/agency/179603/measures", type: "site", external: true },
  { group: "control", title: "Результаты независимой оценки", href: "https://www.bus.gov.ru/pub/info-card/179603?activeTab=3", type: "site", external: true },
  { group: "hr", title: "Кодекс профессиональной этики работников", href: "/uploads/files/kodeks%20etiki.pdf", type: "pdf", external: false },
  { group: "hr", title: "Сводные данные о результатах проведения специальной оценки условий труда", href: "/uploads/sout.zip", type: "zip", external: false },
  { group: "hr", title: "Положение об обработке и защите персональных данных в ГБУК г. Москвы«Театр кошек Куклачева»", href: "/uploads/%D0%9F%D0%BE%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%BE%20%D0%BF%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D1%85%20%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85.pdf", type: "pdf", external: false }
];
