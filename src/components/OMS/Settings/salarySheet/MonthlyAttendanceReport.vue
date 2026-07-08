<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600"
            >Salary
            <i class="bx bx-chevron-right"></i>
          </span>
          <span class="text-dark">Monthly Attendance Report</span>
        </div>
      </div>
     
      <div class="row">
        <div class="col-md-12">
          <div class="card" style="background:#EFEFEF;padding:20px">
            <div class="row  mb-2">
              <!-- <div class="col-md-12" style="display:flex; justify-content:space-between;">
                <h5 class="card-header text-gradient text-bold-800 pb-2 mt-2">
                  Payment List By Month
                </h5>
                 <button
                type="button"
                class="btn btn-label-secondary btn-sm btn-sm-custom"
                @click="createLastMonthRecord()"
              >
                Create Last Month
              </button>
              </div> -->
              <div class="col-md-6">
                <span class="font-size-16 text-bold-700 text-dark"> Attendance Report</span>
              </div>
            
            </div>
            <div class="text-nowrap wait_me_list_data">
              <table class="table">
                <thead class="table-light">
                  <tr>
                    <th>SL.</th>
                    <th>Emp Name</th>
                    <th>Leave</th>
                    <th>Absent</th>
                    <th>Late</th>
                    <th>Penalty</th>
                  </tr>
                </thead>
                <tbody
                  class="table-border-bottom-0 d-font-size"
                  v-if="listData && listData.length > 0"
                >
                  <tr v-for="(item, index) in listData" :key="index">
                    <td>{{ index + 1 }}</td>
                    <td>{{ item.employee.first_name }} {{ item.employee.first_name }} </td>
                    <td>{{ item.leave }}</td>
                    <td>{{ item.absent }}</td>
                    <td><span v-if="item.on_time">ON Time</span> 
                    <span v-else-if="item.five_min_late">Less then 5 minutes late</span> 
                    <span v-else-if="item.twenty_min_late">More then 5 minutes Less then 20 minutes late</span> 
                    <span v-else-if="item.thirty_min_late">More then 20 minutes late</span> 
                    
                    
                    </td>
                    <td>{{ item.penalties_amount }}</td>
                    
                    <button
                        class="btn btn-sm btn-icon"
                        @click="penaltyAndBonusM(item)"
                        v-b-toggle.sidebar-backdrop
                      >
                        <i class="bx bx-edit"></i>
                      </button>
                    
                  </tr>
                </tbody>
                <tbody v-else class="table-border-bottom-0">
                  <tr>
                    <th colspan="6" class="text-center">
                      <span v-if="listData === null">Processing...</span>
                      <span v-else class="text-danger">
                        <i class="fa fa-exclamation-triangle"></i>
                        Found no data.
                      </span>
                    </th>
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
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import Swal from "sweetalert2";
import { BFormCheckbox } from "bootstrap-vue";
import SidebarModal from "../../SidebarModal.vue";
export default {
  name: "PayrollHead",
  metaInfo: {
    titleTemplate: "%s | PayrollHead",
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
    SidebarModal,
    
  },
  data() {
    return {
      listData: [],
      
    };
  },
  computed: {},
  methods: {


    getListData: async function (emp_id, month, year) {
      let ref = this;
       const params = {
          employeeId: emp_id,
          month: month,
          year: year
        };
      // let url = ref.apiUrl(
      //   "api/v1/client/ajax/get-penalty-bonus-data"
      // );

      let url = ref.apiUrl(
        "api/v1/client/ajax/get-monthly-report-data"
      );

      let jq = ref.jq();
      try {
        ref.wait_me(".wait_me_list_data");
        
        let res = await jq.get(url, params);
        this.listData = res.data.data;
        console.log('list',  res.data.data);
        
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },


  },


  computed: {
  
  },
  created: function () {
    this.setup_urls();

  },
  mounted: function () {
     if (this.$route.params.id && this.$route.params.month && this.$route.params.year) {
      // this.id = this.hash_id(this.$route.params.id, false)[0];
      this.getListData(this.$route.params.id, this.$route.params.month, this.$route.params.year);
    }
  },
};
</script>
<style scoped="scoped"></style>
