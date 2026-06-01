const fs = require('fs');
const filePath = 'C:\\Users\\ZIHAO\\WorkBuddy\\2026-05-31-01-58-53\\air-quality-website\\public\\index.html';

const CITY_PROVINCE_JSON = JSON.stringify({
  "郑州市":"河南","开封市":"河南","洛阳市":"河南","平顶山市":"河南","安阳市":"河南","鹤壁市":"河南","新乡市":"河南","焦作市":"河南","濮阳市":"河南","许昌市":"河南","漯河市":"河南","三门峡市":"河南","南阳市":"河南","商丘市":"河南","信阳市":"河南","周口市":"河南","驻马店市":"河南",
  "广州市":"广东","韶关市":"广东","深圳市":"广东","珠海市":"广东","汕头市":"广东","佛山市":"广东","江门市":"广东","湛江市":"广东","茂名市":"广东","肇庆市":"广东","惠州市":"广东","梅州市":"广东","汕尾市":"广东","河源市":"广东","阳江市":"广东","清远市":"广东","东莞市":"广东","中山市":"广东","潮州市":"广东","揭阳市":"广东","云浮市":"广东",
  "济南市":"山东","青岛市":"山东","淄博市":"山东","枣庄市":"山东","东营市":"山东","烟台市":"山东","潍坊市":"山东","济宁市":"山东","泰安市":"山东","威海市":"山东","日照市":"山东","临沂市":"山东","德州市":"山东","聊城市":"山东","滨州市":"山东","菏泽市":"山东",
  "南京市":"江苏","无锡市":"江苏","徐州市":"江苏","常州市":"江苏","苏州市":"江苏","南通市":"江苏","连云港市":"江苏","淮安市":"江苏","盐城市":"江苏","扬州市":"江苏","镇江市":"江苏","泰州市":"江苏","宿迁市":"江苏",
  "杭州市":"浙江","宁波市":"浙江","温州市":"浙江","嘉兴市":"浙江","湖州市":"浙江","绍兴市":"浙江","金华市":"浙江","衢州市":"浙江","舟山市":"浙江","台州市":"浙江","丽水市":"浙江",
  "成都市":"四川","自贡市":"四川","攀枝花市":"四川","泸州市":"四川","德阳市":"四川","绵阳市":"四川","广元市":"四川","遂宁市":"四川","内江市":"四川","乐山市":"四川","南充市":"四川","眉山市":"四川","宜宾市":"四川","广安市":"四川","达州市":"四川","雅安市":"四川","巴中市":"四川","资阳市":"四川",
  "武汉市":"湖北","黄石市":"湖北","十堰市":"湖北","宜昌市":"湖北","襄阳市":"湖北","鄂州市":"湖北","荆门市":"湖北","孝感市":"湖北","荆州市":"湖北","黄冈市":"湖北","咸宁市":"湖北","随州市":"湖北","恩施州":"湖北",
  "长沙市":"湖南","株洲市":"湖南","湘潭市":"湖南","衡阳市":"湖南","邵阳市":"湖南","岳阳市":"湖南","常德市":"湖南","张家界市":"湖南","益阳市":"湖南","郴州市":"湖南","永州市":"湖南","怀化市":"湖南","娄底市":"湖南","湘西州":"湖南",
  "石家庄市":"河北","唐山市":"河北","秦皇岛市":"河北","邯郸市":"河北","邢台市":"河北","保定市":"河北","张家口市":"河北","承德市":"河北","沧州市":"河北","廊坊市":"河北","衡水市":"河北",
  "太原市":"山西","大同市":"山西","阳泉市":"山西","长治市":"山西","晋城市":"山西","朔州市":"山西","晋中市":"山西","运城市":"山西","忻州市":"山西","临汾市":"山西","吕梁市":"山西",
  "沈阳市":"辽宁","大连市":"辽宁","鞍山市":"辽宁","抚顺市":"辽宁","本溪市":"辽宁","丹东市":"辽宁","锦州市":"辽宁","营口市":"辽宁","阜新市":"辽宁","辽阳市":"辽宁","盘锦市":"辽宁","铁岭市":"辽宁","朝阳市":"辽宁","葫芦岛市":"辽宁",
  "长春市":"吉林","吉林市":"吉林","四平市":"吉林","辽源市":"吉林","通化市":"吉林","白山市":"吉林","松原市":"吉林","白城市":"吉林","延边州":"吉林",
  "哈尔滨市":"黑龙江","齐齐哈尔市":"黑龙江","鸡西市":"黑龙江","鹤岗市":"黑龙江","双鸭山市":"黑龙江","大庆市":"黑龙江","伊春市":"黑龙江","佳木斯市":"黑龙江","七台河市":"黑龙江","牡丹江市":"黑龙江","黑河市":"黑龙江","绥化市":"黑龙江","大兴安岭地区":"黑龙江",
  "合肥市":"安徽","芜湖市":"安徽","蚌埠市":"安徽","淮南市":"安徽","马鞍山市":"安徽","淮北市":"安徽","铜陵市":"安徽","安庆市":"安徽","黄山市":"安徽","滁州市":"安徽","阜阳市":"安徽","宿州市":"安徽","六安市":"安徽","亳州市":"安徽","池州市":"安徽","宣城市":"安徽",
  "福州市":"福建","厦门市":"福建","莆田市":"福建","三明市":"福建","泉州市":"福建","漳州市":"福建","南平市":"福建","龙岩市":"福建","宁德市":"福建",
  "南昌市":"江西","景德镇市":"江西","萍乡市":"江西","九江市":"江西","新余市":"江西","鹰潭市":"江西","赣州市":"江西","吉安市":"江西","宜春市":"江西","抚州市":"江西","上饶市":"江西",
  "南宁市":"广西","柳州市":"广西","桂林市":"广西","梧州市":"广西","北海市":"广西","防城港市":"广西","钦州市":"广西","贵港市":"广西","玉林市":"广西","百色市":"广西","贺州市":"广西","河池市":"广西","来宾市":"广西","崇左市":"广西",
  "昆明市":"云南","曲靖市":"云南","玉溪市":"云南","保山市":"云南","昭通市":"云南","丽江市":"云南","普洱市":"云南","临沧市":"云南","楚雄州":"云南","红河州":"云南","文山州":"云南","西双版纳州":"云南","大理州":"云南","德宏州":"云南","怒江州":"云南","迪庆州":"云南",
  "贵阳市":"贵州","六盘水市":"贵州","遵义市":"贵州","安顺市":"贵州","毕节市":"贵州","铜仁市":"贵州","黔西南州":"贵州","黔东南州":"贵州","黔南州":"贵州",
  "西安市":"陕西","铜川市":"陕西","宝鸡市":"陕西","咸阳市":"陕西","渭南市":"陕西","延安市":"陕西","汉中市":"陕西","榆林市":"陕西","安康市":"陕西","商洛市":"陕西",
  "兰州市":"甘肃","嘉峪关市":"甘肃","金昌市":"甘肃","白银市":"甘肃","天水市":"甘肃","武威市":"甘肃","张掖市":"甘肃","平凉市":"甘肃","酒泉市":"甘肃","庆阳市":"甘肃","定西市":"甘肃","陇南市":"甘肃","临夏州":"甘肃","甘南州":"甘肃",
  "西宁市":"青海","海东市":"青海","海北州":"青海","黄南州":"青海","海南州":"青海","果洛州":"青海","玉树州":"青海","海西州":"青海",
  "呼和浩特市":"内蒙古","包头市":"内蒙古","乌海市":"内蒙古","赤峰市":"内蒙古","通辽市":"内蒙古","鄂尔多斯市":"内蒙古","呼伦贝尔市":"内蒙古","巴彦淖尔市":"内蒙古","乌兰察布市":"内蒙古","兴安盟":"内蒙古","锡林郭勒盟":"内蒙古","阿拉善盟":"内蒙古",
  "银川市":"宁夏","石嘴山市":"宁夏","吴忠市":"宁夏","固原市":"宁夏","中卫市":"宁夏",
  "乌鲁木齐市":"新疆","克拉玛依市":"新疆","吐鲁番市":"新疆","哈密市":"新疆","昌吉州":"新疆","博尔塔拉州":"新疆","巴音郭楞州":"新疆","阿克苏地区":"新疆","克孜勒苏州":"新疆","喀什地区":"新疆","和田地区":"新疆","伊犁州":"新疆","塔城地区":"新疆","阿勒泰地区":"新疆",
  "拉萨市":"西藏","日喀则市":"西藏","昌都市":"西藏","林芝市":"西藏","山南市":"西藏","那曲市":"西藏","阿里地区":"西藏",
  "海口市":"海南","三亚市":"海南","三沙市":"海南","儋州市":"海南",
  "北京市":"北京","天津市":"天津","上海市":"上海","重庆市":"重庆",
  "台北市":"台湾","高雄市":"台湾"
});

