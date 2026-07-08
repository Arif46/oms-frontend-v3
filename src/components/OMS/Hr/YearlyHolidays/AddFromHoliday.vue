<template>
    <section>
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/yearly-holidays">Yearly Holidays</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Add From Holidays</span>
            </div>

            <div class="card add-from-holidays">
                <div class="table-responsive text-nowrap" style="padding:20px">
                    <table class="table">
                        <thead class="table-light">
                            <tr>
                                <th>Type</th>
                                <th>Name</th>
                                <th>Year</th>
                                <th>Date</th>
                                <th class="text-center">                          
                                    <input id="select_all_holiday" type="checkbox" title="Select all holiday" @change="select_all_holiday" class="form-check-input margin-right"/>
                                    <label for="select_all_holiday" class="text-white">Select All</label>                                    
                                </th>
                            </tr>
                        </thead>
                        <tbody class="table-border-bottom-0">
                            <tr v-if="holiday_list === null">
                            <td class="text-center text-warning" colspan="5">Loading data...</td>
                            </tr>
                            <tr v-else-if="holiday_list && !holiday_list.length">
                            <td class="text-center text-danger" colspan="5">Found no data</td>
                            </tr>
                            <tr v-else v-for="(item, index) in holiday_list" :key="index">
                                <td>
                                {{item.holiday_type.name}}
                                </td>
                                <td>
                                {{item.holiday_name}}
                                </td>
                                <td>{{item.year}}</td>
                                <td>
                                    {{ dDate(item.start_date) }} 
                                    <span v-if="item.end_date"> to {{ dDate(item.end_date) }}</span>
                                </td>
                                <td class="text-center">
                                    <input type="checkbox" title="Select" class="form-check-input margin-right" :value="item.id" v-model="checked_holidays">
                                </td>
                            </tr>
                            <tr>
                                <td colspan="5" class="text-right">
                                    <div>
                                        <router-link
                                            to="/hr/yearly-holidays"
                                            class="btn btn-light btn-right btn-sm btn-sm-custom mr-3"
                                        >
                                            <i class="fa fa-angle-left"></i>
                                            Back
                                        </router-link>
                                        <button
                                            @click="reset()"
                                            type="button"
                                            class="btn btn-danger btn-right btn-sm btn-sm-custom mr-3"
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
                                </td>
                            </tr>
                        </tbody>
                    </table>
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
    name: "AddFromHoliday",
    data() {
        return {
            holiday_year: null,
            holiday_list: [],
            selected_holiday: [],
            checked_holidays:[]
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

            ref.wait_me('.add-from-holidays');
            let hash_ids=ref.cn(ref.$route, 'params.hash_ids', null);

            if(hash_ids){
                ref.holiday_year=ref.hash_id(hash_ids, false)[0];
                //console.log(ref.holiday_year);
            }

            let qstr={
                holiday_year: ref.holiday_year
            };

            try {

                let res=await jq.get(url, qstr);
                this.list = res.data.yearly_holidays
                this.holiday_list = res.data.yearly_holidays

            }catch(error){
                ref.alert(ref.err_msg(err), "error");
            }finally{
                ref.wait_me('.add-from-holidays', 'hide');
            }

        },
        add_holiday: async function(){

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_holiday");
            let jq = ref.jq();

            ref.holiday_list.forEach(function(item){

                if(ref.checked_holidays.includes(item.id)){
                    ref.select_holiday(item);
                }

            });

            ref.wait_me('.add-from-holidays');

            try{
                // console.log(this.selected_holiday);
                let res = await jq.post(url, {holidays: this.selected_holiday});
                ref.alert(res.msg);
                ref.$router.push('/hr/yearly-holidays');
            }catch(err){
                ref.alert(ref.err_msg(err), "error");
            }finally{
                ref.wait_me('.add-from-holidays', 'hide');
            }

        },
        /* select_holiday: async function(item, event){
            if (event.target.checked) {
                this.selected_holiday.push({
                    yearly_holiday_id: item.id,
                    holiday_type_id: item.holiday_type_id,
                    holiday_name: item.holiday_name,
                    start_date: item.start_date,
                    end_date: item.end_date,
                    year: item.year
                })
            }else{
                this.selected_holiday.map((ele)=>{
                    if (ele.holiday_name === item.holiday_name) {
                        const index = this.selected_holiday.indexOf(ele);
                        this.selected_holiday.splice(index, 1)
                    }
                })
            }
        }, */
        select_holiday: async function(item){

            this.selected_holiday.push({
                yearly_holiday_id: item.id,
                holiday_type_id: item.holiday_type_id,
                holiday_name: item.holiday_name,
                start_date: item.start_date,
                end_date: item.end_date,
                year: item.year
            });

        },
        reset: async function() {
            this.holiday_list = []
            this.get_auth_user_holiday_init_data()
        },
        select_all_holiday: function(event){

            let ref=this;

            if(event.target.checked){
                
                ref.holiday_list.forEach(function(item){
                    ref.checked_holidays.push(item.id);
                });

            }else{
                ref.checked_holidays=[];
            }

        }
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function(){
        this.get_auth_user_holiday_init_data();
    }
};
</script>
<style scoped>
    .margin-left{
        margin-left: 68% !important;
    }
    .margin-right{
        margin-right: 5px;
    }
    .card-header{
        padding-bottom: 5px !important;
    }
    .form-check-input[type=radio] {
        margin-right: 7px !important;
    }
    .text-right{
        text-align: right !important;
    }
    .btn-right {
        margin-right: 5px;
    }
</style>
