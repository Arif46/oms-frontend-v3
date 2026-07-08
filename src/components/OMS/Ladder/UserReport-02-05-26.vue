<template>
    <section class="timeline-wrap">
      <main-layout class="wait-me">
        <h5 class="mb-2">User Tasks — Next {{ daysToShow }} Days</h5>
  
        <div class="controls mb-3">
          <label class="mr-2">Start:</label>
          <input type="date" v-model="startISO" class="form-control form-control-sm d-inline-block" style="width: 180px" />
          <label class="ml-3 mr-1">Days:</label>
          <input type="number" min="1" max="60" v-model.number="daysToShow" class="form-control form-control-sm d-inline-block" style="width: 90px" />
          <button class="btn btn-sm btn-label-secondary ml-2" @click="jumpToToday">Today</button>
          <button class="btn btn-sm btn-primary ml-2" @click="fetchData">Refresh</button>
        </div>
  
        <div class="table-scroller wait_area">
          <table class="table timeline-table">
            <thead>
              <tr>
                <th class="user-col">User</th>
                <th v-for="(d, idx) in days" :key="'h'+idx" class="day-col" :class="{ weekend: isWeekend(d) }">
                  <div class="date-label">
                    <div class="dow">{{ format(d, 'EEE') }}</div>
                    <!-- <div class="dom">{{ format(d, 'dd-MM-yyyy') }}</div> -->
                    <div class="dom">{{ format(d, 'd MMM') }}</div>
                  </div>
                </th>
              </tr>
            </thead>
  
            <tbody v-if="users && users.length">
              <tr v-for="u in users" :key="u.id">
                <td class="user-col"><strong>{{ u.name }}</strong></td>
                <td
                  v-for="(d, idx) in days"
                  :key="u.id + '-' + idx"
                  class="day-cell"
                  :class="{ weekend: isWeekend(d) }"
                  :style="cellStyle(u.id, d)"
                  :title="cellTitle(u.id, d)"
                />
              </tr>
            </tbody>
  
            <tbody v-else>
              <tr><td class="text-danger" :colspan="days.length + 1">No users found for this range.</td></tr>
            </tbody>
          </table>
        </div>
  
        <div class="legend mt-2" v-if="projects && projects.length">
          <span class="legend-item" v-for="p in projects" :key="p.id">
            <i class="legend-underline" :style="{ '--c': p.color || '#888' }"></i> {{ p.name }}
          </span>
        </div>
      </main-layout>
    </section>
  </template>
  
  <script>
  
  import MainLayout from "../Partials/MainLayout.vue";
  
  export default {
    name: 'UserMonthUnderlineReportDynamic',
    components: {
      MainLayout
    },
    data() {
      const today = new Date();
      return {
        startDate: today,
        daysToShow: 14,
        users: [],              // [{id, name}]
        projects: [],           // [{id, name, color}]
        items: [],              // [{user_id, date:'YYYY-MM-DD', project_id}]
      };
    },
  
    computed: {
      startISO: {
        get() { return this.toISO(this.startDate); },
        set(v) { this.startDate = v ? new Date(v) : new Date(); },
      },
      days() {
        const arr = [];
        for (let i = 0; i < Math.max(1, Math.min(60, this.daysToShow)); i++) {
          const d = new Date(this.startDate);
          d.setDate(d.getDate() + i);
          d.setHours(12, 0, 0, 0); // normalize
          arr.push(d);
        }
        return arr;
      },
      // Quick lookups
      projectById() {
        const m = {};
        (this.projects || []).forEach(p => { m[p.id] = p; });
        return m;
      },
      // key: `${user_id}|YYYY-MM-DD` => array of { color, project }
      taskIndex() {
        const map = {};
        (this.items || []).forEach(it => {
          const key = `${it.user_id}|${it.date}`;
          const p = this.projectById[it.project_id] || {};
          if (!map[key]) map[key] = [];
          map[key].push({ color: p.color || '#888', project: p.name || `Project ${it.project_id}` });
        });
        return map;
      },
    },
  
    methods: {
      async fetchData() {
        const ref = this;
        const jq  = ref.jq();
        const url = ref.apiUrl('api/v1/client/ajax/user_day_tasks');
  
        try {
          ref.wait_me('.wait_area');
          const q = {
            start_date: this.startISO,      // YYYY-MM-DD
            days: Math.max(1, Math.min(60, this.daysToShow)),
            // optional filters: user_id, project_id, include_all_users, etc.
          };
          const res = await jq.get(url, q);
  
          this.users    = res.data.users || [];
          this.projects = res.data.projects || [];
          this.items    = res.data.items || [];
        } catch (e) {
          this.alert(this.err_msg(e), 'error');
        } finally {
          ref.wait_me('.wait_area', 'hide');
        }
      },
  
      jumpToToday() {
        this.startDate = new Date();
      },
  
      // UI helpers
      // format(d, pattern) {
      //   const pad = n => (n < 10 ? '0' + n : '' + n);
      //   if (pattern === 'EEE') return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()];
      //   if (pattern === 'dd-MM-yyyy') return `${pad(d.getDate())}-${pad(d.getMonth()+1)}`;
      //   return d.toISOString();
      // },
      format(d, pattern) {
        const pad = n => (n < 10 ? '0' + n : '' + n);
        if (pattern === 'EEE') return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()];
        if (pattern === 'd MMM') {
          // e.g., "14 Aug" (force day-first order)
          return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(d);
        }
        if (pattern === 'dd-MM-yyyy') return `${pad(d.getDate())}-${pad(d.getMonth()+1)}-${d.getFullYear()}`;
        return d.toISOString();
      },
  
      toISO(d) {
        const pad = n => (n < 10 ? '0' + n : '' + n);
        return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
      },
      isWeekend(d) { const day = d.getDay(); return day === 0 || day === 6; },
  
      // Tooltip: list project names (unique), no counts
      cellTitle(userId, d) {
        const key = `${userId}|${this.toISO(d)}`;
        const arr = this.taskIndex[key];
        if (!arr) return '';
        const names = [...new Set(arr.map(x => x.project))];
        return names.join('\n');
      },
  
      // Underlines: one stripe per project color
      cellStyle(userId, d) {
        const key = `${userId}|${this.toISO(d)}`;
  
        const arr = this.taskIndex[key];
        if (!arr) return {};
        const colors = arr.map(x => x.color);
        if (colors.length === 1) return { borderBottom: `3px solid ${colors[0]}` };
  
        // stack stripes at cell bottom
        const layerH = 3, gap = 1;
        const layers = colors.map((c, idx) => {
          const from = 100 - (idx + 1) * (layerH + gap);
          const to   = from + layerH;
          return `linear-gradient(to bottom, transparent ${from}%, ${c} ${from}%, ${c} ${to}%, transparent ${to}%)`;
        }).reverse();
        return { backgroundImage: layers.join(',') };
      },
    },
  
    created() {
      this.setup_urls(); // your global helper
    },
    mounted() {
      this.fetchData();
    },
  };
  </script>
  
  <style scoped>
  .timeline-wrap { background: #fff; padding: 12px; border-radius: 6px; }
  .controls .form-control { display: inline-block; }
  
  .table-scroller { overflow-x: auto; border: 1px solid #eee; border-radius: 6px; }
  .timeline-table { margin: 0; table-layout: fixed; min-width: 1280px; }
  thead th, tbody td { vertical-align: middle; border: 1px solid #f0f0f0; }
  
  .user-col { position: sticky; left: 0; background: #fafafa; min-width: 220px; z-index: 1; white-space: nowrap; }
  .day-col, .day-cell { min-width: 120px; text-align: center; }
  .date-label { line-height: 1.1; padding: 6px 4px; }
  .date-label .dow { font-size: 12px; color: #888; }
  .date-label .dom { font-size: 13px; font-weight: 600; }
  
  .day-cell { height: 36px; background-clip: padding-box; }
  .weekend { background-color: #fcfcff; }
  
  .legend { font-size: 13px; }
  .legend-item { margin-right: 16px; }
  .legend-underline { display: inline-block; width: 26px; height: 0; border-bottom: 3px solid var(--c, #000); vertical-align: middle; margin-right: 6px; }
  .user-col {
    width: clamp(160px, 22vw, 260px);
    max-width: clamp(160px, 22vw, 260px);
  }
  </style>
  