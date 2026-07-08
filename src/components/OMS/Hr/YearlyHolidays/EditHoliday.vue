<template>
    <section>
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/yearly-holidays">Yearly Holidays</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">{{ $route.params.id ? 'Update' : 'Add New' }} Holiday</span>
            </div>
            <div class="card card-edit-holiday">
                <div class="card-body">
                    <form
                        id="formAuthentication"
                        action="index.html"
                        method="POST"
                    >
                        <div class="row g-3">
                            <div class="col-md-3 form-group">
                                <label class="form-label" for="basic-default-phone">Holiday Type</label>
                                <treeselect
                                    :options="holiday_types"
                                    placeholder="Select Holiday Type"
                                    v-model="holiday.holiday_type_id"
                                />
                            </div>
                            <div class="col-md-3 form-group">
                                <label class="form-label" for="basic-default-phone">Holiday Name</label>
                                <input
                                    type="text"
                                    id="basic-default-phone"
                                    class="form-control phone-mask"
                                    placeholder="Enter Holiday Name"
                                    v-model="holiday.holiday_name"
                                />
                            </div>

                            <div class="col-md-2 form-group">
                                <label class="form-label" for="basic-default-fullname">Year</label>
                                <treeselect
                                    :options="options"
                                    placeholder="Select Year"
                                    v-model="holiday.year"
                                />
                            </div>
                            <div class="col-md-2 form-group">
                                <label class="form-label" for="basic-default-phone">Start Date</label>
                                <flat-pickr
                                    class="form-control"
                                    :config="configs.fp_start_date"
                                    v-model="holiday.start_date" placeholder="Enter Start Date"
                                    @on-change="sync_end_date"
                                ></flat-pickr>
                            </div>
                            <div class="col-md-2 form-group">
                                <label class="form-label" for="basic-default-phone">End Date</label>
                                <flat-pickr
                                    ref="end_date"
                                    class="form-control"
                                    :config="configs.fp_end_date"
                                    v-model="holiday.end_date"
                                    placeholder="Enter End Date"
                                ></flat-pickr>
                            </div>
                        </div>
                        <div class="row mt-2">
                            <div class="col-md-4 offset-8 text-end">
                                <router-link
                                    to="/hr/yearly-holidays"
                                    class="btn btn-light btn-sm btn-sm-custom mr-3"
                                >
                                    <i class="fa fa-angle-left"></i>
                                    Back
                                </router-link>
                                <button
                                    @click="reset()"
                                    type="button"
                                    class="btn btn-primary btn-sm btn-sm-custom mr-3"
                                >
                                    <i class="fa fa-undo"></i>
                                    Reset
                                </button>
                                <button
                                    @click="add_holiday()"
                                    type="button"
                                    class="btn btn-label-secondary btn-sm btn-sm-custom"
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

export default {
    name: "AddHoliday",
    data() {
        return {
            options: [],
            holiday_types: [],
            holiday:{
                year: null,
                start_date: "",
                end_date: "",
                holiday_type_id: null,
                holiday_name: ""
            },
            configs:{
                fp_start_date:{
                    //minDate: 'today',
                    dateFormat: 'd M Y'
                },
                fp_end_date:{
                    //minDate: 'today',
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
                this.holidays = null;
                let res = await jq.get(url, qstr);                
                this.holiday = res.data.company_holiday
                this.holiday.start_date=ref.dDate(this.holiday.start_date);
                
                if(this.holiday.end_date){
                     this.holiday.end_date=ref.dDate(this.holiday.end_date);
                }

            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        add_holiday: async function () {

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_holiday");
            let jq = ref.jq();
            const array = [];

            array.push(this.holiday);
            ref.wait_me('.card-edit-holiday');

            try{
                let res = await jq.post(url, {holidays: array});
                ref.alert(res.msg);
                ref.$router.push('/hr/yearly-holidays');
            }catch(err){
                ref.alert(ref.err_msg(err), "error");
            }finally{
                ref.wait_me('.card-edit-holiday', 'hide');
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
        reset: async function() {
            this.holidays = [];
            this.holidays.push({
                year: 2022,
                start_date: "",
                end_date: "",
                holiday_type_id: null,
                holiday_name: ""
            })
        },
        sync_end_date: function(selectedDates, dateStr, instance){

            //console.log('selectedDates', selectedDates);
            //console.log('dateStr', dateStr);
            //console.log('instance', instance);
            //console.log(this.$refs.end_date);

            this.$refs.end_date.fp.set('minDate', dateStr);

        }
    },
    created: function () {
        this.setup_urls();
        this.get_auth_user_holiday_init_data();
        this.get_years();
    },
    mounted: function(){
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
        margin-right: 5px;
        height: 20px;
        margin-top: 33px;
    }
    .add-item-btn{
        height: 20px;
        margin-top: 33px;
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
</style>
