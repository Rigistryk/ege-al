const pages={
 chemistry:["Химия","Здесь появятся теория по темам ЕГЭ, тренировочные задания, расчёты, цепочки превращений и подробный разбор решений."],
 biology:["Биология","Здесь появятся тематические конспекты, схемы, тестовые задания, генетические задачи и задания второй части."],
 diagnostic:["Входная диагностика","Друг самостоятельно пройдёт тесты по химии и биологии. Приложение оценит ответы и выявит темы, которые нужно подтянуть."],
 plan:["План подготовки","После диагностики приложение составит индивидуальный календарь занятий с учётом даты экзаменов и свободного времени."],
 stats:["Мои результаты","Здесь будут отображаться результаты тестов, динамика баллов, точность ответов и список повторяющихся ошибок."],
 tutor:["AI-преподаватель","В этом разделе можно будет задавать вопросы, просить объяснить тему простыми словами и разбирать решения по шагам."]
};
const detail=document.querySelector("#detail");
document.querySelectorAll("[data-page]").forEach(button=>button.addEventListener("click",()=>{
 const page=pages[button.dataset.page]; if(!page)return;
 document.querySelector("#detail-title").textContent=page[0];
 document.querySelector("#detail-text").textContent=page[1];
 detail.classList.remove("hidden");
 detail.scrollIntoView({behavior:"smooth",block:"start"});
}));
document.querySelector("#back").addEventListener("click",()=>detail.classList.add("hidden"));
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
