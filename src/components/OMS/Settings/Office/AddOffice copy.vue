<template>
    <section>
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">Settings<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/settings/office">Office List</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">{{ $route.params.id ? 'Update' : 'Add New' }} Office</span>
            </div>

            <div class="card">
                <div class="card-header">
                    <h4 v-if="office.office_id === null" class="breadcrumb-wrapper">
                        <span class="text-muted fw-light">Add New</span> Office
                    </h4>
                    <h4 v-else class="breadcrumb-wrapper">
                        <span class="text-muted fw-light">Update</span> Office
                    </h4>
                </div>
                <div class="card-body" v-if="office">
                    <form
                        id="formAuthentication"
                        class="mb-3"
                        action="index.html"
                        method="POST"
                    >
                        <div class="row">
                            <div class="col-12 d-flex">
                                <div class="col-3 col-3-width d-flex form-check custom-option custom-option-basic radio-btn-margin" v-for="(item, index) in office_types" :key="index">
                                    <label class="form-check-label custom-option-content" :for="'customRadioTemp1'+item.id">
                                        <input
                                            name="customRadioTemp"
                                            class="form-check-input"
                                            type="radio"
                                            @input="get_office_type(item)"
                                            :id="'customRadioTemp1'+item.id"
                                            :checked="office.office_type_id === item.id ? 'checked' : ''"
                                        />
                                        <span class="custom-option-header">
                                            <span class="h6 mb-0">{{item.name}}</span>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-8">
                                <div class="row mt-2 mb-2">
                                    <div class="col-6 form-group">
                                        <label class="form-label" for="basic-default-fullname">Office Name</label>
                                        <input type="text" class="form-control" id="basic-default-fullname" v-model="office.name"
                                            placeholder="Enter Your Office Name" />
                                    </div>
                                    <div class="col-6 form-group">
                                        <label class="form-label" for="basic-default-phone">Phone No</label>
                                        <input
                                            type="text"
                                            id="basic-default-phone"
                                            class="form-control phone-mask"
                                            v-model="office.address.phone"
                                            placeholder="Enter Your Phone"
                                        />
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-6 form-group">
                                        <label class="form-label">Country</label>
                                        <treeselect
                                            :options="countryList"
                                            placeholder="Select Your Country"
                                            v-model="office.address.country_id"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <label class="form-label" for="basic-default-phone">State / Division</label>
                                        <treeselect
                                            :options="divisions"
                                            placeholder="Select Division"
                                            v-model="office.address.state_id"
                                            @input="get_district(office.address.state_id, 'input')"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="form-row">
                                    <div class="col form-group mt-2 mb-2">
                                        <label class="form-label" for="basic-default-message">Address</label>
                                        <textarea
                                            rows="5"
                                            id="basic-default-message"
                                            class="form-control text-area"
                                            v-model="office.address.address"
                                            placeholder="Enter Your Address"
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-3 mb-3">
                                <label class="form-label" for="basic-default-phone">District</label>
                                <treeselect
                                    :options="districts"
                                    placeholder="Select District"
                                    v-model="office.address.district_id"
                                    @input="get_area(office.address.district_id, 'input')"
                                />
                            </div>
                            <div class="col-3 mb-3">
                                <label class="form-label" for="basic-default-phone">Area</label>
                                <treeselect
                                    :options="areas"
                                    placeholder="Select Area"
                                    v-model="office.address.area_id"
                                />
                            </div>
                            <div class="col-3 mb-3">
                                <label class="form-label" for="basic-default-phone">Postal Code</label>
                                <input
                                    type="text"
                                    id="basic-default-phone"
                                    class="form-control phone-mask"
                                    v-model="office.address.postal_code"
                                    placeholder="Enter Your Postal Code"
                                />
                            </div>
                            <div class="col-md-3 form-group">
                                <label class="form-label">Timezone</label>
                                <treeselect
                                    :options="time_zones"
                                    placeholder="Select Timezone"
                                    v-model="office.address.timezone"
                                />
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <div class="row">
                                    <div class="col-12">
                                        <GmapMap
                                            :center="center"
                                            :zoom="7"
                                            map-type-id="roadmap"
                                            style="height: 300px"
                                            >
                                            <GmapMarker
                                                :position="center"
                                                :draggable="true"
                                                @drag="mark"
                                            />
                                        </GmapMap>
                                    </div>
                                    <div class="col-12 mt-2">
                                        <h6 class="my-1">Office Weekends</h6>
                                        <hr class="mt-0 mb-2">
                                    </div>
                                    <div class="d-flex">
                                        <div class="col-1" v-for="(item, index) in office_weekends" :key="index">
                                            <input type="checkbox" @change="select_weekends(item, $event)" class="form-check-input margin-right" :id="'weekends'+item.day">
                                            <label class="form-check-label" :for="'weekends'+item.day">{{item.name}}</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <div class="d-flex">
                                    <h6 style="margin-left: -16px !important;" class="col-2 my-1">Office Shifts</h6>
                                </div>
                                <hr class="mt-0 mb-2">
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <div class="row">
                                    <div class="col-3 shift-width">
                                        <label class="form-check-label" for="defaultRadio1">Has Office Shift</label>
                                        <div class="row">
                                            <div class="col-6">
                                                <input
                                                    style="margin-left: 0px !important;"
                                                    name="default-radio-1"
                                                    class="form-check-input"
                                                    type="radio"
                                                    :value="1"
                                                    id="defaultRadio1"
                                                    v-model="office.has_shift"
                                                />
                                                <label class="form-check-label ml-4" for="defaultRadio1">Yes</label>
                                            </div>
                                            <div class="col-6">
                                                <input
                                                    name="default-radio-1"
                                                    class="form-check-input"
                                                    type="radio"
                                                    :value="0"
                                                    id="defaultRadio2"
                                                    v-model="office.has_shift"
                                                />
                                                <label class="form-check-label" for="defaultRadio2">No</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-9 mb-3 col-9-width" v-if="!office.has_shift">
                                        <div class="row">
                                            <div class="col-6">
                                                <label class="form-label">Start Time</label>
                                                <treeselect
                                                    :options="times"
                                                    placeholder="Enter Start Time"
                                                    v-model="office.start_time"
                                                />
                                            </div>
                                            <div class="col-6">
                                                <label class="form-label">End Time</label>
                                                <treeselect
                                                    :options="times"
                                                    placeholder="Enter End Time"
                                                    v-model="office.end_time"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-9 padding col-9-width" v-if="office.has_shift">
                                        <div class="card col-12 mb-3 card-style" v-for="(item, index) in office_shifts" :key="index">
                                            <div class="card-body row p-2 mb-2">
                                                <div class="col-3 col-width">
                                                    <label class="form-label" for="office-shift">Office Shift Name</label>
                                                    <input
                                                        type="text"
                                                        class="form-control"
                                                        id="office-shift"
                                                        name="office-shift-name"
                                                        v-model="item.shift_name"
                                                        placeholder="Enter Office Shift Name"
                                                    />
                                                </div>
                                                <div class="col-3 col-width">
                                                    <label class="form-label">Start Time</label>
                                                    <treeselect
                                                        :options="times"
                                                        placeholder="Enter Start Time"
                                                        v-model="item.start_time"
                                                    />
                                                </div>
                                                <div class="col-3 col-width">
                                                    <label class="form-label">End Time</label>
                                                    <treeselect
                                                        :options="times"
                                                        placeholder="Enter End Time"
                                                        v-model="item.end_time"
                                                    />
                                                </div>
                                            </div>
                                            <div class="btn-position d-flex">
                                                <button
                                                    v-if="office_shifts.length > 1"
                                                    @click="remove(item)"
                                                    type="button"
                                                    title="Remove"
                                                    class="btn btn-danger btn-xs remove-btn-margin"
                                                >
                                                    <i class="fa fa-times mr-1"></i>
                                                </button>
                                                <button
                                                    @click="add_more()"
                                                    type="button"
                                                    title="Add"
                                                    class="btn btn-label-secondary btn-xs add-item-btn"
                                                    :class="office_shifts.length === 1 ? 'add-more-btn':''"
                                                >
                                                    <i class="fa fa-plus mr-1"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-3">
                                <h6 class="mb-1">Social Media Links</h6>
                            </div>
                        </div>
                        <hr class="mt-0 mb-2">
                        <div class="row mb-2">
                            <div class="col-md-12" v-for="(item, index) in social_medias" :key="index">
                                <div class="row">
                                    <div class="col-md-5">
                                        <label class="form-label" for="office-shift">Social Media Type</label>
                                        <treeselect
                                            :options="social_media_types"
                                            placeholder="Select Social Media Type"
                                            v-model="item.social_media_type"
                                        />
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">Social Media Link / ID</label>
                                        <input
                                            type="text"
                                            class="form-control"
                                            id="social-link"
                                            name="social-link"
                                            v-model="item.social_media_id"
                                            placeholder="Enter Social Media Link or ID"
                                        />
                                    </div>
                                    <div class="col-md-1 d-flex">
                                        <button
                                            v-if="social_medias.length > 1"
                                            @click="social_media_remove(item)"
                                            type="button"
                                            title="Remove"
                                            class="btn btn-danger btn-xs remove-btn-margin"
                                        >
                                            <i class="fa fa-times mr-1"></i>
                                        </button>
                                        <button
                                            @click="add_more_social_media()"
                                            type="button"
                                            title="Add"
                                            class="btn btn-label-secondary btn-xs add-item-btn"
                                        >
                                            <i class="fa fa-plus mr-1"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="mt-2">
                            <button
                                @click="add_office()"
                                type="button"
                                class="btn btn-success btn-right"
                            >
                                Submit
                            </button>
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
import Vue from 'vue'
import * as VueGoogleMaps from 'vue2-google-maps'
 
