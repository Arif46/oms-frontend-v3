<template>
    <div>
        <div>
            <div class="row mt-2 mb-1">
                <div class="col-md-12">
                    <div class="bg-label-primary p-2">
                        <h6 class="mb-0">Apointment Info</h6>
                    </div>
                </div>
            </div>

            <div class="row g-3">
                <div class="col-md-2">
                    <div class="form-group">
                        <label class="form-label">Employee Monthly Salary <span class="text-danger">*</span></label>
                        <input type="text" v-model="employeeAppointment.salary" placeholder="Enter Salary (Exp: 40000)"
                            id="salary" class="form-control" />
                    </div>
                </div>
                <div class="col-md-2">
                    <div class="form-group">
                        <label class="form-label">Employee Code <span class="text-danger">*</span></label>
                        <input type="text" v-model="employeeAppointment.employee_code" placeholder="Enter Employee Code"
                            id="salary" class="form-control" />
                    </div>
                </div>
                <div class="col-md-2">
                    <div class="form-group">
                        <label class="form-label" for="basic-default-fullname">Designation <span
                                class="text-danger">*</span></label>
                        <treeselect v-model="employeeAppointment.designation_id" :options="designationDropdownList"
                            placeholder="Select Designation" />
                    </div>
                </div>
                <div class="col-md-2">
                    <div class="form-group">
                        <label class="form-label" for="basic-default-fullname">Office <span
                                class="text-danger">*</span></label>
                        <treeselect v-model="employeeAppointment.office_id" :options="officeDropdownList"
                            placeholder="Select Office" />
                    </div>
                </div>
                <div class="col-md-2" v-if="officeShiftList.length">
                    <div class="form-group">
                        <label class="form-label" for="basic-default-fullname">Office Shift <span
                                class="text-danger">*</span></label>
                        <treeselect v-model="employeeAppointment.office_shift_id" :options="officeShiftList"
                            placeholder="Select Office Shift" />
                    </div>
                </div>
                <div class="col-md-2">
                    <div class="form-group">
                        <label class="form-label">Joining Date <span class="text-danger">*</span></label>
                        <flat-pickr class="form-control" v-model="employeeAppointment.joining_date"
                            :config="flatPickrConfigs.joining_date" placeholder="Select Joining Date">
                        </flat-pickr>
                    </div>
                </div>
            </div>

        </div>
        <div class="row mt-2">
            <div class="col-md-4">
                <button @click="previous()" type="button" class="btn btn-light btn-sm btn-sm-custom">
                    <i class="fa fa-angle-left"></i>
                    Previous
                </button>
            </div>
            <div class="col-md-4 offset-4">
                <button type="button" @click="addAppointmentInfo('next')" class="btn btn-primary btn-sm btn-sm-custom btn-right">
                    Save & Next
                </button>
                <button type="button" @click="addAppointmentInfo('')" class="btn btn-label-secondary btn-sm btn-sm-custom btn-left mr-3">
                    Save
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
    name: "AppointmentInfo",
    props: ['tabId', 'employeeInfo'],
    components: {
        Treeselect
    },
    data() {
        return {
            employee_id: null,
            employeeAppointment: {
                employee_id: '',
                salary: '',
                employee_code: '',
                designation_id: null,
                office_id: null,
                office_shift_id: null,
                joining_date: null,
            },
            flatPickrConfigs: {
                joining_date: {
                    // minDate: 'today',
                    dateFormat: 'd M Y'
                }
            },
            officeList: [],
            officeDropdownList: [],
            officeShiftList: [],
        }
    },
    watch: {
        'employeeAppointment.office_id': function (officeId) {
            if (officeId) {
                const officeObj = this.officeList.find(item => item.id === officeId)
                if (officeObj) {
                    if (officeObj.has_shift) {
                        this.officeShiftList = officeObj.office_shifts.map(item => {
                        return {
                            id: item.id,
                            label: item.shift_name,
                        }
                        })
                    } else {
                        this.officeShiftList = []
                        this.employeeAppointment.office_shift_id = null
                    }
                }
            }
        }
    },
    methods: {
        addAppointmentInfo: async function (val) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/confirm_as_an_employee");
            let jq = ref.jq();
            try {
                this.employeeAppointment.employee_id = this.employeeInfo.id
                let res = await jq.post(url, this.employeeAppointment);
                // this.employments = res.data.employments
                ref.alert(res.msg);
                if (val === 'next' && this.tabId < 6) {
                    this.$emit('tabIndex', { tabId: this.tabId + 1, id: this.employeeInfo.id, tabPageStep: 'other_info' })
                } else {
                    this.$store.commit('siteInfo', { key: 'employeeId', val: '' })
                    this.$router.push({ name: 'Employees' })
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        getInitialData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {

                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_office_list'));
                this.officeList = res.data.data
                if (res.data.data && res.data.data.length) {
                    this.officeDropdownList = res.data.data.map(item => {
                        return {
                            id: item.id,
                            label: item.name,
                        }
                    })
                }

            } catch (error) {
                ref.alert(ref.err_msg(error), 'error');
            }

        },
        previous() {
            this.$emit('tabIndex', { tabId: this.tabId - 1, id: this.employeeInfo.id, tabPageStep: 'employment' })
        },
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
        this.getInitialData();
        console.log(this.employeeInfo);
    },
}
</script>

<style scoped>
.col-md-2 {
    flex: 0 0 auto;
    width: 20%!important;
}
.row-height {
    height: 56px !important;
}

.validation-border {
    border: 2px solid red;
}

.remove-btn-margin {
    margin-right: 5px;
    height: 24px;
    margin-left: 20px;
}

.add-item-btn {
    height: 24px;
}

.add-more-btn {
    margin-left: 51px;
}

.btn-right {
    float: right;
}

.btn-left {
    float: right;
    margin-right: 5px;
}
</style>