const PROVINCE_CENTER_JSON = JSON.stringify({
  "北京":[116.4,39.9],"天津":[117.2,39.1],"上海":[121.5,31.2],"重庆":[106.5,29.6],
  "河南":[113.6,33.6],"广东":[113.2,23.1],"山东":[117.0,36.6],"江苏":[118.7,32.0],
  "浙江":[120.1,30.2],"四川":[104.0,30.6],"湖北":[114.3,30.5],"湖南":[112.9,28.2],
  "河北":[114.5,38.0],"山西":[112.5,37.8],"辽宁":[122.9,41.8],"吉林":[125.3,43.8],
  "黑龙江":[126.6,45.7],"安徽":[117.2,31.8],"福建":[119.3,26.0],"江西":[115.8,28.6],
  "广西":[108.3,22.8],"云南":[102.7,25.0],"贵州":[106.7,26.6],"陕西":[108.9,34.2],
  "甘肃":[103.8,36.0],"青海":[101.7,36.6],"内蒙古":[112.0,40.8],"宁夏":[106.2,38.4],
  "新疆":[87.6,43.7],"西藏":[91.1,29.6],"海南":[110.3,20.0],"台湾":[121.0,23.7]
});

const css = `* { margin:0; padding:0; box-sizing:border-box; }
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
@media(max-width:768px) {
  .stats-row { grid-template-columns:repeat(3,1fr); }
  .header { flex-direction:column; gap:12px; }
  #map-chart { height:350px; }
  .city-info-panel { width:220px; right:12px; }
}`;

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>全国空气质量实时监测平台</title>
<script src="echarts.min.js"><\/script>
<style>${css}</style>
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
    <div class="stat-card"><div class="stat-label">良 (51-100)</div><div class="stat-value aqi-1" id="cnt-1">-</div><div class="stat-count" id="pct-1">-</div></div>
    <div class="stat-card"><div class="stat-label">轻度污染 (101-150)</div><div class="stat-value aqi-2" id="cnt-2">-</div><div class="stat-count" id="pct-2">-</div></div>
    <div class="stat-card"><div class="stat-label">中度污染 (151-200)</div><div class="stat-value aqi-3" id="cnt-3">-</div><div class="stat-count" id="pct-3">-</div></div>
    <div class="stat-card"><div class="stat-label">重度污染 (201-300)</div><div class="stat-value aqi-4" id="cnt-4">-</div><div class="stat-count" id="pct-4">-</div></div>
    <div class="stat-card"><div class="stat-label">严重污染 (&gt;300)</div><div class="stat-value aqi-5" id="cnt-5">-</div><div class="stat-count" id="pct-5">-</div></div>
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