Vue.use(VueGoogleMaps, {
  load: {
    key: 'AIzaSyCRm9K5vCf_eMicAsJi74AL2e2mErI32Lo',
    libraries: 'places'
  },
})

export default {
    name: "AddOffice",
    components: {
        MainLayout,
        Treeselect
    },
    data() {
        return {
            areas:[],
            times: [],
            options: [],
            divisions:[],
            districts:[],
            time_zones: [],
            office_types: [],
            area_maps_data:[],
            selected_weekends: [],
            center: { lat: 23.810331, lng: 90.412521 },
            office: {
                office_id: null,
                office_type_id: null,
                name: "",
                has_shift: 0,
                start_time: null,
                delay_start_time: null,
                end_time: null,
                early_end_time: null,
                address:{
                    phone: "",
                    state_id: null,
                    district_id: null,
                    city: "",
                    area_id: null,
                    postal_code: "",
                    country_id: null,
                    timezone: "(GMT+06:00) Dhaka",
                    address: "",
                    gmap_latitude: "",
                    gmap_longitude: ""
                }
            },
            office_shifts:[
                {
                    shift_name: "",
                    start_time: null,
                    end_time: null
                }
            ],
            office_weekends:[
                {
                    day: "Saturday",
                    name:"Sat"
                },
                {
                    day: "Sunday",
                    name:"Sun"
                },
                {
                    day: "Monday",
                    name:"Mon"
                },
                {
                    day: "Tuesday",
                    name:"Tue"
                },
                {
                    day: "Wednesday",
                    name:"Wed"
                },
                {
                    day: "Thursday",
                    name:"Thu"
                },
                {
                    day: "Friday",
                    name:"Fri"
                }
            ],
            social_medias:[
                {
                    social_media_type: null,
                    social_media_id: null
                }
            ],
            social_media_types:[
                {
                    id: 1,
                    label: "Facebook"
                },
                {
                    id: 2,
                    label: "Twitter"
                },
                {
                    id: 3,
                    label: "Linkedin"
                },
                {
                    id: 4,
                    label: "Pinterest"
                },
                {
                    id: 5,
                    label: "Instagram"
                },
                {
                    id: 6,
                    label: "Youtube"
                }
            ]
        };
    },
    watch: {
        'office.address.state_id': function(newVal, oldVal){
            this.office.address.district_id = null
            this.office.address.area_id = null
            this.get_district(newVal, '');
        },
        'office.address.district_id': function(newVal, oldVal){
            this.office.address.area_id = null
            this.get_area(newVal, '');
        }
    },
    methods: {
        get_district: async function(id, val) {
            if (this.$route.params.id && val === 'input') {
                const objData = this.area_maps_data.find(item => item.parent_id === id)
                this.office.address.district_id = objData != undefined ? objData.id : null
            }
            const objData = this.area_maps_data.filter(item => item.parent_id === id)
            const tmpList = objData.map((obj, index) => {
                return { id: obj.id, label: obj.name }
            })
            this.districts = tmpList
        },
        get_area: async function(id, val) {
            if (this.$route.params.id && val === 'input') {
                const objData = this.area_maps_data.find(item => item.parent_id === id)
                this.office.address.area_id = objData != undefined ? objData.id : null
            }
            const objData = this.area_maps_data.filter(item => item.parent_id === id)
            const tmpList = objData.map((obj, index) => {
                return { id: obj.id, label: obj.name }
            })
            this.areas = tmpList
        },
        mark(event) {
            this.office.address.gmap_latitude = event.latLng.lat()
            this.office.address.gmap_longitude = event.latLng.lng()
        },
        get_auth_user_office_types: async function(){

            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/office_types');
            let jq=ref.jq();

            try {
                let res=await jq.get(url);
                this.office_types = res.data.office_types;
                this.times = res.data.times
                this.time_zones = res.data.time_zones
                this.area_maps_data = res.data.area_maps
                this.options = [];
                res.data.country_list.map((item)=>{
                    let obj = {
                        id: item.id,
                        label: item.nicename
                    }
                    this.options.push(obj);
                })
                res.data.area_maps.forEach((item)=>{
                    if (item.parent_id === null) {
                        this.divisions.push({
                            id: item.id,
                            label: item.name
                        })
                    }
                })
            } catch (error) {
            }
        },
        get_office_by_id: async function() {
            let ref=this;
            let qstr = {
                id: this.$route.params.id
            };
            let url=ref.apiUrl('api/v1/client/ajax/office_by_id');
            let jq=ref.jq();

            try {
                let res=await jq.get(url, qstr);
                this.office = res.data.office
                this.center = { lat: parseFloat(this.office.address.gmap_latitude), lng: parseFloat(this.office.address.gmap_longitude) }
                if (res.data.office.office_shifts.length > 0) {
                    this.office_shifts = res.data.office.office_shifts
                }
                this.office_weekends.forEach((item)=>{
                    res.data.office.office_weekends.forEach((ele)=>{
                        if (item.day === ele.day) {
                            this.selected_weekends.push({
                                day: ele.day,
                                name: ele.day
                            })
                            document.getElementById("weekends"+item.day).checked = true;
                        }
                    })
                })
                this.office_types.forEach((item)=>{
                    if (item.id === res.data.office.office_type_id) {
                        this.office.office_type_id = item.id;
                        document.getElementById("customRadioTemp1"+item.id).checked = true;
                    }
                })
                this.social_medias = [];
                res.data.office.social_medias.forEach(ele => {
                    this.social_media_types.forEach((item)=>{
                        if (ele.social_media_type === item.label) {
                            this.social_medias.push({
                                social_media_type: item.id,
                                social_media_id: ele.social_media_id
                            })
                        }
                    })
                });

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        add_office: async function () {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_office_data");
            let jq = ref.jq();
            this.office.office_id = this.office.id
            try {
                let res = await jq.post(url, {...this.office, ...this.office.address, selected_weekends: this.selected_weekends, office_shifts: this.office_shifts, social_medias: this.social_medias});
                ref.alert(res.msg);
                // this.get_auth_user_roles();
                 ref.$router.push('/settings/office');
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        add_more: async function() {
            this.office_shifts.push({
                shift_name: "",
                start_time: null,
                end_time: null
            })
        },
        remove: async function(item) {
            const index = this.office_shifts.indexOf(item);
            this.office_shifts.splice(index, 1)
        },
        add_more_social_media: async function() {
            this.social_medias.push({
                social_media_type: null,
                social_media_id: null
            })
        },
        social_media_remove: async function(item) {
            const index = this.social_medias.indexOf(item);
            this.social_medias.splice(index, 1)
        },
        get_office_type: async function(item) {
            this.office.office_type_id = item.id;
        },
        select_weekends: async function(item, event){
            if (event.target.checked) {
                this.selected_weekends.push({
                    day: item.day
                }) 
            }else{
                this.selected_weekends.map((ele)=>{
                    if (ele.day === item.day) {
                        const index = this.selected_weekends.indexOf(ele);
                        this.selected_weekends.splice(index, 1)
                    }
                })
            }
        }
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function(){
        this.get_auth_user_office_types();
        if (this.$route.params.id != undefined) {
            this.get_office_by_id();
        }
    }
};
</script>
<style scoped>
    .btn-right {
        float: right;
    }
    .remove-btn-margin{
        margin-right: 5px;
        height: 20px;
        margin-top: 35px;
    }
    .add-item-btn{
        height: 20px;
        margin-top: 35px;
    }
    .margin-right{
        margin-right: 5px;
    }
    .card-style{
        border: 1px solid #5656;
        box-shadow: none !important;
    }
    .padding{
        padding-left: 14px;
        padding-right: 14px;
    }
    .text-right{
        text-align: right;
    }
    .add-more-btn{
        margin-left: -80%
    }
    .radio-btn-margin{
        margin-right: 10px;
    }
    .col-width{
        width: 30% !important;
    }
    .card-body{
        position: relative;
    }
    .btn-position{
        position: absolute;
        right: 25px;
        top: 5px;
    }
    .card-header{
        padding-bottom: 5px !important;
    }
    .col-3-width{
        width: 23.8% !important;
    }
    .col-2 {
        width: 11.666667% !important;
    }
    .form-check-input[type=radio] {
        margin-right: 7px !important;
    }
    .form-check-label {
        margin-bottom: 10px !important;
    }
    .shift-width{
        width: 18% !important;
    }
    .col-9-width{
        width: 82% !important;
    }
    .map-card{
        height: 155px !important;
        margin-bottom: 10px !important;
    }
    .text-area{
        height: 107px !important;
    }
    .form-control {
        padding: 0 0 0 8px !important;
        font-size: 0.8rem !important;
        height: 26px !important;
        line-height: 3;
    }
    .card-header {
        padding: 10px 0px 0px 23px !important;
    }
</style>
