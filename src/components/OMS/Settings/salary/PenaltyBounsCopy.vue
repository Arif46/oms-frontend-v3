<template>
    <section class="">
      <main-layout>
        <div class="row">
          <div class="col-md-12 breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600 pl-2"
              >Salary
              <i class="bx bx-chevron-right"></i>
            </span>
            <span class="text-primary"><router-link to="/settings/payment-receipt">Payment Receipt</router-link><i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-dark">Penalty</span>
          </div>
           <div class="card" style="background:#EFEFEF;padding:20px">
              <div class="row  mb-2">
                 <div class="col-md-12" style="margin-left: -18px;">
                  <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">
                    Penalty List By Month
                  </h5>
                  <div style="display:flex; margin-left:20px; gap:10px; margin-top:10px; ">
                    <h6>Employ Name: &nbsp; {{listReport.employee.first_name}} {{listReport.employee.last_name}}</h6>
                  <h6>/ {{listReport.month}} - {{listReport.year}}</h6>
                  <h6>/ {{listReport.working_days}}</h6>
                  
                  </div>
                </div>
                <!-- <div class="col-md-6">
                  <span class="font-size-16 text-bold-700 text-dark">Payment List By Month</span>
                </div> -->
              
              </div>
  
             <div class="row">
              <div class="col-9">
                 <div class="text-nowrap wait_me_list_data">
                <table class="table">
                  <thead class="table-light">
                    <tr>
                      <th>SL.</th>
                      <th>Date</th>
                      <th>Entry Time</th>
                      <th>Penalty</th>
                    </tr>
                  </thead>
                  <tbody
                    class="table-border-bottom-0 d-font-size"
                    v-if="listData && listData.length > 0"
                  >
                    <tr v-for="(item, index) in listData" :key="index">
                      <td>{{ index + 1 }}</td>
                      <td>{{ formatDate(item.entry_time) }}</td>
                      <td>{{ formatTime(item.entry_time) }}</td>
                      <td>{{ item.penalties_amount }}</td>
                      <!-- <button
                          class="btn btn-sm btn-icon"
                          @click="penaltyAndBonusM(item)"
                          v-b-toggle.sidebar-backdrop
                        >
                          <i class="bx bx-edit"></i>
                        </button> -->
                      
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
              <div class="col-3">
                <div class="form-group">
                  <label for="Leave Reason">Total Penalty Amount</label>
                  <input class="form-control" type="number" v-model="formData.penalties_amount">
  
                </div>
                <div class="form-group">
                   <button
                      type="button"
                      class="btn btn-success waves-effect waves-float waves-light"
                      v-on:click.self="updatedData('approved')"
                    >
                      Approve
                    </button> &nbsp;
  
                    <button
                        type="button"
                        class="btn btn-danger waves-effect waves-float waves-light"
                        v-on:click.self="updatedData('rejected')"
                      >
                        Reject
                      </button>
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
        listReport: '',
        totalAmount: 0,
         showFilter: true,
        flag: {
          show_new_role_form: false,
        },
        totalRowCount: "",
        payroll_head: {
          id: "",
          name: "",
        },
        search: {
          name: "",
        },
        active_status: false,
        gradeItem: null,
        gradeListData: null,
        totalGradeRowCount: "",
        grad_search: {
          name: "",
        },
        formData:{
          penalties_amount: 0,
          extra_amount: 0,
          id:'',
          status: '',
          details: ''
        }
        
       
      };
    },
    computed: {},
    methods: {
  
       formatDate(entryTime) {
        const date = new Date(entryTime);
        return date.toISOString().split('T')[0]; // Returns only the date part
      },
      // Method to format the time
      formatTime(entryTime) {
        const date = new Date(entryTime);
        return date.toTimeString().split(' ')[0]; // Returns only the time part
      },
  
     
  
       updatedData: async function (status){
        let ref = this;
        let url = ref.apiUrl("api/v1/client/ajax/store-penalty-bonus-data");
        let jq = ref.jq();
        ref.formData.status = status;
        try {
          ref.wait_me(".wait_me_list_data");
          let res = await jq.post(url, ref.formData);
            ref.alert(res.msg);
             ref.getListData(ref.$route.params.id, ref.$route.params.month, ref.$route.params.year);
             
        } catch (error) {
          this.alert(ref.err_msg(error), "error");
        } finally {
          ref.wait_me(".wait_me_list_data", "hide");
        }
      },
  
      getListData: async function (emp_id, month, year) {
        let ref = this;
         const params = {
            employeeId: emp_id,
            month: month,
            year: year
          };
        let url = ref.apiUrl(
          "api/v1/client/ajax/get-penalty-bonus-data"
        );
        let jq = ref.jq();
        try {
          ref.wait_me(".wait_me_list_data");
          
          let res = await jq.get(url, params);
          ref.listData = res.data.data;
          ref.listReport = res.data.eMonthRecord;
          ref.formData.penalties_amount = res.data.totalAmount;
          ref.formData.id = res.data.eMonthRecord.id;
          console.log('list',  res.data.data);
          
        } catch (error) {
          this.alert(ref.err_msg(error), "error");
        } finally {
          ref.wait_me(".wait_me_list_data", "hide");
        }
      },
  
  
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
  