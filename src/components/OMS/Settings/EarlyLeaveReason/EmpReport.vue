<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600"
            >Leave <i class="bx bx-chevron-right"></i
          ></span>
          <span class="text-dark">Leave Report</span>
        </div>
        <div class="card" style="background:#EFEFEF">
          <div class="row">
            <div class="col-md-12"></div>
            <div class="col-md-12 card-body">
              <div class="row" v-if="!is_own">
                  <div class="row" style="padding-top: 15px;">
                <div class="col-md-3 text-center" v-if="attendance_list.length && attendance_list[0]">
                  <h5>Name({{ attendance_list[0].employee.first_name }})</h5>
                  <h5>EmpID({{ attendance_list[0].employee_id }})</h5>
                </div>
  
                <div class="col-md-2 text-center">
                  <h5>Allowance ({{ company.days }})</h5>
                </div>
                <div class="col-md-2 text-center">
                  <h5>Leave ({{ total_leave }})</h5>
                </div>
                
                <div class="col-md-2 text-center">
                  <h5>Absent ({{ total_absent }})</h5>
                </div>
  
                <div class="col-md-2 text-center"><h5>Balance ({{getTotalLeaveT(company.days, total_leave, total_absent)}})</h5></div>
              </div>
              </div>
              <div v-else>
                <div class="col-md-4 text-center">
                  <h5>Total Leave ({{ company.days }})</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div class="card" style="background:#EFEFEF;padding:10px; margin-top:20px">
          <div class="row">
            <div class="col-md-12" style="margin-left: -18px;">
              <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">
                Leave History
              </h5>
            </div>
  
            <div class="col-md-6 card-body">
              <div class="text-nowrap" v-if="is_own">
                <table class="table wait-me">
                  <thead class="table-light">
                    <tr>
                      <th width="2%">SL#</th>
                      <th>Employee</th>
                      <th>Emp ID</th>
                      <th>Office</th>
                      <th class="text-center">Allowance</th>
                      <th class="text-center">Leave/Absent</th>
                      <th>Get Leave</th>
                      <th>Leave Dates</th>
                      <th>Active</th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0 d-font-size">
                    <tr v-if="attendance_list === null">
                      <td class="text-center text-warning" colspan="6">
                        Loading data...
                      </td>
                    </tr>
                    <tr v-else-if="attendance_list && !attendance_list.length">
                      <td class="text-center text-danger" colspan="6">
                        Found no data
                      </td>
                    </tr>
                    <tr
                      v-else
                      v-for="(item, index) in attendance_list"
                      :key="index"
                    >
                      <td class="align-middle">
                        {{ index + pagination.slOffset }}
                      </td>
                      <td>{{ item.employee ? item.employee.first_name : "" }}</td>
                      <td>
                        {{ item.employee ? item.employee.employee_code : 0 }}
                      </td>
                      <td>{{ item.office ? item.office.name : "" }}</td>
                      <td>{{ company ? company.days : 0 }}</td>
                      <td>{{ item.attendance_count }}</td>
                      <td>
                        {{ getLeaveAllow(company.days, item.attendance_count) }}
                      </td>
                      <td>{{ item.attendance_datetime }}</td>
                      <td>
                        <div class="icon-hover">
                          <router-link :to="`/hr/emp/leave-report/${hash_id(item.user_id)}`">
                            <i class="fa fa-eye text-blue"></i>
                            </router-link>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div v-if="attendance_list">
                  <b-pagination
                    class="mt-2 mb-3"
                    size="sm"
                    align="right"
                    v-model="paginate_data.currentPage"
                    pills
                    :per-page="paginate_data.perPage"
                    :total-rows="paginate_data.totalRows"
                    @input="getListData"
                  >
                  </b-pagination>
                </div>
              </div>
  
              <div v-else class="text-nowrap">
               <table class="table wait-me">
                  <thead class="table-light">
                    <tr>
                      <th  style="text-align:center" width="2%">SL#</th>
                      <th  style="text-align:center">Start Date</th>
                      <th  style="text-align:center">End Date</th>
                      <th  style="text-align:center">Total Days</th>
                      <th class="text-center">Leave Type</th>
                      <th class="text-center">Description</th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0">
                    <tr v-if="attendance_list === null">
                      <td class="text-center text-warning" colspan="6">
                        Loading data...
                      </td>
                    </tr>
                    <tr v-else-if="attendance_list && !attendance_list.length">
                      <td class="text-center text-danger" colspan="6">
                        Found no data
                      </td>
                    </tr>
                    <tr
                      v-else
                      v-for="(item, index) in attendance_list"
                      :key="index"
                    >
                      <td class="align-middle" style="text-align:center">
                        {{ index + pagination.slOffset }}
                      </td>
                      <td  style="text-align:center" ><span v-if="item.attendance_type == 'On Leave' && item.leave_appllication"> {{item.leave_appllication.start_date}}</span> <span v-else>{{item.attendance_date}}</span></td>
                     <td  style="text-align:center"><span v-if="item.attendance_type == 'On Leave'"> {{item.leave_appllication.end_date}}</span> <span v-else>{{item.attendance_date}}</span></td>
  
                     <td  style="text-align:center"><span v-if="item.attendance_type == 'On Leave' && item.leave_appllication"> {{getDaysBetween(item.leave_appllication.start_date,item.leave_appllication.end_date)}}</span> <span v-else>1</span></td>
  
                       <td  style="text-align:center"><span v-if="item.attendance_type == 'On Leave'">{{item.leave_appllication.leave_type.name}} </span> <span v-else>Absent</span></td>
                       <td  style="text-align:center"><div   v-if="item.attendance_type == 'On Leave'" style="width: 200px; overflow:auto; height: 50px;"> <span v-html="cn(item.leave_appllication, 'reason_for_leave', 'No reason specified.')"></span></div> <div v-else>N/A</div></td>
                      
                    </tr>
                  </tbody>
                </table>
                <div v-if="attendance_list">
                  <b-pagination
                    class="mt-2 mb-3"
                    size="sm"
                    align="right"
                    v-model="paginate_data.currentPage"
                    pills
                    :per-page="paginate_data.perPage"
                    :total-rows="paginate_data.totalRows"
                    @input="getListData"
                  >
                  </b-pagination>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </main-layout>
  </section>
