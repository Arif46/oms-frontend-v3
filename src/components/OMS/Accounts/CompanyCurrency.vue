<template>
    <section class="">
        <main-layout>

            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600 pl-2">Accounts<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Company Currency</span>
            </div>


            <div class="card mb-3 box-shadow-unset" style="background:#EFEFEF">
                <div class="card-body" style="padding: 0.9rem;border-radius: 5px;">
                    <div class="form-row mt-1">
                        <div class="col-md-3 col-sm-6">
                            <input type="text" v-model="search.currency" class="form-control" placeholder="Enter Currency Name or Code">
                        </div>
                        <div class="col-md-3 col-sm-6">
                            <treeselect v-model="search.country_id" :options="countryList" placeholder="Select Country" autocomplete="off" />
                        </div>
                        <div class="col-md-3 col-sm-6">
                            <div class="form-row">
                                <div class="col-md-6">
                                    <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="searchData()"><i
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

            <div class="card" style="background:#EFEFEF;padding:20px">
                <div class="row">
                    <div class="col-md-6" style="margin-left: -18px;">
                        <h5 class="card-header text-gradient text-bold-800">Company Currency</h5>
                    </div>
                    <!-- <div class="col-md-6 card-body text-right">
                        <button class="btn btn-label-secondary btn-sm" @click="addBankModal()">
                            <i class="fa fa-plus"></i>
                            Add Bank
                        </button>
                    </div> -->
                </div>
                <div class="text-nowrap wait_me_country_list">
                    <table class="table">
                        <thead class="table-light">
                            <tr>
                                <th>SL.</th>
                                <th></th>
                                <th>Country Name</th>
                                <th>Currency Name</th>
                                <th>Currency Code</th>
                                <th>Symbo</th>
                                <th class="text-center">Is Primary</th>
                            </tr>
                        </thead>
                        <tbody class="table-border-bottom-0 d-font-size" v-if="country_list && country_list.length > 0">
                            <tr v-for="(item, index) in country_list" :key="index">
                                <td>
                                    {{ index + 1 }}
                                </td>
                                <th>
                                    <input @change="addCurrency(item)" class="form-check-input" type="checkbox" id="gridCheck" v-model="item.is_checked">
                                </th>
                                <td>
                                    <span v-html="item.name"></span>
                                </td>
                                <td>
                                    {{ item.currency }}
                                </td>
                                <td>
                                    {{ item.currency_code }}
                                </td>
                                <td>
                                    {{ item.currency_symbol }}
                                </td>
                                <td class="text-center">
                                    <!-- {{ item.company_wise_currency }} -->
                                    <input v-if="item.is_checked" @click="changePrimary(item)" class="form-check-input" type="radio" name="com_radio" :checked="item.is_primary">
                                </td>
                            </tr>
                        </tbody>
                        <tbody v-else class="table-border-bottom-0">
                            <tr>
                                <th colspan="6" class="text-center">
                                    <span v-if="country_list === null">Processing...</span>
                                    <span v-else class="text-danger">
                                        <i class="fa fa-exclamation-triangle"></i>
                                        Found no data.
                                    </span>
                                </th>
                            </tr>
                        </tbody>
                    </table>

                    <!-- <b-pagination class="mt-1 mr-1" size="sm" align="right" v-model="pagination.currentPage" pills
                        :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
                    </b-pagination> -->
                </div>
            </div>

            <!-- <b-modal ref="ref_add_bank" size="lg" title="Add Bank Info" hide-footer >
                <create-bank :bankItem="bank_item" @getBankInfos="getBankInfo()"/>
            </b-modal> -->
            <!-- <create-invoice ref="createInvoiceComponent" /> -->
            <!-- <lead-details ref="leadDetailsComponent"/>
            <lead-remarks-in-list ref="leadRemarksComponent" :lead_id="leadItem ? leadItem.id : null"/> -->

        </main-layout>
    </section>
</template>
<script>
import MainLayout from '../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect'
// import the styles
// import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import Swal from 'sweetalert2'
// import { BFormCheckbox } from 'bootstrap-vue'
// import LeadDetails from './LeadDetails.vue';
// import LeadRemarksInList from './LeadRemarksInList.vue';
import CreateBank from './CreateBank.vue';

export default {
    name: 'LeadList',
    metaInfo: {
        titleTemplate: '%s | List'
    },
    components: {
        MainLayout,
        CreateBank,
        Treeselect
    },
    data() {
        return {
            country_list: [],
            bank_item: null,
            search: {
                currency: '',
                country_id: null,
            }
        }
    },
    computed: {

    },
    methods: {
        searchData() {
            this.getCurrencyList();
        },
        clearSearchData() {
            this.search = {
                currency: '',
                country_id: null,
            }
            this.getCurrencyList();
        },
        // editData(item){
        //     // console.log(item);
        //     this.bank_item = item;
        //     this.$refs.ref_add_bank.show()
        // },
        // addBankModal() {
        //     this.bank_item = []
        //     this.$refs.ref_add_bank.show()
        // },
        addCurrency:async function (item){
            let ref = this;
            let jq = ref.jq();
            var form_data = {
                    id: item.id,
                    is_checked: item.is_checked
                };

            try {
                // ref.wait_me(".wait_me_country_list");
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/company_add_currency'), form_data);

                // console.log(res);
                ref.alert(res.msg, "success");
                // Swal.fire({
                //     // position: 'top-end',
                //     icon: 'success',
                //     title: res.msg,
                //     showConfirmButton: false,
                //     timer: 1500
                // })
                // this.getBankListData();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally{
                ref.wait_me(".wait_me_country_list", "hide");
            }

            ref.getCurrencyList();
        },
        changePrimary: async function(item){
            let ref = this;
            let jq = ref.jq();
            var form_data = {
                    id: item.id,
                    type: 'make_primary_only'
                };

            try {
                // ref.wait_me(".wait_me_country_list");
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/company_add_currency'), form_data);

                ref.alert(res.msg, "success");

            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally{
                ref.wait_me(".wait_me_country_list", "hide");
            }
        },
        getCurrencyList: async function(){
            let ref=this;
            ref.wait_me(".wait_me_country_list");
            let qstr = Object.assign(this.search, { id: this.hash_id(this.$route.params.id, false)[0] });
            let url=ref.apiUrl('api/v1/client/ajax/logged_in_company_currency');
            let jq=ref.jq();
            try {
                let res=await jq.get(url, qstr);
                console.log(res.data.list);
                this.country_list = res.data.list
                ref.wait_me(".wait_me_country_list", 'hide');

            } catch (error) {
            }

            // this.gen_download_url()
        },
        deleteData:async function (item) {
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
                    this.deleteBankInfo(item)
                }
            })
        },
        deleteBankInfo: async function (item) {
            let ref = this;
            let jq = ref.jq();

            try {
                ref.wait_me(".wait_me_country_list");
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_bank_info'), { id: item.id });
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getBankListData();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally{
                ref.wait_me(".wait_me_country_list", "hide");
            }
        },
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
        this.getCurrencyList();
    }
}
</script>
<style scoped>

</style>
