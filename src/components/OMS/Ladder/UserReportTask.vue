<template>
  <section class="timeline-wrap">
      <main-layout class="wait-me">
        <h5 class="mb-2">User Tasks — Next 30 Days (Sample: 30 Users)</h5>
  
        <div class="controls mb-2">
          <label class="mr-2">Start:</label>
          <input type="date" v-model="startISO" class="form-control form-control-sm d-inline-block" style="width: 180px" />
          <button class="btn btn-sm btn-label-secondary ml-2" @click="jumpToToday">Today</button>
        </div>
  
        <div class="table-scroller">
          <table class="table timeline-table">
            <thead>
              <tr>
                <th class="user-col">User</th>
                <th
                  v-for="(d, idx) in days"
                  :key="'h'+idx"
                  class="day-col"
                  :class="{ weekend: isWeekend(d) }"
                >
                  <div class="date-label">
                    <div class="dow">{{ format(d, 'EEE') }}</div>
                    <div class="dom">{{ format(d, 'dd-MM-yyyy') }}</div>
                  </div>
                </th>
              </tr>
            </thead>
  
            <tbody>
              <tr v-for="u in users" :key="u.id">
                <td class="user-col">
                  <strong>{{ u.name }}</strong>
                </td>
  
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
          </table>
        </div>
  
        <div class="legend mt-2">
          <span class="legend-item"><i class="legend-underline" style="--c: #e74c3c"></i> Red</span>
          <span class="legend-item"><i class="legend-underline" style="--c: #3498db"></i> Blue</span>
          <span class="legend-item"><i class="legend-underline" style="--c: #27ae60"></i> Green</span>
          <span class="legend-item"><i class="legend-underline" style="--c: #9b59b6"></i> Purple</span>
          <span class="legend-item"><i class="legend-underline" style="--c: #f39c12"></i> Orange</span>
          <span class="legend-item"><i class="legend-underline" style="--c: #16a085"></i> Teal</span>
        </div>
      </main-layout>
  </section>
</template>

<script>

import MainLayout from "../Partials/MainLayout.vue";

export default {
  name: 'UserMonthUnderlineReport',
  components: {
    MainLayout
  },
  data() {
    const today = new Date();
    // --- Generate 30 users
    const users = genUsers(30);
    // --- Generate lots of colorful tasks across next 30 days
    const sampleTasks = genTasks(users);

    return {
      users,
      sampleTasks,
      startDate: today,
      daysToShow: 7 // Show 7 days by default,
    };
  },

  computed: {
    startISO: {
      get() {
        return this.toISO(this.startDate);
      },
      set(v) {
        this.startDate = v ? new Date(v) : new Date();
      },
    },

    days() {
      const arr = [];
      for (let i = 0; i < this.daysToShow; i++) {
        const d = new Date(this.startDate);
        d.setDate(d.getDate() + i);
        d.setHours(12, 0, 0, 0); // normalize
        arr.push(d);
      }
      return arr;
    },

    /**
     * Fast lookup:
     * key: `${user_id}|YYYY-MM-DD` => array of colors (multiple underlines)
     */
    taskIndex() {
      const map = {};
      this.sampleTasks.forEach(t => {
        const key = `${t.user_id}|${t.date}`;
        if (!map[key]) map[key] = [];
        map[key].push(t.color || '#e74c3c');
      });
      return map;
    },
  },

  methods: {
    // date formatting for headers
    format(dateObj, pattern) {
      const d = dateObj;
      const pad = n => (n < 10 ? '0' + n : '' + n);
      if (pattern === 'EEE') {
        return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()];
      }
      if (pattern === 'dd-MM-yyyy') {
        return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
      }
      return d.toISOString();
    },
    toISO(d) {
      const pad = n => (n < 10 ? '0' + n : '' + n);
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    },
    isWeekend(d) {
      const day = d.getDay();
      return day === 0 || day === 6;
    },
    cellTitle(userId, d) {
      const key = `${userId}|${this.toISO(d)}`;
      const colors = this.taskIndex[key];
      if (!colors) return '';
      return colors.length === 1 ? '1 task on this date' : `${colors.length} tasks on this date`;
    },
    cellStyle(userId, d) {
      const key = `${userId}|${this.toISO(d)}`;
      const colors = this.taskIndex[key];
      if (!colors) return {};
      if (colors.length === 1) {
        return { borderBottom: `3px solid ${colors[0]}` };
      }
      // multiple stripes stacked at bottom
      const layerH = 3, gap = 1;
      const layers = colors.map((c, idx) => {
        const from = 100 - (idx + 1) * (layerH + gap);
        const to   = from + layerH;
        return `linear-gradient(to bottom, transparent ${from}%, ${c} ${from}%, ${c} ${to}%, transparent ${to}%)`;
      }).reverse();
      return { backgroundImage: layers.join(',') };
    },
    jumpToToday() {
      this.startDate = new Date();
    },
  },
};