</template>
<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import Swal from "sweetalert2";
import { BFormCheckbox } from "bootstrap-vue";
import SidebarModal from "../../SidebarModal.vue";
import EarlyLeaveType from "./EarlyLeaveType.vue";

export default {
  name: "EarlyLeaveReason",
  metaInfo: {
    titleTemplate: "%s | Early Leave Reasons",
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
    SidebarModal,
    EarlyLeaveType,
  },
  data() {
    return {
      listData: null,
      attendance_list: "",
      paginate_data: null,
      company: "",
      total_absent: 0,
      total_leave: 0,
      is_own: false,
    };
  },
  computed: {},
  created: function () {
    this.setup_urls();
  },
  mounted: function () {
    this.getListData();
  },
  methods: {
      getDaysBetween(start_date, end_date) {
        if (start_date) {
          const startDate = new Date(start_date);
          const endDate = new Date(end_date);
          // Calculate the time difference in milliseconds
          const timeDifference = endDate - startDate;
          // Convert time difference from milliseconds to days and add 1 to include both start and end dates
          const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));
          return daysDifference;
        }
    },
    getLeaveAllow: function (total, leave) {
      if (leave){
        return total - leave;
      }else{
        return 0
      }
      
    },
    getTotalLeaveT: function (total, leave, absent) {
      if(total - (leave + absent)){

        return total - (leave + absent);
      }else{
        return 0
      }
    },

    getListData: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_leave_report");
      let jq = ref.jq();

      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url);
        if (res.data) {
          this.attendance_list = res.data.attendance_list.data;
          this.paginate_data = res.data.attendance_list;
          this.total_absent = res.data.total_absent;
          this.total_leave = res.data.total_leave;
          this.company = res.data.company;
          this.is_own = res.data.is_own;
          console.log("company", this.company);
        }
        console.log("report", res.data);
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },
  },
};
</script>
<style scoped></style>
