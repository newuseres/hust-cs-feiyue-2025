<script setup lang="ts">
import { withBase } from 'vitepress'
import data from '../../../../data/cases-view.json'
</script>

<template>
  <main class="home-shell">
    <section class="hero-panel" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="hero-kicker"><span></span> HUST · CLASS OF 2025</div>
        <p class="hero-pretitle">华中科技大学 2025 届</p>
        <h1 id="hero-title">计算机方向<br>飞跃手册<span class="hero-period">。</span></h1>
        <p class="hero-intro">从喻家山下，走向更远的地方。<br>把走过的路留下，让后来的你多一点参考。</p>
        <div class="hero-actions">
          <a class="primary-action" :href="withBase('/applicants/')">浏览申请案例 <span aria-hidden="true">↗</span></a>
          <a class="text-action" :href="withBase('/guide/')">开始阅读指南 <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="campus-art" aria-hidden="true">
        <svg viewBox="0 0 480 460" fill="none">
          <defs>
            <pattern id="paper-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" stroke="#d5dfd5" stroke-width=".5"/></pattern>
            <clipPath id="art-clip"><rect x="0" y="0" width="480" height="460" rx="8"/></clipPath>
          </defs>
          <g clip-path="url(#art-clip)">
            <rect width="480" height="460" fill="#e9eee5"/>
            <rect width="480" height="460" fill="url(#paper-grid)"/>
            <circle cx="324" cy="133" r="73" fill="#d4dfb9"/>
            <path d="M-30 298C80 201 151 220 236 279S386 340 510 215V460H-30Z" fill="#c6d7c4"/>
            <path d="M-30 374C67 274 131 303 243 335S396 360 510 293V460H-30Z" fill="#739b80"/>
            <path d="M208 460L251 316H282L340 460" fill="#e1e6d9"/>
            <path d="M262 460L267 339" stroke="#a4b8a5" stroke-dasharray="9 12"/>
            <path d="M95 359V255M383 369V229M146 375V295M343 340V280" stroke="#244f43" stroke-width="6"/>
            <path d="M55 278L95 177L136 278Z" fill="#1f5e4a"/><path d="M53 303L95 220L138 303Z" fill="#2d7357"/>
            <path d="M337 258L383 136L430 258Z" fill="#184e40"/><path d="M333 288L383 192L434 288Z" fill="#21644d"/>
            <path d="M113 325L146 234L179 325Z" fill="#437c58"/><path d="M317 301L343 228L370 301Z" fill="#4a805f"/>
            <path d="M188 303V266H300V303M198 266V249H290V266" fill="#edf0e4" stroke="#355d4c" stroke-width="2"/>
            <path d="M205 299V277H215V299M228 299V277H238V299M251 299V277H261V299M274 299V277H284V299" stroke="#355d4c" stroke-width="2"/>
            <path d="M212 249L244 236L276 249" stroke="#355d4c" stroke-width="2"/>
            <path d="M54 69H111M54 80H88" stroke="#749481"/>
            <text x="54" y="106" fill="#36594a" font-size="11" font-family="monospace" letter-spacing="3">YUJIA HILL</text>
            <text x="363" y="425" fill="#edf2e6" font-size="12" font-family="monospace" letter-spacing="2">WUHAN</text>
          </g>
        </svg>
        <div class="art-caption"><span>喻家山下 · 森林校园</span><span>30° N / 114° E</span></div>
      </div>
    </section>

    <div class="edition-strip">
      <span><b>2025</b> 届申请记录</span><span><b>{{ data.cases.length }}</b> 份原始投稿</span>
      <span class="edition-note">不止一种背景，也不止一条路。</span>
      <a href="https://hustcsrun.gitbook.io/23fall/" target="_blank" rel="noreferrer">阅读 2023 版 <span aria-hidden="true">↗</span></a>
    </div>

    <section class="contribute-banner" style="margin-top: 28px"><div><span class="eyebrow">KEEP THE STORY GOING</span><h2>把你的经历，也留给后来的人。</h2><p>欢迎补充 2025 届案例，或为现有内容纠错。</p></div><a :href="withBase('/about/#如何贡献')">参与贡献 <span aria-hidden="true">↗</span></a></section>
  </main>
</template>
