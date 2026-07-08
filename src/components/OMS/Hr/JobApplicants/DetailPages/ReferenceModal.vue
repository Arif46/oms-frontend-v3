<template>
    <div class="wait_otherInfo">
        <form>

            <div class="row mt-2 mb-2">
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Reference</h6>
                </div>
            </div>

            <div class="row mb-2">
                <div class="col-md-12">
                    <div class="row">
                        <div class="col-md-4">
                            <ValidationProvider name="Reference Name" vid="name" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Reference Name</label>
                                    <input type="text" class="form-control phone-mask"
                                        placeholder="Enter Reference Name" v-model="reference.name"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Organization" vid="organization" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Organization</label>
                                    <input type="text" class="form-control phone-mask" placeholder="Enter Organization"
                                        v-model="reference.organization"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Designation" vid="designation" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Designation</label>
                                    <input type="text" class="form-control phone-mask"
                                        placeholder="Enter Your Designation" v-model="reference.designation"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>

                        <div class="col-md-4">
                            <ValidationProvider name="Address" vid="address" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Address</label>
                                    <input type="text" class="form-control phone-mask" placeholder="Enter Address"
                                        v-model="reference.address" :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <div class="row row-height">
                                <div class="col-md-6">
                                    <ValidationProvider name="Email" vid="email" rules="required|email">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Email</label>
                                            <input type="email" class="form-control phone-mask"
                                                placeholder="Enter Email" v-model="reference.email"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-1"
                                    style="margin-left: -21px !important;margin-right: 21px !important;">
                                    <vue-country-code style="margin-top: 26px;" @onSelect="onSelect($event, reference)"
                                        :defaultCountry="reference.country_code" :enableSearchField="true"
                                        :disabledFetchingCountry="true">
                                    </vue-country-code>
                                </div>
                                <div class="col-md-5">
                                    <ValidationProvider name="Phone" vid="phone" rules="required|numeric">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Phone</label>
                                            <input type="number" class="form-control phone-mask"
                                                placeholder="Enter Phone Number" v-model="reference.phone"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Relation" vid="relation" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Relation</label>
                                    <input type="text" class="form-control phone-mask" placeholder="Enter Relation"
                                        v-model="reference.relation" :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mt-2">
                <div class="col-md-12 text-right">
                    <button type="button" @click="closeModal()" class="btn btn-danger btn-xs mr-2">
                        Cancel
                    </button>
                    <button type="button" @click="updateData()" class="btn btn-success btn-xs">
                        <!-- {{ buttonStatus ? 'Save' : 'Update' }} -->
                        Save
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";

export default {
    name: "ReferenceModal",
    props: ['jobApplicantInfo', 'reference'],
    components: {
        Treeselect
    },
    data() {
        return {
            job_vacancy_id: null,
            buttonStatus: false,
        }
    },
    computed: {
    },
    methods: {
        onSelect(event, item) {
            item.country_code = event.iso2
        },
        closeModal: function () {
            this.$emit('referenceModalToggle')
            this.$emit('getApplicantById')
        },
        updateData: async function () {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_or_update_employee_reference");
            let jq = ref.jq();
            try {
                const params = Object.assign(this.reference, { employee_id: this.jobApplicantInfo.id })
                let res = await jq.post(url, params);
                ref.alert(res.msg)
                this.closeModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
    },
    created: async function () {
        this.setup_urls();
    },
    mounted: async function () {
    },
}
</script>

<style scoped>
.form-control {
    padding: 0 0 0 8px !important;
    font-size: 0.8rem !important;
    height: 26px !important;
    line-height: 3;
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