/* ---------- helpers & generators ---------- */

const COLOR_PALETTE = [
  '#e74c3c', // red
  '#3498db', // blue
  '#27ae60', // green
  '#9b59b6', // purple
  '#f39c12', // orange
  '#16a085', // teal
  '#e67e22', // carrot
  '#2ecc71', // emerald
  '#1abc9c', // turquoise
  '#34495e', // wet asphalt
  '#8e44ad', // wisteria
  '#2c3e50', // midnight blue
];

/** Make N users: { id, name } */
function genUsers(n) {
  const arr = [];
  for (let i = 1; i <= n; i++) {
    const label = String(i).padStart(2, '0');
    arr.push({ id: i, name: `User ${label}` });
  }
  return arr;
}

/** 'YYYY-MM-DD' for "today + offsetDays" */
function offsetISO(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const pad = n => (n < 10 ? '0' + n : '' + n);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Generate colorful sample tasks:
 * - For each user, schedule tasks on several offsets within next 30 days
 * - Some users get multiple tasks on the same day (shows stacked underlines)
 */
function genTasks(users) {
  const tasks = [];
  users.forEach(u => {
    const base = u.id % 7; // stagger per user
    // per-user offsets (some will exceed 30; we filter)
    const offs = [1, 3, 6, 9, 12, 15, 20, 25].map(x => x + base);

    offs.forEach((off, idx) => {
      if (off <= 30) {
        tasks.push({
          user_id: u.id,
          date: offsetISO(off),
          color: COLOR_PALETTE[(u.id + idx) % COLOR_PALETTE.length],
        });
      }
    });

    // add double (or triple) bookings to demo multiple underlines
    if (u.id % 4 === 0) {
      const off = 10 + base;
      if (off <= 30) {
        tasks.push({ user_id: u.id, date: offsetISO(off), color: COLOR_PALETTE[(u.id + 99) % COLOR_PALETTE.length] });
        tasks.push({ user_id: u.id, date: offsetISO(off), color: COLOR_PALETTE[(u.id + 19) % COLOR_PALETTE.length] });
      }
    }
    if (u.id % 9 === 0) {
      const off = 18 + base;
      if (off <= 30) {
        tasks.push({ user_id: u.id, date: offsetISO(off), color: COLOR_PALETTE[(u.id + 5) % COLOR_PALETTE.length] });
        tasks.push({ user_id: u.id, date: offsetISO(off), color: COLOR_PALETTE[(u.id + 6) % COLOR_PALETTE.length] });
        tasks.push({ user_id: u.id, date: offsetISO(off), color: COLOR_PALETTE[(u.id + 7) % COLOR_PALETTE.length] });
      }
    }
  });
  return tasks;
}
</script>

<style scoped>
.timeline-wrap { background: #fff; padding: 12px; border-radius: 6px; }
.controls .form-control { display: inline-block; }

.table-scroller {
  overflow-x: auto;
  border: 1px solid #eee;
  border-radius: 6px;
}

.timeline-table {
  margin: 0;
  table-layout: fixed;
  min-width: 1280px;
}

thead th, tbody td {
  vertical-align: middle;
  border: 1px solid #f0f0f0;
}

.user-col {
  position: sticky;
  left: 0;
  background: #fafafa;
  min-width: 220px;
  z-index: 1;
  white-space: nowrap;
}

.day-col, .day-cell {
  min-width: 120px;
  text-align: center;
}

.date-label {
  line-height: 1.1;
  padding: 6px 4px;
}

.date-label .dow { font-size: 12px; color: #888; }
.date-label .dom { font-size: 13px; font-weight: 600; }

.day-cell {
  height: 36px;
  background-clip: padding-box;
}

.weekend {
  background-color: #fcfcff;
}

.legend { font-size: 13px; }
.legend-item { margin-right: 16px; }
.legend-underline {
  display: inline-block;
  width: 26px;
  height: 0;
  border-bottom: 3px solid var(--c, #000);
  vertical-align: middle;
  margin-right: 6px;
}
</style>
