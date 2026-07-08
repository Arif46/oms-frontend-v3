<template>
  <section class="report-wrap">
    <main-layout class="wait_area">
      <div class="card" style="background:#FFF;padding:16px;">
        <h5 class="mb-3">User → Project Last Deadlines</h5>

         <div class="card" style="background:#EFEFEF;padding:16px;">
            <div class="row align-items-end">
              <div class="col-md-3 mb-2">
                <label>User</label>
                <select class="form-control" v-model="filters.user_id">
                  <option :value="null">All</option>
                  <option v-for="u in userOptions" :key="u.id" :value="u.id">{{ u.name }}</option>
                </select>
              </div>

              <div class="col-md-3 mb-2">
                <label>Date range</label>
                <flat-pickr class="form-control" v-model="filters.range" :config="pickrCfg" placeholder="dd-mm-YYYY to dd-mm-YYYY" />
              </div>

              <div class="col-md-3 mb-2">
                <label>&nbsp;</label>
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" v-model="filters.only_overdue" id="onlyOverdue">
                  <label class="form-check-label" for="onlyOverdue">Only overdue</label>
                </div>
              </div>

              <div class="col-md-3 mb-2 text-right">
                <button class="btn btn-label-secondary btn-sm mr-2" @click="resetFilters()">Reset</button>
                <button class="btn btn-primary btn-sm" @click="fetchReport()">Filter</button>
              </div>
            </div>
          </div>

        <div v-if="!rows || rows.length === 0" class="text-danger">No data found.</div>

        <div v-else class="table-responsive">
          <table class="table table-sm">
            <thead class="table-light">
              <tr>
                <th style="min-width:220px;">User</th>
                <th>Project</th>
                <th class="text-right">Total Tasks</th>
                <th class="text-right">Overdue</th>
                <th class="text-right">Last Deadline</th>
                <th>Status</th>
              </tr>
            </thead>

            <!-- single tbody keeps markup simple -->
            <tbody>
              <template v-for="u in rows">
                <tr
                  v-for="(p, i) in u.projects"
                  :key="u.user_id + '-' + p.project_id"
                >
                  <!-- rowspan to show user once across their projects -->
                  <td v-if="i === 0" :rowspan="u.projects.length" class="align-middle">
                    <strong>{{ u.user_name }}</strong><br />
                    <small class="text-muted">
                      Overall last: {{ fmtDT(u.overall_last_deadline) || '—' }}
                    </small>
                  </td>

                  <td>{{ p.project_name }}</td>
                  <td class="text-right">{{ p.total_tasks }}</td>
                  <td class="text-right" :class="p.overdue_tasks > 0 ? 'text-danger' : ''">
                    {{ p.overdue_tasks }}
                  </td>
                  <td class="text-right">
                    {{ fmtDT(p.last_deadline) || '—' }}
                  </td>
                  <td>
                    <span v-if="isOverdue(p.last_deadline)" class="badge bg-danger">Overdue</span>
                    <span v-else-if="p.last_deadline" class="badge bg-success">Upcoming</span>
                    <span v-else class="badge bg-secondary">No deadline</span>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>

import MainLayout from "../Partials/MainLayout.vue";

export default {
  name: 'ReportSample',
  components: {
    MainLayout
  },
  data() {
    return {
      // SAMPLE DATA — replace with API result later
      rows: null,
      userOptions: [], // optional: preload users here if you want a dropdown
      filters: {
        user_id: null,
        range: null,          // "dd-mm-YYYY to dd-mm-YYYY"
        only_overdue: false,
      },
      pickrCfg: {
        mode: 'range',
        dateFormat: 'd-m-Y',
      },
    };
  },
  methods: {
    fmtDT(dt) {
      if (!dt) return null;
      try {
        // dt is "YYYY-mm-dd HH:ii:ss"
        const d = new Date(dt.replace(' ', 'T'));
        return d.toLocaleString();
      } catch {
        return dt;
      }
    },
    isOverdue(dt) {
      if (!dt) return false;
      return new Date(dt.replace(' ', 'T')).getTime() < Date.now();
    },
    resetFilters() {
      this.filters.user_id = null;
      this.filters.range = null;
      this.filters.only_overdue = false;
      this.fetchReport();
    },
    async fetchReport() {
      const ref = this;
      const jq  = ref.jq();
      const url = ref.apiUrl('api/v1/client/ajax/user_project_deadline_report');

      try {
        ref.wait_me('.wait_area');
        const q = {
          user_id: ref.filters.user_id,
          range: ref.filters.range,
          only_overdue: ref.filters.only_overdue ? 1 : 0,
        };
        const res = await jq.get(url, q);
        this.rows = res.data.users || [];
      } catch (e) {
        this.alert(this.err_msg(e), 'error');
      } finally {
        ref.wait_me('.wait_area', 'hide');
      }
    },
  },
  created() {
    this.setup_urls();
  },
  mounted() {
    this.fetchReport();
  }
};
</script>

<style scoped>
.badge { font-weight: 500; }
.text-right { text-align: right; }
.report-wrap :deep(.table thead th) {
  white-space: nowrap;
}
</style>
