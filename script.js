/* Agri Tech — Premium agricultural portal interactions
   Edit CONFIG.resources below to add verified Sri Lankan apps, APIs, links and contacts. */
"use strict";

const CONFIG = {
  resourceVersion: "2026.12.11",
  weatherApiUrl: "", // Add a licensed/live weather endpoint here before enabling live data.
  resources: {
    departmentOfAgriculture: {
      name: "Department of Agriculture Sri Lanka",
      url: "https://doa.gov.lk/",
      note: "Official crop knowledge, plant protection and agricultural extension resources."
    },
    agrarianDevelopment: {
      name: "Department of Agrarian Development",
      url: "https://dad.gov.lk/en",
      note: "Agrarian services, farming community information and official service access."
    },
    agricultureMinistry: {
      name: "Ministry of Agriculture, Livestock, Land and Irrigation",
      url: "https://agrimin.gov.lk/",
      note: "National agriculture policy, services and institutional information."
    },
    meteorology: {
      name: "Department of Meteorology Sri Lanka",
      url: "https://meteo.gov.lk/",
      note: "Official weather forecasts, agro-met services, warnings and climate information."
    },
    icta: {
      name: "Information and Communication Technology Agency",
      url: "https://www.icta.lk/",
      note: "National digital services and technology enablement."
    },
    centralBankPrices: {
      name: "Central Bank of Sri Lanka — Price Report",
      url: "https://www.cbsl.gov.lk/en/statistics/economic-indicators/price-report",
      note: "Officially published selected market price information."
    },
    govisaviyaPrices: {
      name: "GoviSaviya Daily Vegetable Prices",
      url: "https://govisaviya.lk/daily-vegetable-prices",
      note: "Supplementary market-price portal; review its stated data source and publication date before use."
    }
  }
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const externalLink = ({ url, title, text }) => `
  <a class="resource-card" href="${url}" target="_blank" rel="noopener noreferrer">
    <strong>${title}</strong>
    <span>${text}</span>
  </a>`;

const resourceGrid = (items) => `<div class="resource-grid">${items.map(externalLink).join("")}</div>`;
const modalLink = (href, label, style = "btn-primary") => `
  <a class="btn ${style}" href="${href}" target="_blank" rel="noopener noreferrer"><span>${label}</span></a>`;
const modalAnchor = (href, label, style = "btn-primary") => `
  <a class="btn ${style}" href="${href}" data-modal-anchor><span>${label}</span></a>`;

const resource = CONFIG.resources;
const SERVICE_DETAILS = {
  gov: {
    kicker: "SERVICE 01",
    title: "රජයේ කෘෂිකාර්මික යෙදුම් සහ ඩිජිටල් සේවා",
    body: `
      <h3>නිල සේවා සොයාගැනීමේ මධ්‍යස්ථානය</h3>
      <p>මෙම කොටසෙන් නිල ආයතනික සේවා සහ යෙදුම් සඳහා සත්‍යාපිත මාර්ග ලබාදේ. යෙදුමක නම, බාගත කිරීමේ ලින්ක් එක හෝ Android/iOS සහය දැක්වීමට පෙර නිල මූලාශ්‍රයෙන් තහවුරු කළ යුතුය.</p>
      <div class="notice"><strong>සත්‍යාපන නීතිය:</strong> මෙම demo configuration එකේ අසත්‍යාපිත යෙදුම් ලාංඡන, download links හෝ platform claims නොමැත. සත්‍යාපිත යෙදුම් ලැයිස්තුවක් script.js එකේ <code>CONFIG.resources</code> යටතේ එක් කළ හැක.</div>
      <h4>නිල පෝර්ටල් සබැඳි</h4>
      ${resourceGrid([
        { url: resource.departmentOfAgriculture.url, title: resource.departmentOfAgriculture.name, text: resource.departmentOfAgriculture.note },
        { url: resource.agrarianDevelopment.url, title: resource.agrarianDevelopment.name, text: resource.agrarianDevelopment.note },
        { url: resource.agricultureMinistry.url, title: resource.agricultureMinistry.name, text: resource.agricultureMinistry.note },
        { url: resource.icta.url, title: resource.icta.name, text: resource.icta.note }
      ])}
      <h4>යෙදුම් දත්ත එක් කිරීමේ checklist</h4>
      <ul class="check-list">
        <li>යෙදුමේ නිල නම සහ සංස්කරණය නිල වෙබ් අඩවියෙන් තහවුරු කරන්න.</li>
        <li>Android / iOS සහය නිල බාගත කිරීමේ පිටුවෙන් පරීක්ෂා කරන්න.</li>
        <li>Play Store / App Store / සංවර්ධකයාගේ නිල URL එක පමණක් භාවිතා කරන්න.</li>
        <li>අවසන් වරට සත්‍යාපනය කළ දිනය සහ මූලාශ්‍රය පරිශීලකයාට පෙන්වන්න.</li>
      </ul>
      <div class="modal-actions">
        ${modalLink(resource.departmentOfAgriculture.url, "DOA නිල වෙබ් අඩවිය", "btn-primary")}
        ${modalLink(resource.agrarianDevelopment.url, "Agrarian Services", "btn-light")}
      </div>`
  },
  websites: {
    kicker: "SERVICE 02",
    title: "කෘෂිකාර්මික වෙබ් අඩවි සහ දැනුම් මූලාශ්‍ර",
    body: `
      <h3>විශ්වාසදායක නිල මූලාශ්‍ර සොයාගන්න</h3>
      <p>පර්යේෂණ, පුහුණු, බෝග කළමනාකරණ සහ ආයතනික තොරතුරු සඳහා නිල වෙබ් අඩවි වෙත යොමු වන්න. බාහිර වෙබ් අඩවිවල දත්ත භාවිතයට පෙර publication date සහ update timestamp පරීක්ෂා කරන්න.</p>
      ${resourceGrid([
        { url: resource.departmentOfAgriculture.url, title: resource.departmentOfAgriculture.name, text: resource.departmentOfAgriculture.note },
        { url: resource.agrarianDevelopment.url, title: resource.agrarianDevelopment.name, text: resource.agrarianDevelopment.note },
        { url: resource.agricultureMinistry.url, title: resource.agricultureMinistry.name, text: resource.agricultureMinistry.note },
        { url: resource.meteorology.url, title: resource.meteorology.name, text: resource.meteorology.note }
      ])}
      <div class="modal-actions">
        ${modalLink(resource.agricultureMinistry.url, "Ministry Portal", "btn-primary")}
        ${modalLink(resource.departmentOfAgriculture.url, "DOA Resources", "btn-light")}
      </div>`
  },
  weather: {
    kicker: "SERVICE 03",
    title: "කාලගුණ තොරතුරු සහ ගොවි කාලගුණ මාර්ගෝපදේශ",
    body: `
      <h3>සත්‍ය කාලගුණ දත්ත සඳහා නිල මූලාශ්‍ර</h3>
      <p>Agri Tech මෙම සංස්කරණයේ live weather values නිර්මාණය නොකරයි. වගා කටයුතු සැලසුම් කිරීමට අවශ්‍ය නම් පහත නිල Department of Meteorology සේවාවට යොමු වන්න.</p>
      <div class="status-panel">
        <div class="status-box"><span class="label">Live weather status</span><strong>Not configured</strong><p>API endpoint හෝ widget එකක් සම්බන්ධ කර නැත.</p></div>
        <div class="status-box"><span class="label">Official source</span><strong>meteo.gov.lk</strong><p>Forecast, warning සහ agro-met services සඳහා.</p></div>
        <div class="status-box"><span class="label">Last update</span><strong>Not available</strong><p>Live API එකක් connect වූ විට පමණක් update timestamp පෙන්වයි.</p></div>
        <div class="status-box"><span class="label">Configuration version</span><strong>${CONFIG.resourceVersion}</strong><p>Resource links configuration date; live weather update date නොවේ.</p></div>
      </div>
      <h4>ගොවිතැනට කාලගුණ තොරතුරු භාවිතය</h4>
      <ul class="check-list">
        <li>වර්ෂා අනාවැකි සහ heavy rainfall warnings නිල වෙබ් අඩවියෙන් බලන්න.</li>
        <li>සිටුවීම, පොහොර යෙදවීම සහ අස්වනු එකතු කිරීම වර්ෂා රටාව අනුව සැලසුම් කරන්න.</li>
        <li>ගංවතුර, පියනඳුන් හෝ සුළං අනතුරු ඇඟවීම් ඇති විට ක්ෂේත්‍ර කටයුතු ආරක්ෂිතව සැලසුම් කරන්න.</li>
      </ul>
      <div class="modal-actions">${modalLink(resource.meteorology.url, "Official Weather Service", "btn-primary")}</div>`
  },
  market: {
    kicker: "SERVICE 04",
    title: "වෙළඳපොළ තොරතුරු සහ බෝග සෙවුම",
    body: `
      <h3>සත්‍යාපිත මිල දත්ත සඳහා මඟපෙන්වීම</h3>
      <p>වත්මන් බෝග මිල මෙහි නිර්මාණය නොකෙරේ. නිල ප්‍රකාශනයන්හි දිනය සහ මූලාශ්‍රය පරීක්ෂා කර ගනුදෙනු තීරණ ගන්න. පහත search/filter මෙවලම් මිල <em>නොව</em>, බෝග කාණ්ඩ හා මූලාශ්‍ර සොයාගැනීමට උදව් වේ.</p>
      <div class="market-controls">
        <input id="marketSearch" type="search" placeholder="බෝගය සොයන්න — උදා: වී, තක්කාලි, පොල්" aria-label="Market crop search">
        <select id="marketCategory" aria-label="Market crop category">
          <option value="all">සියලුම කාණ්ඩ</option>
          <option value="vegetable">එළවළු</option>
          <option value="fruit">පලතුරු</option>
          <option value="paddy">වී / ධාන්‍ය</option>
          <option value="plantation">වැවෙන / වාණිජ</option>
        </select>
      </div>
      <div class="market-list" id="marketList"></div>
      <h4>සත්‍යාපිත price source</h4>
      ${resourceGrid([
        { url: resource.centralBankPrices.url, title: resource.centralBankPrices.name, text: resource.centralBankPrices.note },
        { url: resource.govisaviyaPrices.url, title: resource.govisaviyaPrices.name, text: resource.govisaviyaPrices.note }
      ])}
      <div class="modal-actions">
        ${modalLink(resource.centralBankPrices.url, "Official Price Report", "btn-primary")}
        ${modalLink(resource.govisaviyaPrices.url, "Supplementary Market Portal", "btn-light")}
      </div>`
  },
  crops: {
    kicker: "SERVICE 05",
    title: "බෝග වගා තොරතුරු සහ වගා චක්‍ර මාර්ගෝපදේශ",
    body: `
      <h3>බෝගයක් තෝරාගැනීමේ සිට අස්වනු කළමනාකරණය දක්වා</h3>
      <p>ප්‍රාදේශීය ආකල්ප, පස සහ ජලය අනුව වෙනස්කම් තිබිය හැක. නිශ්චිත ප්‍රමාණ, රෝග පාලනය හෝ පොහොර යෝජනා සඳහා අදාළ ක්ෂේත්‍ර නිලධාරියා හෝ නිල මූලාශ්‍රය සමඟ තහවුරු කරන්න.</p>
      <div class="detail-grid">
        <div class="detail-card"><span class="mini-icon"><svg><use href="#i-sprout"/></svg></span><h4>පස සූදානම</h4><p>ක්ෂේත්‍ර ඉතිහාසය, drainage, organic matter සහ soil test results සලකා බලන්න.</p></div>
        <div class="detail-card"><span class="mini-icon"><svg><use href="#i-check"/></svg></span><h4>බීජ / පැළ තේරීම</h4><p>සුදුසු variety, seed quality සහ disease-free planting material තහවුරු කරන්න.</p></div>
        <div class="detail-card"><span class="mini-icon"><svg><use href="#i-droplet"/></svg></span><h4>ජලසම්පාදනය</h4><p>බෝග අවස්ථාව අනුව ජල අවශ්‍යතාව සැපයීම; waterlogging වළක්වන්න.</p></div>
        <div class="detail-card"><span class="mini-icon"><svg><use href="#i-chart"/></svg></span><h4>පෝෂ්‍ය කළමනාකරණය</h4><p>Soil test, crop stage සහ local recommendations අනුව යොදන්න.</p></div>
        <div class="detail-card"><span class="mini-icon"><svg><use href="#i-bug"/></svg></span><h4>පළිබෝධ නිරීක්ෂණය</h4><p>සතිපතා scouting කර කලින් හඳුනාගැනීමෙන් හානි අඩු කරන්න.</p></div>
        <div class="detail-card"><span class="mini-icon"><svg><use href="#i-leaf"/></svg></span><h4>අස්වැන්න සහ පසු අස්වනු</h4><p>සුදුසු maturity stage, වියළීම, ගබඩා කිරීම සහ හානි අඩුකිරීම.</p></div>
      </div>
      <h4>ප්‍රධාන බෝග කාණ්ඩ</h4>
      <ul class="check-list">
        <li>වී වගාව — බීජ වගාව, ජල කළමනාකරණය, රෝග නිරීක්ෂණය සහ post-harvest.</li>
        <li>එළවළු — nursery management, spacing, irrigation, harvesting.</li>
        <li>පලතුරු — planting material, pruning, fruit protection and maturity.</li>
        <li>කුළුබඩු / වාණිජ — shade, soil, processing and market planning.</li>
      </ul>
      <div class="modal-actions">${modalLink(resource.departmentOfAgriculture.url, "Official Crop Resources", "btn-primary")}</div>`
  },
  pests: {
    kicker: "SERVICE 06",
    title: "පළිබෝධ හා රෝග හඳුනාගැනීමේ මාර්ගෝපදේශ",
    body: `
      <h3>හඳුනාගැනීම සහ ඒකාබද්ධ කළමනාකරණය</h3>
      <p>පහත තොරතුරු සාමාන්‍ය කෘෂිකාර්මික අධ්‍යාපනික මාර්ගෝපදේශ පමණි. රසායනික නිර්දේශ මෙහි දක්වා නැත. රෝග/පළිබෝධ හඳුනාගැනීම සහ පාලනය සඳහා ක්ෂේත්‍ර නිලධාරියා හෝ නිල උපදේශන මාර්ගය භාවිතා කරන්න.</p>
      <div class="detail-grid">
        <div class="detail-card"><h4>Fall Armyworm</h4><p><strong>Hosts:</strong> Maize and susceptible field crops.<br><strong>Signs:</strong> Leaf damage, frass and larvae.<br><strong>IPM:</strong> Scouting, sanitation and approved biological/cultural controls.</p></div>
        <div class="detail-card"><h4>Rice Blast</h4><p><strong>Hosts:</strong> Paddy.<br><strong>Signs:</strong> Lesions on leaves/neck; severe infection can reduce yield.<br><strong>IPM:</strong> Resistant varieties, balanced nutrients and water management.</p></div>
        <div class="detail-card"><h4>Bacterial Leaf Blight</h4><p><strong>Hosts:</strong> Paddy.<br><strong>Signs:</strong> Leaf wilting and lesion development under favourable conditions.<br><strong>IPM:</strong> Clean seed, drainage and avoid excess nitrogen.</p></div>
        <div class="detail-card"><h4>Fruit Fly</h4><p><strong>Hosts:</strong> Many fruit crops.<br><strong>Signs:</strong> Puncture marks, fruit drop and larvae in fruit.<br><strong>IPM:</strong> Sanitation, monitoring traps, fruit protection and timely harvest.</p></div>
      </div>
      <div class="notice"><strong>වගකීම:</strong> මෙය pest identification guide එකකි. Pesticide name, dose, pre-harvest interval හෝ trade recommendation එකක් නොමැත. නිල label සහ registered recommendation පරිදි පමණක් භාවිතා කරන්න.</div>
      <div class="modal-actions">${modalLink(resource.departmentOfAgriculture.url, "Official Plant Protection", "btn-primary")}</div>`
  },
  advisory: {
    kicker: "SERVICE 07",
    title: "කෘෂිකාර්මික උපදේශන සේවා සහ සම්බන්ධ වීමේ මාර්ග",
    body: `
      <h3>විශ්වාසදායක උපදේශනයක් සඳහා නිල මාර්ග</h3>
      <p>ගොවිතැනේ තීරණාත්මක අවස්ථාවලදී ස්ථානික අත්දැකීම සහ ප්‍රාදේශීය කාලගුණ/පස conditions අනුව නිල ක්ෂේත්‍ර උපදේශනය ලබාගැනීම වැදගත් වේ.</p>
      <div class="detail-grid">
        <div class="detail-card"><h4>වගා මාර්ගෝපදේශ</h4><p>බෝග තේරීම, වගා කාලසටහන, spacing සහ stage-based care.</p></div>
        <div class="detail-card"><h4>පස සහ පොහොර</h4><p>Soil test interpretation සහ balanced nutrient recommendations.</p></div>
        <div class="detail-card"><h4>ජලසම්පාදනය</h4><p>Water requirement, drainage, drought/flood adaptation සහ irrigation planning.</p></div>
        <div class="detail-card"><h4>තිරසාර කෘෂිකර්මය</h4><p>Soil conservation, biodiversity, resource use සහ climate-smart practices.</p></div>
      </div>
      <h4>සම්බන්ධ වන අයුරු</h4>
      <ul class="check-list">
        <li>ආසන්න කෘෂිකර්ම දෙපාර්තමේන්තු / Agrarian Service Centre එක සමඟ සම්බන්ධ වන්න.</li>
        <li>ප්‍රශ්නය සමඟ බෝග වර්ගය, ස්ථානය, symptoms සහ photos ලබාදෙන්න.</li>
        <li>Official contact details එක් කළ පසු මෙම portal එකේ direct contacts ලැයිස්තුගත කළ හැක.</li>
      </ul>
      <div class="modal-actions">
        ${modalAnchor("#contact", "Ask for Guidance", "btn-primary")}
        ${modalLink(resource.departmentOfAgriculture.url, "Official Advisory Resources", "btn-light")}
      </div>`
  }
};

const ARTICLES = {
  smart: {
    kicker: "KNOWLEDGE HUB",
    title: "ස්මාර්ට් ගොවිතැනෙන් ලැබෙන තීරණාත්මක වාසය",
    body: `
      <p>ස්මාර්ට් ගොවිතැන යනු තාක්ෂණය නිසා සියලු ගැටලු හැරෙන බව නොව, නිවැරදි තොරතුරු නිවැරදි වේලාවට ලබාගැනීමට උදව් වන පද්ධතියකි. Soil moisture, weather, crop stage සහ field observations එකට බලන විට ජලය, පොහොර සහ වැඩ සැලසුම් වඩාත් නිශ්චිත වේ.</p>
      <h4>ප්‍රායෝගික පියවර</h4>
      <ul class="check-list"><li>එක් ක්ෂේත්‍රයකින් පටන් ගෙන basic records තබන්න.</li><li>Weather forecast සහ field observation එකට සසඳන්න.</li><li>Technology එක investment එකකට පෙර practical benefit පරීක්ෂා කරන්න.</li></ul>
      <div class="notice">මෙය සාමාන්‍ය අධ්‍යාපනික මාර්ගෝපදේශයකි; නිශ්චිත system selections සඳහා විශේෂඥ උපදේශනය ගන්න.</div>`
  },
  soil: {
    kicker: "KNOWLEDGE HUB",
    title: "පසේ සෞඛ්‍යය ගොවිතැනේ පදනමයි",
    body: `
      <p>සෞඛ්‍ය සම්පන්න පසක් යනු නිර්ජලයෙන් පමණක් නොව, ජීවී සक्‍රියता, කාබනික ද්‍රව්‍ය, drainage සහ biology යන සාධක සමතුලිතව තිබීමයි. Soil test එකක් නැතුව generic fertilizer decisions ගැනීම මුදල් සහ පස අනාරක්ෂාවට හේතු විය හැක.</p>
      <h4>පස ආරක්ෂා කරන පුරුදු</h4>
      <ul class="check-list"><li>බෝග භ්‍රමණය සහ cover crops භාවිතා කරන්න.</li><li>Organic matter එක් කර compaction අඩු කරන්න.</li><li>Erosion-prone slopes වල contour/cover methods සලකා බලන්න.</li></ul>`
  },
  sustainable: {
    kicker: "KNOWLEDGE HUB",
    title: "තිරසාර ගොවිතැනේ මූලික සිද්ධාන්ත",
    body: `
      <p>තිරසාර ගොවිතැන යනු ආර්ථික ඵලදායිතාව පමණක් නොව පස, ජලය, ජීව විවිධත්වය සහ community wellbeing ද රැකීමයි. Long-term productivity ට biodiversity සහ ecosystem balance අත්‍යවශ්‍ය වේ.</p>
      <h4>ආරම්භ කිරීමට සරල ක්‍රම</h4>
      <ul class="check-list"><li>එක් field block එකකින් pilot improvements ආරම්භ කරන්න.</li><li>Input use සහ yield records සසඳා බලන්න.</li><li>Local extension guidance සමඟ climate-smart practices අත්හදා බලන්න.</li></ul>`
  },
  water: {
    kicker: "KNOWLEDGE HUB",
    title: "ජලය කළමනාකරණය කරන නවීන ක්‍රම",
    body: `
      <p>ජලය ගොවිතැනේ අත්‍යවශ්‍ය සම්පත්තියයි. Drip irrigation, soil moisture monitoring සහ scheduling දත්ත භාවිතයෙන් ජල අපචය අඩු කර ගොවිතැනේ ස්ථාවරත්වය වැඩි කළ හැක.</p>
      <h4>වැදගත් කරුණු</h4>
      <ul class="check-list"><li>බෝග stage අනුව water requirement වෙනස් වේ.</li><li>Drainage නොමැතිනම් root diseases සහ nutrient loss වැඩි විය හැක.</li><li>Rainwater storage/conservation methods local conditions අනුව සලකා බලන්න.</li></ul>`
  },
  monitoring: {
    kicker: "KNOWLEDGE HUB",
    title: "බෝග නිරීක්ෂණය ඩිජිටල් කරමු",
    body: `
      <p>Drone imagery, mobile photo records සහ field sensors වැනි මෙවලම් early warning සඳහා උදව් වේ. එහෙත් ඩිජිටල් image එකක් පමණක් final diagnosis එකක් නොවේ; field verification අවශ්‍ය වේ.</p>
      <h4>සාර්ථක monitoring workflow</h4>
      <ul class="check-list"><li>සතිපතා fixed route එකකින් නිරීක්ෂණය කරන්න.</li><li>Location, date, crop stage සහ clear photos ලබාගන්න.</li><li>Pattern changes නිල උපදේශකයෙකු සමඟ තහවුරු කරන්න.</li></ul>`
  },
  organic: {
    kicker: "KNOWLEDGE HUB",
    title: "කාබනික ද්‍රව්‍ය භාවිතයේ ප්‍රඥාව",
    body: `
      <p>Compost, crop residues සහ biological activity පසේ දිගටම ක්‍රියාකාරී බව රැකීමට උදව් වේ. Organic matter එක “වැඩි වුණාම හොඳයි” යනුවෙන් නොව, source, maturity සහ application method අනුව සලකා බැලිය යුතුය.</p>
      <h4>ගැලපෙන භාවිතය</h4>
      <ul class="check-list"><li>Well-comosted material එක බෝග අවශ්‍යතා අනුව යොදන්න.</li><li>Disease-prone residues අපද්‍රව්‍ය කළමනාකරණය කරන්න.</li><li>Soil biology improve වීම yield stability ට දිගුකාලීනව උදව් වේ.</li></ul>`
  }
};

const PROJECTS = {
  irrigation: {
    kicker: "PROJECT SHOWCASE",
    title: "ස්මාර්ට් ජලසම්පාදන පද්ධති",
    body: `<p>Soil moisture sensors, weather data සහ automated valves එකට සම්බන්ධ කිරීමෙන් ජලය අවශ්‍ය විට පමණක් සැපයිය හැක. Water saving, uniform crop growth සහ labour reduction මෙහි ප්‍රධාන අපේක්ෂිත ප්‍රයෝජන වේ.</p><h4>Technology tags</h4><p>IoT • Soil Sensors • Automated Valves • Scheduling</p>`
  },
  precision: {
    kicker: "PROJECT SHOWCASE",
    title: "නිශ්චිත කෘෂිකර්මාන්තය",
    body: `<p>GPS/field mapping සහ variable-rate practices භාවිතයෙන් ක්ෂේත්‍රයේ ප්‍රදේශ අනුව සාරවත් බේදයන් හඳුනාගෙන inputs optimal ලෙස යෙදවිය හැක.</p><h4>Technology tags</h4><p>GPS • Mapping • Data Analysis • Variable-rate Application</p>`
  },
  greenhouse: {
    kicker: "PROJECT SHOWCASE",
    title: "නවීන හරිතාගාර ගොවිතැන",
    body: `<p>Controlled environment agriculture එකකින් උෂ්ණත්වය, ආර්ද්‍රතාව, ventilation සහ irrigation පාලනය කර season-independent production වැඩි දියුණු කළ හැක.</p><h4>Technology tags</h4><p>Climate Control • Hydroponics/Substrate • Sensors • Automation</p>`
  },
  paddy: {
    kicker: "PROJECT SHOWCASE",
    title: "තිරසාර වී වගාව",
    body: `<p>Water management, soil health, residue management සහ post-harvest loss reduction එකට කළමනාකරණය කිරීමෙන් වී වගාවේ ආර්ථික සහ පරිසරමය ස්ථාවරත්වය වැඩි කළ හැක.</p><h4>Technology tags</h4><p>Paddy • Water Saving • Soil Health • Post-harvest</p>`
  },
  iot: {
    kicker: "PROJECT SHOWCASE",
    title: "කෘෂිකාර්මික IoT",
    body: `<p>Field sensors collect temperature, humidity, soil moisture සහ equipment data. Reliable connectivity, power supply සහ data interpretation framework එකක් IoT investment එකක දිගුකාලීන සාර්ථකත්වයට අත්‍යවශ්‍ය වේ.</p><h4>Technology tags</h4><p>IoT • Cloud • Sensors • Remote Monitoring</p>`
  },
  digital: {
    kicker: "PROJECT SHOWCASE",
    title: "ඩිජිටල් ගොවිතැන විසඳුම්",
    body: `<p>Mobile information access, market links, advisory workflows සහ record keeping එකම digital experience එකකට ගෙන ඒමෙන් farmer decision-making සහ service discovery පහසු වේ.</p><h4>Technology tags</h4><p>Mobile • Web • Advisory • Data Services</p>`
  }
};

const MARKET_ITEMS = [
  { name: "වී / හැල", category: "paddy", note: "Wholesale and paddy-sector publications; source and date verify කරන්න." },
  { name: "තක්කාලි", category: "vegetable", note: "Vegetable category; current price display requires verified feed." },
  { name: "ලුණු", category: "vegetable", note: "Vegetable category; current price display requires verified feed." },
  { name: "බොංචි", category: "vegetable", note: "Vegetable category; current price display requires verified feed." },
  { name: "කැරට්", category: "vegetable", note: "Vegetable category; current price display requires verified feed." },
  { name: "බතල", category: "vegetable", note: "Vegetable category; current price display requires verified feed." },
  { name: "මැංගුස්", category: "fruit", note: "Fruit category; current price display requires verified feed." },
  { name: "කෙසෙල්", category: "fruit", note: "Fruit category; current price display requires verified feed." },
  { name: "පැපොල්", category: "fruit", note: "Fruit category; current price display requires verified feed." },
  { name: "පොල්", category: "plantation", note: "Plantation/coconut sector; use relevant official publication." },
  { name: "තේ", category: "plantation", note: "Plantation sector; use relevant official publication." },
  { name: "අඹ", category: "fruit", note: "Fruit category; current price display requires verified feed." },
  { name: "මකුණ", category: "field", note: "Field crop category; use relevant official publication." }
];

const categoryNames = { vegetable: "එළවළු", fruit: "පලතුරු", paddy: "වී / ධාන්‍ය", plantation: "වැවෙන / වාණිජ", field: "ක්ෂේත්‍ර බෝග" };

function initImageFallbacks() {
  const makeFallback = (label) => {
    const safeLabel = String(label || "Agri Tech").slice(0, 70);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#123B25"/><stop offset="1" stop-color="#198754"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="980" cy="130" r="220" fill="#75B843" opacity=".2"/><path d="M360 570c210 20 330-100 330-300-210 0-340 100-330 300Z" fill="#75B843" opacity=".55"/><path d="M375 555c80-120 170-210 295-270" stroke="#F5F3E8" stroke-width="18" fill="none" stroke-linecap="round" opacity=".7"/><text x="70" y="690" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#F5F3E8">${safeLabel}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };
  $$("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = "true";
        img.src = makeFallback(img.dataset.fallback || img.alt || "Agri Tech");
      }
    }, { once: true });
  });
}

