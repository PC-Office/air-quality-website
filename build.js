const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');

// ===== index.html (no JS inline) =====
const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>全国空气质量实时监测平台</title>
<script src="echarts.min.js"></script>
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family:'Microsoft YaHei','PingFang SC',sans-serif; background:#0a1628; color:#c8d6e5; min-height:100vh; }
.header { background:linear-gradient(135deg,#0d1f3c,#162d50); padding:16px 24px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #1e3050; box-shadow:0 2px 20px rgba(0,0,0,0.3); flex-wrap:wrap; gap:12px; }
.header h1 { font-size:20px; color:#5b9bd5; font-weight:600; white-space:nowrap; }
.header h1 span { color:#8899aa; font-size:13px; margin-left:10px; font-weight:400; }
.header-right { display:flex; align-items:center; gap:16px; flex-wrap:wrap; }
.search-box { background:#111d2f; border:1px solid #1e3050; border-radius:8px; padding:8px 14px; display:flex; align-items:center; gap:8px; position:relative; }
.search-box input { background:transparent; border:none; outline:none; color:#c8d6e5; font-size:14px; width:220px; }
.search-box input::placeholder { color:#3a5068; }
.search-suggestions { position:absolute; top:100%; left:0; right:0; background:#162238; border:1px solid #1e3050; border-radius:0 0 8px 8px; max-height:240px; overflow-y:auto; z-index:100; display:none; }
.search-suggestions.active { display:block; }
.search-suggestions div { padding:8px 14px; cursor:pointer; font-size:13px; color:#c8d6e5; }
.search-suggestions div:hover { background:#1e3050; }
.status-dot { width:8px; height:8px; border-radius:50%; background:#00c853; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
.update-time { color:#5a6a80; font-size:12px; white-space:nowrap; }
.main { padding:20px 24px; }
.stats-row { display:grid; grid-template-columns:repeat(6,1fr); gap:14px; margin-bottom:20px; }
.stat-card { background:linear-gradient(135deg,#111d2f,#162238); border-radius:12px; padding:16px; text-align:center; border:1px solid #1e3050; transition:transform 0.2s; }
.stat-card:hover { transform:translateY(-2px); border-color:#2a4060; }
.stat-label { color:#5a6a80; font-size:12px; margin-bottom:6px; }
.stat-value { font-size:28px; font-weight:700; }
.stat-value.aqi-0 { color:#00c853; }
.stat-value.aqi-1 { color:#ffeb3b; }
.stat-value.aqi-2 { color:#ff9800; }
.stat-value.aqi-3 { color:#f44336; }
.stat-value.aqi-4 { color:#b71c1c; }
.stat-value.aqi-5 { color:#7f0000; }
.stat-count { color:#5a6a80; font-size:12px; margin-top:4px; }
.map-container { background:linear-gradient(135deg,#111d2f,#162238); border-radius:14px; padding:16px; border:1px solid #1e3050; margin-bottom:20px; position:relative; }
.map-title { color:#8899aa; font-size:13px; margin-bottom:12px; display:flex; align-items:center; gap:8px; }
#map-chart { width:100%; height:520px; }
.city-info-panel { position:absolute; top:50px; right:24px; width:280px; background:rgba(13,31,60,0.95); border:1px solid #2a6090; border-radius:12px; padding:20px; z-index:50; display:none; backdrop-filter:blur(4px); box-shadow:0 8px 32px rgba(0,0,0,0.4); }
.city-info-panel.active { display:block; animation:slideIn 0.3s ease; }
@keyframes slideIn { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
.city-info-panel .close-btn { position:absolute; top:8px; right:12px; background:none; border:none; color:#5a6a80; font-size:18px; cursor:pointer; }
.city-info-panel .city-name { font-size:20px; font-weight:700; color:#5b9bd5; margin-bottom:12px; }
.city-info-panel .aqi-big { font-size:48px; font-weight:900; text-align:center; margin:10px 0; }
.city-info-panel .aqi-label { text-align:center; font-size:14px; margin-bottom:16px; }
.city-info-panel .detail-row { display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #1e3050; font-size:13px; }
.city-info-panel .detail-row .label { color:#5a6a80; }
.city-info-panel .detail-row .val { color:#c8d6e5; font-weight:600; }
.table-container { background:linear-gradient(135deg,#111d2f,#162238); border-radius:14px; padding:16px; border:1px solid #1e3050; overflow-x:auto; }
table { width:100%; border-collapse:collapse; }
th { background:#0d1f3c; color:#5a6a80; font-size:12px; font-weight:500; padding:10px 14px; text-align:left; border-bottom:1px solid #1e3050; position:sticky; top:0; }
td { padding:10px 14px; border-bottom:1px solid #111d2f; font-size:13px; }
tr:hover td { background:#0d1f3c; cursor:pointer; }
tr.active td { background:#0d1f3c; border-left:3px solid #5b9bd5; }
.aqi-badge { display:inline-block; padding:3px 10px; border-radius:6px; font-weight:600; font-size:13px; color:#fff; }
.aqi-badge.aqi-0 { background:#00c853; }
.aqi-badge.aqi-1 { background:#c0ca33; color:#333; }
.aqi-badge.aqi-2 { background:#ff9800; }
.aqi-badge.aqi-3 { background:#f44336; }
.aqi-badge.aqi-4 { background:#b71c1c; }
.aqi-badge.aqi-5 { background:#7f0000; }
.loading { text-align:center; padding:60px; color:#5a6a80; }
.loading-spinner { display:inline-block; width:32px; height:32px; border:3px solid #1e3050; border-top-color:#5b9bd5; border-radius:50%; animation:spin 0.8s linear infinite; margin-bottom:12px; }
@keyframes spin { to { transform:rotate(360deg); } }
.error-box { background:#1a0a0a; border:1px solid #5a1a1a; color:#f44336; padding:12px 16px; border-radius:8px; margin:10px 0; font-size:13px; }
.breadcrumb { color:#5a6a80; font-size:12px; margin-bottom:8px; }
.breadcrumb span { cursor:pointer; color:#5b9bd5; }
.breadcrumb span:hover { text-decoration:underline; }
@media(max-width:768px){
  .stats-row { grid-template-columns:repeat(3,1fr); }
  .header { flex-direction:column; gap:12px; }
  #map-chart { height:350px; }
  .city-info-panel { width:220px; right:12px; }
}
</style>
</head>
<body>

<div class="header">
  <h1>全国空气质量实时监测 <span>Air Quality Monitor</span></h1>
  <div class="header-right">
    <div class="search-box">
      <svg width="16" height="16" fill="none" stroke="#5a6a80" stroke-width="2"><circle cx="7" cy="7" r="6"/><line x1="11" y1="11" x2="15" y2="15"/></svg>
      <input type="text" id="search-input" placeholder="搜索城市，如：南阳、北京..." autocomplete="off">
      <div class="search-suggestions" id="search-suggestions"></div>
    </div>
    <div class="status-dot"></div>
    <div class="update-time" id="update-time">加载中...</div>
  </div>
</div>

<div class="main">
  <div id="error-msg"></div>
  <div class="breadcrumb" id="breadcrumb" style="display:none;"><span onclick="resetMap()">全国</span> &gt; <span id="bc-current"></span></div>

  <div class="stats-row" id="stats-row">
    <div class="stat-card"><div class="stat-label">优 (0-50)</div><div class="stat-value aqi-0" id="cnt-0">-</div><div class="stat-count" id="pct-0">-</div></div>
    <div class="stat-card"><div class="stat-label">良 (51-100)</div><div class="stat-value aqi-1" id="cnt-1">-</div><div class="stat-count"  id="pct-1">-</div></div>
    <div class="stat-card"><div class="stat-label">轻度污染 (101-150)</div><div class="stat-value aqi-2" id="cnt-2">-</div><div class="stat-count"  id="pct-2">-</div></div>
    <div class="stat-card"><div class="stat-label">中度污染 (151-200)</div><div class="stat-value aqi-3" id="cnt-3">-</div><div class="stat-count"  id="pct-3">-</div></div>
    <div class="stat-card"><div class="stat-label">重度污染 (201-300)</div><div class="stat-value aqi-4" id="cnt-4">-</div><div class="stat-count"  id="pct-4">-</div></div>
    <div class="stat-card"><div class="stat-label">严重污染 (&gt;300)</div><div class="stat-value aqi-5" id="cnt-5">-</div><div class="stat-count"  id="pct-5">-</div></div>
  </div>

  <div class="map-container">
    <div class="map-title"><span>实时 AQI 分布地图</span><span style="margin-left:auto;font-size:11px;color:#3a5068;">数据来源：中国环境监测总站 &nbsp;|&nbsp; 点击地图城市散点查看详情</span></div>
    <div id="map-chart"></div>
    <div class="city-info-panel" id="city-info-panel">
      <button class="close-btn" onclick="closeCityPanel()">&times;</button>
      <div class="city-name" id="info-city-name"></div>
      <div class="aqi-big" id="info-aqi-big"></div>
      <div class="aqi-label" id="info-aqi-label"></div>
      <div class="detail-row"><span class="label">PM2.5等级</span><span class="val" id="info-pm25"></span></div>
      <div class="detail-row"><span class="label">PM10等级</span><span class="val" id="info-pm10"></span></div>
      <div class="detail-row"><span class="label">SO2等级</span><span class="val" id="info-so2"></span></div>
      <div class="detail-row"><span class="label">更新时间</span><span class="val" id="info-time"></span></div>
    </div>
  </div>

  <div style="margin-top:20px;">
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>排名</th><th>城市</th><th>AQI</th><th>等级</th><th>PM2.5</th><th>PM10</th><th>SO2</th><th>更新时间</th>
          </tr>
        </thead>
        <tbody id="table-body"></tbody>
      </table>
    </div>
  </div>
</div>

<div class="loading" id="loading">
  <div class="loading-spinner"></div>
  <div>正在加载全国空气质量数据...</div>
</div>

<script src="app.js"></script>
</body>
</html>`;

// ===== app.js (all JS logic) =====
const js = `// ============ 城市→省份映射 ============
var CITY_PROVINCE = {};
["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市"].forEach(function(c){ CITY_PROVINCE[c]="河南"; });
["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"].forEach(function(c){ CITY_PROVINCE[c]="广东"; });
["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"].forEach(function(c){ CITY_PROVINCE[c]="山东"; });
["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"].forEach(function(c){ CITY_PROVINCE[c]="江苏"; });
["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"].forEach(function(c){ CITY_PROVINCE[c]="浙江"; });
["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市"].forEach(function(c){ CITY_PROVINCE[c]="四川"; });
["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施州"].forEach(function(c){ CITY_PROVINCE[c]="湖北"; });
["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西州"].forEach(function(c){ CITY_PROVINCE[c]="湖南"; });
["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"].forEach(function(c){ CITY_PROVINCE[c]="河北"; });
CITY_PROVINCE["北京市"]="北京"; CITY_PROVINCE["天津市"]="天津"; CITY_PROVINCE["上海市"]="上海"; CITY_PROVINCE["重庆市"]="重庆";
["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"].forEach(function(c){ CITY_PROVINCE[c]="山西"; });
["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"].forEach(function(c){ CITY_PROVINCE[c]="辽宁"; });
["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边州"].forEach(function(c){ CITY_PROVINCE[c]="吉林"; });
["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"].forEach(function(c){ CITY_PROVINCE[c]="黑龙江"; });
["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"].forEach(function(c){ CITY_PROVINCE[c]="安徽"; });
["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"].forEach(function(c){ CITY_PROVINCE[c]="福建"; });
["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"].forEach(function(c){ CITY_PROVINCE[c]="江西"; });
["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"].forEach(function(c){ CITY_PROVINCE[c]="广西"; });
["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄州","红河州","文山州","西双版纳州","大理州","德宏州","怒江州","迪庆州"].forEach(function(c){ CITY_PROVINCE[c]="云南"; });
["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南州","黔东南州","黔南州"].forEach(function(c){ CITY_PROVINCE[c]="贵州"; });
["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"].forEach(function(c){ CITY_PROVINCE[c]="陕西"; });
["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏州","甘南州"].forEach(function(c){ CITY_PROVINCE[c]="甘肃"; });
["西宁市","海东市","海北州","黄南州","海南州","果洛州","玉树州","海西州"].forEach(function(c){ CITY_PROVINCE[c]="青海"; });
["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"].forEach(function(c){ CITY_PROVINCE[c]="内蒙古"; });
["银川市","石嘴山市","吴忠市","固原市","中卫市"].forEach(function(c){ CITY_PROVINCE[c]="宁夏"; });
["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉州","博尔塔拉州","巴音郭楞州","阿克苏地区","克孜勒苏州","喀什地区","和田地区","伊犁州","塔城地区","阿勒泰地区"].forEach(function(c){ CITY_PROVINCE[c]="新疆"; });
["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"].forEach(function(c){ CITY_PROVINCE[c]="西藏"; });
["海口市","三亚市","三沙市","儋州市"].forEach(function(c){ CITY_PROVINCE[c]="海南"; });
CITY_PROVINCE["台北市"]="台湾"; CITY_PROVINCE["高雄市"]="台湾";

// 省份中心坐标 [lon, lat]
var PROVINCE_CENTER = {
  "北京":[116.4,39.9],"天津":[117.2,39.1],"上海":[121.5,31.2],"重庆":[106.5,29.6],
  "河南":[113.6,33.6],"广东":[113.2,23.1],"山东":[117.0,36.6],"江苏":[118.7,32.0],
  "浙江":[120.1,30.2],"四川":[104.0,30.6],"湖北":[114.3,30.5],"湖南":[112.9,28.2],
  "河北":[114.5,38.0],"山西":[112.5,37.8],"辽宁":[122.9,41.8],"吉林":[125.3,43.8],
  "黑龙江":[126.6,45.7],"安徽":[117.2,31.8],"福建":[119.3,26.0],"江西":[115.8,28.6],
  "广西":[108.3,22.8],"云南":[102.7,25.0],"贵州":[106.7,26.6],"陕西":[108.9,34.2],
  "甘肃":[103.8,36.0],"青海":[101.7,36.6],"内蒙古":[112.0,40.8],"宁夏":[106.2,38.4],
  "新疆":[87.6,43.7],"西藏":[91.1,29.6],"海南":[110.3,20.0],"台湾":[121.0,23.7]
};

// ============ 全局变量 ============
var allCities = [];
var mapChart = null;
var animating = false;

// ============ 工具函数 ============
function showError(msg) {
  var el = document.getElementById("error-msg");
  if (el) el.innerHTML = '<div class="error-box">' + msg + '</div>';
  console.error(msg);
}

function getAqiLevel(aqi) {
  var n = parseInt(aqi) || 0;
  if (n <= 50)  return { grade:0, label:"优", cls:"aqi-0", color:"#00c853" };
  if (n <= 100) return { grade:1, label:"良", cls:"aqi-1", color:"#ffeb3b" };
  if (n <= 150) return { grade:2, label:"轻度污染", cls:"aqi-2", color:"#ff9800" };
  if (n <= 200) return { grade:3, label:"中度污染", cls:"aqi-3", color:"#f44336" };
  if (n <= 300) return { grade:4, label:"重度污染", cls:"aqi-4", color:"#b71c1c" };
  return { grade:5, label:"严重污染", cls:"aqi-5", color:"#7f0000" };
}

function getLevelText(lv) {
  var n = parseInt(lv) || 0;
  if (n===1) return "优";
  if (n===2) return "良";
  if (n===3) return "轻度";
  if (n===4) return "中度";
  if (n===5) return "重度";
  return "-";
}

// ============ 统计卡片 ============
function updateStats(data) {
  var counts = [0,0,0,0,0,0];
  data.forEach(function(c) { var g = getAqiLevel(c.aqi).grade; counts[g]++; });
  var total = data.length;
  for (var i = 0; i < 6; i++) {
    document.getElementById("cnt-"+i).textContent = counts[i];
    document.getElementById("pct-"+i).textContent = total > 0 ? Math.round(counts[i]/total*100) + "%" : "-";
  }
}

// ============ 数据表格 ============
function renderTable(data) {
  var sorted = data.slice().sort(function(a,b){ return b.aqi - a.aqi; });
  var html = sorted.map(function(c, i) {
    var lv = getAqiLevel(c.aqi);
    var tr = '<tr data-city="' + (c.name||"") + '" onclick="onCityRowClick(this)">'
      + '<td>' + (i+1) + '</td>'
      + '<td>' + (c.name||"未知") + '</td>'
      + '<td><span class="aqi-badge ' + lv.cls + '">' + c.aqi + '</span></td>'
      + '<td>' + lv.label + '</td>'
      + '<td>' + getLevelText(c.pm25) + '</td>'
      + '<td>' + getLevelText(c.pm10) + '</td>'
      + '<td>' + getLevelText(c.so2) + '</td>'
      + '<td>' + (c.time||"-") + '</td>'
      + '</tr>';
    return tr;
  }).join("");
  document.getElementById("table-body").innerHTML = html;
}

// ============ 搜索功能 ============
var searchTimer = null;

function setupSearch() {
  var input = document.getElementById("search-input");
  var sugBox = document.getElementById("search-suggestions");

  input.addEventListener("input", function() {
    clearTimeout(searchTimer);
    var q = this.value.trim();
    if (!q) { sugBox.classList.remove("active"); return; }
    searchTimer = setTimeout(function() {
      var matches = [];
      allCities.forEach(function(c) {
        if ((c.name||"").indexOf(q) >= 0 && matches.length < 8) matches.push(c.name);
      });
      if (matches.length === 0) { sugBox.classList.remove("active"); return; }
      sugBox.innerHTML = matches.map(function(m){
        return '<div onclick="onSelectCity(\'' + m.replace(/'/g,"\\'") + '\')">' + m + '</div>';
      }).join("");
      sugBox.classList.add("active");
    }, 200);
  });

  input.addEventListener("keydown", function(e) {
    var items = sugBox.querySelectorAll("div");
    if (e.key === "ArrowDown") {
      e.preventDefault();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (input.value.trim()) onSelectCity(input.value.trim());
    } else if (e.key === "Escape") {
      sugBox.classList.remove("active");
    }
  });

  document.addEventListener("click", function(e) {
    if (!e.target.closest(".search-box")) sugBox.classList.remove("active");
  });
}

function onSelectCity(cityName) {
  document.getElementById("search-suggestions").classList.remove("active");
  document.getElementById("search-input").value = cityName;
  locateCity(cityName);
}

function onCityRowClick(row) {
  var cityName = row.getAttribute("data-city");
  if (!cityName) return;
  document.getElementById("search-input").value = cityName;
  locateCity(cityName);
}

// ============ 地图定位动画 ============
function locateCity(cityName) {
  if (animating) return;
  var city = null;
  for (var i = 0; i < allCities.length; i++) {
    if (allCities[i].name === cityName) { city = allCities[i]; break; }
  }
  if (!city) { alert("未找到城市: " + cityName); return; }
  if (!city.lon || !city.lat) { alert("该城市暂无坐标数据"); return; }
  animating = true;

  // 高亮表格行
  var rows = document.querySelectorAll("#table-body tr");
  rows.forEach(function(r){ r.classList.remove("active"); if(r.dataset.city===cityName) r.classList.add("active"); });

  // 步骤1：缩放到全省视图
  var province = CITY_PROVINCE[cityName] || "";
  var provinceCenter = province ? (PROVINCE_CENTER[province]||[105,35]) : [105,35];

  mapChart.setOption({
    geo: { center: provinceCenter, zoom: 4.5 },
    series: [{ data: getScatterData() }]
  }, false);

  // 省份高亮闪烁 1.8 秒
  showProvinceHighlight(provinceCenter, province, function() {
    // 步骤2：缩放到城市 + 涟漪动画
    mapChart.setOption({
      geo: { center: [city.lon, city.lat], zoom: 8 },
      series: [
        { data: getScatterData() },
        {
          name: "高亮",
          type: "effectScatter",
          coordinateSystem: "geo",
          data: [{ name: city.name, value: [city.lon, city.lat, city.aqi] }],
          symbolSize: function(val) { return Math.max(14, Math.min(val[2]/5, 32)); },
          showEffectOn: "render",
          rippleEffect: { brushType:"stroke", scale:5, period:4 },
          itemStyle: { color: getAqiLevel(city.aqi).color, shadowBlur:12, shadowColor: getAqiLevel(city.aqi).color }
        }
      ]
    }, true);

    showCityInfoPanel(city);
    document.getElementById("breadcrumb").style.display = "block";
    document.getElementById("bc-current").textContent = cityName;
    animating = false;
  });
}

function showProvinceHighlight(center, provinceName, callback) {
  mapChart.setOption({
    series: [
      { data: getScatterData() },
      {
        name: "省份高亮",
        type: "effectScatter",
        coordinateSystem: "geo",
        data: [{ name: provinceName||"", value: [center[0], center[1], 1] }],
        symbolSize: 0,
        showEffectOn: "render",
        rippleEffect: { brushType:"stroke", scale:8, period:2, brushStyle:{color:"rgba(91,155,213,0.5)",opacity:0.7} },
        itemStyle: { color:"rgba(91,155,213,0.15)", borderColor:"rgba(91,155,213,0.7)", borderWidth:2 }
      }
    ]
  }, true);

  setTimeout(function() {
    callback();
  }, 1800);
}

function getScatterData() {
  return allCities.map(function(c) {
    return { name: c.name, value: [c.lon, c.lat, c.aqi] };
  }).filter(function(c) { return c.value[0] && c.value[1]; });
}

// ============ 城市信息面板 ============
function showCityInfoPanel(city) {
  var panel = document.getElementById("city-info-panel");
  var lv = getAqiLevel(city.aqi);
  document.getElementById("info-city-name").textContent = city.name;
  var aqiEl = document.getElementById("info-aqi-big");
  aqiEl.textContent = city.aqi;
  aqiEl.style.color = lv.color;
  document.getElementById("info-aqi-label").textContent = lv.label;
  document.getElementById("info-aqi-label").style.color = lv.color;
  document.getElementById("info-pm25").textContent = getLevelText(city.pm25);
  document.getElementById("info-pm10").textContent = getLevelText(city.pm10);
  document.getElementById("info-so2").textContent = getLevelText(city.so2);
  document.getElementById("info-time").textContent = city.time || "-";
  panel.classList.add("active");
}

function closeCityPanel() {
  document.getElementById("city-info-panel").classList.remove("active");
  mapChart.setOption({
    geo: { center: [105, 35], zoom: 1.2 },
    series: [{ data: getScatterData() }]
  }, true);
  document.querySelectorAll("#table-body tr").forEach(function(r){ r.classList.remove("active"); });
  document.getElementById("breadcrumb").style.display = "none";
}

function resetMap() { closeCityPanel(); }

// ============ 地图渲染 ============
function renderMap() {
  if (!mapChart) {
    var chartEl = document.getElementById("map-chart");
    if (!chartEl) { showError("地图容器不存在"); return; }
    if (typeof echarts === "undefined") { showError("ECharts 未加载"); return; }
    mapChart = echarts.init(chartEl);
  }

  var option = {
    backgroundColor: "#111d2f",
    title: { text: "全国城市 AQI 实时分布", left: "center", top: 10, textStyle: { color:"#8899aa", fontSize:14 } },
    tooltip: {
      trigger: "item",
      formatter: function(p) {
        if (p.value && p.value[2]) return p.name + "<br>AQI: " + p.value[2];
        return p.name;
      }
    },
    geo: {
      map: "china", roam: true, center: [105, 35], zoom: 1.2,
      itemStyle: { areaColor:"#162238", borderColor:"#1e3050", borderWidth:0.8 },
      emphasis: { itemStyle: { areaColor:"#1e4060" } }
    },
    visualMap: {
      min: 0, max: 300, left: "left", top: "bottom",
      text: ["高","低"], textStyle: { color:"#5a6a80" }, calculable: true,
      inRange: { color: ["#00c853","#ffeb3b","#ff9800","#f44336","#b71c1c","#7f0000"] }
    },
    series: [{
      name: "AQI", type: "scatter", coordinateSystem: "geo",
      data: getScatterData(),
      symbolSize: function(val) { return Math.max(6, Math.min(val[2]/8, 20)); },
      itemStyle: { opacity:0.85 },
      emphasis: { itemStyle: { borderColor:"#fff", borderWidth:1, shadowBlur:10 } }
    }]
  };

  mapChart.setOption(option, true);

  mapChart.on("click", function(params) {
    if (params.componentType === "series" && params.data && params.data.name) {
      var cityName = params.data.name;
      var city = null;
      for (var i = 0; i < allCities.length; i++) {
        if (allCities[i].name === cityName) { city = allCities[i]; break; }
      }
      if (city) {
        showCityInfoPanel(city);
        document.getElementById("search-input").value = cityName;
        document.querySelectorAll("#table-body tr").forEach(function(r){ r.classList.remove("active"); if(r.dataset.city===cityName) r.classList.add("active"); });
        document.getElementById("breadcrumb").style.display = "block";
        document.getElementById("bc-current").textContent = cityName;
      }
    }
  });

  window.addEventListener("resize", function() { if(mapChart) mapChart.resize(); });
}

// ============ 数据获取 ============
function fetchData() {
  document.getElementById("loading").style.display = "block";
  fetch("/api/realtime")
    .then(function(r) { return r.json(); })
    .then(function(cities) {
      document.getElementById("loading").style.display = "none";
      if (!Array.isArray(cities) || cities.length === 0) {
        showError("暂无数据，请稍后重试");
        return;
      }
      allCities = cities.map(function(c) {
        return {
          name: c.Area || c.CityName || c.city || c.name || "未知",
          aqi: parseInt(c.AQI || c.aqi || 0),
          lat: parseFloat(c.Latitude || c.lat || 0),
          lon: parseFloat(c.Longitude || c.lon || 0),
          pm25: c.PM2_5Level || c.pm25 || null,
          pm10: c.PM10Level || c.pm10 || null,
          so2: c.SO2Level || c.so2 || null,
          time: c.TimePoint || c.time || ""
        };
      }).filter(function(c) { return c.aqi > 0; });

      updateStats(allCities);
      renderMap();
      renderTable(allCities);
      document.getElementById("update-time").textContent = "更新时间: " + new Date().toLocaleTimeString("zh-CN");
    })
    .catch(function(e) {
      document.getElementById("loading").style.display = "none";
      showError("数据加载失败: " + e.message);
    });
}

// ============ 启动 ============
setupSearch();

fetch("china.json")
  .then(function(r) { return r.json(); })
  .then(function(geoJson) {
    echarts.registerMap("china", geoJson);
    fetchData();
  })
  .catch(function(e) {
    console.warn("中国地图加载失败，继续加载数据:", e.message);
    fetchData();
  });

setInterval(fetchData, 300000);
`;

// ===== Write files =====
fs.writeFileSync(path.join(publicDir, 'index.html'), html, 'utf8');
console.log('Wrote index.html:', path.join(publicDir, 'index.html'));

fs.writeFileSync(path.join(publicDir, 'app.js'), js, 'utf8');
console.log('Wrote app.js:', path.join(publicDir, 'app.js'));

// Verify JS syntax
try {
  new Function(js);
  console.log('JS syntax OK');
} catch(e) {
  console.error('JS syntax error:', e.message);
  process.exit(1);
}
`;