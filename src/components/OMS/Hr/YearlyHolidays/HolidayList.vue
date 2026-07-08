<template>
  <section>
    <main-layout>
        <div class="breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600 pl-3">HR<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Yearly Holidays</span>
        </div>
        
        <div class="card font-size-14 card-holiday-list">

          <div class="card-header">
            <div class="row g-3">

              <div class="col-md-6">
                <h5 class=" text-gradient text-bold-800">Yearly Holidays</h5>
              </div>               

              <div class="col-md-2 form-group">
                <treeselect
                  :options="options"
                  placeholder="Search"
                  v-model="year"
                  @input="search()"
                />
              </div>

              <div class="col-md-2">
                <router-link :to="'/hr/add-from-holiday/'+hash_id(year)" class="btn btn-sm btn-label-secondary btn-block">
                    <i class="fa fa-plus"></i>
                    Add Govt Holidays
                </router-link>
              </div>

              <div class="col-md-2">
                  <router-link to="/hr/add-holiday" class="btn btn-sm btn-label-secondary btn-block">
                      <i class="fa fa-plus"></i>
                      Add New 
                  </router-link>
              </div>

            </div>
          </div>


            <div class="text-nowrap" style="padding:20px">
                <table class="table">
                    <thead class="table-light">
                        <tr>
                            <th>Type</th>
                            <th>Name</th>
                            <th>Date</th>
                            <th class="text-center">Total</th>
                            <th>Days</th>                            
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody class="table-border-bottom-0">
                        <tr v-if="list === null">
                          <td class="text-center text-warning" colspan="6">Loading data...</td>
                        </tr>
                        <tr v-else-if="list && !list.length">
                          <td class="text-center text-danger" colspan="6">Found no data</td>
                        </tr>
                        <tr v-else v-for="(item, index) in list" :key="index">
                            <td>{{item.holiday_type.name}}</td>
                            <td>{{item.holiday_name}} </td>
                            <td>
                                {{ dDate(item.start_date) }}
                                <span v-if="item.end_date"> to {{ dDate(item.end_date) }}</span>    
                            </td>
                            <td class="text-center"> {{ item.total_holidays }}</td>
                            <td>

                              <template v-for="(row, index) in item.holidays">
                                <div v-if="index < 7" class="badge rounded-pill bg-label-primary mr-1">
                                  {{ dDate(row.date, 'ddd') }}
                                </div>
                              </template>

                            </td>
                            <td>
                              <div class="icon-hover" @click="get_hash_id(item.id)">
                                  <i class="fa fa-edit text-info"></i>
                              </div>
                              <div class="icon-hover" @click="delete_holiday(item.id)">
                                  <i class="fa fa-trash-o text-danger"></i>
                              </div>
                            </td>
                              
                        </tr>
                    </tbody>
                </table>
            </div>
              <div class="col-sm-12 mb-3 mt-2">
                  <div class="dataTables_info ml-1" style="margin-top: 7px;position: absolute;">Showing 1 to 7 of {{ totalRowCount }} entries</div>
                  <b-pagination class="mr-1" style="float:right;" size="sm" v-model="pagination.currentPage" pills
                    :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
                  </b-pagination>
              </div>
        </div>
    </main-layout>
  </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";

import Swal from "sweetalert2";

export default {
  name: 'HolidayList',
  data(){
    return{
        list: null,
        options: [],
        holidays: [],
        init_data:[],
        year: 2022,
        totalRowCount:0
    }
  },
  components:{
    MainLayout,
    Treeselect,
    BPagination,
    BDropdown, 
    BDropdownItem
  },
  methods: {
    get_auth_user_holiday_list: async function(){
      let ref=this;
      let url=ref.apiUrl('api/v1/client/ajax/holiday_list');
      let jq=ref.jq();

      ref.wait_me('.holiday-list');

      try {
        const params = { page: this.pagination.currentPage, per_page: this.pagination.perPage }

        let res=await jq.get(url, params);
        this.init_data = res.data.company_holidays.data
        const data = res.data.company_holidays.data.filter(item => item.year === parseInt(this.year))
        this.totalRowCount = res.data.totalRowCount
        this.list = data
        this.paginationData(res.data.company_holidays)
      }catch(error){
        ref.alert(ref.err_msg(error), 'error');
      }finally{
        ref.wait_me('.holiday-list', 'hide');
      }

    },
    get_hash_id(id){
      this.$router.push({
          name: 'UpdateHoliday', 
          params: { id: this.hash_id(id) }
      });
    },
    get_years() {
        const d = new Date();
        let year = d.getFullYear();
        this.year=year;
        let array = [
          {id: year - 1, label: year - 1},
          {id: year, label: year},
          {id: year + 1, label: year + 1},
          {id: year + 2, label: year + 2},
          {id: year + 3, label: year + 3}
        ]
        this.options = array;
    },
    delete_holiday: async function(id){

      let ref=this;

      Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
      }).then((result) => {

        if(result.isConfirmed){
          ref.delete_confirmation(id);
        }

      });

    },
    delete_confirmation:async function(id){

      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/delete_holiday");
      let jq = ref.jq();
      let qstr = {
        id: id
      };

      ref.wait_me('.card-holiday-list');

      try {
        let res = await jq.get(url, qstr);
        ref.alert(res.msg);
        this.get_auth_user_holiday_list();
      }catch(err){
        ref.alert(ref.err_msg(err), "error");
      }finally{
        ref.wait_me('.card-holiday-list', 'hide');
      }

    },
    search(){
      const objData = this.init_data.filter(item => item.year === this.year)
      this.list = [];
      this.list = objData.length > 0 ? objData : this.list;
    },
    searchData() {
      this.get_auth_user_holiday_list();
    }
  },
  created: function(){
    this.setup_urls();
    
  },
  mounted: function(){
    this.get_auth_user_holiday_list();
    this.get_years()
  }
}
</script>
<style scoped>
  .btn-style{
    margin-right: -25px;
    margin-left: 25px;
  }
  .badge {
    font-size: 10px !important;
  }
  .btn{
    padding: 6px 10px 6px 10px !important;
  }
</style>