function initHeader() {
  const header = $("#siteHeader");
  const toggle = $("#navToggle");
  const menu = $("#navMenu");
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 28);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  toggle.addEventListener("click", () => {
    const open = !menu.classList.contains("open");
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "අභ්‍යන්තර මෙනුව වසන්න" : "අභ්‍යන්තර මෙනුව විවෘත කරන්න");
  });

  const navLinks = $$(".nav-link");
  const sections = navLinks.map((link) => $(link.getAttribute("href"))).filter(Boolean);
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-38% 0px -55% 0px", threshold: 0.01 });
  sections.forEach((section) => activeObserver.observe(section));
}

function scrollToElement(target) {
  if (!target) return;
  target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
}

function initSmoothAnchors() {
  document.addEventListener("click", (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const hash = anchor.getAttribute("href");
    if (hash.length < 2) return;
    const target = $(hash);
    if (!target) return;
    event.preventDefault();
    const menu = $("#navMenu");
    const toggle = $("#navToggle");
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    if (anchor.matches("[data-modal-anchor]")) closeDialog();
    window.setTimeout(() => scrollToElement(target), anchor.matches("[data-modal-anchor]") ? 80 : 0);
  });
}

function graphemes(text) {
  if ("Segmenter" in Intl) {
    return Array.from(new Intl.Segmenter("si", { granularity: "grapheme" }).segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

function initTypewriter() {
  const phrases = [
    "දැනුමෙන් සවිබල ගැන්වුණු ගොවියෙක්",
    "සාර්ථක අස්වැන්නක්",
    "නවීන තාක්ෂණයෙන් කෘෂිකර්මාන්තය ජයගනිමු",
    "තිරසාර ගොවිතැනකට නව මාවතක්",
    "ගොවියාගේ දැනුමට ඩිජිටල් ශක්තියක්"
  ];
  const element = $("#typewriter");
  if (!element) return;
  if (prefersReducedMotion) {
    element.textContent = phrases[0];
    return;
  }
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const tick = () => {
    const current = phrases[phraseIndex];
    const units = graphemes(current);
    if (!deleting) {
      characterIndex += 1;
      element.textContent = units.slice(0, characterIndex).join("");
      if (characterIndex === units.length) {
        deleting = true;
        window.setTimeout(tick, 2100);
        return;
      }
      window.setTimeout(tick, 70 + Math.random() * 45);
    } else {
      characterIndex = Math.max(0, characterIndex - 1);
      element.textContent = units.slice(0, characterIndex).join("");
      if (characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(tick, 360);
        return;
      }
      window.setTimeout(tick, 34);
    }
  };
  tick();
}

function initReveal() {
  const elements = $$(".reveal");
  elements.forEach((el, index) => el.style.setProperty("--reveal-delay", `${Math.min(index % 6, 4) * 55}ms`));
  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add("in-view"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  elements.forEach((el) => observer.observe(el));
}

function initParallax() {
  if (prefersReducedMotion) return;
  const heroImage = $("#heroImage");
  let ticking = false;
  const update = () => {
    const offset = Math.min(window.scrollY * 0.12, 72);
    heroImage.style.setProperty("--parallax", `${offset}px`);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
}

function initServiceSearch() {
  const input = $("#serviceSearch");
  const cards = $$(".service-card");
  const empty = $("#serviceEmpty");
  const count = $("#serviceCount");
  const filter = () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const haystack = `${card.textContent} ${card.dataset.search || ""}`.toLowerCase();
      const show = !query || haystack.includes(query);
      card.hidden = !show;
      if (show) visible += 1;
    });
    empty.hidden = visible !== 0;
    count.textContent = `${visible} සේවා ප්‍රභේද`;
  };
  input.addEventListener("input", filter);
  filter();
}

function initKnowledgeHub() {
  const buttons = $$(".filter-btn");
  const cards = $$(".knowledge-card");
  const input = $("#knowledgeSearch");
  const empty = $("#knowledgeEmpty");
  let activeFilter = "all";

  const apply = () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
      const queryMatch = !query || `${card.textContent} ${card.dataset.search || ""}`.toLowerCase().includes(query);
      const show = categoryMatch && queryMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    empty.hidden = visible !== 0;
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      apply();
    });
  });
  input.addEventListener("input", apply);
  apply();
}

