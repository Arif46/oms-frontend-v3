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
                  <div class="dom">{{ format(d, 'd MMM') }}</div>
                </div>
              </th>
            </tr>
          </thead>

          <tbody v-if="users && users.length">
            <tr v-for="u in users" :key="u.id">
              <td class="user-col"><strong>{{ u.name }}</strong></td>

              <!-- ✅ Project-wise count pills. Click => show serial list. Hover => show serial list. -->
              <td
                v-for="(d, idx) in days"
                :key="u.id + '-' + idx"
                class="day-cell"
                :class="{ weekend: isWeekend(d) }"
                :style="cellStyle(u.id, d)"
              >
                <div class="cell-counts" v-if="cellProjectGroups(u.id, d).length">
                  <span
                    v-for="(g, gidx) in cellProjectGroups(u.id, d)"
                    :key="u.id + '-' + idx + '-' + g.project_id + '-' + gidx"
                    class="count-pill"
                    :class="{ active: isActivePill(u.id, d, g.project_id) }"
                    :style="{ borderBottomColor: g.color }"
                    v-tooltip="g.tooltip"
                    @click.stop="togglePill(u.id, d, g.project_id)"
                  >
                    {{ g.count }}
                  </span>
                </div>

                <!-- ✅ Click করলে serial list show হবে (same cell এর ভিতরেই) -->
                <div
                  class="task-popover"
                  v-if="activePillKey && activePillKey === pillKey(u.id, d, null)"
                  @click.stop
                >
                  <div class="popover-header">
                    <div class="title">
                      <span class="dot" :style="{ background: activePillColor }"></span>
                      <span class="name">{{ activePillProjectName }}</span>
                    </div>
                    <button class="btn-close-x" @click.stop="closePill()">×</button>
                  </div>

                  <ol class="task-list">
                    <li v-for="(t, i) in activePillTasks" :key="i">{{ t }}</li>
                  </ol>
                </div>
              </td>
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
  components: { MainLayout },
  data() {
    const today = new Date();
    return {
      startDate: today,
      daysToShow: 14,
      users: [],
      projects: [],
      items: [],

      // ✅ pill click state
      activePillKey: null,          // `${userId}|${YYYY-MM-DD}` => which cell is open
      activePillProjectId: null,    // which project is open in that cell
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
        d.setHours(12, 0, 0, 0);
        arr.push(d);
      }
      return arr;
    },
    projectById() {
      const m = {};
      (this.projects || []).forEach(p => { m[p.id] = p; });
      return m;
    },

    // key `${user_id}|YYYY-MM-DD` => { [project_id]: { color, project, tasks: [] } }
    taskIndex() {
      const map = {};
      (this.items || []).forEach(it => {
        const key = `${it.user_id}|${it.date}`;
        const p = this.projectById[it.project_id] || {};
        if (!map[key]) map[key] = {};
        if (!map[key][it.project_id]) {
          map[key][it.project_id] = {
            project_id: it.project_id,
            color: p.color || '#888',
            project: p.name || `Project ${it.project_id}`,
            tasks: [],
          };
        }
        if (it.task_name) map[key][it.project_id].tasks.push(it.task_name);
      });
      return map;
    },

    // ✅ active pill helpers
    activeCellObj() {
      if (!this.activePillKey || !this.activePillProjectId) return null;
      const cell = this.taskIndex[this.activePillKey];
      if (!cell) return null;
      return cell[this.activePillProjectId] || null;
    },
    activePillTasks() {
      const obj = this.activeCellObj;
      if (!obj) return [];
      // unique tasks
      return [...new Set(obj.tasks || [])];
    },
    activePillProjectName() {
      const obj = this.activeCellObj;
      return obj ? obj.project : '';
    },
    activePillColor() {
      const obj = this.activeCellObj;
      return obj ? obj.color : '#888';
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
          start_date: this.startISO,
          days: Math.max(1, Math.min(60, this.daysToShow)),
        };
        const res = await jq.get(url, q);

        this.users    = res.data.users || [];
        this.projects = res.data.projects || [];
        this.items    = res.data.items || [];

        // ✅ refresh করলে open popover close করে দাও (avoid wrong mapping)
        this.closePill();
      } catch (e) {
        this.alert(this.err_msg(e), 'error');
      } finally {
        ref.wait_me('.wait_area', 'hide');
      }
    },

    jumpToToday() {
      this.startDate = new Date();
    },

    format(d, pattern) {
      const pad = n => (n < 10 ? '0' + n : '' + n);
      if (pattern === 'EEE') return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()];
      if (pattern === 'd MMM') {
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

    

    // kept (not used now)
    cellTitle(userId, d) {
      const key = `${userId}|${this.toISO(d)}`;
      const cell = this.taskIndex[key];
      if (!cell) return '';
      const groups = Object.values(cell);
      const names = groups.map(g => g.project);
      return [...new Set(names)].join('\n');
    },

    // ✅ Serial-wise tooltip: "1. Task A\n2. Task B"

    serialTooltip(tasks) {
      const unique = [...new Set(tasks || [])];
      if (!unique.length) return '';
      return unique.map((t, i) => `${i + 1}. ${t}`).join('<br>');
    },

    // ✅ groups for cell (project wise)
    cellProjectGroups(userId, d) {
      const key = `${userId}|${this.toISO(d)}`;
      const cell = this.taskIndex[key];
      if (!cell) return [];

      return Object.values(cell).map(g => {
        const uniqueTasks = [...new Set(g.tasks || [])];
        return {
          project_id: g.project_id,
          project: g.project,
          color: g.color,
          count: uniqueTasks.length,
          tooltip: this.serialTooltip(uniqueTasks), // ✅ serial list on hover
        };
      });
    },

    // underline styling (unchanged)
    cellStyle(userId, d) {
      const key = `${userId}|${this.toISO(d)}`;
      const cell = this.taskIndex[key];
      if (!cell) return {};

      const groups = Object.values(cell);
      const colors = groups.map(g => g.color);
      if (colors.length === 1) return { borderBottom: `3px solid ${colors[0]}` };

      const layerH = 3, gap = 1;
      const layers = colors.map((c, idx) => {
        const from = 100 - (idx + 1) * (layerH + gap);
        const to   = from + layerH;
        return `linear-gradient(to bottom, transparent ${from}%, ${c} ${from}%, ${c} ${to}%, transparent ${to}%)`;
      }).reverse();

      return { backgroundImage: layers.join(',') };
    },

    // ✅ pill keys
    pillKey(userId, d, projectId) {
      // cell key is userId|date
      const cellKey = `${userId}|${this.toISO(d)}`;
      // for the popover we only need cellKey (one popover per cell)
      // projectId stored separately
      return projectId ? `${cellKey}|${projectId}` : cellKey;
    },

    // ✅ click logic
    togglePill(userId, d, projectId) {
      const cellKey = this.pillKey(userId, d, null);
      const pillKey = this.pillKey(userId, d, projectId);

      // same pill -> close
      if (this.activePillKey === cellKey && this.activePillProjectId === projectId) {
        this.closePill();
        return;
      }

      // open new
      this.activePillKey = cellKey;
      this.activePillProjectId = projectId;
    },
    closePill() {
      this.activePillKey = null;
      this.activePillProjectId = null;
    },
    isActivePill(userId, d, projectId) {
      const cellKey = this.pillKey(userId, d, null);
      return this.activePillKey === cellKey && this.activePillProjectId === projectId;
    },
  },

  created() {
    this.setup_urls();
    // ✅ click outside anywhere -> close
    // (this won't break your page, only closes popover)
    document.addEventListener('click', this.closePill);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.closePill);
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

