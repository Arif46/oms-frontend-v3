<template>
    <div class="wait_otherInfo">
        <form>

            <div class="row mt-2 mb-2">
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Language Proficiency</h6>
                </div>
            </div>
            <div class="row">
                <div class="col-md-11">
                    <div class="row">

                        <div class="col-md-3">
                            <ValidationProvider name="Language" vid="language" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Language <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control phone-mask" placeholder="Enter Your Language"
                                        v-model="language_prof.language" :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-3">
                            <div class="form-group">
                                <label class="form-label">Reading <span class="text-danger">*</span></label>
                                <treeselect :options="langProficiences" placeholder="Select Language Proficiency Levels"
                                    v-model="language_prof.reading" />
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="form-group">
                                <label class="form-label">Writing <span class="text-danger">*</span></label>
                                <treeselect :options="langProficiences" placeholder="Select Language Proficiency Levels"
                                    v-model="language_prof.writing" />
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="form-group">
                                <label class="form-label">Speaking <span class="text-danger">*</span></label>
                                <treeselect :options="langProficiences" placeholder="Select Language Proficiency Levels"
                                    v-model="language_prof.speaking" />
                            </div>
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
    name: "LanguageModal",
    props: ['jobApplicantInfo', 'language_prof'],
    components: {
        Treeselect
    },
    data() {
        return {
            // langProficiences: [],
        }
    },
    computed: {
        langProficiences: function () {
            const statuses = this.getStatuseByGroupCode('language_proficiency')
            if (statuses) {
                return statuses.map(item => {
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
    methods: {
        onSelect(event, item) {
            item.country_code = event.iso2
        },
        closeModal: function () {
            this.$emit('languageModalToggle')
            this.$emit('getApplicantById')
        },
        updateData: async function () {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_or_update_employee_language_info");
            let jq = ref.jq();
            try {
                const params = Object.assign(this.language_prof, { employee_id: this.jobApplicantInfo.id })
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
        console.log('language_prof', this.language_prof)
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