const dialog = $("#appDialog");
const dialogTitle = $("#dialogTitle");
const dialogKicker = $("#dialogKicker");
const dialogBody = $("#dialogBody");
let lastFocusedElement = null;

function openDialog({ kicker, title, body }) {
  lastFocusedElement = document.activeElement;
  dialogKicker.textContent = kicker || "AGRI TECH";
  dialogTitle.textContent = title;
  dialogBody.innerHTML = body;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("modal-open");
  $("#dialogClose").focus();
}

function closeDialog() {
  if (!dialog.open) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
}

function renderMarketItems() {
  const list = $("#marketList");
  const search = $("#marketSearch");
  const category = $("#marketCategory");
  if (!list || !search || !category) return;
  const query = search.value.trim().toLowerCase();
  const selected = category.value;
  const filtered = MARKET_ITEMS.filter((item) => {
    const queryMatch = !query || item.name.toLowerCase().includes(query) || item.note.toLowerCase().includes(query);
    const categoryMatch = selected === "all" || item.category === selected;
    return queryMatch && categoryMatch;
  });
  list.innerHTML = filtered.length ? filtered.map((item) => `
    <div class="market-item">
      <div><strong>${item.name}</strong><br><small>${item.note}</small></div>
      <small>${categoryNames[item.category] || item.category}</small>
    </div>`).join("") : `<div class="notice">සෙවුමට ගැළපෙන බෝගයක් නැත. වෙනත් මූලපදයක් උත්සාහ කරන්න.</div>`;
  search.addEventListener("input", renderMarketItems);
  category.addEventListener("change", renderMarketItems);
}

