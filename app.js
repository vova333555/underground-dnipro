(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const langSelect = $("#language");
  let lang = localStorage.getItem("ug-lang") || "uk";
  let category = "other", query = "", directoryGroup = "", directorySubgroup = "", directoryQuery = "", selectedDirectoryCell = null, quizIndex = 0, score = 0, answered = false;
  const t = (uk,en) => lang === "uk" ? uk : en;
  const translations = {
    aboutEyebrow:["ПРО СТАНЦІЮ","ABOUT THE STATION"],aboutTitle:["Що таке UNDERGROUND Dnipro?","What is UNDERGROUND Dnipro?"],aboutText:["UNDERGROUND Dnipro — станція сортування і переробки у Дніпрі. Тут різні матеріали розділяють за видами, щоб підготувати їх до подальшої переробки.","UNDERGROUND Dnipro is a sorting and recycling station in Dnipro. Different materials are separated by type to prepare them for further recycling."],aboutTextMore:["На сайті можна дізнатися, які речі приймають, як їх підготувати та в яку з 61 клітинки їх покласти.","On this site you can find out what is accepted, how to prepare it and which of the 61 cells to use."],navHome:["Головна","Home"],navWhere:["Куди викинути?","Where does it go?"],navGuide:["Довідник","Directory"],navSteps:["Як почати","Getting started"],navMarks:["Маркування","Markings"],navGame:["Гра","Game"],
    eyebrow:["МЕНШЕ СМІТТЯ — БІЛЬШЕ МАЙБУТНЬОГО","LESS WASTE — MORE FUTURE"],
    heroTitle:["Сортувати —<br><em>це просто.</em>","Sorting —<br><em>made simple.</em>"],
    heroText:["Знайди, куди здати річ, і зроби перший крок до чистішого міста.","Find where to take an item and make your first step toward a cleaner city."],
    heroCta:["Відкрити довідник","Browse the directory"],heroNote:["Локальні поради для Дніпра та України","Local guidance for Dnipro and Ukraine"],
    directoryEyebrow:["01 / ДОВІДНИК ВТОРСИРОВИНИ","01 / RECYCLING DIRECTORY"],directoryTitle:["Довідник вторсировини","Recycling directory"],directoryText:["61 клітинка сортування з правилами приймання, підготовки та винятками зі станції Underground Dnipro.","Explore 61 sorting cells with acceptance, preparation, and exception rules from the Underground Dnipro station."],
    directorySearch:["Наприклад, фольга, батарейка або контейнер №16","Try foil, battery, or container #16"],directoryCount:["клітинок","cells"],directoryNoResults:["Нічого не знайдено. Спробуй іншу назву або номер контейнера.","No matches. Try another item name or container number."],directoryChooseCategory:["Обери категорію","Choose a category"],directoryChooseSubgroup:["Обери підгрупу","Choose a subgroup"],directoryBackCategories:["← Усі категорії","← All categories"],directoryBackSubgroups:["← До підгруп","← Back to subgroups"],directoryCellCount:["клітинок","cells"],directoryPlasticType:["Вид пластику","Plastic type"],directoryPlasticUnknown:["Окремий тип пластику в PDF не вказаний.","The PDF does not specify a distinct plastic type."],directoryPhotoAlt:["Зображення з PDF для клітинки","PDF image for cell"],directorySearchMatches:["Результати пошуку","Search results"],
    directoryAccepted:["Що приймаємо","Accepted items"],directoryPreparation:["Як підготувати","How to prepare"],directoryNotAccepted:["Що не приймаємо","Not accepted"],directoryTarget:["Цільова клітинка","Target cell"],directoryContainer:["Контейнер №","Container #"],directorySearchLabel:["Пошук у довіднику","Search the directory"],directoryCategoriesLabel:["Категорії вторсировини","Recycling categories"],
    directoryNoPrep:["Окремі вимоги до підготовки у PDF не зазначені.","The PDF lists no specific preparation rules."],directoryNoExceptions:["Окремі винятки у PDF не зазначені.","The PDF lists no specific exceptions."],
    guideTitle:["Куди викинути?","Where does it go?"],guideText:["Почни вводити назву предмета — підкажемо, як підготувати його до переробки.","Type an item to learn how to prepare it for recycling."],
    searchPlaceholder:["Наприклад, пластикова пляшка","Try plastic bottle"],popularItems:["Найчастіші предмети","Common items"],suggest:["Не знайшли? Запропонувати предмет ↗","Can't find it? Suggest an item ↗"],
    stepsTitle:["Як почати сортувати?","How to start sorting?"],stepsText:["Пройди короткий квіз і почни з простих дій вдома.","Take a short quiz and start with simple actions at home."],stepsChecklistTitle:["План перших дій","Your first actions"],
    progressLabel:["ТВІЙ ПРОГРЕС","YOUR PROGRESS"],progressText:["Кожна маленька дія має значення.","Every small action matters."],
    marksTitle:["Мова упаковки","Read the packaging"],marksText:["Маркування підкаже тип матеріалу. Воно не завжди гарантує, що річ приймуть у твоєму місті.","Markings identify material, but do not guarantee local acceptance."],
    gameTitle:["Сортувальник","The sorter"],gameText:["Перевір інтуїцію: обери контейнер для предмета на картці.","Test your instincts: choose a bin for the item on the card."],gameStart:["Наступний предмет ↗","Next item ↗"],
    scoreLabel:["РАХУНОК","SCORE"],quizPrompt:["Куди її відсортуєш?","Which bin would you choose?"],
    faqTitle:["Міфи та запитання","Myths & questions"],faqText:["Коротко про те, що найчастіше збиває з пантелику.","Quick answers to common questions."],
    footerLine:["Місто чистіше, коли кожен знає, що робити.","A cleaner city starts with knowing what to do."],backTop:["Нагору ↑","Back to top ↑"],
    modalTitle:["Додати предмет","Suggest an item"],modalText:["Підкажіть, про який предмет варто додати інформацію.","Tell us which item needs sorting guidance."],modalLabel:["Назва предмета","Item name"],modalPlaceholder:["Наприклад, касовий чек","For example, receipt"],modalSend:["Надіслати пропозицію ↗","Send suggestion ↗"]
  };
  function applyLanguage(){
    document.documentElement.lang=lang; langSelect.value=lang; localStorage.setItem("ug-lang",lang);
    document.querySelectorAll("[data-i18n]").forEach(el=>{const pair=translations[el.dataset.i18n];if(pair)el.innerHTML=pair[lang==="uk"?0:1]});
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const pair=translations[el.dataset.i18nPlaceholder];if(pair)el.placeholder=pair[lang==="uk"?0:1]});
    $("#directory-search").setAttribute("aria-label",directoryText("directorySearchLabel"));
    $("#directory-filters").setAttribute("aria-label",directoryText("directoryCategoriesLabel"));
    renderFilters();renderChips();renderItems();renderSteps();renderMarks();renderQuiz();renderFaq();renderDirectory();
  }
  function renderFilters(){ $("#category-filters").innerHTML=APP_DATA.categories.map(c=>'<button class="filter '+(category===c.id?'active':'')+'" data-category="'+c.id+'">'+c[lang]+'</button>').join(""); }
  function renderChips(){ $("#quick-tags").innerHTML=APP_DATA.quickTags.map((x,i)=>'<button class="chip" data-tag="'+i+'">'+x[lang==="uk"?0:1]+'</button>').join(""); }
  function renderItems(){
    const found=APP_DATA.items.filter(x=>(category==="all"||x[2]===category)&&(!query||(x[lang==="uk"?0:1]+" "+x[6]+x[5]).toLowerCase().includes(query)));
    $("#result-count").textContent=lang==="uk"?found.length+" предметів у довіднику":found.length+" items in guide";
    $("#item-results").innerHTML=found.length?found.map(x=>'<article class="item-card"><div class="item-top"><span class="item-emoji">'+x[3]+'</span><span class="badge '+(x[4]==="station"?"station":x[4]==="no"?"no":"")+'">'+APP_DATA.status[x[4]][lang]+'</span></div><h3>'+x[lang==="uk"?0:1]+'</h3><p>'+x[lang==="uk"?5:6]+'</p></article>').join(""):'<div class="empty-state">'+(lang==="uk"?"Нічого не знайшли. Спробуй інший запит або запропонуй предмет.":"No matches. Try another search or suggest an item.")+'</div>';
  }
  function renderSteps(){const saved=JSON.parse(localStorage.getItem("ug-steps")||"[]");$("#checklist").innerHTML=APP_DATA.steps.map((s,i)=>'<label class="step '+(saved.includes(i)?"done":"")+'"><span class="step-num">0'+(i+1)+'</span><input type="checkbox" data-step="'+i+'" '+(saved.includes(i)?"checked":"")+'><span>'+s[lang]+'</span></label>').join("");updateProgress();}
  function updateProgress(){const checks=[...document.querySelectorAll("[data-step]")],n=checks.filter(c=>c.checked).length,p=Math.round(n/checks.length*100);$("#progress-number").textContent=p+"%";$("#progress-bar").style.width=p+"%";}
  function renderMarks(){$("#mark-grid").innerHTML=APP_DATA.marks.map(m=>'<article class="mark-card"><div class="mark-code" style="border-color:'+m[5]+';color:'+m[5]+'">'+m[0]+'</div><h3>'+m[lang==="uk"?1:3]+'</h3><p>'+m[lang==="uk"?2:4]+'</p></article>').join("");}
  function renderQuiz(){const q=APP_DATA.quiz[quizIndex%APP_DATA.quiz.length];$("#quiz-count").textContent=String(quizIndex%APP_DATA.quiz.length+1).padStart(2,"0")+" / 05";$("#quiz-emoji").textContent=q.emoji;$("#quiz-item").textContent=q[lang];$("#quiz-feedback").textContent=answered?(lang==="uk"?q.whyUk:q.whyEn):(lang==="uk"?"Куди її відсортуєш?":"Which bin would you choose?");$("#score").textContent=score;$("#bin-buttons").innerHTML=APP_DATA.categories.filter(c=>c.id!=="all").map(c=>'<button class="bin-button" data-bin="'+c.id+'" '+(answered?"disabled":"")+'>'+c[lang]+'</button>').join("");}
  function renderFaq(){$("#faq-list").innerHTML=APP_DATA.faq.map((f,i)=>'<article class="faq-item"><button class="faq-question" aria-expanded="false">'+f[lang==="uk"?0:2]+'<span>＋</span></button><div class="faq-answer">'+f[lang==="uk"?1:3]+'</div></article>').join("");}
  function directoryText(key){return translations[key][lang==="uk"?0:1]}
  function directoryElement(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el}
  function renderDirectory(){
    const filters=$("#directory-filters"),grid=$("#directory-grid"),detail=$("#directory-detail");
    filters.replaceChildren();grid.replaceChildren();
    const needle=directoryQuery.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
    const activeSubgroup=APP_DATA.directorySubgroups.find(item=>item.id===directorySubgroup);
    const matches=APP_DATA.directoryCells.filter(cell=>{
      const inGroup=!directoryGroup||cell.group===directoryGroup;
      const inSubgroup=!activeSubgroup||activeSubgroup.cells.includes(cell.number);
      const group=APP_DATA.directoryGroups.find(item=>item.id===cell.group);
      const haystack=(JSON.stringify(cell)+" "+group.uk+" "+group.en+" №"+cell.number+" #"+cell.number).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
      return inGroup&&inSubgroup&&(!needle||haystack.includes(needle));
    });
    const groupName=id=>APP_DATA.directoryGroups.find(group=>group.id===id)[lang];
    const subgroupForCell=number=>APP_DATA.directorySubgroups.find(item=>item.cells.includes(number));
    if(!directoryGroup&&!needle){
      $("#directory-count").textContent=directoryText("directoryChooseCategory");
      APP_DATA.directoryGroups.filter(group=>group.id!=="all").forEach(group=>{
        const cells=APP_DATA.directoryCells.filter(cell=>cell.group===group.id),button=directoryElement("button","directory-category");
        button.type="button";button.dataset.directoryGroup=group.id;
        button.append(directoryElement("span","directory-category-icon","↘"),directoryElement("strong","",group[lang]),directoryElement("span","directory-category-count",cells.length+" "+directoryText("directoryCellCount")));
        grid.append(button);
      });
      detail.hidden=true;detail.replaceChildren();return;
    }
    if(directoryGroup&&!directorySubgroup&&!needle){
      const subgroups=APP_DATA.directorySubgroups.filter(item=>item.category===directoryGroup);
      $("#directory-count").textContent=directoryText("directoryChooseSubgroup");
      const back=directoryElement("button","directory-back",directoryText("directoryBackCategories"));back.type="button";back.dataset.directoryBack="true";filters.append(back);
      filters.append(directoryElement("span","directory-active-category",groupName(directoryGroup)));
      subgroups.forEach(subgroup=>{
        const button=directoryElement("button","directory-category");button.type="button";button.dataset.directorySubgroup=subgroup.id;
        button.append(directoryElement("span","directory-category-icon","↘"),directoryElement("strong","",subgroup[lang]),directoryElement("span","directory-category-count",subgroup.cells.length+" "+directoryText("directoryCellCount")));
        grid.append(button);
      });
      detail.hidden=true;detail.replaceChildren();return;
    }
    const back=directoryElement("button","directory-back",directoryText(directorySubgroup?"directoryBackSubgroups":"directoryBackCategories"));back.type="button";back.dataset.directoryBack="true";filters.append(back);
    if(!directoryGroup&&needle){
      const caption=directoryElement("span","directory-search-caption",directoryText("directorySearchMatches"));filters.append(caption);
    } else if(directorySubgroup){filters.append(directoryElement("span","directory-active-category",activeSubgroup[lang]));}
    else if(directoryGroup){filters.append(directoryElement("span","directory-active-category",groupName(directoryGroup)));}
    $("#directory-count").textContent=matches.length+" "+directoryText("directoryCount");
    if(!matches.length){
      grid.append(directoryElement("p","directory-empty",directoryText("directoryNoResults")));
      detail.hidden=true;detail.replaceChildren();return;
    }
    matches.forEach(cell=>{
      const button=directoryElement("button","directory-cell"+(cell.number===selectedDirectoryCell?" active":""));
      button.type="button";button.dataset.directoryCell=cell.number;button.setAttribute("aria-expanded",cell.number===selectedDirectoryCell?"true":"false");
      const top=directoryElement("span","directory-card-top");
      top.append(directoryElement("span","directory-cell-number",String(cell.number).padStart(2,"0")));
      top.append(directoryElement("span","directory-card-target","№ "+cell.number));
      const subgroup=subgroupForCell(cell.number);
      button.append(top,directoryElement("strong","directory-cell-title",cell[lang]),directoryElement("span","directory-cell-group",subgroup?subgroup[lang]:groupName(cell.group)));
      grid.append(button);
    });
    const cell=matches.find(item=>item.number===selectedDirectoryCell);
    if(!cell){detail.hidden=true;detail.replaceChildren();return;}
    detail.hidden=false;detail.replaceChildren();
    const photo=directoryElement("img","directory-photo");photo.src="assets/directory/cell-"+String(cell.number).padStart(2,"0")+".jpg";photo.alt=directoryText("directoryPhotoAlt")+" №"+cell.number;photo.loading="lazy";detail.append(photo);
    const header=directoryElement("div","directory-detail-header");
    const heading=directoryElement("div","");
    heading.append(directoryElement("span","eyebrow","UNDERGROUND / "+(subgroupForCell(cell.number)?.[lang]||groupName(cell.group))),directoryElement("h3","directory-detail-title",cell[lang]));
    header.append(heading,directoryElement("span","directory-target",directoryText("directoryContainer")+" "+cell.number));
    detail.append(header);
    if(cell.group==="plastic"){
      const material=APP_DATA.directoryMaterials[cell.number];
      const section=directoryElement("section","directory-field directory-material");section.append(directoryElement("h4","",directoryText("directoryPlasticType")),directoryElement("p","",material?material[lang]:directoryText("directoryPlasticUnknown")));
      detail.append(section);
    }
    const addField=(labelKey,value,className,fallbackKey)=>{
      const section=directoryElement("section","directory-field "+className);
      section.append(directoryElement("h4","",directoryText(labelKey)));
      section.append(directoryElement("p","",value||directoryText(fallbackKey)));
      detail.append(section);
    };
    addField("directoryAccepted",cell.accepted[lang],"accepted","directoryNoExceptions");
    addField("directoryPreparation",cell.prepare&&cell.prepare[lang],"preparation","directoryNoPrep");
    addField("directoryNotAccepted",cell.notAccepted&&cell.notAccepted[lang],"not-accepted","directoryNoExceptions");
  }
  $("#search-input").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();renderItems()});
  $("#category-filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b){category=b.dataset.category;renderFilters();renderItems()}});
  $("#directory-search").addEventListener("input",e=>{directoryQuery=e.target.value.trim();renderDirectory()});
  $("#directory-filters").addEventListener("click",e=>{const b=e.target.closest("[data-directory-back]");if(b){if(directorySubgroup){directorySubgroup=""}else{directoryGroup=""}directoryQuery="";$("#directory-search").value="";selectedDirectoryCell=null;renderDirectory()}});
  $("#directory-grid").addEventListener("click",e=>{const group=e.target.closest("[data-directory-group]");if(group){directoryGroup=group.dataset.directoryGroup;directorySubgroup="";selectedDirectoryCell=null;renderDirectory();return}const subgroup=e.target.closest("[data-directory-subgroup]");if(subgroup){directorySubgroup=subgroup.dataset.directorySubgroup;selectedDirectoryCell=null;renderDirectory();return}const b=e.target.closest("[data-directory-cell]");if(b){selectedDirectoryCell=Number(b.dataset.directoryCell);renderDirectory()}});
  $("#quick-tags").addEventListener("click",e=>{const b=e.target.closest("[data-tag]");if(b){const item=APP_DATA.quickTags[+b.dataset.tag][lang==="uk"?0:1];$("#search-input").value=item;query=item.toLowerCase();category="all";renderFilters();renderItems();$("#search-input").focus()}});
  $("#checklist").addEventListener("change",e=>{if(e.target.matches("[data-step]")){const ids=[...document.querySelectorAll("[data-step]:checked")].map(x=>+x.dataset.step);localStorage.setItem("ug-steps",JSON.stringify(ids));e.target.closest(".step").classList.toggle("done",e.target.checked);updateProgress()}});
  $("#mark-grid").addEventListener("click",()=>{});
  $("#faq-list").addEventListener("click",e=>{const b=e.target.closest(".faq-question");if(!b)return;const row=b.parentElement,open=!row.classList.contains("open");$("#faq-list").querySelectorAll(".faq-item.open").forEach(item=>{item.classList.remove("open");const button=item.querySelector(".faq-question");button.setAttribute("aria-expanded","false");button.querySelector("span").textContent="＋"});if(open){row.classList.add("open");b.setAttribute("aria-expanded","true");b.querySelector("span").textContent="−"}});
  $("#bin-buttons").addEventListener("click",e=>{const b=e.target.closest("[data-bin]");if(!b||answered)return;const q=APP_DATA.quiz[quizIndex%APP_DATA.quiz.length];answered=true;if(b.dataset.bin===q.answer)score++;renderQuiz();$("#quiz-feedback").textContent=(b.dataset.bin===q.answer?(lang==="uk"?"Правильно! ":"Correct! "):(lang==="uk"?"Не зовсім. ":"Not quite. "))+(lang==="uk"?q.whyUk:q.whyEn)});
  $("#next-question").addEventListener("click",()=>{quizIndex++;answered=false;renderQuiz()});
  $("#suggest-open").addEventListener("click",()=>$("#suggest-dialog").showModal());
  $("#suggest-form").addEventListener("submit",e=>{e.preventDefault();const name=$("#suggest-item").value.trim();if(name){$("#form-note").textContent=lang==="uk"?"Дякуємо! Пропозицію збережено для цієї сесії.":"Thanks! Your suggestion has been recorded for this session.";$("#suggest-item").value="";setTimeout(()=>$("#suggest-dialog").close(),1200)}});
  $("#theme-toggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("ug-theme",document.body.classList.contains("dark")?"dark":"light")});
  if(localStorage.getItem("ug-theme")==="dark")document.body.classList.add("dark");
  langSelect.addEventListener("change",()=>{lang=langSelect.value;applyLanguage()});


  $(".search-shortcut").addEventListener("click",()=>window.openSitePage("guide","#search-input"));
  document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();window.openSitePage("guide","#search-input")}});
  applyLanguage();
})();

