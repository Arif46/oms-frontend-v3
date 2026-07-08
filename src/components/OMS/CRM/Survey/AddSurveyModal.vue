<template>
    <sidebar-modal ref="sidebarModal" :title="companySurvey.id ? 'Update Survey' : 'Add New Survey'" :width="'500px'">

        <div class="p-3 wait_me border-top">
            <div class="row">
                <div class="col mb-1">
                    <label class="form-label" for="survey_name">Survey Name</label><span class="text-danger"> * </span>
                    <input type="text" class="form-control" id="survey_name" v-model="companySurvey.survey_name"
                        placeholder="Enter Survey Name" />
                </div>
            </div>
            <div class="row mt-3">
                <div class="col">
                    <h6 class="mb-1">Survey Details</h6>
                </div>
            </div>

            <div class="form-row mb-2" v-for="(survey_detail, index) in companySurvey.survey_details" :key="index">
                <div class="col">
                    <label class="form-label" for="title">Survey Title</label><span class="text-danger"> * </span>
                    <input type="text" class="form-control" id="title" v-model="survey_detail.title"
                        placeholder="Enter Title" />
                </div>
                <div class="col-3">
                    <label class="form-label" for="weight">Survey Weight</label><span class="text-danger"> * </span>
                    <input type="number" class="form-control" id="weight" v-model="survey_detail.weight"
                        placeholder="Enter Weight" />
                </div>
                <div class="col-2">
                    <div style="margin-top: 25px;">
                        <button @click="addNewRow()" class="btn btn-primary btn-xs mr-1 border-radius-5"><i class="fa fa-plus"></i></button>
                        <button @click="removeRow(index)" class="btn btn-danger btn-xs border-radius-5"><i class="fa fa-times"></i></button>
                    </div>
                </div>
            </div>

            <div class="mt-4">
                <!-- <input type="checkbox" name="has_social_review_link"/> -->
                <b-form-checkbox
                    class="d-inline hand" checked="true" name="has_google_review_link"
                    v-model="companySurvey.has_google_review_link"
                    switch
                />
                <label class="hand" v-on:click="toggle_google_review()" for="has_google_review_link">Add Google review link?</label>

                <!-- <div v-if="companySurvey.has_google_review_link" class="mt-2">
                    <input type="text" class="form-control" id="survey_name" v-model="companySurvey.google_review_link"
                        placeholder="Enter Google review link" />
                </div> -->

            </div>

            <div class="row mt-2">
                <div class="col text-right mr-2">
                    <button class="btn btn-label-secondary btn-sm btn-sm-custom" v-if="companySurvey.id" @click="updateData()">
                        <span class="d-sm-inline-block d-none me-sm-1">Update</span>
                    </button>
                    <button class="btn btn-label-secondary btn-sm btn-sm-custom" v-else @click="saveData()">
                        <span class="d-sm-inline-block d-none me-sm-1">Save</span>
                    </button>
                </div>
            </div>
        </div>

    </sidebar-modal>
</template>

<script>
import SidebarModal from '../../SidebarModal.vue';
import Treeselect from '@riophae/vue-treeselect'

export default {
    name: 'AddSurveyModal',
    components: {
        SidebarModal,
        Treeselect
    },
    data() {
        return {
            companySurvey: {
                id: '',
                company_id: null,
                survey_name: '',
                survey_details: [
                    {
                        id: '',
                        company_survey_id: '',
                        title: '',
                        weight: '',
                    }
                ],
                has_google_review_link: false,
                google_review_link:''
            },
        }
    },
    computed: {
    },
    created: function () {
        this.setup_urls()
    },
    watch: {
    },
    methods: {
        resetData: function () {
            this.companySurvey = {
                id: '',
                company_id: null,
                survey_name: '',
                survey_details: [
                    {
                        company_survey_id: '',
                        title: null,
                        weight: null,
                    }
                ],
                has_google_review_link: false,
                google_review_link:''
            }
        },
        setData: function (editItem = ''){

            this.resetData();

            let f=this.companySurvey;

            if(editItem){
                f.id=editItem.id;
                f.company_id=editItem.company_id;
                f.survey_name=editItem.survey_name;
                f.survey_details=editItem.survey_details;
                f.has_google_review_link=editItem.has_google_review_link?true:false;
                //f.google_review_link=editItem.google_review_link;
            }

        },
        addNewRow: function () {
            const newRow = {
                        company_survey_id: '',
                        title: null,
                        weight: null,
                    }
            this.companySurvey.survey_details.push(newRow)
        },
        removeRow: function (index) {
            if (this.companySurvey.survey_details.length > 1) {
                this.companySurvey.survey_details.splice(index, 1)
            }
        },
        saveData: async function () {

            let ref = this;
            let jq = ref.jq();

            try{
                ref.wait_me('.wait_me')
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_company_survey_data'), this.companySurvey);
                this.alert(res.msg)
                this.$emit('getListData')
                this.$refs.sidebarModal.hideSidebar()
            }catch(error){
                this.alert(ref.err_msg(error), 'error')
            }finally{
                ref.wait_me('.wait_me', 'hide')
            }

        },
        updateData: async function(){

            let ref = this;
            let jq = ref.jq();

            try {
                ref.wait_me('.wait_me')
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_company_survey_data'), this.companySurvey);
                this.alert(res.msg)
                this.$emit('getListData')
                this.$refs.sidebarModal.hideSidebar()
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                ref.wait_me('.wait_me', 'hide')
            }
            
        },
        toggle_google_review: function(){
            this.companySurvey.has_google_review_link=!this.companySurvey.has_google_review_link;
        }
    },
    mounted: function(){
    }
}
</script>
<style scoped>

.btn-primary{
    background: #13426C!important;
  color:#ffffff!important;
  border-color:#13426C!important;
}
</style>