<script>
var CITY_PROVINCE = ${CITY_PROVINCE_JSON};
var PROVINCE_CENTER = ${PROVINCE_CENTER_JSON};
var allCities = [];
var mapChart = null;
var chinaGeoJson = null;
var currentHighlightCity = null;
var animating = false;

function showError(msg) {
  var el = document.getElementById("error-msg");
  if (el) el.innerHTML = '<div class="error-box">' + msg + '</div>';
  console.error(msg);
}

function getAqiLevel(aqi) {
  var n = parseInt(aqi) || 0;
  if (n <= 50)  return { grade:0, label:'优', cls:'aqi-0', color:'#00c853' };
  if (n <= 100) return { grade:1, label:'良', cls:'aqi-1', color:'#ffeb3b' };
  if (n <= 150) return { grade:2, label:'轻度污染', cls:'aqi-2', color:'#ff9800' };
  if (n <= 200) return { grade:3, label:'中度污染', cls:'aqi-3', color:'#f44336' };
  if (n <= 300) return { grade:4, label:'重度污染', cls:'aqi-4', color:'#b71c1c' };
  return { grade:5, label:'严重污染', cls:'aqi-5', color:'#7f0000' };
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

function updateStats(data) {
  var counts = [0,0,0,0,0,0];
  data.forEach(function(c) { var g = getAqiLevel(c.aqi).grade; counts[g]++; });
  var total = data.length;
  for (var i = 0; i < 6; i++) {
    document.getElementById("cnt-" + i).textContent = counts[i];
    document.getElementById("pct-" + i).textContent = total > 0 ? Math.round(counts[i]/total*100) + "%" : "-";
  }
}

function renderTable(data) {
  var sorted = data.slice().sort(function(a,b){ return b.aqi - a.aqi; });
  var html = sorted.map(function(c, i) {
    var lv = getAqiLevel(c.aqi);
    var cname = (c.name || "").replace(/"/g, '&quot;');
    return '<tr data-city="' + cname + '" onclick="onCityRowClick(\'' + c.name.replace(/'/g, "\\'") + '\')">' +
      '<td>' + (i+1) + '</td>' +
      '<td>' + (c.name||'未知') + '</td>' +
      '<td><span class="aqi-badge ' + lv.cls + '">' + c.aqi + '</span></td>' +
      '<td>' + lv.label + '</td>' +
      '<td>' + getLevelText(c.pm25) + '</td>' +
      '<td>' + getLevelText(c.pm10) + '</td>' +
      '<td>' + getLevelText(c.so2) + '</td>' +
      '<td>' + (c.time||'-') + '</td>' +
      '</tr>';
  }).join('');
  document.getElementById('table-body').innerHTML = html;
}

function getScatterData() {
  return allCities.map(function(c) {
    return { name: c.name, value: [c.lon, c.lat, c.aqi] };
  }).filter(function(c) { return c.value[0] && c.value[1]; });
}

/* ========== 搜索功能 ========== */
var searchTimer = null;
var selectedSuggestionIdx = -1;

function setupSearch() {
  var input = document.getElementById('search-input');
  var sugBox = document.getElementById('search-suggestions');

  input.addEventListener('input', function() {
    clearTimeout(searchTimer);
    var q = this.value.trim();
    if (!q) { sugBox.classList.remove('active'); return; }
    searchTimer = setTimeout(function() {
      var matches = [];
      allCities.forEach(function(c) {
        if ((c.name||'').indexOf(q) >= 0 && matches.length < 8) matches.push(c.name);
      });
      if (matches.length === 0) { sugBox.classList.remove('active'); return; }
      sugBox.innerHTML = matches.map(function(m,i){
        return '<div data-idx="' + i + '" onclick="onSelectCity(\'' + m.replace(/'/g, "\\'") + '\')">' + m + '</div>';
      }).join('');
      sugBox.classList.add('active');
      selectedSuggestionIdx = -1;
    }, 200);
  });

  input.addEventListener('keydown', function(e) {
    var items = sugBox.querySelectorAll('div');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedSuggestionIdx = Math.min(selectedSuggestionIdx+1, items.length-1);
      items.forEach(function(it,i){ it.style.background = i===selectedSuggestionIdx?'#1e3050':''; });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedSuggestionIdx = Math.max(selectedSuggestionIdx-1, 0);
      items.forEach(function(it,i){ it.style.background = i===selectedSuggestionIdx?'#1e3050':''; });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedSuggestionIdx >= 0 && items[selectedSuggestionIdx]) {
        items[selectedSuggestionIdx].click();
      } else if (input.value.trim()) {
        onSelectCity(input.value.trim());
      }
    } else if (e.key === 'Escape') {
      sugBox.classList.remove('active');
    }
  });

  document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-box')) sugBox.classList.remove('active');
  });
}