.user-col { position: sticky; left: 0; background: #fafafa; min-width: 220px; z-index: 2; white-space: nowrap; }
.day-col, .day-cell { min-width: 120px; text-align: center; position: relative; }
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

/* ✅ pills */
.cell-counts{
  display: flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 0 6px;
}
.count-pill{
  display: inline-flex;
  min-width: 22px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 20px;
  justify-content: center;
  align-items: center;
  background: #fff;
  border: 1px solid #eee;
  border-bottom: 3px solid #888; /* dynamic color */
  cursor: pointer;
  user-select: none;
}
.count-pill.active{
  box-shadow: 0 2px 10px rgba(0,0,0,0.12);
  transform: translateY(-1px);
}

/* ✅ click popover */
.task-popover{
  position: absolute;
  top: 38px;
  left: 50%;
  transform: translateX(-50%);
  width: 260px;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.14);
  z-index: 9999;
  text-align: left;
  padding: 10px;
}
.popover-header{
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.popover-header .title{
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 13px;
}
.popover-header .dot{
  width: 10px;
  height: 10px;
  border-radius: 999px;
}
.btn-close-x{
  background: transparent;
  border: none;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  padding: 0 4px;
}
.task-list{
  margin: 0;
  padding-left: 18px;
  font-size: 12px;
  max-height: 190px;
  overflow: auto;
}
.task-list li{
  margin: 4px 0;
}
</style>
