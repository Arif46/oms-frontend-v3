<template>
  <section>
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600 pl-2">Settings <i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-dark">Office List</span>
        </div>
        <div class="card mb-3" style="background:#EFEFEF">
          <div class="card-body">
            <div class="form-row mt-1">
              <div class="col-md-5 col-sm-6">
                <input type="text" v-model="search.name" class="form-control" id="name"
                  placeholder="Enter office name">
              </div>
              <div class="col-md-5 col-sm-6">
                <treeselect v-model="search.office_type_id" :options="officeTypeList" id="office_type_id"
                  placeholder="Select Office Type" autocomplete="off" />
              </div>
              <div class="col-md-2 col-sm-6">
                <div class="form-row">
                  <div class="col-md-6">
                    <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="searchData()"><i class="fa fa-search"></i>
                      Search</button>
                  </div>
                  <div class="col-md-6">
                      <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom" @click="clearSearchData()">Clear</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  
          <div class="card wait_me_list" style="background:#EFEFEF;padding:10px">
              <div class="row">
                  <div class="col-md-9">
                    <h5 class="card-header text-gradient text-bold-800 pb-0  mt-2" style="margin-left: -8px;">Offices</h5>
                    <!-- <span class="badge rounded-pill bg-label-primary ml-4 mt-2 mb-2 hand">Total - {{ totalRowCount }}</span> -->
                  </div>
                <div class="col-md-3 card-body text-right">
                  <router-link to="/settings/office/add-office" style="margin-right: 13px;" class="btn btn-label-secondary btn-sm btn-sm-custom">
                    <i class="fa fa-plus"></i>
                    Add New
                  </router-link>
                </div>
              </div>
              <div class="col-sm-12">
                <div class="table-responsive text-nowrap">
                    <table class="table">
                        <thead class="table-light">
                            <tr>
                                <th>SL.</th>
                                <th>Office Name</th>
                                <th>Office Type</th>
                                <th>Country</th>
                                <th>Phone No</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody class="table-border-bottom-0 d-font-size">
                            <tr v-if="listData === null">
                              <td class="text-center text-warning" colspan="6">Loading data...</td>
                            </tr>
                            <tr v-else-if="listData && !listData.length">
                              <td class="text-center text-danger" colspan="6">Found no data</td>
                            </tr>
                            <tr v-else v-for="(item, index) in listData" :key="index">
                                <td>{{ index + pagination.slOffset }}</td>
                                <td>
                                  <span v-html="item.name"></span>
                                  <!-- <div>
                                    <span v-if="item.company" v-html="item.company.company_name" class="badge rounded-pill bg-label-secondary"></span>
                                  </div> -->
                                </td>
                                <td>
                                  <div v-if="item.office_type">
                                    <span v-if="item.office_type.code === 'office_type_head_office'" class="badge rounded-pill bg-label-secondary" v-html="item.office_type.name"></span>
                                    <span v-else class="badge rounded-pill bg-label-secondary" v-html="item.office_type.name"></span>
                                  </div>
                                </td>
                                <td>
                                  <span v-if="item.address && item.address.country" v-html="item.address.country.name">
                                  </span>
                                </td>
                                <td>
                                  <span v-if="item.address" v-html="item.address.phone"></span>
                                </td>
                                <td>
                                    <div class="icon-hover" @click="detailsView(item)">
                                        <i class="fa fa-eye text-info"></i>
                                    </div>
                                    <div class="icon-hover" @click="get_hash_id(item.id)">
                                        <i class="fa fa-edit text-info"></i>
                                    </div>
                                    <div class="icon-hover" @click="deleteData(item)">
                                        <i class="fa fa-trash-o text-danger"></i>
                                    </div>
                                  <!-- <b-dropdown size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                                      <template #button-content>
                                          <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                      </template>
                                      <b-dropdown-item title="Details" href="javascript:void(0)"
                                          @click="detailsView(item)">
                                          <i class="fa fa-eye mr-50 text-primary"></i> Details
                                      </b-dropdown-item>
                                      <b-dropdown-item href="javascript:void(0)"  @click="get_hash_id(item.id)">
                                        <i class="fa fa-pencil text-info mr-50"></i> Edit
                                      </b-dropdown-item>
                                      <b-dropdown-item href="javascript:void(0)"  @click="deleteData(item)">
                                        <i class="fa fa-trash text-danger mr-50"></i> Delete
                                      </b-dropdown-item>
                                  </b-dropdown> -->
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
              </div>
              <div class="col-sm-12 mb-3 mt-2">
                  <div class="dataTables_info ml-1" style="margin-top: 7px;position: absolute;">Showing 1 to 7 of {{ totalRowCount }} entries</div>
                  <b-pagination class="mr-1" style="float:right;" size="sm" v-model="pagination.currentPage" pills
                    :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
                  </b-pagination>
              </div>
          </div>
      </div>



        <b-modal ref="detailsModal" size="xl" hide-footer>
          <template #modal-title>
            <span class="text-primary">Office Details</span>
          </template>

          <div class="row">
            <div class="col-lg-6">
              <div class="table-responsive text-nowrap">
                <table class="table table-borderless">
                  <tbody class="table-border-bottom-0">
                    <tr>
                      <td><strong>Office Name</strong></td>
                      <td>:</td>
                      <td><span v-html="officeDetail.name"></span></td>
                    </tr>
                    <tr>
                      <td><strong>Office Type</strong></td>
                      <td>:</td>
                      <td>
                        <div v-if="officeDetail.office_type">
                          <span v-if="officeDetail.office_type.code === 'office_type_head_office'" class="badge rounded-pill bg-label-primary" v-html="officeDetail.office_type.name"></span>
                          <span v-else class="badge rounded-pill bg-label-dark" v-html="officeDetail.office_type.name"></span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Phone No</strong></td>
                      <td>:</td>
                      <td>
                        <span v-if="officeDetail.address" v-html="officeDetail.address.phone"></span>  
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Timezone</strong></td>
                      <td>:</td>
                      <td>
                        <span v-if="officeDetail.address" v-html="officeDetail.address.timezone"></span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Office Weekends</strong></td>
                      <td>:</td>
                      <td>
                        <span v-for="(weekend, index) in officeDetail.office_weekends" :key="index">
                          <span class="badge bg-label-danger me-2" v-html="weekend.day"></span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="col-lg-6">
              <div class="table-responsive text-nowrap">
                <table class="table table-borderless">
                  <tbody class="table-border-bottom-0">
                    <tr>
                      <td><strong>Country</strong></td>
                      <td>:</td>
                      <td>
                        <span v-if="officeDetail.address && officeDetail.address.country" v-html="officeDetail.address.country.name"></span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>State / Division</strong></td>
                      <td>:</td>
                      <td>
                        <span v-if="officeDetail.address && officeDetail.address.state" v-html="officeDetail.address.state.name"></span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>District</strong></td>
                      <td>:</td>
                      <td>
                        <span v-if="officeDetail.address && officeDetail.address.district" v-html="officeDetail.address.district.name"></span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Area</strong></td>
                      <td>:</td>
                      <td>
                        <span v-if="officeDetail.address && officeDetail.address.area" v-html="officeDetail.address.area.name"></span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Address</strong></td>
                      <td>:</td>
                      <td>
                        <span v-if="officeDetail.address" v-html="officeDetail.address.address"></span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Postal Code</strong></td>
                      <td>:</td>
                      <td>
                        <span v-if="officeDetail.address" v-html="officeDetail.address.postal_code"></span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          <div class="row mt-3">
            <div class="col-md-12">
              <h5 class="text-center">Office Time</h5>
              <h6 class="text-center" v-if="officeDetail.has_shift">Office Shifts (<span class="badge" :class="officeDetail.has_shift ? 'bg-label-success' : 'bg-label-secondary'" v-html="officeDetail.has_shift ? 'Yes' : 'No'"></span>)</h6>
              
              <div class="table-responsive text-nowrap">
                <table class="table table-sm" v-if="officeDetail.has_shift">
                  <thead>
                    <tr>
                      <th>Shift Name </th>
                      <th>Start Time</th>
                      <th>Delay Start Time</th>
                      <th>End Time</th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0">
                    <tr v-for="(office_shift, index) in officeDetail.office_shifts" :key="index">
                      <td>
                        <span v-html="office_shift.shift_name"></span>
                        <!-- <i class="fa fa-moon-o" v-if="nightCheck(office_shift.shift_name)"></i> -->
                        <i class='bx bxs-moon ml-1 text-dark' v-if="nightCheck(office_shift.shift_name)"></i>
                        <i class='bx bxs-sun ml-1 text-warning' v-if="dayCheck(office_shift.shift_name)"></i>
                        <i class='bx bx-moon' v-if="eveningCheck(office_shift.shift_name)"></i>
                      </td>
                      <td><span v-if="office_shift.start_time" v-html="rTime(office_shift.start_time)"></span></td>
                      <td><span v-if="office_shift.delay_start_time" v-html="rTime(office_shift.delay_start_time)"></span></td>
                      <td><span v-if="office_shift.end_time" v-html="rTime(office_shift.end_time)"></span></td>
                    </tr>
                  </tbody>
                </table>

                <table class="table table-sm" v-else>
                  <thead>
                    <tr>
                      <th>Start Time</th>
                      <th>Delay Start Time</th>
                      <th>End Time</th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0">
                    <tr>
                      <td><span v-if="officeDetail.start_time" v-html="rTime(officeDetail.start_time)"></span></td>
                      <td><span v-if="officeDetail.delay_start_time" v-html="rTime(officeDetail.delay_start_time)"></span></td>
                      <td><span v-if="officeDetail.end_time" v-html="rTime(officeDetail.end_time)"></span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="row mt-3" v-if="officeDetail.social_medias && officeDetail.social_medias.length">
            <div class="col-md-12">
              <div class="table-responsive text-nowrap">
                <table class="table table-borderless">
                  <thead>
                    <tr>
                      <th><h6>Social Media Links</h6></th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0">
                    <tr>
                      <td>
                        <span  v-for="(social_media, index) in officeDetail.social_medias" :key="index">
                          <a :href="social_media.social_media_id" target="_blank"
                          class="btn btn-sm rounded-pill mr-2"
                          :class="getSocialButttonClass(social_media.social_media_type)">
                            <i class="tf-icons bx " :class="getSocialIconClass(social_media.social_media_type)"></i> {{ social_media.social_media_type }}
                          </a>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="row mt-3" v-if="officeDetail.address && officeDetail.address.gmap_latitude && officeDetail.address.gmap_longitude">
            <div class="col-md-12">
              <h5>Geo Location</h5>
              <MapModal :latitude="officeDetail.address.gmap_latitude" :longitude="officeDetail.address.gmap_longitude"/>
            </div>
          </div>

          <div class="row mt-1">
            <div class="col text-right">
              <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.detailsModal.hide()">Cancel</button>
            </div>
          </div>
        </b-modal>

    </main-layout>
  </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import Treeselect from '@riophae/vue-treeselect'