function onSelectCity(cityName) {
  document.getElementById('search-suggestions').classList.remove('active');
  document.getElementById('search-input').value = cityName;
  locateCity(cityName);
}

function onCityRowClick(cityName) {
  if (!cityName) return;
  document.getElementById('search-input').value = cityName;
  locateCity(cityName);
}

/* ========== 地图定位动画 ========== */
function locateCity(cityName) {
  if (animating) return;
  var city = null;
  for (var i = 0; i < allCities.length; i++) {
    if (allCities[i].name === cityName) { city = allCities[i]; break; }
  }
  if (!city) { alert('未找到城市: ' + cityName); return; }
  if (!city.lon || !city.lat) { alert('该城市暂无坐标数据'); return; }

  animating = true;
  currentHighlightCity = city;

  var rows = document.querySelectorAll('#table-body tr');
  rows.forEach(function(r){ r.classList.remove('active'); if(r.dataset.city===cityName) r.classList.add('active'); });

  var province = CITY_PROVINCE[cityName] || '';
  var provinceCenter = province ? (PROVINCE_CENTER[province]||[105,35]) : [105,35];

  // 步骤1：缩放到全省视图
  mapChart.setOption({
    geo: { center: provinceCenter, zoom: 4.5 },
    series: [{ data: getScatterData() }]
  }, false);

  // 省份高亮闪烁
  showProvinceHighlight(provinceCenter, province, function() {
    // 步骤2：缩放到城市 + 波纹动画
    mapChart.setOption({
      geo: { center: [city.lon, city.lat], zoom: 8 },
      series: [
        { data: getScatterData() },
        {
          name: '高亮',
          type: 'effectScatter',
          coordinateSystem: 'geo',
          data: [{ name: city.name, value: [city.lon, city.lat, city.aqi] }],
          symbolSize: function(val) { return Math.max(12, Math.min(val[2]/6, 28)); },
          showEffectOn: 'render',
          rippleEffect: { brushType:'stroke', scale:4, period:4 },
          itemStyle: { color: getAqiLevel(city.aqi).color, shadowBlur:10, shadowColor: getAqiLevel(city.aqi).color }
        }
      ]
    }, true);

    showCityInfoPanel(city);
    document.getElementById('breadcrumb').style.display = 'block';
    document.getElementById('bc-current').textContent = cityName;
    animating = false;
  });
}

