<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600"
            >HR <i class="bx bx-chevron-right"></i
          ></span>
           <span class="text-primary">
          <router-link to="/hr/emp/leave-report">Leave</router-link>
          <i class="bx bx-chevron-right"></i>
        </span>
          <span class="text-dark">Leave Report Details</span>
        </div>
        <div class="card">
          <div class="row">
            <div class="col-md-12"></div>
            <div class="col-md-12 card-body">
              <div class="row">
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
          </div>
        </div>
  
        <div class="card" style="margin-top: 15px;background:#EFEFEF;padding:10px">
          <div class="row">
            <div class="col-md-12" style="margin-left: -18px;">
              <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">
                Leave History
              </h5>
            </div>
  
            <div class="col-md-6 card-body">
            
  
               <div class="text-nowrap">
                <table class="table wait-me">
                  <thead class="table-light">
                    <tr>
                      <th width="2%">SL#</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th class="text-center">Total Days</th>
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
                      <td class="align-middle">
                        {{ index + pagination.slOffset }}
                      </td>
                      <!-- <td><span v-if="item.attendance_type == 'On Leave'"> {{item.leave_appllication.start_date}}</span> <span v-else>{{item.attendance_date}}</span></td>
                     <td><span v-if="item.attendance_type == 'On Leave'"> {{item.leave_appllication.end_date}}</span> <span v-else>{{item.attendance_date}}</span></td> -->
                     <td><span v-if="item.attendance_type == 'On Leave' && item.leave_appllication"> {{formatDateR(item.leave_appllication.start_date)}}</span> <span v-else>{{formatDateR(item.attendance_date)}}</span></td>
                     <td><span v-if="item.attendance_type == 'On Leave' && item.leave_appllication"> {{formatDateR(item.leave_appllication.end_date)}}</span> <span v-else>{{formatDateR(item.attendance_date)}}</span></td>
  
                     <td class="text-center"><span v-if="item.attendance_type == 'On Leave' && item.leave_appllication"> {{getDaysBetween(item.leave_appllication.start_date,item.leave_appllication.end_date)}}</span> <span v-else>1</span></td>
  
                       <td class="text-center"><span v-if="item.attendance_type == 'On Leave' && item.leave_appllication">{{item.leave_appllication.leave_type.name}} </span><span v-else>Absent</span></td>
                       <td><div   v-if="item.attendance_type == 'On Leave'" style="width: 200px; overflow:auto; height: 50px;"> <span v-html="cn(item.leave_appllication, 'reason_for_leave', 'No reason specified.')"></span></div> <div v-else>N/A</div></td>
                      
                    </tr>
                  </tbody>
                </table>
                <div v-if="attendance_list">
                  <b-pagination
                    class="mt-1 mr-1"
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
      emp_att_id: null
    };
  },
  computed: {},
  created: function () {
    this.setup_urls();
      if (typeof this.hash_id(this.$route.params.id, false)[0] === "undefined") {
            this.emp_att_id = 0;
        } else {
            this.emp_att_id = this.hash_id(this.$route.params.id, false)[0];
        }
  },
  mounted: function () {
  if(this.$route.params.id){
    this.getListData();
  }
  },
  methods: {
     getDaysBetween(start_date, end_date) {
      const startDate = new Date(start_date);
      const endDate = new Date(end_date);
      // Calculate the time difference in milliseconds
      const timeDifference = endDate - startDate;
      // Convert time difference from milliseconds to days and add 1 to include both start and end dates
      const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));
      return daysDifference;
    },
    getLeaveAllow: function (total, leave) {
      return total - leave;
    },
    getTotalLeaveT: function (total, leave, absent) {
      total  = Number(total)  || 0;
      leave  = Number(leave)  || 0;
      absent = Number(absent) || 0;

      return total - (leave + absent);
    },

    getListData: async function () {
      let ref = this;
       var form_data_val = {
                id: ref.emp_att_id
            };
      let url = ref.apiUrl("api/v1/client/ajax/get_leave_report_details");
      let jq = ref.jq();
      

      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url, form_data_val);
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
    formatDateR(dateString) {
        let date = new Date(dateString)
      const day = date.getDate().toString().padStart(2, '0');
      const month = date.toLocaleString('default', { month: 'long' });
      const year = date.getFullYear();
      return `${day} ${month} ${year}`;
    },
  },
};
</script>

<style scoped >
  table {
  table-layout: fixed;
  width: 100%;
}

td {
  word-wrap: break-word;
  overflow-wrap: break-word;
}
</style>

