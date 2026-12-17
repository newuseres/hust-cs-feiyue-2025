<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import data from '../../../../data/cases-view.json'

const query = ref('')
const view = ref<'table' | 'cards'>('table')
onMounted(() => { if (window.matchMedia('(max-width: 767px)').matches) view.value = 'cards' })
const college = data.headers.find(h => h.startsWith('您的学院'))!
const gpa = data.headers.find(h => h === 'GPA/排名')!
const destination = data.headers.find(h => h === '最终去向')!
const columns = [college, gpa, destination]
const filtered = computed(() => {
  const q = query.value.toLocaleLowerCase()
  return data.cases.filter(c => !q || [c.id, (c as any).title || '', (c as any).searchText || '', ...Object.values(c.fields)].some(v => v.toLocaleLowerCase().includes(q)))
})
</script>

<template>
  <div class="case-browser">
    <div class="case-toolbar">
      <label class="case-search"><span aria-hidden="true">⌕</span><input v-model="query" type="search" placeholder="搜索原文，如 Purdue、科研、GPA…" aria-label="搜索申请案例原文"><button v-if="query" type="button" @click="query = ''" aria-label="清空案例搜索">清空</button></label>
      <div class="view-switch" role="group" aria-label="案例显示方式"><button type="button" :aria-pressed="view === 'table'" @click="view = 'table'">表格</button><button type="button" :aria-pressed="view === 'cards'" @click="view = 'cards'">卡片</button></div>
    </div>
    <p class="case-count" role="status" aria-live="polite">{{ query ? '匹配' : '共收录' }} <strong>{{ filtered.length }}</strong> 份投稿<span> · 按原始提交顺序</span></p>
    <div v-if="filtered.length === 0" class="case-empty"><h2>暂时没有找到相关案例</h2><p>试试原文中的其他词语，或清空搜索查看全部投稿。</p><button type="button" @click="query = ''">查看全部案例</button></div>
    <div v-else-if="view === 'table'" class="case-table-wrap" tabindex="0" role="region" aria-label="申请案例表格，可横向滚动">
      <table class="case-table"><thead><tr><th scope="col">案例编号</th><th v-for="h in columns" :key="h" scope="col">{{ h }}</th><th scope="col"><span class="sr-only">查看详情</span></th></tr></thead>
        <tbody><tr v-for="c in filtered" :key="c.id"><td><a :href="withBase(`/applicants/${c.id}.html`)" class="case-id">{{ c.id }}</a></td><td v-for="h in columns" :key="h"><span class="case-cell">{{ c.fields[h] }}</span></td><td><a class="case-open" :href="withBase(`/applicants/${c.id}.html`)" :aria-label="`阅读案例 ${c.id}`">阅读 <span aria-hidden="true">↗</span></a></td></tr></tbody>
      </table>
    </div>
    <div v-else class="case-grid">
      <article v-for="c in filtered" :key="c.id" class="case-card"><div class="case-card-top"><span>{{ c.id }}</span><span>2025</span></div><h2><a :href="withBase(`/applicants/${c.id}.html`)">{{ c.fields[destination] || (c as any).title || c.id }}</a></h2><dl><template v-for="h in [college, gpa]" :key="h"><dt>{{ h }}</dt><dd>{{ c.fields[h] }}</dd></template></dl><a class="case-card-link" :href="withBase(`/applicants/${c.id}.html`)">阅读原始案例 <span aria-hidden="true">→</span></a></article>
    </div>
  </div>
</template>
