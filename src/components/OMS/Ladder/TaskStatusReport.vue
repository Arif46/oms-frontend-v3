<template>
  <section class="report-wrap">
    <main-layout class="wait_area">
      <div class="breadcrumb-wrapper mb-3">
        <span class="text-secondary text-bold-600 pl-2"
          >Task<i class="bx bxs-right-arrow-alt"></i
        ></span>
        <span class="text-dark">Task Status Report</span>
      </div>
      <div class="card mb-3 box-shadow-unset">
          <div class="card-body" style="padding: 0.9rem;border-radius: 5px; background:#EFEFEF">
              <div class="form-row mt-1">
                  <div class="col-md-3 col-sm-6">
                    <flat-pickr class="form-control" v-model="filters.from_date"
                      placeholder="Select From Date">
                  </flat-pickr>
                  </div>
                  <div class="col-md-3 col-sm-6">
                    <flat-pickr class="form-control" v-model="filters.to_date"
                      placeholder="Select End Date">
                    </flat-pickr>
                  </div>
                  <div class="col-md-3 col-sm-6">
                      <treeselect v-model="filters.employee_id" :options="employeeList" placeholder="Select Employee" autocomplete="off"/>
                  </div>
                  <div class="col-md-2 col-sm-6">
                      <div class="form-row ">
                          <div class="col-md-6">
                              <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="fetchReport" style="background:#273144;color:#ffffff"><i
                                      class="fa fa-search"></i>
                                  Search</button>
                          </div>
                          <div class="col-md-6">
                              <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom"
                                  @click="clearSearchData()">Clear</button>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      <div class="card mb-2" >
          <div class="card">
            <div class="card-body">
              <!-- Table -->
              <div class="table-responsive">
                <table class="table table-bordered table-hover">
                  <thead>
                    <tr>
                      <!-- <th>#</th> -->
                      <th>Employee Name</th>
                      <th>Project Name</th>
                      <th>Assign Task</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(row, i) in rows" :key="i">
                      <!-- <td>{{ i + 1 }}</td> -->
                      <!-- Employee -->
                      <td v-if="row.show"
                          :rowspan="row.rowspan"
                          class="text-center align-middle font-weight-bold">
                        {{ row.employee_name }}
                      </td>
                      <!-- Project -->
                      <td v-if="row.show"
                          :rowspan="row.rowspan"
                          class="text-center align-middle">
                        {{ row.ladder_name }}
                      </td>

                      <td>{{ row.task_name }}</td>
                      <td>{{formatDate(row.start_time) }}</td>
                      <td>{{ formatDate(row.end_time) }}</td>

                      <td>
                        <b-badge :variant="statusVariant(row.stage)">
                          {{ row.stage }}
                        </b-badge>
                      </td>
                    </tr>

                    <tr v-if="!rows.length">
                      <td colspan="7" class="text-center">No data found</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
      </div>

    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";

export default {
  name: "TaskStatusReport",
  components: { MainLayout, Treeselect },

  data() {
    return {
      rows: [],
      filters: {
        from_date: "",
        to_date: "",
        employee_id: null
      },
      employeeList: []
    };
  },
  methods: {
    formatDate(dateTime) {
      if (!dateTime) return '';

      // "09-02-2026 07:37 AM" → "09-02-2026"
      const datePart = dateTime.split(' ')[0];

      // dd-mm-yyyy
      const [day, month, year] = datePart.split('-');

      const dateObj = new Date(year, month - 1, day);

      return dateObj.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    },
    async fetchReport() {
      if (!this.filters.from_date || !this.filters.to_date) {
        this.alert('Please select date range');
        return;
      }

      const jq = this.jq();
      const url = this.apiUrl("api/v1/client/ajax/task-status-report");
      this.wait_me('.wait_area');

      try {
        const res = await jq.get(url, this.filters);
        this.rows = this.prepareRows(res.data.rows || []);
      } catch (e) {
        this.alert(this.err_msg(e), 'error');
      } finally {
        this.wait_me('.wait_area', 'hide');
      }
    },
    prepareRows(data) {
      data.sort((a, b) => {
        if (a.employee_name !== b.employee_name) {
          return a.employee_name.localeCompare(b.employee_name);
        }
        if (a.ladder_name !== b.ladder_name) {
          return a.ladder_name.localeCompare(b.ladder_name);
        }
        return new Date(a.start_time) - new Date(b.start_time);
      });

      let map = {};
      data.forEach(r => {
        const key = r.employee_name + '|' + r.ladder_name;
        map[key] = (map[key] || 0) + 1;
      });

      let used = {};
      return data.map(r => {
        const key = r.employee_name + '|' + r.ladder_name;

        if (!used[key]) {
          used[key] = true;
          r.rowspan = map[key];
          r.show = true;
        } else {
          r.show = false;
        }
        return r;
      });
    },
    statusVariant(stage) {
        const map = {
          'Backlogs': 'danger',
          'Pending': 'warning',
          'In Process': 'info',
          'Completed': 'success',
          'Testing': 'primary',
          'Deployed': 'success'
        };

        return map[stage] || 'secondary';
    },
    clearSearchData() {
      this.filters.from_date = '';
      this.filters.to_date = '';
      this.filters.employee_id = null;
      this.rows = []; // table clear
    },
    getEmployees: async function () {
      let ref = this;
      let jq = ref.jq();
      try {
        let res = await jq.get(ref.apiUrl('api/v1/client/ajax/active_employee_list'));
        if (res.data.employees.length) {
          this.employeeList = res.data.employees.map(item => {
            return {
              id: item.user_id,
              label: `${item.first_name} ${item.last_name}`,
            }
          })
        }
      } catch (error) {
          this.alert(ref.err_msg(error), 'error')
      }
    }
  },

  mounted() {
    this.setup_urls();
    this.getEmployees();
  }
};
</script>

<style scoped>
.report-wrap {
  background: #fff;
  padding: 16px;
  border-radius: 8px;
}

.report-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.filters {
  display: flex;
  gap: 8px;
}

.table th {
  background: #f8f9fa;
  font-size: 13px;
}

.table td {
  font-size: 13px;
}
</style>