function initDialog() {
  $("#dialogClose").addEventListener("click", closeDialog);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener("close", () => document.body.classList.remove("modal-open"));

  document.addEventListener("click", (event) => {
    const serviceButton = event.target.closest("[data-open-service]");
    if (serviceButton) {
      const detail = SERVICE_DETAILS[serviceButton.dataset.openService];
      if (detail) {
        openDialog(detail);
        renderMarketItems();
      }
      return;
    }

    const articleButton = event.target.closest("[data-article]");
    if (articleButton) {
      const article = ARTICLES[articleButton.dataset.article];
      if (article) openDialog(article);
      return;
    }

    const projectButton = event.target.closest("[data-project]");
    if (projectButton) {
      const project = PROJECTS[projectButton.dataset.project];
      if (project) openDialog(project);
    }
  });
}

function setFieldError(field, message) {
  const row = field.closest(".form-row");
  const error = $(`#${field.id}Error`);
  row.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message || "";
}

function initContactForm() {
  const form = $("#contactForm");
  const success = $("#formSuccess");
  const successText = $("#successText");
  const fields = {
    name: $("#name"),
    email: $("#email"),
    subject: $("#subject"),
    message: $("#message")
  };
  Object.values(fields).forEach((field) => {
    field.addEventListener("input", () => setFieldError(field, ""));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    if (fields.name.value.trim().length < 2) {
      setFieldError(fields.name, "කරුණාකර වලංගු නමක් ඇතුළත් කරන්න."); valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) {
      setFieldError(fields.email, "කරුණාකර වලංගු විද්‍යුත් තැපෑලක් ඇතුළත් කරන්න."); valid = false;
    }
    if (fields.subject.value.trim().length < 3) {
      setFieldError(fields.subject, "විෂය එක අවම අකුරු 3කින් වත් සම්පූර්ණ කරන්න."); valid = false;
    }
    if (fields.message.value.trim().length < 10) {
      setFieldError(fields.message, "පණිවිඩය අවම වශයෙන් අකුරු 10කින් වත් ලියන්න."); valid = false;
    }

    if (!valid) {
      showToast("කරුණාකර වලංගු නොවන ක්ෂේත්‍ර නිවැරදි කරන්න.");
      return;
    }

    const submittedAt = new Intl.DateTimeFormat("si-LK", { dateStyle: "medium", timeStyle: "short" }).format(new Date());
    successText.textContent = `${submittedAt} වන විට පණිවිඩය frontend validation එකෙන් සම්පාදනය කළේය. සත්‍ය යැවීමට backend API හෝ email service එකක් configure කළ යුතුය.`;
    success.hidden = false;
    showToast("පණිවිඩය සාර්ථකව validate කළා!");
    form.reset();
    window.setTimeout(() => success.focus?.(), 0);
  });
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3600);
}

function initBackToTop() {
  const button = $("#backToTop");
  const update = () => button.classList.toggle("visible", window.scrollY > 650);
  window.addEventListener("scroll", update, { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));
  update();
}

function initFooterMeta() {
  $("#year").textContent = new Date().getFullYear();
  $("#resourceVersion").textContent = CONFIG.resourceVersion;
}

initImageFallbacks();
initHeader();
initSmoothAnchors();
initTypewriter();
initReveal();
initParallax();
initServiceSearch();
initKnowledgeHub();
initDialog();
initContactForm();
initBackToTop();
initFooterMeta();
