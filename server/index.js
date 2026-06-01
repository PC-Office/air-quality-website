const express = require("express");
const https = require("https");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.static(path.join(__dirname, "..", "public")));

// 代理CNEMC API，避免跨域问题
function proxyGet(apiPath, res) {
  const options = {
    hostname: "air.cnemc.cn",
    port: 18007,
    path: apiPath,
    method: "GET",
    rejectUnauthorized: false,
    headers: { "User-Agent": "Mozilla/5.0" }
  };
  https.get(options, (r) => {
    let body = "";
    r.setEncoding("utf8");
    r.on("data", (chunk) => { body += chunk; });
    r.on("end", () => {
      try {
        const data = JSON.parse(body);
        res.json(data);
      } catch (e) {
        res.status(502).json({ error: "解析数据失败: " + e.message, raw: body.substring(0, 500) });
      }
    });
  }).on("error", (e) => {
    res.status(502).json({ error: "请求CNEMC失败: " + e.message });
  });
}

// 健康检查
app.get("/api/health", (req, res) => {
  res.json({ ok: true, source: "air.cnemc.cn:18007", time: new Date().toISOString() });
});

// 全国实时AQI
app.get("/api/realtime", (req, res) => {
  proxyGet("/CityData/GetAllCityRealTimeAQIModels", res);
});

// 全国日报AQI
app.get("/api/daily", (req, res) => {
  proxyGet("/CityData/GetAllCityDayAQIModels", res);
});

// 单个城市详情
app.get("/api/city", (req, res) => {
  const name = req.query.name;
  if (!name) return res.status(400).json({ error: "缺少 name 参数" });
  proxyGet("/CityData/GetAQIDataPublishLive?cityName=" + encodeURIComponent(name), res);
});

// 省份列表
app.get("/api/provinces", (req, res) => {
  proxyGet("/CityData/GetProvince", res);
});

// 某省份下城市列表
app.get("/api/cities-by-province", (req, res) => {
  const pid = req.query.id;
  if (!pid) return res.status(400).json({ error: "缺少 id 参数" });
  proxyGet("/CityData/GetCitiesByPid?id=" + pid, res);
});

app.listen(PORT, () => {
  console.log("Server running: http://localhost:" + PORT);
  console.log("Data source: air.cnemc.cn:18007");
  console.log("Health check: http://localhost:" + PORT + "/api/health");
});