import Swal from 'sweetalert2'
import MapModal from './MapModal'

export default {
  name: 'Roles',
  components:{
    MainLayout,
    BPagination,
    BDropdown, 
    BDropdownItem,
    Treeselect,
    MapModal
  },
  data(){
    return{
      totalRowCount: 0,
      officeDetail: '',
      listData: null,
      search: {
        name: '',
        office_type_id: null,
      }
    }
  },
  computed: {
    officeTypeList: function () {
      const officeTypes = this.getStatuseByGroupCode('office_types')
      if (officeTypes.length) {
        return officeTypes.map(item => {
          return {
            id: item.id,
            label: item.name,
          }
        })
      } else {
        return []
      }
    }
  },
  created: function(){
    this.setup_urls();
  },
  mounted: function(){
    this.getListData();
  },
  methods: {
    nightCheck: function(shift_name) {
      if (shift_name) {
        const lowercaseString = shift_name.toLowerCase()
        const night = lowercaseString.search("night")
        return night > -1 ? true : false
      } else {
        return false
      }
    },
    eveningCheck: function(shift_name) {
      if (shift_name) {
        const lowercaseString = shift_name.toLowerCase()
        const evening = lowercaseString.search("evening")
        return evening > -1 ? true : false
      } else {
        return false
      }
    },
    dayCheck: function(shift_name) {
      if (shift_name) {
        const lowercaseString = shift_name.toLowerCase()
        const night = lowercaseString.search("day")
        return night > -1 ? true : false
      } else {
        return false
      }
    },
    getSocialButttonClass: function(social_media_type) {
      if (social_media_type) {
        if (social_media_type === 'Facebook') {
          return 'btn-label-facebook'
        } else if (social_media_type === 'Twitter') {
          return 'btn-label-twitter'
        } else if (social_media_type === 'Linkedin') {
          return 'btn-label-linkedin'
        } else if (social_media_type === 'Pinterest') {
          return 'btn-label-pinterest'
        } else if (social_media_type === 'Instagram') {
          return 'btn-label-instagram'
        } else if (social_media_type === 'Youtube') {
          return 'btn-label-youtube'
        }
      } else {
        return ''
      }
    },
    getSocialIconClass: function(social_media_type) {
      if (social_media_type) {
        if (social_media_type === 'Facebook') {
          return 'bxl-facebook'
        } else if (social_media_type === 'Twitter') {
          return 'bxl-twitter'
        } else if (social_media_type === 'Linkedin') {
          return 'bxl-linkedin'
        } else if (social_media_type === 'Pinterest') {
          return 'bxl-pinterest'
        } else if (social_media_type === 'Instagram') {
          return 'bxl-instagram'
        } else if (social_media_type === 'Youtube') {
          return 'bxl-youtube'
        }
      } else {
        return ''
      }
    },
    searchData() {
      this.getListData();
    },
    clearSearchData() {
      this.search = {
        name: '',
        office_type_id: null,
      }
      this.getListData();
    },
    getListData: async function(){
      let ref=this;
      let jq=ref.jq();

      try {
        ref.wait_me('.wait_me_list')
        const params = Object.assign(this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
        let res=await jq.get(ref.apiUrl('api/v1/client/ajax/office_list_data'), params);
        this.totalRowCount = res.data.totalRowCount
        this.listData = res.data.offices.data
        this.paginationData(res.data.offices)
      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      }
      finally {
        ref.wait_me('.wait_me_list', 'hide')
      }
    },
    get_hash_id(id){
      this.$router.push({
          name: 'AddOffice', 
          params: { id: this.hash_id(id) }
      });
    },
    detailsView: function (item) {
      this.officeDetail = item
      this.$refs.detailsModal.show()
    },
    deleteData: async function (item) {

      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success',
          cancelButton: 'btn btn-danger'
        },
        buttonsStyling: false
      })

      swalWithBootstrapButtons.fire({
        title: 'Are you sure to delete?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        reverseButtons: true,
        customClass: {
          confirmButton: 'btn btn-success ml-3',
          cancelButton: 'btn btn-danger'
        },
      }).then((result) => {
        if (result.isConfirmed) {
          this.deleteDataConfirmed(item)
        }
      })
    },
    deleteDataConfirmed: async function (item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/delete_office_data');
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        // ref.alert(res.msg);
        Swal.fire({
          // position: 'top-end',
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getListData()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
  }
}
</script>
<style scoped>
  /* .badge {
    font-size: 10px !important;
  }
  .table-border-bottom-0 > tr > td{
    padding: 0px 0px 0px 10px !important;
    line-height: 2;
  }
  .table > thead > tr > th{
    padding: 5px 0 5px 10px !important;
  } */
  .btn-label-secondary,.bg-label-secondary{
    background: #13426C!important;
    color:#ffffff!important;
  }
</style>