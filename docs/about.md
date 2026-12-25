---
title: 关于我
date: 2026/12/25
hideComments: true
---

你好，我是 **orbisz** 👋

一名关注 **Java 后端、AI Agent / LLM 工程化、算法与系统架构** 的开发者，习惯把踩过的坑、读过的论文、折腾过的项目沉淀在这里。

> *Carpe diem.* — 写代码，也去看看世界。

---

## 我的旅途志

除了敲键盘，我也在一点点点亮中国地图。点击下面卡片可以直接逛逛我的**旅途足迹、城市相册与游玩路线**：

<div class="about-travel-card">
  <div class="about-travel-left">
    <div class="about-travel-title">📍 旅途志 · TravelMaps</div>
    <div class="about-travel-stats" v-if="loaded">
      已点亮 <strong>{{ litProvinceCount }}</strong> 个省份 · <strong>{{ litCityCount }}</strong> 座城市
    </div>
    <div class="about-travel-stats" v-else>
      记录每一座走过的城市、照片与路线
    </div>
  </div>
  <a class="about-travel-btn" href="http://139.224.208.225/travel/">进入旅途志 →</a>
</div>

---

## 在哪里找到我

- **GitHub**：[github.com/orbisz](https://github.com/orbisz)
- **CSDN**：[blog.csdn.net/hywzxy](https://blog.csdn.net/hywzxy)
- **留言交流**：欢迎前往 [留言板](/docs/message-board) 留个脚印

<script setup>
import { ref, onMounted } from 'vue'

const loaded = ref(false)
const litProvinceCount = ref(0)
const litCityCount = ref(0)

onMounted(async () => {
  if (typeof window === 'undefined') return
  try {
    const res = await fetch('/api/public/summary')
    const json = await res.json()
    if (json && json.code === '0' && json.data && json.data.statistics) {
      litProvinceCount.value = json.data.statistics.litProvinceCount || 0
      litCityCount.value = json.data.statistics.litCityCount || 0
      loaded.value = true
    }
  } catch {
    loaded.value = false
  }
})
</script>

<style scoped>
.about-travel-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin: 18px 0;
  padding: 20px 24px;
  border-radius: 14px;
  border: 1px solid #fde68a;
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  color: #78350f;
}

.about-travel-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 4px;
}

.about-travel-stats {
  font-size: 14px;
  opacity: 0.9;
}

.about-travel-btn {
  display: inline-block;
  padding: 9px 18px;
  border-radius: 9px;
  background: #f59e0b;
  color: #fff !important;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none !important;
  transition: background 0.15s ease;
}

.about-travel-btn:hover {
  background: #d97706;
}
</style>
