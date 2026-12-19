const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const eraDetails = [
  {
    date: "МЭӨ 209–МЭ 1206",
    title: "Эртний хаант улсууд",
    text: "МЭӨ 209 онд Модун шаньюй Хүннү улсыг нэгдүүлж Төв Азийн томоохон гүрэн болгон байгуулсан. МЭӨ 93 оноос хойш Хүннү дотоодын эвдрэлээ авлаа. Үүний дараа Сяньби, Жужан, Түүрэгийн хаант улсууд ойрын нутаг дэвсгэрийг удирдсан."
  },
  {
    date: "1206–1368",
    title: "Их Монгол Улс",
    text: "1206 онд Чингис хаан Их Монгол Улсыг байгуулж, зарлиг, Их Засагийн зарчим, харьяалал, шуудан, худалдааны замыг шинэчилсэн. Өгэдэй, Мөнх, Хубилай нарын үед эзэнт гүрэн Ази-Европын томоохон нутагт тархсан."
  },
  {
    date: "1368–1635",
    title: "Хойт үеийн Зүүн тэнхлэг",
    text: "1368 онд Юаньийн хаад Хятадаас монгол нутаг руу нүүж буцсан. Даян хаан, Тогон-Төмөрийн үеийн Зүүн Түмэн, Түмэн Улз зэрэг дотоодын хуваагдал, нэгдэлд нөлөөлсөн."
  },
  {
    date: "1635–1911",
    title: "Манжийн засаглал",
    text: "1635 онд Халха ба Өвөр Монголийн эрх зохион байгуулалт Чин гүрний нохойлоход шилжсэн. Нийслэл Хөх хот болон ламын байгууллага төвлөрч, ноёд, лам нарын нийгмийн нөлөө нэмэгджээ."
  },
  {
    date: "1911–1924",
    title: "Богд хаант Монгол",
    text: "1911 оны 12-р сарын 29-д Монгол Чин гүрнээс бүрэн тусгаар тогтнолоо зарласан. VIII Богд Жавзандамба хаан Богд хаант улс байгуулав. 1921 он хүртэл гадаад цэцэрлэг, дотоод хүчин зүйлийн тэмцэл үргэлжилсэн."
  },
  {
    date: "1921–Өнөө цаг",
    title: "Орчин үеийн Монгол",
    text: "1921 онд Ардын хувьсгал хожин, БНМАУ байгуулагдсан. 1990 онд ардчилсан хувьсгал эхэлж, 1992 онд шинэ Үндсэн хууль батлагдсан. Өнөөдөр Монгол парламент, олон намын тогтолцоотой бие даасан улсаар ажиллаж байна."
  }
];

const dialog = document.querySelector("#eraDialog");
const dialogDate = document.querySelector("#dialogDate");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogText = document.querySelector("#dialogText");

document.querySelectorAll(".card-link").forEach((button, index) => {
  button.addEventListener("click", () => {
    const details = eraDetails[index];
    dialogDate.textContent = details.date;
    dialogTitle.textContent = details.title;
    dialogText.textContent = details.text;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const cards = [...document.querySelectorAll(".era-card")];
let activeEra = 0;

function moveEra(direction) {
  activeEra = (activeEra + direction + cards.length) % cards.length;
  cards.forEach((card, index) => card.classList.toggle("featured", index === activeEra));
  cards[activeEra].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
}

document.querySelector("#prevEra").addEventListener("click", () => moveEra(-1));
document.querySelector("#nextEra").addEventListener("click", () => moveEra(1));

document.querySelectorAll(".figure").forEach((figure) => {
  figure.addEventListener("click", () => {
    document.querySelectorAll(".figure").forEach((item) => item.classList.remove("active"));
    figure.classList.add("active");
  });
});

const personDetails = [
  {
    date: "1162–1227",
    title: "Чингис хаан",
    text: "Тэмүжин төрсөн. Олон овог аймагийг нэгдүүлж 1206 онд Их Монгол Улсыг байгуулж хаан болсон. Түүний удирдлага дор Их Засаг, харьяалал, цэргийн уяа, шуудангийн систем бүрэлдсэн."
  },
  {
    date: "1186–1241",
    title: "Өгэдэй хаан",
    text: "Чингис хааны гурав дахь хөвүүн, Их Монгол Улсын хоёрдугаар их хаан. Түүний үеэр Хархорум хот байгуулагдаж, Европын зарим нутгийг эзэлсэн чуулгын цэргийн зам нээгдсэн."
  },
  {
    date: "1215–1294",
    title: "Хубилай хаан",
    text: "Чингис хааны ач, төгөлдөр эзэнт гүрний шинэчлэгч хаан. 1271 онд Юань улсыг зарлан тунхаглаж, Бээжингийг нийслэл болгов. Хятадын болон монголын засаглалын хэвшлийг хослуулсан."
  },
  {
    date: "1869–1924",
    title: "VIII Богд Жавзандамба",
    text: "Богд Жавзандамба Хутагт нь Монголын шашны болон төрийн тэргүүн. 1911 онд Монголын тусгаар тогтнолоос хойш Богд хаан цолон гарч, гадаад цэцэрлэг, улс төрийн бэрхшээлтэй туулсан."
  },
  {
    date: "1893–1923",
    title: "Дамдин Сүхбаатар",
    text: "Монголын ардчилсан хувьсгалын удирдагч ба цэргийн хурандаа. 1921 оны Ардын хувьсгалд гол үүрэг гүйцэтгэж, Монголын тусгаар тогтнолыг сэргээхэд хувь нэмэр оруулсан."
  },
  {
    date: "1895–1952",
    title: "Хорлоогийн Чойбалсан",
    text: "БНМАУ-ын Зэвсэгт хүчний удирдагч, төрийн эрх баригч. 1945 оны Халхын голын байлдааны нөлөөнд оролцож, эх орны тусгаар тогтнолыг хөндийлөх оролдлогод хүч үзүүлсэн."
  }
];

document.querySelectorAll(".figure-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".figure-card").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const details = personDetails[Number(button.dataset.person)];
    dialogDate.textContent = details.date;
    dialogTitle.textContent = details.title;
    dialogText.textContent = details.text;
    dialog.showModal();
  });
});

document.querySelectorAll(".portrait img").forEach((image) => {
  image.addEventListener("error", () => {
    image.style.display = "none";
  });
});

const observedSections = document.querySelectorAll("main section[id]");
const navLinks = [...document.querySelectorAll(".nav a")];

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${visible.target.id}`);
    });
  }, { rootMargin: "-25% 0px -60%", threshold: [0.1, 0.35] });

  observedSections.forEach((section) => sectionObserver.observe(section));
}