function showProvinceHighlight(center, provinceName, callback) {
  mapChart.setOption({
    series: [
      { data: getScatterData() },
      {
        name: '省份高亮',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        data: [{ name: provinceName||'', value: [center[0], center[1], 1] }],
        symbolSize: 0,
        showEffectOn: 'render',
        rippleEffect: { brushType:'stroke', scale:8, period:2 },
        itemStyle: { color:'rgba(91,155,213,0.25)', borderColor:'rgba(91,155,213,0.7)', borderWidth:2 }
      }
    ]
  }, true);

  mapChart.dispatchAction({ type:'showTip', seriesIndex:1, dataIndex:0 });
  setTimeout(function() {
    mapChart.dispatchAction({ type:'hideTip' });
    callback();
  }, 1800);
}

/* ========== 城市信息面板 ========== */
function showCityInfoPanel(city) {
  var panel = document.getElementById('city-info-panel');
  var lv = getAqiLevel(city.aqi);
  document.getElementById('info-city-name').textContent = city.name;
  var aqiEl = document.getElementById('info-aqi-big');
  aqiEl.textContent = city.aqi;
  aqiEl.style.color = lv.color;
  document.getElementById('info-aqi-label').textContent = lv.label;
  document.getElementById('info-aqi-label').style.color = lv.color;
  document.getElementById('info-pm25').textContent = getLevelText(city.pm25);
  document.getElementById('info-pm10').textContent = getLevelText(city.pm10);
  document.getElementById('info-so2').textContent = getLevelText(city.so2);
  document.getElementById('info-time').textContent = city.time || '-';
  panel.classList.add('active');
}

function closeCityPanel() {
  document.getElementById('city-info-panel').classList.remove('active');
  currentHighlightCity = null;
  mapChart.setOption({
    geo: { center: [105, 35], zoom: 1.2 },
    series: [{ data: getScatterData() }]
  }, true);
  document.querySelectorAll('#table-body tr').forEach(function(r){ r.classList.remove('active'); });
  document.getElementById('breadcrumb').style.display = 'none';
}

function resetMap() { closeCityPanel(); }

