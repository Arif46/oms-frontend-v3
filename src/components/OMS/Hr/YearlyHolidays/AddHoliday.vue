<template>
    <section>
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/yearly-holidays">Yearly Holidays</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">{{ $route.params.id ? 'Update' : 'Add New' }} Holiday</span>
            </div>

            <div class="card">

                <div class="card-body" id="add-holidays">
                    <form
                        id="formAuthentication"
                        class="mb-3"
                        action="index.html"
                        method="POST"
                    >
                        <div class="row g-3" v-for="(item, index) in holidays" :key="index">
                            <div class="col-md-2 form-group">
                                <label class="form-label" for="basic-default-phone">Holiday Type</label>
                                <treeselect
                                    :options="holiday_types"
                                    placeholder="Select Holiday Type"
                                    v-model="item.holiday_type_id"
                                />
                            </div>
                            <div class="col-md-2 form-group">
                                <label class="form-label" for="basic-default-phone">Holiday Name</label>
                                <input
                                    type="text"
                                    id="basic-default-phone"
                                    class="form-control phone-mask"
                                    placeholder="Enter Holiday Name"
                                    v-model="item.holiday_name"
                                />
                            </div>
                            <div class="col-md-2 form-group">
                                <label class="form-label" for="basic-default-fullname">Year</label>
                                <treeselect
                                    :options="options"
                                    placeholder="Select Year"
                                    v-model="item.year"
                                />
                            </div>
                            <div class="col-md-2 form-group">

                                <label class="form-label" for="basic-default-phone">Start Date</label>
                                <flat-pickr
                                    class="form-control"
                                    v-model="item.start_date"
                                    placeholder="Enter Start Date"
                                    :config="configs.fp_start_date"
                                ></flat-pickr>

                            </div>
                            <div class="col-md-2 form-group">

                                <label class="form-label" for="basic-default-phone">End Date</label>
                                <flat-pickr
                                    ref="end_date"
                                    class="form-control"
                                    v-model="item.end_date"
                                    placeholder="Enter End Date"
                                    :config="configs.fp_end_date"
                                ></flat-pickr>

                            </div>
                            <div class="col-md-1">
                                <button
                                    v-if="holidays.length > 1"
                                    @click="remove(item)"
                                    type="button"
                                    title="Remove"
                                    class="btn btn-danger btn-xs btn-xs-custom remove-btn-margin btn-block"
                                >
                                    <i class="fa fa-times"></i>
                                </button>
                            </div>
                            <div class="col-md-1">
                                <button
                                    @click="add_more()"
                                    type="button"
                                    title="Add"
                                    class="btn btn-label-secondary btn-xs btn-xs-custom add-item-btn btn-block"
                                >
                                    <i class="fa fa-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="row mt-2">
                            <div class="col-md-4 offset-8 text-end">
                                <router-link
                                    to="/hr/yearly-holidays"
                                    class="btn btn-light btn-sm btn-sm-custom btn-right mr-3"
                                >
                                    <i class="fa fa-angle-left"></i>
                                    Back
                                </router-link>
                                <button
                                    @click="reset()"
                                    type="button"
                                    class="btn btn-primary btn-sm btn-sm-custom btn-right mr-3"
                                >
                                    <i class="fa fa-undo"></i>
                                    Reset
                                </button>
                                <button
                                    @click="add_holiday()"
                                    type="button"
                                    class="btn btn-label-secondary btn-sm btn-sm-custom float-right"
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    </form>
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


const d = new Date();
export default {
    name: "AddHoliday",
    data() {
        return {
            options: [],
            holiday_types: [],
            holidays:[
                {
                    year: d.getFullYear(),
                    start_date: "",
                    end_date: "",
                    holiday_type_id: null,
                    holiday_name: ""
                }
            ],
            configs:{
                fp_start_date:{
                    minDate: 'today',
                    dateFormat: 'd M Y'
                },
                fp_end_date:{
                    minDate: 'today',
                    dateFormat: 'd M Y'
                }
            }
        };
    },
    components: {
        MainLayout,
        Treeselect
    },
    methods: {
        get_auth_user_holiday_init_data: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/holiday_init_data');
            let jq=ref.jq();
            try {
                let res=await jq.get(url);
                res.data.holiday_types.forEach((item)=>{
                    this.holiday_types.push({
                        id: item.id,
                        label: item.name
                    })
                })
            } catch (error) {
            }
        },
        get_holiday_by_id: async function () {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/holiday_by_id");
            let jq = ref.jq();
            let qstr = {
                id: this.$route.params.id
            };
            try {
                let res = await jq.get(url, qstr);
                this.holidays = [];
                this.holidays.push(res.data.company_holiday)
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        add_holiday: async function () {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_holiday");
            let jq = ref.jq();

            ref.wait_me('#add-holidays');

            try {
                let res = await jq.post(url, {holidays: this.holidays});
                ref.alert(res.msg);
                ref.$router.push('/hr/yearly-holidays');
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me('#add-holidays', 'hide');
            }
        },
        get_years: async function() {
            const d = new Date();
            let year = d.getFullYear();
            let array = [
                {id: year, label: year},
                {id: year + 1,label: year + 1},
                {id: year + 2,label: year + 2},
            ]
            this.options = array;
        },
        add_more: async function() {
            const d = new Date();
            let year = d.getFullYear();
            this.holidays.push({
                year: year,
                start_date: "",
                end_date: "",
                holiday_type_id: null,
                holiday_name: ""
            })
        },
        remove: async function(item) {
            const index = this.holidays.indexOf(item);
            this.holidays.splice(index, 1)
        },
        reset: async function() {
            const d = new Date();
            let year = d.getFullYear();
            this.holidays = [];
            this.holidays.push({
                year: year,
                start_date: "",
                end_date: "",
                holiday_type_id: null,
                holiday_name: ""
            })
        }/* ,
        sync_end_date: function(selectedDates, dateStr, instance){

            this.$refs.end_date.fp.set('minDate', dateStr);

        } */
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function(){
        this.get_auth_user_holiday_init_data();
        this.get_years();
        if (this.$route.params.id != undefined) {
            this.get_holiday_by_id();
        }
    }
};
</script>
<style scoped>
    .btn-right {
        margin-right: 5px;
    }
    .remove-btn-margin{
        /* margin-right: 5px; */
        /* width: 30px; */
        margin-top: 22px;
        float: right;
    }
    .add-item-btn{
        /* height: 20px; */
        margin-top: 22px;
        float: right;
    }
    .add-more-btn{
        margin-left: -80%
    }
    .card-header{
        padding-bottom: 0px !important;
    }
    .margin-left{
        margin-left: 68% !important;
    }
    .btn-xs-custom {
        padding: 0.35rem 0.5rem!important;
    }
    .form-group {
        margin-bottom: 0.5rem!important;
    }
</style>
