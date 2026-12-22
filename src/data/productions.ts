export interface GalleryPhoto {
  full: string;
  thumb: string;
}

export interface Production {
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  duration: string;
  image: string;
  descriptionHeading?: string;
  descriptionHtml: string;
  gallery: GalleryPhoto[];
  sourceIds: string[];
  buyUrl: string;
  featured: boolean;
}

export const PRODUCTIONS: Production[] = [
  {
    slug: "rozhdestvenskaya-istoriya",
    title: "Рождественская история",
    subtitle: "",
    tag: "",
    duration: "1 час 40 минут, включая антракт",
    image: "/uploads/mini/48051.jpg",
    descriptionHtml: "<p>В одном пустующем доме жил-был домовой. Как и полагается настоящему домовому, считал он себя очень-очень страшным, но на самом деле был маленький, а еще забавный и добрый настолько, что его любили все окрестные кошки и собаки. Жил домовой беззаботно и счастливо, была у него лишь одна заветная мечта: чтобы в доме поселились люди, любили бы и уважали его, домового, а он бы присматривал за ними и оберегал их покой! И вот перед Рождеством заветная мечта начала сбываться...<br>А что из этого вышло, вы узнаете, посмотрев спектакль «Рождественская история», поставленный заслуженным артистом России Дмитрием Куклачевым.</p>",
    gallery: [{"full":"/uploads/show_photo/451c153238da526833aa427bc7c568aa.jpg","thumb":"/uploads/show_photo/mini/451c153238da526833aa427bc7c568aa.jpg"},{"full":"/uploads/show_photo/583cc529e1c9fe62f43ef65e8304c7ce.jpg","thumb":"/uploads/show_photo/mini/583cc529e1c9fe62f43ef65e8304c7ce.jpg"},{"full":"/uploads/show_photo/628ce0550cc66d4a7ccb8a7ad7560dc5.jpg","thumb":"/uploads/show_photo/mini/628ce0550cc66d4a7ccb8a7ad7560dc5.jpg"},{"full":"/uploads/show_photo/7d70ea1a9a6f85f892f73f613a4cb010.jpg","thumb":"/uploads/show_photo/mini/7d70ea1a9a6f85f892f73f613a4cb010.jpg"},{"full":"/uploads/show_photo/a4ae5eda7343b1a98818df38ca543f3e.jpg","thumb":"/uploads/show_photo/mini/a4ae5eda7343b1a98818df38ca543f3e.jpg"},{"full":"/uploads/show_photo/f2af81540920a44fcb08773d67242212.jpg","thumb":"/uploads/show_photo/mini/f2af81540920a44fcb08773d67242212.jpg"},{"full":"/uploads/show_photo/d3f9d1aa3331d4d09518323e4349807f.jpg","thumb":"/uploads/show_photo/mini/d3f9d1aa3331d4d09518323e4349807f.jpg"},{"full":"/uploads/show_photo/1982b43f688efd76ef639dd4b8fd62ac.jpg","thumb":"/uploads/show_photo/mini/1982b43f688efd76ef639dd4b8fd62ac.jpg"},{"full":"/uploads/show_photo/b47a327ad152be31efce08d4e79a83f5.jpg","thumb":"/uploads/show_photo/mini/b47a327ad152be31efce08d4e79a83f5.jpg"},{"full":"/uploads/show_photo/99128ac384ee52eac949d41824dd4d16.jpg","thumb":"/uploads/show_photo/mini/99128ac384ee52eac949d41824dd4d16.jpg"}],
    sourceIds: ["48051","13997126"],
    buyUrl: "https://tickets.mos.ru/widget/wv2?eventId=48051&agentId=museum301_notmos&system_name=yusya",
    featured: true,
  },
  {
    slug: "novogodnie-priklyucheniya",
    title: "Новогодние приключения котов-чемпионов",
    subtitle: "При участии Юрия Куклачёва",
    tag: "",
    duration: "",
    image: "/intickets/sites/default/files/event_picture/c2012134-4feba3a1-a43d158f.jpg",
    descriptionHtml: "<p>«Новогодние приключения котов-чемпионов». При участии Юрия Куклачева.</p>\n<p>Встречайте новую праздничную историю от Театра Кошек Куклачева — </p>\n<p>«Новогодние приключения котов-чемпионов»!</p>\n<p>На сцене кипит подготовка к большим соревнованиям: кошки и люди тренируются, украшают зал, машут флагами и мечтают о победе. Всё идёт по плану, пока вдруг не происходит неожиданное — кто-то похищает главный приз!</p>\n<p>Так начинается увлекательное приключение, полное тайн, забавных ситуаций и доброго волшебства. Герои отправляются на поиски пропажи, преодолевают трудности и в итоге находят не только приз, но и дружбу, взаимопонимание и веру в чудеса.</p>\n<p>Финал — настоящий праздник добра, смеха и новогоднего настроения, где даже отрицательный персонаж обретает друзей, а победителем становится тот, у кого самое доброе сердце.</p>\n<p>«Новогодние приключения котов чемпионов» — это яркий, добрый и по-настоящему волшебный спектакль для всей семьи, где кошки творят чудеса, а чудеса становятся реальностью!</p>\n<p>Специальный гость — Юрий Куклачёв!</p>",
    gallery: [{"full":"/uploads/show_photo/2035388d1375c20d33ca58721797f78d.jpg","thumb":"/uploads/show_photo/mini/2035388d1375c20d33ca58721797f78d.jpg"},{"full":"/uploads/show_photo/f1958dd7d20c41003a2cb558801fb0ac.jpg","thumb":"/uploads/show_photo/mini/f1958dd7d20c41003a2cb558801fb0ac.jpg"},{"full":"/uploads/show_photo/be279d1ed59178d04b84e1d4e491283a.jpg","thumb":"/uploads/show_photo/mini/be279d1ed59178d04b84e1d4e491283a.jpg"},{"full":"/uploads/show_photo/0b65a33153e24c1ef0fba9fcf06d80d5.jpg","thumb":"/uploads/show_photo/mini/0b65a33153e24c1ef0fba9fcf06d80d5.jpg"},{"full":"/uploads/show_photo/0a20198678250a3accb7525223e74faa.jpg","thumb":"/uploads/show_photo/mini/0a20198678250a3accb7525223e74faa.jpg"},{"full":"/uploads/show_photo/d2b4a24b695c81a8dc9ed2d5ba972c15.jpg","thumb":"/uploads/show_photo/mini/d2b4a24b695c81a8dc9ed2d5ba972c15.jpg"},{"full":"/uploads/show_photo/dace8bdcde91819e5749e8e4f069a026.jpg","thumb":"/uploads/show_photo/mini/dace8bdcde91819e5749e8e4f069a026.jpg"},{"full":"/uploads/show_photo/e34c06086915c80ec7314faca9efbe1e.jpg","thumb":"/uploads/show_photo/mini/e34c06086915c80ec7314faca9efbe1e.jpg"},{"full":"/uploads/show_photo/bd26d85966bc40acb019719a56dd9605.jpg","thumb":"/uploads/show_photo/mini/bd26d85966bc40acb019719a56dd9605.jpg"},{"full":"/uploads/show_photo/d7f2e789d86341bb2316128f7272d0a8.jpg","thumb":"/uploads/show_photo/mini/d7f2e789d86341bb2316128f7272d0a8.jpg"}],
    sourceIds: ["67971920"],
    buyUrl: "https://iframeab-pre11129.intickets.ru/event/67971920/#abiframe",
    featured: false,
  },
  {
    slug: "volshebnye-koshki",
    title: "Волшебные кошки",
    subtitle: "При участии Юрия Куклачёва",
    tag: "",
    duration: "",
    image: "/intickets/sites/default/files/event_picture/c8e4dc83-402d80cd-fe940755.jpg",
    descriptionHtml: "<p><strong>ВОЛШЕБНЫЕ КОШКИ. При участии Юрия Куклачева</strong></p>\n<p>Добро пожаловать в удивительный мир, где кошки танцуют, шутят и превращают сцену в настоящий праздник! </p>\n<p>«Волшебные кошки» — Фееричный спектакль, созданный младшим сыном народного артиста Юрия Куклачева и представленный в десятках городов России и Зарубежья.</p>\n<p>В начале своего творческого пути, получив хореографическое образование, Владимир работал танцором. Затем, не захотев расставаться с балетом, но желая продолжать дело своего отца, проявил творческую смекалку, унаследованный талант дрессировщика, и на свет появился спектакль «Волшебные кошки», единственный в мире «кошачий балет», в котором причудливо соединились балетные номера и трюки с кошками. Сегодня уникальному спектаклю рукоплещут полные залы восторженных зрителей всех возрастов, а Владимир Куклачев продолжает отшлифовывать свой неповторимый творческий стиль.</p>\n<p>На сцене — 50 кошек-артистов, каждая со своим характером и талантом. Они танцуют, выполняют удивительные трюки и с лёгкостью завоёвывают сердца зрителей любого возраста. Главный клоун спектакля — Владимир Куклачев, а специальный гость шоу — сам Юрий Куклачев.</p>\n<p>Единственный в мире Театр кошек Куклачёва — это не просто представление, а школа доброты. Здесь дети учатся бережному отношению к животным и миру вокруг, а взрослые находят источник радости, оптимизма и возвращаются в детство, где всё кажется настоящим чудом.</p>\n<p>Приходите всей семьёй и подарите себе встречу с добротой, теплом и маленьким чудом, которое творят кошки и их талантливые наставники.</p>\n<p>Продолжительность: 1 час 20 минут (с антрактом)<br>Возраст: 0+<br>В спектакле участвуют 50 кошек и Владимир Куклачев</p>\n<p><strong>Специальный гость — Юрий Куклачёв</strong></p>",
    gallery: [{"full":"/uploads/show_photo/6cfba0800501cdce9028964b7442cf23.jpg","thumb":"/uploads/show_photo/mini/6cfba0800501cdce9028964b7442cf23.jpg"},{"full":"/uploads/show_photo/520af48f9f2447fd911923255a10e7bb.jpg","thumb":"/uploads/show_photo/mini/520af48f9f2447fd911923255a10e7bb.jpg"},{"full":"/uploads/show_photo/9ab83a81f3f3b25130e2a5f1f468c2f3.jpg","thumb":"/uploads/show_photo/mini/9ab83a81f3f3b25130e2a5f1f468c2f3.jpg"},{"full":"/uploads/show_photo/31e248812bf5f5306432ed6224d1ddee.jpg","thumb":"/uploads/show_photo/mini/31e248812bf5f5306432ed6224d1ddee.jpg"},{"full":"/uploads/show_photo/ed02809b4790e3ce875fb432208c71fb.jpg","thumb":"/uploads/show_photo/mini/ed02809b4790e3ce875fb432208c71fb.jpg"},{"full":"/uploads/show_photo/2df637cf63363a6e35a0f9bf134c855b.jpg","thumb":"/uploads/show_photo/mini/2df637cf63363a6e35a0f9bf134c855b.jpg"},{"full":"/uploads/show_photo/edfd846b1c154387d52254476f29c45f.jpg","thumb":"/uploads/show_photo/mini/edfd846b1c154387d52254476f29c45f.jpg"},{"full":"/uploads/show_photo/9b0c5c417c166f815f99f46fe70a5145.jpg","thumb":"/uploads/show_photo/mini/9b0c5c417c166f815f99f46fe70a5145.jpg"}],
    sourceIds: ["67148733"],
    buyUrl: "https://iframeab-pre11129.intickets.ru/event/67148733/#abiframe",
    featured: false,
  },
  {
    slug: "zimnyaya-skazka",
    title: "Зимняя сказка",
    subtitle: "",
    tag: "",
    duration: "1 час 40 минут",
    image: "/intickets/sites/default/files/event_picture/92b12fa0-4ebbbc2a-f5e44180.jpg",
    descriptionHtml: "<p>Театр кошек Куклачёва представляет необычный новогодний спектакль «Зимняя сказка»!</p>\n<p>Заслуженный артист России Дмитрий Куклачёв и его непревзойдённые 45 кошек приглашают Вас и Ваших детей в путешествие по сказочному лесу!</p>\n<p>В конце первого действия зрителей ждёт сюрприз: они все без исключения станут непосредственными участниками спектакля и окажутся под волшебным снежным покрывалом Зимушки-Зимы.</p>\n<p>В спектакле используется иллюзионная технология «чёрный кабинет»: на глазах у зрителей появляются и исчезают предметы, люди и животные.</p>\n<p>Яркие декорации, забавные обитатели волшебного леса, оригинальные находки режиссёра и хореографа – всё это создаёт неповторимую атмосферу праздника и делает «Зимнюю сказку» одним из лучших новогодних спектаклей Москвы!</p>",
    gallery: [{"full":"/uploads/show_photo/ccbf6d975fa3435230517e4a4cab2992.jpg","thumb":"/uploads/show_photo/mini/ccbf6d975fa3435230517e4a4cab2992.jpg"},{"full":"/uploads/show_photo/67bc80bcc4ded400aa03235418e320bd.jpg","thumb":"/uploads/show_photo/mini/67bc80bcc4ded400aa03235418e320bd.jpg"},{"full":"/uploads/show_photo/8a7684bd1eba741f9f740f0467c868d5.jpg","thumb":"/uploads/show_photo/mini/8a7684bd1eba741f9f740f0467c868d5.jpg"},{"full":"/uploads/show_photo/ce3d892025776e41d0eb49e8bbb8dc5b.jpg","thumb":"/uploads/show_photo/mini/ce3d892025776e41d0eb49e8bbb8dc5b.jpg"},{"full":"/uploads/show_photo/8195741fcf6e8ff0b0bbd3624b40e0be.jpg","thumb":"/uploads/show_photo/mini/8195741fcf6e8ff0b0bbd3624b40e0be.jpg"},{"full":"/uploads/show_photo/55582b2664116452b10d04f375bc5ee4.jpg","thumb":"/uploads/show_photo/mini/55582b2664116452b10d04f375bc5ee4.jpg"},{"full":"/uploads/show_photo/7e867f5f65f9d3a5b04ad0bf8f0f54b3.jpg","thumb":"/uploads/show_photo/mini/7e867f5f65f9d3a5b04ad0bf8f0f54b3.jpg"},{"full":"/uploads/show_photo/992a65c8dfbb23c63e0b3584eeef46df.jpg","thumb":"/uploads/show_photo/mini/992a65c8dfbb23c63e0b3584eeef46df.jpg"},{"full":"/uploads/show_photo/fd6e17abcb8e9a58667fbfb0714f1b8b.jpg","thumb":"/uploads/show_photo/mini/fd6e17abcb8e9a58667fbfb0714f1b8b.jpg"},{"full":"/uploads/show_photo/86fc337408c7f515c7592f2a33ca910a.jpg","thumb":"/uploads/show_photo/mini/86fc337408c7f515c7592f2a33ca910a.jpg"},{"full":"/uploads/show_photo/0a8e16f5541d72824aaf23cd2b1a4bca.jpg","thumb":"/uploads/show_photo/mini/0a8e16f5541d72824aaf23cd2b1a4bca.jpg"},{"full":"/uploads/show_photo/fae06fef15b962a04166beec29d8e8cd.jpg","thumb":"/uploads/show_photo/mini/fae06fef15b962a04166beec29d8e8cd.jpg"},{"full":"/uploads/show_photo/de875c48c09a56fd43d3df852d3c5cda.jpg","thumb":"/uploads/show_photo/mini/de875c48c09a56fd43d3df852d3c5cda.jpg"},{"full":"/uploads/show_photo/290063882e5528a8342b53d5fc9f80b2.jpg","thumb":"/uploads/show_photo/mini/290063882e5528a8342b53d5fc9f80b2.jpg"},{"full":"/uploads/show_photo/c72b560e2e5c6c3edef63190d8a3f178.jpg","thumb":"/uploads/show_photo/mini/c72b560e2e5c6c3edef63190d8a3f178.jpg"},{"full":"/uploads/show_photo/007eb636ecce6018bf4d17d86e006d3b.jpg","thumb":"/uploads/show_photo/mini/007eb636ecce6018bf4d17d86e006d3b.jpg"},{"full":"/uploads/show_photo/f4e6366ca642b2405aa473daa2582b66.jpg","thumb":"/uploads/show_photo/mini/f4e6366ca642b2405aa473daa2582b66.jpg"},{"full":"/uploads/show_photo/6ea058d591c2fd3e064b0cc2f0d33358.jpg","thumb":"/uploads/show_photo/mini/6ea058d591c2fd3e064b0cc2f0d33358.jpg"},{"full":"/uploads/show_photo/b3d7d85dafc9b4f54ec5e51ab915bd95.jpg","thumb":"/uploads/show_photo/mini/b3d7d85dafc9b4f54ec5e51ab915bd95.jpg"},{"full":"/uploads/show_photo/caaec226027d14648d77a902cd1b8717.jpg","thumb":"/uploads/show_photo/mini/caaec226027d14648d77a902cd1b8717.jpg"},{"full":"/uploads/show_photo/4e3f74e3dffab73fb4e25befc28350c3.jpg","thumb":"/uploads/show_photo/mini/4e3f74e3dffab73fb4e25befc28350c3.jpg"},{"full":"/uploads/show_photo/1caa4e078e1d744482327ba63a92a824.jpg","thumb":"/uploads/show_photo/mini/1caa4e078e1d744482327ba63a92a824.jpg"},{"full":"/uploads/show_photo/cc338497583ac4f7181d84b169ee658a.jpg","thumb":"/uploads/show_photo/mini/cc338497583ac4f7181d84b169ee658a.jpg"},{"full":"/uploads/show_photo/06cbf453c54def9f93d16c85d05886eb.jpg","thumb":"/uploads/show_photo/mini/06cbf453c54def9f93d16c85d05886eb.jpg"},{"full":"/uploads/show_photo/0ada01ad1f9d370b517f6226683e71ba.jpg","thumb":"/uploads/show_photo/mini/0ada01ad1f9d370b517f6226683e71ba.jpg"},{"full":"/uploads/show_photo/5930cd8c7a56c434ee47f4a03635f00e.jpg","thumb":"/uploads/show_photo/mini/5930cd8c7a56c434ee47f4a03635f00e.jpg"},{"full":"/uploads/show_photo/42cbaa52bc6ed2a1cff68dbdb3c4ce59.jpg","thumb":"/uploads/show_photo/mini/42cbaa52bc6ed2a1cff68dbdb3c4ce59.jpg"},{"full":"/uploads/show_photo/e5b03441ceb04f2191cad5de08e93a77.jpg","thumb":"/uploads/show_photo/mini/e5b03441ceb04f2191cad5de08e93a77.jpg"}],
    sourceIds: ["13997110","47807"],
    buyUrl: "https://iframeab-pre8032.intickets.ru/event/13997110/#abiframe",
    featured: true,
  },
  {
    slug: "koty-spasayut-mir",
    title: "Коты спасают мир",
    subtitle: "При участии Юрия Куклачёва",
    tag: "",
    duration: "",
    image: "/intickets/sites/default/files/event_picture/5a625183-44a386fd-539e3059.jpg",
    descriptionHtml: "",
    gallery: [],
    sourceIds: ["60953794"],
    buyUrl: "https://iframeab-pre11129.intickets.ru/event/60953794/#abiframe",
    featured: false,
  },
  {
    slug: "kot-i-povar",
    title: "Кот и повар",
    subtitle: "",
    tag: "",
    duration: "1 час 30 минут без антракта",
    image: "/uploads/mini/125809.jpg",
    descriptionHtml: "<p>Музыкальный спектакль Владимира Куклачева увлечет детей и взрослых в волшебный мир кошек. Пушистые артисты покажут свое мастерство, а помогать им будут пять веселых поварят.</p>",
    gallery: [{"full":"/uploads/show_photo/1c57db0fd49a80b6ccc0b99678ddf5a6.jpg","thumb":"/uploads/show_photo/mini/1c57db0fd49a80b6ccc0b99678ddf5a6.jpg"},{"full":"/uploads/show_photo/87c10ef098a5791a33c601d650ce6528.jpg","thumb":"/uploads/show_photo/mini/87c10ef098a5791a33c601d650ce6528.jpg"},{"full":"/uploads/show_photo/a76379acd930e9aee90b1e08335ed489.jpg","thumb":"/uploads/show_photo/mini/a76379acd930e9aee90b1e08335ed489.jpg"},{"full":"/uploads/show_photo/6e1d88d23837e54b65d6a5f8421f6383.jpg","thumb":"/uploads/show_photo/mini/6e1d88d23837e54b65d6a5f8421f6383.jpg"},{"full":"/uploads/show_photo/2e89b1a10fcfa52e48401ae4614baf86.jpg","thumb":"/uploads/show_photo/mini/2e89b1a10fcfa52e48401ae4614baf86.jpg"}],
    sourceIds: ["125809"],
    buyUrl: "https://tickets.mos.ru/widget/wv2?eventId=125809&agentId=museum301_notmos&system_name=yusya",
    featured: false,
  },
  {
    slug: "koty-chempiony",
    title: "Коты-чемпионы",
    subtitle: "",
    tag: "",
    duration: "1 час 40 мин (с антрактом)",
    image: "/uploads/mini/125808.jpg",
    descriptionHtml: "<p>Встречайте новую праздничную историю от Театра Кошек Куклачева —</p>\n<p>«Приключения котов-чемпионов»!</p>\n<p>На сцене кипит подготовка к большим соревнованиям: кошки и люди тренируются, украшают зал, машут флагами и мечтают о победе. Всё идёт по плану, пока вдруг не происходит неожиданное — кто-то похищает главный приз!</p>\n<p>Так начинается увлекательное приключение, полное тайн, забавных ситуаций и доброго волшебства. Герои отправляются на поиски пропажи, преодолевают трудности и в итоге находят не только приз, но и дружбу, взаимопонимание и веру в чудеса.</p>\n<p>Финал — настоящий праздник добра, смеха и веселого настроения, где даже отрицательный персонаж обретает друзей, а победителем становится тот, у кого самое доброе сердце.</p>\n<p>«Приключения котов-чемпионов» — это яркий, добрый и по-настоящему волшебный спектакль для всей семьи, где кошки творят чудеса, а чудеса становятся реальностью!</p>\n<p><strong>Специальный гость — Юрий Куклачёв!</strong></p>\n<p><strong>0+</strong></p>",
    gallery: [{"full":"/uploads/show_photo/59dfaf2ae7b356a2e87ae06419714ddf.jpg","thumb":"/uploads/show_photo/mini/59dfaf2ae7b356a2e87ae06419714ddf.jpg"},{"full":"/uploads/show_photo/73bded74ee11c9977c330968e084e2ca.jpg","thumb":"/uploads/show_photo/mini/73bded74ee11c9977c330968e084e2ca.jpg"},{"full":"/uploads/show_photo/e778b6fcc691313278e8fdcb8ca6c193.jpg","thumb":"/uploads/show_photo/mini/e778b6fcc691313278e8fdcb8ca6c193.jpg"},{"full":"/uploads/show_photo/c02a9e4c89b30e931792f77b1e7884dd.jpg","thumb":"/uploads/show_photo/mini/c02a9e4c89b30e931792f77b1e7884dd.jpg"},{"full":"/uploads/show_photo/846e68831b88ea4a648408ee693187a3.jpg","thumb":"/uploads/show_photo/mini/846e68831b88ea4a648408ee693187a3.jpg"},{"full":"/uploads/show_photo/c232c8fd9b63d97dd967049869b9edfc.jpg","thumb":"/uploads/show_photo/mini/c232c8fd9b63d97dd967049869b9edfc.jpg"},{"full":"/uploads/show_photo/6583ab942f83aa10e841aed178675767.jpg","thumb":"/uploads/show_photo/mini/6583ab942f83aa10e841aed178675767.jpg"},{"full":"/uploads/show_photo/3ad3c2a030ebd459a0c9e8e6e94cc310.jpg","thumb":"/uploads/show_photo/mini/3ad3c2a030ebd459a0c9e8e6e94cc310.jpg"},{"full":"/uploads/show_photo/d890e53c99f0f976ad93e2cffdabf7bc.jpg","thumb":"/uploads/show_photo/mini/d890e53c99f0f976ad93e2cffdabf7bc.jpg"},{"full":"/uploads/show_photo/9295dcaa868d68e1f471a787f78b2cab.jpg","thumb":"/uploads/show_photo/mini/9295dcaa868d68e1f471a787f78b2cab.jpg"},{"full":"/uploads/show_photo/993619eb180a16457658cdfa530f8b69.jpg","thumb":"/uploads/show_photo/mini/993619eb180a16457658cdfa530f8b69.jpg"},{"full":"/uploads/show_photo/6a49c36a0ce3928a28d20c1fae75631b.jpg","thumb":"/uploads/show_photo/mini/6a49c36a0ce3928a28d20c1fae75631b.jpg"},{"full":"/uploads/show_photo/16647c25782172d35b17e0f259aafb1f.jpg","thumb":"/uploads/show_photo/mini/16647c25782172d35b17e0f259aafb1f.jpg"},{"full":"/uploads/show_photo/a05e947cff723911e6cb9f193fa3db83.jpg","thumb":"/uploads/show_photo/mini/a05e947cff723911e6cb9f193fa3db83.jpg"},{"full":"/uploads/show_photo/d083a9eded079631185591709471f892.jpg","thumb":"/uploads/show_photo/mini/d083a9eded079631185591709471f892.jpg"},{"full":"/uploads/show_photo/639526e8f3093b9080671d87264f5431.jpg","thumb":"/uploads/show_photo/mini/639526e8f3093b9080671d87264f5431.jpg"},{"full":"/uploads/show_photo/241237dc1bba46453c9dcaa29d17507c.jpg","thumb":"/uploads/show_photo/mini/241237dc1bba46453c9dcaa29d17507c.jpg"},{"full":"/uploads/show_photo/9f3f6d5e6335e9382244d58aef6bb0cb.jpg","thumb":"/uploads/show_photo/mini/9f3f6d5e6335e9382244d58aef6bb0cb.jpg"},{"full":"/uploads/show_photo/267ad227dd84e67377abc3ace1737466.jpg","thumb":"/uploads/show_photo/mini/267ad227dd84e67377abc3ace1737466.jpg"},{"full":"/uploads/show_photo/5f844aaecd3114fb529725b9b121eee2.jpg","thumb":"/uploads/show_photo/mini/5f844aaecd3114fb529725b9b121eee2.jpg"},{"full":"/uploads/show_photo/ddbab0809c1fbe39572cbbf400132268.jpg","thumb":"/uploads/show_photo/mini/ddbab0809c1fbe39572cbbf400132268.jpg"},{"full":"/uploads/show_photo/0bacfe096a71806a57cd775783b55e8e.jpg","thumb":"/uploads/show_photo/mini/0bacfe096a71806a57cd775783b55e8e.jpg"},{"full":"/uploads/show_photo/1aaec8b59086a02575c886960dc5be24.jpg","thumb":"/uploads/show_photo/mini/1aaec8b59086a02575c886960dc5be24.jpg"},{"full":"/uploads/show_photo/55bcf9ea6a329698f9bd69d6f9fc2944.jpg","thumb":"/uploads/show_photo/mini/55bcf9ea6a329698f9bd69d6f9fc2944.jpg"},{"full":"/uploads/show_photo/92d9df7c8d9139021b90b8d8b490d50b.jpg","thumb":"/uploads/show_photo/mini/92d9df7c8d9139021b90b8d8b490d50b.jpg"},{"full":"/uploads/show_photo/6ca7b4ce385da6f22522eb951eab1309.jpg","thumb":"/uploads/show_photo/mini/6ca7b4ce385da6f22522eb951eab1309.jpg"},{"full":"/uploads/show_photo/bd1c4dae9c6180ba3d84b30bf102a02c.jpg","thumb":"/uploads/show_photo/mini/bd1c4dae9c6180ba3d84b30bf102a02c.jpg"},{"full":"/uploads/show_photo/f3ffaf99eab701cd4587a7be7ce858ab.jpg","thumb":"/uploads/show_photo/mini/f3ffaf99eab701cd4587a7be7ce858ab.jpg"},{"full":"/uploads/show_photo/60afbcaf8c106515741ae066ae63ca97.jpg","thumb":"/uploads/show_photo/mini/60afbcaf8c106515741ae066ae63ca97.jpg"},{"full":"/uploads/show_photo/94543d285b13e35d83e991fc4e285850.jpg","thumb":"/uploads/show_photo/mini/94543d285b13e35d83e991fc4e285850.jpg"},{"full":"/uploads/show_photo/d63abbb311031d925ebe1cff0dd9acbe.jpg","thumb":"/uploads/show_photo/mini/d63abbb311031d925ebe1cff0dd9acbe.jpg"},{"full":"/uploads/show_photo/29736ad54fbf41d3c8764a6174915bb2.jpg","thumb":"/uploads/show_photo/mini/29736ad54fbf41d3c8764a6174915bb2.jpg"},{"full":"/uploads/show_photo/f9d22850ad62de47d3bda59f2d1fde26.jpg","thumb":"/uploads/show_photo/mini/f9d22850ad62de47d3bda59f2d1fde26.jpg"},{"full":"/uploads/show_photo/760377bb3486d1915d48954b2ac21d08.jpg","thumb":"/uploads/show_photo/mini/760377bb3486d1915d48954b2ac21d08.jpg"}],
    sourceIds: ["125808"],
    buyUrl: "https://tickets.mos.ru/widget/wv2?eventId=125808&agentId=museum301_notmos&system_name=yusya",
    featured: true,
  },
  {
    slug: "benefis-spb",
    title: "Бенефис Юрия Куклачёва «Самый добрый клоун»",
    subtitle: "",
    tag: "Бенефис",
    descriptionHeading: "Программа",
    duration: "2 часа",
    image: "/uploads/mini/bkz-21478116-wide-20261210.jpg",
    descriptionHtml: "<p>4 и 5 февраля народный артист России Юрий Куклачёв впервые представит свой бенефис «Самый добрый клоун» на сцене БКЗ «Октябрьский» в Санкт-Петербурге.</p>\n<p>Вместе с Дмитрием Куклачёвым на сцену выйдут двести пушистых артистов Театра кошек. Свои номера покажут воздушные гимнасты, акробаты, эквилибристы, жонглёры и иллюзионисты московских цирков.</p>\n<p>В музыкальной части бенефиса выступят премьер Большого театра Денис Родькин, Ксения Георгиади, Андрей Удалов, Мария Лонина, Антон Зацепин и эстрадный балет «Бенефис».</p>\n<p>Кульминацией вечера станут знаменитые клоунские репризы Юрия Куклачёва.</p>",
    gallery: [],
    sourceIds: ["21478116","21478118"],
    buyUrl: "https://bkz.ru/#performance=21478116",
    featured: false,
  },
  {
    slug: "my-zhelaem-schastya-vam",
    descriptionHeading: "Программа",
    title: "Мы желаем счастья вам",
    subtitle: "Музыкальный вечер к 95-летию Игоря Шаферана",
    tag: "",
    duration: "",
    image: "/intickets/sites/default/files/event_picture/1ec0b4b5-44fa972d-7d5f6f21.jpg",
    descriptionHtml: "<p><strong>«МЫ ЖЕЛАЕМ СЧАСТЬЯ ВАМ!»</strong><br> <strong>Музыкальный вечер к 95-летию со дня рождения Игоря Шаферана</strong></p>\n<p>Некоторые песни достаточно услышать всего на мгновение — и ты уже подпеваешь. А вместе со знакомой мелодией возвращаются воспоминания: родной дом, лица друзей, первая любовь, танцы и долгие разговоры до утра…</p>\n<p><strong>13 февраля 2027 года в Государственном театре эстрады</strong> состоится музыкальное шоу «Мы желаем счастья вам!» — вечер, посвящённый 95-летию со дня рождения замечательного поэта-песенника <strong>Игоря Шаферана</strong>, чьи строки стали частью жизни нескольких поколений.</p>\n<p>«Ромашки спрятались», «На тебе сошёлся клином белый свет», «Мы — бродячие артисты», «Гляжу в озёра синие», «То ли ещё будет», «Белый танец», «Листья жёлтые», «За тех, кто в море»… Эти песни звучали по радио, на семейных праздниках и больших концертах. Под них влюблялись, мечтали, встречались и расставались. И сегодня в них по-прежнему есть то, что так дорого каждому из нас: искренность, нежность, юмор и вера в хорошее.</p>\n<p><strong>В этот вечер любимые песни вновь прозвучат со сцены — в исполнении артистов разных поколений.</strong> Знакомые слова, живые эмоции и радость встречи с музыкой, которую помнишь сердцем, объединят сцену и зрительный зал.</p>\n<p>Среди приглашённых участников программы — <strong>Юрий Антонов, Лариса Долина, Сергей Мазаев, Наталья Варлей, Ярослав Сумишевский, Ксения Георгиади, Геннадий Хазанов, Азиза, Алексей Глызин, Екатерина Шаврина, Андрей Удалов, Жанна Рождественская, Игорь Крутой, Стас Пьеха, Ядвига Поплавская, Владимир Пресняков, Маргарита Суханкина, Леонид Серебренников, Дарья Антонюк</strong>, а также Александр Шалунов, Татьяна Острягина, Женя Моисеев, Мария Лонина, Антон Зацепин, Раиса Саед-Шах, Алексей Хвацкий, группа <strong>«Самоцветы»</strong>, <strong>Большой детский хор имени В. С. Попова</strong> и другие артисты.</p>\n<p>Ведущая вечера — <strong>Диана Берлин</strong>, заслуженный деятель искусств России, заслуженный журналист России.</p>\n<p>«Мы желаем счастья вам!» — возможность подарить себе и близким встречу с любимыми песнями. Пригласить родителей, собраться с друзьями, вспомнить дорогие сердцу моменты и создать новые — уже в этот вечер.</p>\n<p><strong>Приходите слушать, вспоминать и подпевать. Пусть песни, с которыми связано столько хорошего, снова прозвучат для вас!</strong></p>\n<p><em>Мероприятие проходит при поддержке Министерства культуры Российской Федерации и ФГБУК «РОСКОНЦЕРТ».</em></p>",
    gallery: [{"full":"/uploads/show_photo/7da0c903b2451538af568900dd657162.jpeg","thumb":"/uploads/show_photo/mini/7da0c903b2451538af568900dd657162.jpeg"},{"full":"/uploads/show_photo/634235a1403015362f5aa5f4675040c6.jpeg","thumb":"/uploads/show_photo/mini/634235a1403015362f5aa5f4675040c6.jpeg"},{"full":"/uploads/show_photo/37eec3194318fd038f337a3ce88e536d.jpeg","thumb":"/uploads/show_photo/mini/37eec3194318fd038f337a3ce88e536d.jpeg"},{"full":"/uploads/show_photo/62b803412ca5c4a35d2f43c8f89d1ad4.jpeg","thumb":"/uploads/show_photo/mini/62b803412ca5c4a35d2f43c8f89d1ad4.jpeg"},{"full":"/uploads/show_photo/37b3a8b21c230bd47d6f12bdd1af19ba.jpeg","thumb":"/uploads/show_photo/mini/37b3a8b21c230bd47d6f12bdd1af19ba.jpeg"},{"full":"/uploads/show_photo/9f1cd8c2e0eb1c09c210237398b1e127.jpeg","thumb":"/uploads/show_photo/mini/9f1cd8c2e0eb1c09c210237398b1e127.jpeg"},{"full":"/uploads/show_photo/720f1b1aa764687374edee54550f1dce.jpeg","thumb":"/uploads/show_photo/mini/720f1b1aa764687374edee54550f1dce.jpeg"},{"full":"/uploads/show_photo/0c28a8ca60397c6fb70964a49a3b45ed.jpeg","thumb":"/uploads/show_photo/mini/0c28a8ca60397c6fb70964a49a3b45ed.jpeg"}],
    sourceIds: ["77941430"],
    buyUrl: "https://iframeab-pre8032.intickets.ru/event/77941430/#abiframe",
    featured: false,
  },
  {
    slug: "ya-kloun-ili-kotostroyka",
    title: "Я — клоун, или Котостройка",
    subtitle: "При участии Юрия Куклачёва",
    tag: "",
    duration: "1 час 40 минут",
    image: "/uploads/mini/55865.jpg",
    descriptionHtml: "<p>Я – клоун, или КОТОстройка» — это не просто спектакль, а настоящий взрыв радости, где великие легенды клоунады оживают на сцене… вместе с усатыми артистами! </p>\n<p>Представьте: Чарли Чаплин, Леонид Енгибаров и сам великий Грок встречаются в одном шоу, но не как фигуры из прошлого, а как живые, дерзкие и смешные персонажи, которых Дмитрий Куклачёв пропускает через себя и через магию Театра кошек. </p>\n<p>Каждая реприза — это драгоценность, но Дмитрий делает их ещё ярче: вплетает в классический юмор трюки с кошками, от которых замирает сердце и захватывает дух. Коты парят, прыгают, жонглируют — и всё это с невозмутимым видом настоящих звёзд! </p>\n<p>Почему родители захотят привести детей? Потому что здесь нет скучных лекций об истории клоунады. Здесь — живой диалог между поколениями: дети будут хохотать над проделками котов, а родители — узнавать и аплодировать гениям прошлого. Это шоу учит доброте, смелости быть собой и показывает, что даже самый серьёзный взрослый когда-то мечтал стать клоуном. А усатые артисты дарят столько тепла и неожиданности, что после спектакля вся семья выйдет с улыбкой до ушей. </p>\n<p>«Я — клоун, или КОТОстройка»: смех, удивление, нежность и кошачья грация под одной крышей. Приходите — будет волшебно!</p>",
    gallery: [],
    sourceIds: ["55865"],
    buyUrl: "https://tickets.mos.ru/widget/wv2?eventId=55865&agentId=museum301_notmos&system_name=yusya",
    featured: false,
  },
  {
    slug: "benefis-moskva",
    title: "Бенефис Юрия Куклачёва «Самый добрый клоун»",
    subtitle: "",
    tag: "Бенефис",
    descriptionHeading: "Программа",
    duration: "",
    image: "/intickets/sites/default/files/event_picture/6cff17c8-4fd5aa69-0a6ec5e5.jpg",
    descriptionHtml: "<p><strong>БЕНЕФИС ЮРИЯ КУКЛАЧЕВА \"САМЫЙ ДОБРЫЙ КЛОУН\"</strong><strong> В ТЕАТРЕ ЭСТРАДЫ</strong></p>\n<p>Есть улыбки, знакомые с детства. Есть артисты, встреча с которыми — словно возвращение к чему-то родному. Юрий Куклачёв приглашает детей и взрослых на свой бенефис — большой праздник, где можно смеяться от души, удивляться вместе и радоваться самым простым чудесам.</p>\n<p><strong>«Самый добрый клоун» — новое эстрадно-цирковое шоу, в котором встретятся цирк, театр, музыка, клоунада и балет.</strong> На одной сцене соберутся друзья и коллеги мастера, чтобы подарить зрителям два часа доброты, смеха и ярких впечатлений.</p>\n<p>Конечно, праздник не обойдётся без любимцев публики — <strong>двухсот пушистых артистов знаменитого Театра кошек!</strong> У каждого из них свой характер, свои таланты и своё кошачье обаяние. Вместе с ними на сцену выйдет заслуженный артист России Дмитрий Куклачёв.</p>\n<p>Воздушные гимнасты, акробаты, эквилибристы, жонглёры и иллюзионисты московских цирков покажут, на что способны мастерство, смелость и фантазия. А музыкальные и танцевальные номера добавят празднику новых красок.</p>\n<p><strong>Участниками бенефиса станут:</strong></p>\n<ul>\n<li>звезда российского балета, премьер Большого театра <strong>Денис Родькин</strong>;</li>\n<li>эстрадная певица <strong>Ксения Георгиади</strong>;</li>\n<li>артист эстрады <strong>Андрей Удалов</strong>;</li>\n<li>юная рок-певица <strong>Мария Лонина</strong>;</li>\n<li>победитель проекта «Фабрика звёзд» <strong>Антон Зацепин</strong>;</li>\n<li>эстрадный балет <strong>«Бенефис»</strong>.</li>\n</ul>\n<p>И, конечно, главным событием станет <strong>выступление народного артиста России Юрия Куклачёва с его знаменитыми репризами</strong>. Трогательными, смешными, полными той особенной теплоты, за которую его любят зрители разных поколений.</p>\n<p>Красочные декорации, музыка и свет создадут атмосферу настоящего праздника. Но самое ценное в этом вечере — возможность побыть рядом с близкими, увидеть восторг в глазах ребёнка и самому на время вернуться в детство.</p>\n<p><strong>Приходите всей семьёй! Ведь радость становится больше, когда её есть с кем разделить.</strong></p>",
    gallery: [{"full":"/uploads/show_photo/bc2719b43c38c44fa4d75601d9eaa075.jpeg","thumb":"/uploads/show_photo/mini/bc2719b43c38c44fa4d75601d9eaa075.jpeg"},{"full":"/uploads/show_photo/65ac92a89b5bf7880bf5e37ad1983483.jpeg","thumb":"/uploads/show_photo/mini/65ac92a89b5bf7880bf5e37ad1983483.jpeg"},{"full":"/uploads/show_photo/55f6d2bbe117795b4a8d72cb51b628f9.jpeg","thumb":"/uploads/show_photo/mini/55f6d2bbe117795b4a8d72cb51b628f9.jpeg"},{"full":"/uploads/show_photo/901cfa171fb6db78b623f38da45677e1.jpeg","thumb":"/uploads/show_photo/mini/901cfa171fb6db78b623f38da45677e1.jpeg"},{"full":"/uploads/show_photo/d9cea549425ac5da02bc873352cfeb58.jpeg","thumb":"/uploads/show_photo/mini/d9cea549425ac5da02bc873352cfeb58.jpeg"},{"full":"/uploads/show_photo/4447783b0d37bf31fbea66541989edf1.jpeg","thumb":"/uploads/show_photo/mini/4447783b0d37bf31fbea66541989edf1.jpeg"},{"full":"/uploads/show_photo/87599eaf335a021e42c34cd5118118eb.jpeg","thumb":"/uploads/show_photo/mini/87599eaf335a021e42c34cd5118118eb.jpeg"},{"full":"/uploads/show_photo/4cc393c37ea1fcd852fc51c01d3da353.jpeg","thumb":"/uploads/show_photo/mini/4cc393c37ea1fcd852fc51c01d3da353.jpeg"}],
    sourceIds: ["77963888"],
    buyUrl: "https://iframeab-pre8032.intickets.ru/event/77963888/#abiframe",
    featured: true,
  }
];