/* ========== 地图渲染 ========== */
function renderMap() {
  if (!mapChart) {
    var chartEl = document.getElementById('map-chart');
    if (!chartEl) { showError('地图容器不存在'); return; }
    if (typeof echarts === 'undefined') { showError('ECharts 未加载'); return; }
    mapChart = echarts.init(chartEl);
  }

  var option = {
    backgroundColor: '#111d2f',
    title: { text: '全国城市 AQI 实时分布', left: 'center', top: 10, textStyle: { color:'#8899aa', fontSize:14 } },
    tooltip: {
      trigger: 'item',
      formatter: function(p) {
        if (p.value && p.value[2]) return p.name + '<br>AQI: ' + p.value[2];
        return p.name;
      }
    },
    geo: {
      map: 'china',
      roam: true,
      center: [105, 35],
      zoom: 1.2,
      itemStyle: { areaColor:'#162238', borderColor:'#1e3050', borderWidth:0.8 },
      emphasis: { itemStyle: { areaColor:'#1e4060' } }
    },
    visualMap: {
      min: 0, max: 300,
      left: 'left', top: 'bottom',
      text: ['高','低'], textStyle: { color:'#5a6a80' },
      calculable: true,
      inRange: { color: ['#00c853','#ffeb3b','#ff9800','#f44336','#b71c1c','#7f0000'] }
    },
    series: [{
      name: 'AQI',
      type: 'scatter',
      coordinateSystem: 'geo',
      data: getScatterData(),
      symbolSize: function(val) { return Math.max(6, Math.min(val[2]/8, 20)); },
      itemStyle: { opacity:0.85 },
      emphasis: { itemStyle: { borderColor:'#fff', borderWidth:1, shadowBlur:10 } }
    }]
  };

  mapChart.setOption(option, true);

  mapChart.on('click', function(params) {
    if (params.componentType === 'series' && params.data && params.data.name) {
      var cityName = params.data.name;
      var city = null;
      for (var i = 0; i < allCities.length; i++) {
        if (allCities[i].name === cityName) { city = allCities[i]; break; }
      }
      if (city) {
        currentHighlightCity = city;
        showCityInfoPanel(city);
        document.getElementById('search-input').value = cityName;
        document.querySelectorAll('#table-body tr').forEach(function(r){ r.classList.remove('active'); if(r.dataset.city===cityName) r.classList.add('active'); });
        document.getElementById('breadcrumb').style.display = 'block';
        document.getElementById('bc-current').textContent = cityName;
      }
    }
  });

  window.addEventListener('resize', function() { if(mapChart) mapChart.resize(); });
}

/* ========== 数据获取 ========== */
function fetchData() {
  document.getElementById('loading').style.display = 'block';
  fetch('/api/realtime')
    .then(function(r) { return r.json(); })
    .then(function(cities) {
      document.getElementById('loading').style.display = 'none';
      if (!Array.isArray(cities) || cities.length === 0) {
        showError('暂无数据，请稍后重试');
        return;
      }
      allCities = cities.map(function(c) {
        return {
          name: c.Area || c.CityName || c.city || c.name || '未知',
          aqi: parseInt(c.AQI || c.aqi || 0),
          lat: parseFloat(c.Latitude || c.lat || 0),
          lon: parseFloat(c.Longitude || c.lon || 0),
          pm25: c.PM2_5Level || c.pm25 || null,
          pm10: c.PM10Level || c.pm10 || null,
          so2: c.SO2Level || c.so2 || null,
          time: c.TimePoint || c.time || ''
        };
      }).filter(function(c) { return c.aqi > 0; });

      updateStats(allCities);
      renderMap();
      renderTable(allCities);
      document.getElementById('update-time').textContent = '更新时间: ' + new Date().toLocaleTimeString('zh-CN');
    })
    .catch(function(e) {
      document.getElementById('loading').style.display = 'none';
      showError('数据加载失败: ' + e.message);
    });
}

/* ========== 启动 ========== */
setupSearch();

fetch('china.json')
  .then(function(r) { return r.json(); })
  .then(function(geoJson) {
    chinaGeoJson = geoJson;
    echarts.registerMap('china', geoJson);
    fetchData();
  })
  .catch(function(e) {
    showError('中国地图加载失败: ' + e.message);
    fetchData();
  });

setInterval(fetchData, 300000);
<\/script>
</body>
</html>`;

fs.writeFileSync(filePath, html, 'utf8');
console.log('Done: ' + filePath);
