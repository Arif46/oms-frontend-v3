<template>
  <home-center-layout>
    <div class="w-px-500 mx-auto mt-4 survey_feedback_wait">
        <div class="row mb-4">
          <div class="col text-center">
              <!-- Logo -->
              <div class="avatar avatar-lg m-auto" v-if="logo_url">
                <img :src="logo_url" alt="Company Logo" class="rounded-circle">
              </div>
              <!-- /Logo -->
          </div>
        </div>
            
            <!-- <h4 class="mb-2">Welcome to OMS! 👋</h4> -->
            <p class="alert alert-success text-bold-500">Thank you for your feedback</p>

            <!-- <div class="table-responsive text-nowrap load">
              <table class="table table-borderless">
                <thead>
                  <tr>
                    <th width="70%">Title</th>
                    <th width="10%">Weight</th>
                    <th width="20%" class="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="surveyInvitation && surveyInvitation.company_survey && !surveyDetails.length">
                    <td class="text-center text-danger" colspan="6">Found no survey data</td>
                  </tr>
                  <tr v-else v-for="(item, index) in surveyDetails" :key="index">
                    <td width="70%">
                      <span class="text-body fw-semibold" v-html="item.title"></span>
                    </td>
                    <td width="10%">
                      <span class="text-body fw-semibold" v-html="item.weight"></span>
                    </td>
                    <td width="20%" class="text-center">
                      <input :type="item.weight ? 'number' : 'text'" class="form-control" v-model="item.weight" placeholder="Enter weight" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div> -->
            <div class="row survey_feedback_wait">
              <div class="col" v-if="surveyDetails.length">
                <div class="row mb-4" v-for="(item, index) in surveyDetails" :key="index">
                  <div class="col">
                      <div class="row">
                        <div class="col">
                          <p class="text-body fw-semibold pb-0 mb-0" v-html="item.title"></p>
                        </div>
                      </div>
                      <div class="row mt-2">
                        <div class="col" v-if="item.type == 'number'">
                          <span v-for="(weight, w_index) in getWeightArray(item.weight)" :key="w_index">
                            <!-- <button class="btn btn-sm-squre mr-1" :class="checkMarkedItem(item, weight) ? 'btn-secondary' : 'btn-transparent'" v-html="weight"></button> -->
                            <i class="fa fa-star font-size-18 mr-2 hand" v-if="checkMarkedItem(item, weight)" :class="weight <= w_index+1 ? 'text-primary' : ''"></i>
                            <i class="fa fa-star-o font-size-18 mr-2 hand" v-else></i>
                          </span>
                        </div>
                        <div class="col" v-else>
                          <p class="text-body fw-semibold pb-0 mb-0" v-html="getResponseDetails(item)"></p>
                        </div>
                      </div>
                  </div>
                </div>

                <div class="mt-2 text-center border p-4 rounded mb-3" v-if="google_review_link">
                  <h5 class="text-secondary">Thank you for your time.</h5>
                  <h6 class="text-secondary">Would you like to leave us a Google review?</h6>
                  <a class="btn btn-success rounded-pill text-white" target="_blank" :href="google_review_link">
                    Add Google Review
                  </a>
                </div>

              </div>
              <div v-else class="col">
                <p>Found no survey data</p>
              </div>
            </div>
            <!-- <div class="divider my-4">
              <div class="divider-text">Login Option</div>
            </div>

            <div class="d-flex justify-content-center mb-5">
              <router-link to='/login' class="btn btn-info me-3">
                Go to Login Page
              </router-link>
            </div> -->

          </div>
  </home-center-layout>
</template>

<script>
import HomeCenterLayout from "./Partials/HomeCenterLayout.vue";

export default {
  name: 'SurveyForm',
  metaInfo: {
    titleTemplate: '%s | Lead Survey'
  },
  components: { HomeCenterLayout },
  data() {
    return {
      form: {
        sign_in: {
          identity: '',
          password: '',
          timezone: 'UTC'
        }
      },
      flag: {
        show_password: false
      },
      surveyInvitation: '',
      surveyDetails: '',
      survey_lead_invitation: '',
      surveyCompleted: true,
      surveyFeedbacks: [],
      google_review_link: ''
    }
  },
  computed: {},
  methods: {
    getWeightArray: function (weight) {
      let weightArray = []
      for (let index = 1; index <= weight; index++) {
        weightArray.push(index)
      }
      return weightArray
    },
    markNumber: function (item, weight, index, w_index) {
      item.survey_details_response = weight
      const markedItemIndex = this.surveyFeedbacks.findIndex(data => data.survey_details_id == item.id)

      if (markedItemIndex > -1) {
        this.surveyFeedbacks.splice(markedItemIndex, 1)
      }

      const surveyFeed = {
        survey_details_id: item.id,
        index: index,
        w_index: w_index,
        survey_details_response: weight,
      }

      this.surveyFeedbacks.push(surveyFeed)
    },
    checkMarkedItem: function (item, weight) {
      const markedItem = this.leadSurveyFeedbacks.find(data => data.survey_details_id == item.id && data.survey_details_response >= weight)
      return markedItem ? true : false
    },
    checkMarkedItem1: function (item, weight) {
      const markedItem = this.leadSurveyFeedbacks.find(data => data.survey_details_id == item.id && data.survey_details_response == weight)
      return markedItem ? true : false
    },
    getResponseDetails: function (item) {
      const markedItem = this.leadSurveyFeedbacks.find(data => data.survey_details_id == item.id)
      return markedItem ? markedItem.survey_details_response : ''
    },
    getSurveyInvitationData: async function () {

      let ref = this;
      let jq = ref.jq();

      ref.wait_me('.survey_feedback_wait');

      try {

        const params = { ref_number: this.$route.params.ref_number }
        let res = await jq.get(ref.apiUrl("api/v1/client/getSurveyDataByRefNumber"), params);
        this.surveyInvitation = res.data.surveyInvitation
        this.surveyDetails = res.data.surveyDetails
        this.leadSurveyFeedbacks = res.data.leadSurveyFeedbacks
        this.survey_lead_invitation = res.data.survey_lead_invitation
        if (res.data.survey_lead_invitation) {
          this.surveyCompleted = res.data.survey_lead_invitation.finish_time ? true : false
        }

        this.logo_url=res.data.logo_url;
        this.google_review_link=res.data.google_review_link;

      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      } finally {
        ref.wait_me('.survey_feedback_wait', 'hide');
      }

    },
    submitFeedback: async function () {

      let ref = this;
      let jq = this.jq();
      
      try {
        ref.wait_me('.survey_feedback_wait');
        const params = { surveyDetails: this.surveyDetails, survey_lead_invitation_id: this.survey_lead_invitation.id}
        let res = await jq.post(ref.apiUrl('api/v1/client/submit_survey_feedback'), params);
        ref.alert(res.msg);
        this.$router.push('/login')
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      } finally {
        ref.wait_me('.survey_feedback_wait', 'hide');
      }
    },
  },
  created: function () {
    this.setup_urls();
    this.getSurveyInvitationData()
  }

}
</script>


<style scoped>
@import "../../static/frest/assets/vendor/css/pages/page-auth.css";

span.input-group-text {
  height: 32px !important;
}

.text-body {
    color: rgb(65, 65, 65)!important;
    font-size: 12px !important;
}
.table > tbody > tr > td {
    padding: 5px 10px 5px 10px !important;
}
.table > thead > tr > th {
    padding: 5px 10px !important;
}
.form-control {
  height: 26px !important;
}
.text-primary {
    color: #35c322!important;
}
</style>